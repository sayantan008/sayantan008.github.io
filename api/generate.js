// Vercel serverless function: writes one adaptive problem for the student's own section with Claude,
// checks it with an independent second call, saves it to Supabase and returns it.
// Run supabase/adaptive-5.5.sql once, or only AMC 8 works.
// Environment variables (Vercel > Project > Settings > Environment Variables):
//   ANTHROPIC_API_KEY          from platform.claude.com (Console > API keys)
//   SUPABASE_URL               same as in config.js
//   SUPABASE_SERVICE_ROLE_KEY  Supabase > Settings > API Keys: the secret key (server only)
//   AI_REQUIRE_PREMIUM         "true" (default) = only premium students and teachers can use AI
//   AI_DAILY_LIMIT             problems per student per 24 hours (default 30)
const fs = require('fs');
const path = require('path');
const Anthropic = require('@anthropic-ai/sdk');
const { createClient } = require('@supabase/supabase-js');
const A = require('../adaptive.js');
const katex = require('../katex.js');

const MODEL = 'claude-opus-5-5';
const NEEDED = ['ANTHROPIC_API_KEY', 'SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY'];
let anthropic, sb;
const BUDGET = 280e3; // stop before Vercel's 300 second limit, so the student gets a clear message

const BANKS = {};
function bank(track) {
  if (!BANKS[track]) {
    const src = fs.readFileSync(path.join(process.cwd(), ...(track === 'amc8' ? ['problems.js'] : ['banks', track + '.js'])), 'utf8');
    BANKS[track] = JSON.parse(src.slice(src.indexOf('['), src.lastIndexOf(']') + 1));
  }
  return BANKS[track];
}

async function ask(prompt, schema, effort, msLeft) {
  const res = await anthropic.beta.messages.stream({
    model: MODEL,
    max_tokens: 32000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default', // if a safety classifier declines, the API retries on a fallback model
    output_config: { effort, format: { type: 'json_schema', schema } },
    messages: [{ role: 'user', content: prompt }]
  }, { signal: AbortSignal.timeout(Math.max(1000, msLeft)) }).finalMessage();
  if (res.stop_reason === 'refusal') throw new Error('The AI declined this request.');
  if (res.stop_reason !== 'end_turn') throw new Error('The AI reply was not complete: ' + res.stop_reason);
  const text = res.content.filter(b => b.type === 'text').map(b => b.text).join('');
  return JSON.parse(text);
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  const started = Date.now(), left = () => BUDGET - (Date.now() - started);
  try {
    // Name a missing setting in plain words. Vercel applies new settings only after a redeploy.
    const missing = NEEDED.filter(k => !process.env[k]?.trim());
    if (missing.length) return res.status(503).json({ error: `Adaptive problems are not switched on yet. Missing in Vercel: ${missing.join(', ')}. Add it, then redeploy.` });
    anthropic ??= new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY.trim(), maxRetries: 1 });
    sb ??= createClient(process.env.SUPABASE_URL.trim(), process.env.SUPABASE_SERVICE_ROLE_KEY.trim(), { auth: { persistSession: false } });

    // 1. Who is asking?
    const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
    const { data: u, error: authErr } = await sb.auth.getUser(token);
    if (authErr || !u?.user) return res.status(401).json({ error: 'Please sign in again.' });
    const uid = u.user.id;
    const { data: prof } = await sb.from('profiles').select('*').eq('id', uid).maybeSingle();
    if (process.env.AI_REQUIRE_PREMIUM !== 'false' && !prof?.is_premium && !prof?.is_teacher)
      return res.status(403).json({ error: 'Adaptive AI problems are part of the premium plan.' });

    // A student works only in the section of their account. A teacher can try any section.
    const asked = req.body?.track, track = (prof?.is_teacher && asked) || prof?.track || 'amc8';
    if (!A.okTrack(track)) return res.status(400).json({ error: 'Unknown section.' });

    // 2. Check the request against the section's bank (never trust topic names from the browser).
    const { topic, sub } = req.body || {};
    const level = Math.max(1, Math.min(5, parseInt(req.body?.level, 10) || 2));
    const problems = bank(track);
    if (!A.allSubs(problems, track).some(x => x.topic === topic && x.sub === sub)) return res.status(400).json({ error: 'Unknown topic.' });
    const kind = A.kindFor(track), target = { track, topic, sub, level, kind };
    const { data: recent, error: colErr } = await sb.from('ai_problems').select('question').eq('user_id', uid).eq('track', track).eq('sub', sub).order('created_at', { ascending: false }).limit(5);
    // Without the 5.5 columns only AMC 8 can be saved. Say so before any money is spent.
    if (colErr) {
      console.warn('ai_problems:', colErr.message);
      if (track !== 'amc8') return res.status(503).json({ error: 'One setup step is left: run adaptive-5.5.sql in the Supabase SQL Editor.' });
    }
    const avoid = (recent || []).map(r => r.question.slice(0, 160));

    // 3. Daily limit, so one account cannot run up the API bill. Every request takes a slot in
    //    ai_requests BEFORE the model is called, so failed checks and parallel calls count too.
    //    (If the ai_requests table does not exist yet, fall back to counting finished problems.)
    const limit = Number(process.env.AI_DAILY_LIMIT || 30);
    const since = new Date(Date.now() - 864e5).toISOString();
    const over = () => res.status(429).json({ error: `You have reached today's limit of ${limit} AI problems. Try again tomorrow.` });
    const { data: slot, error: slotErr } = await sb.from('ai_requests').insert({ user_id: uid }).select('id').single();
    if (slotErr) {
      console.warn('ai_requests unavailable, counting ai_problems instead:', slotErr.message);
      const { count } = await sb.from('ai_problems').select('id', { count: 'exact', head: true }).eq('user_id', uid).gte('created_at', since);
      if ((count || 0) >= limit) return over();
    } else {
      const { count } = await sb.from('ai_requests').select('id', { count: 'exact', head: true }).eq('user_id', uid).gte('created_at', since);
      if ((count || 0) > limit) { await sb.from('ai_requests').delete().eq('id', slot.id); return over(); }
    }

    // 4. Write, then check with an independent call. Two tries, if there is time for the second.
    const S = A.schemas(track, kind), hard = kind === 'proof' || track === 'aime';
    for (let i = 0; i < 2 && (i === 0 || left() > 120e3); i++) {
      let p;
      try {
        p = A.toProblem(await ask(A.writerPrompt({ ...target, examples: A.examplesFor(problems, target), avoid }), S.writer, hard ? 'high' : 'medium', left()), target, katex);
        if (!A.agrees(p, await ask(A.checkerPrompt(A.checkInput(p)), S.checker, 'high', left()))) { console.warn('check failed', track, sub); continue; }
      } catch (e) {
        // A wrong key or an empty balance will not get better on a second try.
        if ([400, 401, 403].includes(e.status)) {
          console.error('Claude API refused the request:', e.message);
          return res.status(503).json({ error: 'The AI service is not ready. The teacher should check the API key and the credit balance.' });
        }
        console.warn('try', i + 1, e.message); continue;
      }
      const { data: row, error } = await sb.from('ai_problems').insert({
        user_id: uid, topic, sub, level, question: p.q, choices: p.choices, answer_index: p.kind ? 0 : p.ans, solution: p.sol, model: MODEL,
        ...(colErr ? {} : { track, kind: p.kind || 'choice', answer: p.kind === 'number' ? p.ans : null, hint: p.hint || null })
      }).select().single();
      if (error) throw error;
      return res.status(200).json({ problem: { ...p, id: row.id, at: Date.parse(row.created_at), checked: true } });
    }
    return res.status(502).json({ error: 'The AI could not write a problem that passed the check. Please try again.' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Something went wrong creating the problem. Please try again.' });
  }
};

// Vercel serverless function: emails a student's classroom message to the teacher.
// Run supabase/update-6.0.sql once. Then add two settings in Vercel > Settings > Environment Variables and redeploy:
//   RESEND_API_KEY   from resend.com (free: 100 emails a day)
//   NOTIFY_EMAIL     the address that gets the messages. Until a domain is verified at Resend it must be the
//                    address of the Resend account itself.
//   NOTIFY_FROM      optional, for example "Classroom <classroom@subarnaghosh.com>" once the domain is verified
// The page sends only the id of a message. The text is read from the database as the signed-in student, so nobody
// can use this function to send other text, or to other people. The address is never sent to a browser.
const fs = require('fs');
const path = require('path');

// The project address and the public key are the ones the site itself uses (config.js).
let cfg;
function config() {
  if (!cfg) {
    const src = fs.readFileSync(path.join(process.cwd(), 'config.js'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
    const get = k => (new RegExp(k + `["']?\\s*:\\s*["'\`]([^"'\`]+)`).exec(src) || [])[1]?.trim();
    cfg = { url: (process.env.SUPABASE_URL?.trim() || get('supabaseUrl') || '').replace(/\/+$/, ''), key: get('supabaseAnonKey') };
  }
  return cfg;
}
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const SECTION = { amc8: 'AMC 8', mathcounts: 'MATHCOUNTS', kangaroo: 'Math Kangaroo', ukmt: 'UKMT', amc10: 'AMC 10', amc12: 'AMC 12', cemc: 'CEMC', aime: 'AIME', usajmo: 'USAJMO', usamo: 'USAMO', imo: 'IMO', other: 'Other olympiads', putnam: 'Putnam', school: 'School math', sat: 'SAT Math', apcalc: 'AP Calculus', college: 'College math', calculus: 'Calculus', linalg: 'Linear algebra' };

async function supabase(route, token, body) {
  const { url, key } = config();
  const r = await fetch(url + route, { method: body ? 'POST' : 'GET', headers: { apikey: key, ...(token ? { authorization: 'Bearer ' + token } : {}), 'content-type': 'application/json' }, ...(body ? { body: JSON.stringify(body) } : {}), signal: AbortSignal.timeout(8000) });
  const text = await r.text();
  if (!r.ok) throw Object.assign(new Error(text.slice(0, 300)), { status: r.status });
  return text ? JSON.parse(text) : null;
}
async function email(subject, text, html, once, attachments, replyTo, to) {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', signal: AbortSignal.timeout(attachments ? 20000 : 8000),
    headers: { authorization: 'Bearer ' + process.env.RESEND_API_KEY.trim(), 'content-type': 'application/json', 'user-agent': 'classroom-notify/1.0', 'idempotency-key': once },
    body: JSON.stringify({ from: process.env.NOTIFY_FROM?.trim() || 'Classroom <onboarding@resend.dev>', to: [to || process.env.NOTIFY_EMAIL.trim()], subject, text, html, ...(attachments ? { attachments } : {}), ...(replyTo ? { reply_to: replyTo } : {}) })
  });
  if (r.ok) return;
  const why = await r.json().catch(() => ({}));
  console.error('resend', r.status, why.name, why.message);
  throw Object.assign(new Error('Resend refused the email.'), { status: r.status, code: why.name });
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  try {
    const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
    if (!token) return res.status(401).json({ error: 'Please sign in again.' });
    if (!config().url || !config().key) return res.status(503).json({ error: 'config.js has no Supabase settings.' });
    const missing = ['RESEND_API_KEY', 'NOTIFY_EMAIL'].filter(k => !process.env[k]?.trim());
    const site = 'https://' + (process.env.VERCEL_PROJECT_PRODUCTION_URL || req.headers.host);

    // A teacher checks the settings with a test email.
    if (req.body?.test) {
      if (await supabase('/rest/v1/rpc/is_teacher', token, {}) !== true) return res.status(403).json({ error: 'Only a teacher can do this.' });
      if (missing.length) return res.status(503).json({ error: `Missing in Vercel: ${missing.join(' and ')}. Add it, then redeploy.` });
      try { await email('Test email from your classroom', 'It works. Messages from your students will arrive here.', '<p>It works. Messages from your students will arrive here.</p>', 'test-' + Date.now()); }
      catch (e) { return res.status(502).json({ error: e.status === 401 || e.status === 400 ? 'Resend did not accept the key. Copy it again into RESEND_API_KEY in Vercel, then redeploy.' : e.status === 403 ? 'Resend refused the address. NOTIFY_EMAIL must be the same address as your Resend account.' : e.status === 429 ? 'The free limit of Resend is used up for today.' : 'Resend could not be reached. Try again in a minute.' }); }
      return res.status(200).json({ ok: true });
    }

    const id = String(req.body?.id || '');
    if (!/^[0-9a-f-]{36}$/i.test(id)) return res.status(400).json({ error: 'No message.' });
    if (missing.length) return res.status(503).json({ error: 'Email is not switched on yet.' });
    // The database gives the message only to the student who wrote it, and only until it has been sent.
    const [m] = await supabase('/rest/v1/rpc/claim_mail', token, { msg: id }) || [];
    if (!m) return res.status(200).json({ ok: true, sent: false });
    const name = (m.student_name || 'A student').replace(/[\r\n]+/g, ' '), section = SECTION[m.track] || m.track, link = `${site}/#classes/${m.student_id}`;
    const file = m.file_name ? `Attached file: ${m.file_name} (open it on the website)` : '';
    await email(`New message from ${name} (${section})`,
      [`${name} (${section}) wrote in the classroom:`, m.body, file, `Answer on the website: ${link}`].filter(Boolean).join('\n\n'),
      `<div style="font:16px/1.6 Arial,sans-serif;color:#14183d;max-width:560px"><p><b>${esc(name)}</b> (${esc(section)}) wrote in the classroom:</p>${m.body ? `<div style="white-space:pre-wrap;border-left:4px solid #1d2bd8;background:#f4f5ff;padding:12px 16px">${esc(m.body)}</div>` : ''}${file ? `<p>${esc(file)}</p>` : ''}<p><a href="${esc(link)}" style="display:inline-block;background:#1d2bd8;color:#fff;padding:11px 20px;border-radius:10px;text-decoration:none">Answer in the classroom</a></p><p style="color:#666;font-size:13px">Please answer on the website. A reply to this email does not reach the student.</p></div>`,
      'message-' + id);
    await supabase('/rest/v1/rpc/mail_done', token, { msg: id });
    return res.status(200).json({ ok: true, sent: true });
  } catch (e) {
    console.error('notify', e.status || '', e.message);
    return res.status(e.status === 401 ? 401 : 502).json({ error: 'The email could not be sent.' });
  }
};
// Shared with api/boards.js, api/request.js and api/schedule.js.
module.exports.tools = { supabase, email, esc, config, SECTION };

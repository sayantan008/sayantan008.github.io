// Vercel serverless function: emails a question or special request from the website's form to the teacher.
// Run supabase/update-6.6.sql once. It uses the same settings as api/notify.js: RESEND_API_KEY, NOTIFY_EMAIL and NOTIFY_FROM.
// The call carries the id of a saved message and its secret token. The text comes from the database, each message is
// sent once, and always to the teacher, so nobody can use this function to send email to other people.
const { supabase, email, esc, config, SECTION } = require('./notify.js').tools;

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  const id = String(req.body?.id || ''), token = String(req.body?.token || ''), uuid = /^[0-9a-f-]{36}$/i;
  if (!uuid.test(id) || !uuid.test(token)) return res.status(400).json({ error: 'No message.' });
  if (!config().url || !config().key) return res.status(503).json({ error: 'config.js has no Supabase settings.' });
  if (!process.env.RESEND_API_KEY?.trim() || !process.env.NOTIFY_EMAIL?.trim()) return res.status(503).json({ error: 'Email is not switched on yet.' });
  let taken = false;
  try {
    const m = await supabase('/rest/v1/rpc/request_take', '', { req: id, secret: token });
    if (!m) return res.status(200).json({ ok: true, sent: false });
    taken = true;
    const site = 'https://' + (process.env.VERCEL_PROJECT_PRODUCTION_URL || req.headers.host);
    const name = String(m.name).replace(/[\r\n]+/g, ' '), section = SECTION[m.track] || '', what = m.kind === 'request' ? 'Special request' : 'Question';
    const from = m.student ? `${name}, your student${section ? ` in ${section}` : ''}` : `${name}, a visitor${section ? ` interested in ${section}` : ''}`;
    const link = m.student ? `${site}/#classes/${m.student}` : `${site}/#requests`;
    const how = m.student ? 'Please answer in the classroom on the website. A reply to this email does not reach the student.' : `Press Reply to answer ${name} at ${m.email}.`;
    await email(`${what} from ${name}`, [`${what} from ${from}:`, m.body, how, link].join('\n\n'),
      `<div style="font:16px/1.6 Arial,sans-serif;color:#14183d;max-width:560px"><p><b>${what}</b> from ${esc(from)}:</p><div style="white-space:pre-wrap;border-left:4px solid #1d2bd8;background:#f4f5ff;padding:12px 16px">${esc(m.body)}</div><p>${esc(how)}</p><p><a href="${esc(link)}" style="display:inline-block;background:#1d2bd8;color:#fff;padding:11px 20px;border-radius:10px;text-decoration:none">${m.student ? 'Answer in the classroom' : 'See all requests'}</a></p></div>`,
      'request-' + id, null, m.student ? '' : m.email);
    await supabase('/rest/v1/rpc/request_mailed', '', { req: id, secret: token, ok: true });
    return res.status(200).json({ ok: true, sent: true });
  } catch (e) {
    console.error('request', e.status || '', e.message);
    if (taken) await supabase('/rest/v1/rpc/request_mailed', '', { req: id, secret: token, ok: false }).catch(() => {});
    return res.status(502).json({ error: 'The email could not be sent.' });
  }
};

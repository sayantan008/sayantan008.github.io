// Vercel serverless function: emails a saved whiteboard to the teacher as a PDF.
// The database calls it by itself when the 24 hours of a board are over (board_sweep in supabase/calendar-board-6.0.sql).
// It uses the same two settings as api/notify.js: RESEND_API_KEY and NOTIFY_EMAIL.
// The call carries the id of the saved board and its secret token; without the right token the database gives nothing.
const zlib = require('zlib');
const boardPDF = require('../board-pdf.js');
const { supabase, email, esc, config } = require('./notify.js').tools;

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  const id = String(req.body?.id || ''), token = String(req.body?.token || ''), uuid = /^[0-9a-f-]{36}$/i;
  if (!uuid.test(id) || !uuid.test(token)) return res.status(400).json({ error: 'No board.' });
  if (!config().url || !config().key) return res.status(503).json({ error: 'config.js has no Supabase settings.' });
  if (!process.env.RESEND_API_KEY?.trim() || !process.env.NOTIFY_EMAIL?.trim()) return res.status(503).json({ error: 'Email is not switched on yet.' });
  let taken = false;
  try {
    const b = await supabase('/rest/v1/rpc/board_take', '', { saved: id, secret: token });
    if (!b) return res.status(200).json({ ok: true, sent: false });
    taken = true;
    const when = b.class_at ? new Date(b.class_at).toLocaleString('en-GB', { timeZone: b.zone || 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZoneName: 'short' }) : '';
    const name = String(b.student || '').replace(/[\r\n]+/g, ' '), title = String(b.title || 'Whiteboard').replace(/[\r\n]+/g, ' ');
    const pdf = await boardPDF({ title, note: [name, when].filter(Boolean).join(', '), pages: b.pages, strokes: b.strokes }, u => zlib.deflateSync(u));
    const about = [name && `Student: ${name}`, when && `Class: ${when}`].filter(Boolean);
    await email(`Board saved: ${title}${name ? ' (' + name + ')' : ''}`,
      ['The 24 hours of this board are over. The board is attached as a PDF, and the board itself is empty again.', ...about, 'A copy also stays in Admin > Boards on the website.'].join('\n\n'),
      `<div style="font:16px/1.6 Arial,sans-serif;color:#14183d;max-width:560px"><p><b>${esc(title)}</b></p>${about.map(l => `<p style="margin:4px 0">${esc(l)}</p>`).join('')}<p>The 24 hours of this board are over. The board is attached as a PDF, and the board itself is empty again.</p><p style="color:#666;font-size:13px">A copy also stays in Admin &gt; Boards on the website.</p></div>`,
      'board-' + id, [{ filename: `${`${title} ${name}`.normalize('NFKD').replace(/[^\w -]+/g, '').trim().replace(/\s+/g, '-').slice(0, 80) || 'board'}.pdf`, content: Buffer.from(pdf).toString('base64') }]);
    await supabase('/rest/v1/rpc/board_mailed', '', { saved: id, secret: token, ok: true });
    return res.status(200).json({ ok: true, sent: true });
  } catch (e) {
    console.error('boards', e.status || '', e.message);
    if (taken) await supabase('/rest/v1/rpc/board_mailed', '', { saved: id, secret: token, ok: false }).catch(() => {});
    return res.status(502).json({ error: 'The email could not be sent.' });
  }
};

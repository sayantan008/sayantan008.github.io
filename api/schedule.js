// Vercel serverless function: emails a student when a class is scheduled, moved or cancelled, 10 minutes before a class,
// and when the teacher writes in the classroom chat.
// Run supabase/update-6.6.sql once. It needs two settings in Vercel: RESEND_API_KEY and NOTIFY_FROM, for example
// "Classroom <classroom@subarnaghosh.com>". The domain must be verified at Resend, otherwise Resend refuses to write to students.
// The database calls it every minute, and the teacher's page right after a class is saved, with the id of the email and its secret token. The student's address, the classes
// and the messages come from the database, so nobody can use this function to write other text or to other people.
const { supabase, email, esc, config } = require('./notify.js').tools;

const known = z => { try { return !!z && !!new Intl.DateTimeFormat('en', { timeZone: z }); } catch { return false; } };
const city = z => z === 'UTC' ? 'UTC' : z.split('/').pop().replace(/_/g, ' ').replace('Calcutta', 'Kolkata') + ' time';
const show = (t, z, o) => new Intl.DateTimeFormat('en-US', { ...o, timeZone: z }).format(new Date(t)).replace(/\u202f/g, ' ');
const day = (t, z) => show(t, z, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
const clock = (t, z) => show(t, z, { hour: 'numeric', minute: '2-digit' });
// The usual short name (EST, CET, IST) is known only in the languages of the places that use it.
const short = (z, t) => ['en-US', 'en-GB', 'en-IN', 'en-AU', 'en-CA'].map(l => new Intl.DateTimeFormat(l, { timeZone: z, timeZoneName: 'short' }).formatToParts(new Date(t)).find(p => p.type === 'timeZoneName')?.value || '').find(v => v && !/^(GMT|UTC)[+-]/.test(v)) || '';

// Resend takes only a few emails a second. When several students have a class at the same time, the others wait a moment.
const post = async (...a) => {
  for (let n = 1; ; n++) try { return await email(...a); } catch (e) { if (e.status !== 429 || e.code === 'daily_quota_exceeded' || e.code === 'monthly_quota_exceeded' || n > 5) throw e; await new Promise(r => setTimeout(r, 500 * n + Math.random() * 700)); }
};

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  const id = String(req.body?.id || ''), token = String(req.body?.token || ''), uuid = /^[0-9a-f-]{36}$/i;
  if (!uuid.test(id) || !uuid.test(token)) return res.status(400).json({ error: 'No email.' });
  if (!config().url || !config().key) return res.status(503).json({ error: 'config.js has no Supabase settings.' });
  // The reason is shown to the teacher in the calendar.
  const done = (ok, why = '') => supabase('/rest/v1/rpc/class_mailed', '', { mail: id, secret: token, ok, why });
  let taken = false;
  try {
    const missing = ['RESEND_API_KEY', 'NOTIFY_FROM'].filter(k => !process.env[k]?.trim());
    if (missing.length) { await done(false, 'missing ' + missing.join(' and ')); return res.status(503).json({ error: 'Email is not switched on yet.', noted: true }); }
    const m = await supabase('/rest/v1/rpc/class_mail_take', '', { mail: id, secret: token });
    if (!m) return res.status(200).json({ ok: true, sent: false });
    taken = true;
    const site = 'https://' + (process.env.VERCEL_PROJECT_PRODUCTION_URL || req.headers.host), own = known(m.zone), z = own ? m.zone : known(m.teacher_zone) ? m.teacher_zone : 'UTC';
    const tag = t => { const s = short(z, t); return s ? `${city(z)}, ${s}` : city(z); };
    const line = (t, mins) => `${day(t, z)}, ${clock(t, z)} to ${clock(Date.parse(t) + mins * 6e4, z)} (${tag(t)})`;
    const of = k => m.items.filter(i => i.kind === k), N = of('new'), M = of('moved'), X = of('off'), R = of('soon')[0], all = m.items, one = all.length === 1 ? all[0] : null, s = n => n === 1 ? 'class' : 'classes';
    const brief = t => `${show(t, z, { weekday: 'short', month: 'short', day: 'numeric' })}, ${clock(t, z)}${short(z, t) ? ' ' + short(z, t) : ''}`;
    const chat = m.chat || [], talk = chat.length === 1 ? 'New message from your teacher' : `${chat.length} new messages from your teacher`;
    const left = R ? Math.max(1, Math.round((Date.parse(R.due) - Date.now()) / 6e4)) : 0, soon = `${left} minute${left === 1 ? '' : 's'}`;
    const subject = R ? `Your class starts in ${soon}: ${clock(R.due, z)}${short(z, R.due) ? ' ' + short(z, R.due) : ''}` : !all.length ? talk : one ? { new: `New class: ${brief(one.due || one.was)}`, moved: `Class moved to ${brief(one.due || one.was)}`, off: `Class cancelled: ${brief(one.was || one.due)}` }[one.kind]
      : N.length === all.length ? `${N.length} new classes in your calendar` : M.length === all.length ? `${M.length} classes have moved` : X.length === all.length ? `${X.length} classes are cancelled` : 'Changes to your classes';
    // Up to five messages are quoted; a long one is cut.
    const said = chat.slice(-5).map(c => [c.body.length > 1500 ? c.body.slice(0, 1500).trim() + '...' : c.body, c.file ? `Attached file: ${c.file} (open it on the website)` : ''].filter(Boolean).join('\n')), more = chat.length > 5 ? `There are ${chat.length - 5} earlier messages in your classroom.` : '';
    const head = chat.length === 1 ? 'Your teacher wrote in your classroom:' : 'Your teacher wrote these messages in your classroom:', links = [chat.length && ['Open my classroom', site + '/#classroom'], all.length && ['Open my calendar', site + '/#calendar']].filter(Boolean);
    const parts = [
      [R ? [R] : [], `Your class starts in ${soon}:`, i => [line(i.due, i.minutes)]],
      [N, N.length === 1 ? 'A class has been scheduled for you:' : `${N.length} classes have been scheduled for you:`, i => [line(i.due, i.minutes)]],
      [M, `${M.length === 1 ? 'A class has' : M.length + ' classes have'} a new time:`, i => i.was && Date.parse(i.was) !== Date.parse(i.due) ? [line(i.due, i.minutes), `It was planned for ${day(i.was, z)}, ${clock(i.was, z)}.`] : [line(i.due, i.minutes)]],
      [X, `${X.length === 1 ? 'This class is' : `These ${X.length} classes are`} cancelled:`, i => [line(i.was, i.minutes)]]
    ].filter(p => p[0].length);
    const first = String(m.name || '').trim().split(/\s+/)[0], hello = first ? `Hello ${first},` : 'Hello,';
    const tail = [N.length || M.length || R ? 'The board and the join button open 5 minutes before the class, in your calendar on the website.' : '',
      own || !all.length ? '' : 'You have not chosen a time zone yet. Sign in to the website and choose yours, and the times will be shown in it.'].filter(Boolean);
    const foot = chat.length ? 'Please answer in your classroom on the website. A reply to this email does not reach your teacher.' : 'Questions? Write to your teacher in your classroom on the website. A reply to this email does not reach your teacher.';
    await post(subject,
      [hello, ...(chat.length ? [head, ...said, more].filter(Boolean) : []), ...parts.map(([l, h, f]) => [h, ...l.map(i => `- ${i.title}\n  ${f(i).join('\n  ')}`)].join('\n')), ...tail, ...links.map(l => l.join(': ')), foot, 'Subarna Ghosh'].join('\n\n'),
      `<div style="font:16px/1.6 Arial,sans-serif;color:#14183d;max-width:560px"><p>${esc(hello)}</p>${chat.length ? `<p><b>${esc(head)}</b></p>${said.map(t => `<div style="white-space:pre-wrap;border-left:4px solid #1d2bd8;background:#f4f5ff;padding:10px 16px;margin:0 0 10px">${esc(t)}</div>`).join('')}${more ? `<p>${esc(more)}</p>` : ''}` : ''}${parts.map(([l, h, f]) => `<p><b>${esc(h)}</b></p>${l.map(i => { const [a, ...b] = f(i); return `<div style="border-left:4px solid ${i.kind === 'off' ? '#c2401f' : '#1d2bd8'};background:#f4f5ff;padding:10px 16px;margin:0 0 10px"><b>${esc(i.title)}</b><br>${i.kind === 'off' ? `<s>${esc(a)}</s>` : esc(a)}${b.map(x => `<br><span style="color:#555">${esc(x)}</span>`).join('')}</div>`; }).join('')}`).join('')}${tail.map(t => `<p>${esc(t)}</p>`).join('')}<p>${links.map(([l, h]) => `<a href="${esc(h)}" style="display:inline-block;background:#1d2bd8;color:#fff;padding:11px 20px;border-radius:10px;text-decoration:none;margin:0 10px 8px 0">${l}</a>`).join('')}</p><p>Subarna Ghosh</p><p style="color:#666;font-size:13px">${esc(foot)}</p></div>`,
      'class-' + id, null, '', m.email).catch(e => { if (!(R && e.status === 409)) throw e; });  // 409: this reminder was already accepted
    await done(true);
    return res.status(200).json({ ok: true, sent: true });
  } catch (e) {
    console.error('schedule', e.status || '', e.message);
    if (taken) await done(false, `resend ${e.status || 'not reached'}`).catch(() => {});
    return res.status(502).json({ error: taken ? 'The email could not be sent.' : `The website could not read the email from the database (${e.status || 'no answer'}).`, noted: taken });
  }
};

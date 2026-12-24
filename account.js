// "Forgot your password?" (#forgot) and the page to choose a new password (#password).
// The email itself is sent by Supabase. Its link opens the website signed in, with type=recovery in the address.
window.Account = (() => {
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const offline = m => /fetch|network|load failed/i.test(m);
let email = '', note = '', timer = 0;
// The address typed in the sign-in form is taken along.
document.addEventListener('click', e => { if (e.target.closest?.('a[href="#forgot"]')) { const v = document.querySelector('#lemail')?.value.trim(); if (v) email = v; note = ''; } });

function forgot(X) {
  clearInterval(timer);
  X.app.innerHTML = `<div class="askp accp"><div class="pagehead"><div><span class="kicker">Sign in</span><h2>Forgot your password?</h2></div></div>
    ${note ? `<p class="fb bad plain" role="alert">${esc(note)}</p>` : ''}
    <form class="card cin" id="fgf" novalidate><p class="mute" style="margin:0">Write the email address of your account. We send you a link to choose a new password.</p>
      <label>Your email<input name="email" type="email" autocomplete="email" inputmode="email" maxlength="200" required value="${esc(email)}"></label>
      <p class="need" role="alert"></p><div class="row"><button class="pri">Send me the link</button><a class="linkb" href="#amc8">Back to sign in</a></div></form></div>`;
  const f = X.app.querySelector('#fgf'), err = f.querySelector('.need'), el = f.elements.email;
  f.oninput = () => { email = el.value.trim(); err.textContent = ''; };
  f.onsubmit = async e => {
    e.preventDefault(); email = el.value.trim(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { err.textContent = 'Please check your email address.'; el.focus(); return; }
    const b = f.querySelector('.pri'); b.disabled = true; b.textContent = 'Sending...';
    try { await send(X); note = ''; if (f.isConnected) sent(X); } catch (x) { err.textContent = why(x); b.disabled = false; b.textContent = 'Send me the link'; }
  };
}
async function send(X) {
  if (!X.store.forgot) throw new Error('off');
  // A second request within a minute is refused only for addresses that have an account, so it gets the same answer as the first.
  try { await X.store.forgot(email); } catch (x) { if (!/only request this (once|after)/i.test(x?.message || '')) throw x; }
}
const why = x => { const m = `${x?.code || ''} ${x?.message || ''}`; console.warn(m); return offline(m) ? 'The link was not sent. Check your internet connection and try again.' : /rate.?limit|too many/i.test(m) || x?.status === 429 ? 'Too many emails were sent just now. Please try again in an hour.' : /^ off/.test(m) ? 'There are no passwords here: this page is not connected to accounts.' : 'The link was not sent. Please try again in a minute.'; };
// The answer is the same with and without an account, so nobody can find out who has one.
function sent(X) {
  X.app.querySelector('.accp').innerHTML = `<div class="card askok" role="status" tabindex="-1"><svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="var(--okbg)"/><path d="M16 23h32v20H16zM16 24l16 12 16-12" fill="none" stroke="var(--ok)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <h2>Look in your inbox</h2><p>If <b>${esc(email)}</b> has an account, an email with a link is on its way. It can take a few minutes. Please look in the spam folder too.</p><p class="mute">The link works once and for about an hour. If you ask again, only the newest link works.</p>
    <div class="row"><a class="cbtn" href="#amc8">Back to sign in</a><button type="button" id="fgagain" disabled>Send it again</button><button type="button" class="linkb" id="fgother">Use another address</button></div><p class="need" role="alert"></p></div>`;
  const b = X.app.querySelector('#fgagain'), err = X.app.querySelector('.need'); let left = 60;
  const wait = () => { left = 60; b.disabled = true; clearInterval(timer); const tick = () => { if (!b.isConnected) return clearInterval(timer); b.textContent = left > 0 ? `Send it again in ${left} s` : 'Send it again'; if (left-- <= 0) { clearInterval(timer); b.disabled = false; } }; tick(); timer = setInterval(tick, 1000); };
  wait(); b.onclick = async () => { b.disabled = true; err.textContent = ''; try { await send(X); wait(); } catch (x) { err.textContent = why(x); b.disabled = false; } };
  X.app.querySelector('#fgother').onclick = () => forgot(X); X.app.querySelector('.askok').focus({preventScroll: true}); scrollTo(0, 0);
}

// After the link in the email, or from My profile.
function choose(X) {
  const mailed = X.mailed;
  X.app.innerHTML = `<div class="askp accp"><div class="pagehead"><div><span class="kicker">${mailed ? `Welcome back, ${esc((X.me.name || '').split(' ')[0])}` : 'My profile'}</span><h2>Choose a new password</h2></div></div>
    <form class="card cin" id="pwf" novalidate><input type="text" autocomplete="username" value="${esc(X.address || '')}" hidden>
      <label>New password (at least 6 characters)<input name="a" type="password" autocomplete="new-password" minlength="6" maxlength="72" required></label><label>The same password again<input name="b" type="password" autocomplete="new-password" maxlength="72" required></label>
      <label class="accs"><input type="checkbox" name="show"> Show the password</label><p class="need" role="alert"></p>
      <div class="row"><button class="pri">Save the new password</button><a class="linkb" href="${mailed ? '#home' : '#profile'}">${mailed ? 'Not now' : 'Back to my profile'}</a></div></form></div>`;
  const f = X.app.querySelector('#pwf'), err = f.querySelector('.need'), {a, b, show} = f.elements;
  show.onchange = () => { a.type = b.type = show.checked ? 'text' : 'password'; }; f.oninput = () => { err.textContent = ''; }; a.focus({preventScroll: true});
  f.onsubmit = async e => {
    e.preventDefault(); const stop = (el, t) => { err.textContent = t; el.focus(); };
    if (a.value.length < 6) return stop(a, 'The password needs at least 6 characters.'); if (a.value !== b.value) return stop(b, 'The two passwords are not the same.');
    const go = f.querySelector('.pri'); go.disabled = true; go.textContent = 'Saving...';
    try { await X.store.setPassword(a.value); X.saved(); if (f.isConnected) { X.app.querySelector('.accp').innerHTML = `<div class="card askok" role="status" tabindex="-1"><svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="var(--okbg)"/><path d="M20 33l8 8 17-18" fill="none" stroke="var(--ok)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><h2>Your new password is saved</h2><p>Use it the next time you sign in. Your other devices have been signed out.</p><div class="row"><a class="cbtn" href="#home">Go to Home</a></div></div>`; X.app.querySelector('.askok').focus({preventScroll: true}); } }
    catch (x) { const m = `${x?.code || ''} ${x?.message || ''}`; console.warn(m); go.disabled = false; go.textContent = 'Save the new password';
      err.textContent = offline(m) ? 'The password was not saved. Check your internet connection and try again.' : /same_password|different from the old/i.test(m) ? 'This is already your password. Choose another one, or go on with this one.' : /weak|at least|pwned/i.test(m) ? 'This password is too easy to guess. Please choose a longer one.' : /session|jwt|expired|reauth/i.test(m) ? 'This link is no longer valid. Sign out, then ask for a new link under "Forgot your password?".' : 'The password was not saved. Please try again in a minute.'; }
  };
}
return {forgot, choose, expired: () => { note = 'This link has expired or was already used. If you have just created your account, try to sign in. For a new password, ask for a new link here.'; }};
})();

// Typeset mathematics. TX.mix() renders text with LaTeX between $ signs (write \$ for a dollar sign).
// TX.auto() finds plain-text maths such as "3/4 × 2⁵" or "√50" in ordinary sentences and typesets that too.
(function (root) {
  const K = root.katex || (typeof require === 'function' ? require('./katex.js') : null);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const cache = new Map();
  function tex(t, display) {
    if (!K) return esc(t);
    const k = (display ? 'D' : 'I') + t;
    if (!cache.has(k)) cache.set(k, K.renderToString(t, {displayMode: !!display, throwOnError: false, strict: false, output: 'html'}).replace('<span class="katex">', `<span class="katex" role="math" aria-label="${esc(t)}">`));
    return cache.get(k);
  }
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁽⁾ⁿˣʸᵃᵇᵏᵐᵖʳⁱ', SUPT = '0123456789+-()nxyabkmpri', SUB = '₀₁₂₃₄₅₆₇₈₉₊₋ₙₖₐᵢⱼₓ', SUBT = '0123456789+-nkaijx';
  const OPS = {'+': '+', '−': '-', '×': '\\times ', '÷': '\\div ', '·': '\\cdot ', '=': '=', '<': '<', '>': '>', '≤': '\\le ', '≥': '\\ge ', '≈': '\\approx ', '≠': '\\ne ', '≡': '\\equiv ', '/': '/'};
  const SYM = {'π': '\\pi ', 'θ': '\\theta ', 'ℓ': '\\ell ', '½': '\\tfrac12 ', '⅓': '\\tfrac13 ', '¼': '\\tfrac14 ', '¾': '\\tfrac34 ', '⅔': '\\tfrac23 ', '⅘': '\\tfrac45 ', '…': '\\dots ', '⋯': '\\cdots '};
  const one = String.fromCharCode, letter = c => /[A-Za-z]/.test(c || '');
  // Splits a sentence into maths tokens and everything else.
  function tokens(s) {
    const out = []; let i = 0;
    while (i < s.length) {
      const r = s.slice(i), c = [...r][0]; let m;
      if ((m = /^\d+\/\d+(?![\d/])/.exec(r)) && s[i - 1] !== '/') { const [a, b] = m[0].split('/'); out.push({k: 'v', f: 1, t: `\\frac{${a}}{${b}}`, s: m[0]}); }
      else if (m = /^(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?/.exec(r)) out.push({k: 'v', n: 1, t: m[0].replace(/,/g, '{,}'), s: m[0]});
      else if ((m = /^(ab|xy|ac|bc|rs)(?![A-Za-z])/.exec(r)) && !letter(s[i - 1])) out.push({k: 'v', l: 1, t: m[0], s: m[0]});
      else if (letter(c) && !letter(s[i - 1]) && !letter(s[i + 1]) && s[i + 1] !== "'" && s[i + 1] !== '’' && s[i - 1] !== '-' && s[i + 1] !== '-') { m = [c]; out.push({k: 'v', l: 1, t: c, s: c}); }
      else if (m = new RegExp(`^[${SUP}]+`).exec(r)) out.push({k: 'x', t: `^{${[...m[0]].map(q => SUPT[[...SUP].indexOf(q)]).join('')}}`, s: m[0]});
      else if (m = new RegExp(`^[${SUB}]+`).exec(r)) out.push({k: 'x', t: `_{${[...m[0]].map(q => SUBT[[...SUB].indexOf(q)]).join('')}}`, s: m[0]});
      else if (c === '√') { m = /^√\(([^()]*)\)/.exec(r) || /^√(\d+|[a-z]|π)/.exec(r); if (m) out.push({k: 'v', f: 1, t: `\\sqrt{${inner(m[1])}}`, s: m[0]}); else { m = [c]; out.push({k: 'o', s: c}); } }
      else if (SYM[c]) { m = [c]; out.push({k: 'v', y: 1, t: SYM[c], s: c}); }
      else if (OPS[c]) { m = [c]; out.push({k: 'op', t: OPS[c], s: c}); }
      else if (c === '(' || c === '[') { m = [c]; out.push({k: '(', t: c, s: c}); }
      else if (c === ')' || c === ']') { m = [c]; out.push({k: ')', t: c, s: c}); }
      else if (c === '!' && out.at(-1)?.k === 'v' && s[i - 1] !== ' ') { m = [c]; out.push({k: 'x', w: 1, t: '!', s: c}); }
      else if (c === '%' && out.at(-1)?.k === 'v') { m = [c]; out.push({k: 'x', w: 1, t: '\\%', s: c}); }
      else if (c === '°') { m = [c]; out.push({k: 'x', w: 1, t: '^\\circ ', s: c}); }
      else if (m = /^ +/.exec(r)) out.push({k: ' ', s: m[0]});
      else { m = /^[A-Za-z]+/.exec(r) || [c]; out.push({k: 'o', s: m[0]}); }
      i += m[0].length;
    }
    return out;
  }
  const inner = s => tokens(s).map(t => t.t ?? (t.k === ' ' ? ' ' : t.s)).join('');
  const auto = (s, big) => scan(s, t => tex(big ? t.replace(/\\frac/g, '\\dfrac') : t), esc, !K);
  // The same sentence as LaTeX source, for the editor in Admin.
  const toLatex = s => scan(s, t => `$${t.trim().replace(/ +/g, ' ')}$`, t => t.replace(/\$/g, '\\$'));
  function scan(s, tex, esc, off) {
    s = String(s ?? '');
    if (off || !/[√⁰-⁹¹²³ⁿˣʸᵃᵇ₀-₉ₙ×÷−=·≤≥≈½⅓¼¾]|\d\/\d/.test(s)) return esc(s);
    const T = tokens(s); let out = '', i = 0;
    while (i < T.length) {
      // Grow the longest run "operand (operator operand)*". Spaces count only around operators.
      let j = i, last = -1, depth = 0, want = true, bal = true;
      for (; j < T.length; j++) {
        const t = T[j];
        if (t.k === 'o') break;
        if (t.k === ' ') { const p = T[j - 1], n = T[j + 1]; if (!(p && n && (p.k === 'op' || n.k === 'op')) || j === i) break; continue; }
        if (t.k === 'op') { if (want && !(t.s === '−' && T[j + 1] && T[j + 1].k !== ' ')) break; want = true; continue; }
        if (t.k === '(') { depth++; want = true; continue; }
        if (t.k === ')') { if (!depth || want) break; depth--; if (!depth) last = j; continue; }
        if (t.k === 'x') { if (want) break; if (!depth) last = j; continue; }
        want = false; if (!depth) last = j;
      }
      const run = last >= i ? T.slice(i, last + 1) : [];
      const before = T.slice(0, i).reverse().find(t => t.k !== ' '), after = T[last + 1];
      const good = run.length && before?.k !== 'op' && before?.s !== ':' && after?.s !== ':' && before?.s !== '$' && (run.some(t => t.f || (t.k === 'x' && !t.w)) || (run.some(t => t.k === 'op' && t.s !== '/') && run.some(t => t.n || t.l || t.y)) || (run.length > 1 && run.some(t => t.s === 'π' || t.s === '½')));
      if (good) { out += tex(run.map(t => t.k === ' ' ? ' ' : t.t).join('')); i = last + 1; } else { out += esc(T[i].s); i++; }
    }
    return out;
  }
  function mix(s, big) {
    return String(s ?? '').split(/(?<!\\)\$/).map((p, i) => i % 2 ? tex(big ? p.replace(/\\frac/g, '\\dfrac') : p) : esc(p.replace(/\\\$/g, '$'))).join('');
  }
  // Text a teacher types: $..$, $$..$$, \(..\), \[..\], display environments, \textbf, \emph, lists, \\ and blank lines.
  const MATH = /\\\$|\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|(\\begin\{(align\*?|aligned|equation\*?|gather\*?|cases|array|[pbv]?matrix)\}[\s\S]+?\\end\{\5\})|\$((?:\\[\s\S]|[^$\\])+)\$/g;
  function split(s) {
    const bits = [];
    const text = String(s ?? '').replace(/\r\n?/g, '\n').replace(MATH, (m, a, b, c, env, _n, d) => {
      if (m === '\\$') return '\u0003';
      bits.push(a ?? b ?? env ? [(a ?? b ?? env).trim(), true] : [(c ?? d).trim(), false]);
      return `\u0001${bits.length - 1}\u0002`;
    });
    return {text, bits};
  }
  function rich(s, big) {
    const {text, bits} = split(s);
    let h = esc(text.trim());
    for (let i = 0; i < 3; i++) h = h.replace(/\\(textbf|textit|emph|underline|text|textrm)\{([^{}]*)\}/g, (_, k, t) => k === 'textbf' ? `<b>${t}</b>` : k === 'underline' ? `<u>${t}</u>` : k === 'textit' || k === 'emph' ? `<i>${t}</i>` : t);
    let n = 0;
    h = h.replace(/\\begin\{(enumerate|itemize)\}(\[[^\]]*\])?/g, (_, k) => { n = k === 'enumerate' ? 1 : 0; return ''; }).replace(/\\end\{(enumerate|itemize)\}/g, '<br>').replace(/\s*\\item\s*/g, () => n ? `<br>(${n++}) ` : '<br>• ');
    h = h.replace(/\\\\(\[[^\]]*\])?/g, '<br>').replace(/\n\s*\n/g, '<span class="para"></span>').replace(/\\([%&#_{}])/g, '$1').replace(/\\q?quad\b|~/g, '&nbsp;&nbsp;').replace(/``|&#39;&#39;/g, '&quot;').replace(/---/g, '\u2014').replace(/--/g, '\u2013').replace(/\\(noindent|medskip|smallskip|bigskip|newline)\b/g, '');
    return h.replace(/\u0003/g, '$').replace(/\u0001(\d+)\u0002/g, (_, i) => { const [t, dis] = bits[i]; return dis ? `<span class="disp">${tex(t, true)}</span>` : tex(big ? t.replace(/\\frac/g, '\\dfrac') : t); });
  }
  // What is wrong with a piece of typed LaTeX, in plain words. An empty list means it is fine.
  function check(s) {
    const {text, bits} = split(s), out = [];
    if (text.includes('$')) out.push('A dollar sign is missing its partner. Put $ before and after each formula, and write \\$ for money.');
    for (const [t, d] of bits) try { K?.renderToString(t, {displayMode: d, throwOnError: true, strict: false}); } catch (e) { out.push(`This formula has a mistake: ${t.length > 60 ? t.slice(0, 57) + '...' : t}`); }
    const known = /^\\(textbf|textit|emph|underline|text|textrm|begin|end|item|quad|qquad|noindent|medskip|smallskip|bigskip|newline)$/, stray = [...new Set(text.match(/\\[a-zA-Z]+/g) || [])].filter(c => !known.test(c));
    if (stray.length) out.push(`${stray.slice(0, 3).join(', ')} is outside dollar signs. Put $ before and after the formula.`);
    return out;
  }
  // Moves pasted choices such as \textbf{(A)}\ 2\qquad\textbf{(B)}\ 3 out of the question. Returns null when there are none.
  function takeChoices(s) {
    const re = /\\(?:textbf|mathrm|text|mathbf|textrm|bf)\s*\{\s*\(?\s*([A-E])\s*\)?\s*[~ ]*\}\)?|\(([A-E])\)/g, hits = [];
    for (let m; m = re.exec(s);) { const L = m[1] || m[2]; if (L === 'ABCDE'[hits.length]) hits.push({at: m.index, end: re.lastIndex}); else if (L === 'A') hits.splice(0, 9, {at: m.index, end: re.lastIndex}); }
    if (hits.length < 4) return null;
    const count = t => (t.replace(/\\\$/g, '').match(/\$/g) || []).length;
    const choices = hits.map((h, i) => {
      const maths = count(s.slice(0, h.end)) % 2 === 1;
      let t = s.slice(h.end, hits[i + 1]?.at ?? s.length).replace(/\n+/g, ' ');
      const trim = v => { let p; do { p = v; v = v.trim().replace(/^(\\q?quad\b|\\[ ,;:!]|\\hspace\{[^}]*\}|~|\\\\|\\$)/, '').replace(/(\\q?quad|\\[ ,;:!]|\\hspace\{[^}]*\}|~|\\\\)$/, '').replace(/\\$/, '').trim(); } while (v !== p); return v; };
      t = trim(t);
      if (maths) { t = trim(t.replace(/\$\s*$/, '')); if (count(t) % 2) t = trim(t.replace(/\$[^$]*$/, '')); const w = /^\\(?:text|textrm|mathrm)\s*\{([^{}]*)\}$/.exec(t); return w ? w[1].trim() : t && `$${t}$`; }
      if (count(t) % 2) t = trim(t.replace(/\$$/, ''));
      return t;
    });
    let stem = s.slice(0, hits[0].at); if (count(stem) % 2) stem = stem.replace(/\$[^$]*$/, '');
    return {stem: stem.replace(/(\\\\|\\q?quad|\s)+$/, ''), choices};
  }
  // Plain words for places that cannot show typeset maths (pictures, spreadsheets).
  const plain = s => String(s ?? '').replace(/\\\$/g, '$').replace(/(?<!\\)\$/g, '');
  root.TX = {tex, mix, auto, toLatex, plain, rich, check, takeChoices};
  if (typeof module !== 'undefined') module.exports = root.TX;
})(typeof window !== 'undefined' ? window : globalThis);

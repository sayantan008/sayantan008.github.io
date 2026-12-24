// The flowchart solution: the written solution of any problem, drawn as a flowchart.
// Flow.steps(p) cuts the solution into short steps; Flow.html(p, ...) draws them. It works for every problem of the
// site, also for the ones teachers write in Admin, because it needs only the question, the answer and the solution.
(function (root) {
  const MATH = /\\\$|\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\\begin\{(\w+\*?)\}[\s\S]+?\\end\{\1\}|\$(?:\\[\s\S]|[^$\\])+\$/g;
  // Formulas are taken out first (as \u0001n\u0002), so that a full stop or a comma inside a formula never cuts a step.
  function mask(s, tex) {
    // Without LaTeX (the AMC 8 bank) a dollar sign is only money.
    const kept = [], text = String(s ?? '').trim().replace(tex ? MATH : /(?!)/, m => { kept.push(m); return `\u0001${kept.length - 1}\u0002`; });
    return {text: text.replace(/\s*\n\s*/g, ' '), back: t => t.replace(/\u0001(\d+)\u0002/g, (_, i) => kept[i]), kept};
  }
  const isTex = p => !!(p.x || p.r);
  const cap = t => t.replace(/^[a-z]/, c => c.toUpperCase());
  const stop = t => { t = t.trim().replace(/[,;:]$/, ''); return /[.!?)\]”"]$/.test(t) ? t : t + '.'; };
  function sentences(t) {
    const out = [];
    for (const s of t.split(/(?<=[.!?][)”"’]?)(?<!\b(?:e\.g|i\.e|vs|cf|Mr|Mrs|Ms|Dr|St|No)\.)\s+(?=[A-Z0-9(“"‘√π∠△|−-]|\u0001)/)) {
      if (!s.trim()) continue;
      if (out.length && (s[0] === '(' || s.length < 9)) out[out.length - 1] += ' ' + s; else out.push(s.trim());
    }
    return out;
  }
  // One long sentence becomes two or three steps: "A, so B, which gives C."
  function halve(s) {
    const bits = s.split(/(?:,|;)\s+(?=(?:and )?so (?!that\b))|;\s+|,\s+(?=which (?:gives|means|is|leaves|makes)\b)|,\s+(?=giving\b)/);
    const out = [];
    for (const b of bits) { if (out.length && (b.length < 9 || out.at(-1).length < 9)) out[out.length - 1] += ', ' + b; else out.push(b); }
    if (out.length === 1) {
      const m = /^(.{12,}?),\s+(?:and )?(?:then|and) (.{12,})$/.exec(s);
      if (m && !/^(?:Let|Suppose|If|When)\b/.test(s)) return [stop(m[1]), stop(cap('then ' + m[2]))];
    }
    return out.map((b, i) => stop(cap(i ? b.replace(/^and so /, 'so ').replace(/^which (gives|means|is|leaves|makes)/, 'This $1').replace(/^giving/, 'This gives') : b)));
  }
  const isCase = s => /^(If|When|Case)\b/.test(s), isNamed = s => /^[^:.;?!]{2,34}: /.test(s) && !/^(Check|So|Then|Note|Answer)\b/.test(s);
  function steps(p) {
    const {text, back, kept} = mask(p.sol, isTex(p)), raw = sentences(text); let check = '', S = raw;
    const c = S.findIndex((s, i) => i && /^Check\b/.test(s)); if (c > 0 && c === S.length - 1) { check = S[c]; S = S.slice(0, c); }
    const out = [];
    for (let i = 0; i < S.length;) {
      // Cases beside each other: sentences that start with If, When or Case, or with a name such as "Two red:".
      const run = f => { let j = i; while (j < S.length && f(S[j])) j++; return j - i; };
      const n = Math.max(run(isCase), run(isNamed));
      if (n >= 2 && n <= 4) { out.push({cases: S.slice(i, i + n)}); i += n; continue; }
      // "The possible cases are: a; b; c."
      const m = /^([^:]{6,120}):\s+(.+;.+)$/.exec(S[i]), items = m && m[2].split(/;\s+(?:and\s+)?/);
      if (items && items.length <= 6 && items.every(x => x.length < 190)) { out.push({t: m[1].trim() + ':'}, {cases: items.map(x => stop(cap(x)))}); i++; continue; }
      out.push({t: S[i]}); i++;
    }
    const plain = out.filter(x => x.t).length;
    let list = plain + out.length > 5 ? out : out.flatMap(x => x.t ? halve(x.t).map(t => ({t})) : [x]);
    // Long solutions: join the two shortest neighbours until the chart fits.
    while (list.length > 8) {
      let at = -1, best = 1e9;
      for (let i = 0; i + 1 < list.length; i++) if (list[i].t && list[i + 1].t && list[i].t.length + list[i + 1].t.length < best) { best = list[i].t.length + list[i + 1].t.length; at = i; }
      if (at < 0) break; list.splice(at, 2, {t: list[at].t + ' ' + list[at + 1].t});
    }
    const has = t => /[=<>≈≤≥≡]|\\(?:le|ge|approx|equiv|times|div|cdot)\b/.test(back(t));
    list = list.map((x, i) => x.cases ? {name: 'Cases', cases: x.cases.map(back)} : {t: back(x.t),
      name: i === list.length - 1 && list.length > 1 ? 'Finish' : /^(Let|Suppose|Call|Say|Write|Number|Draw|Think|Assume|Name|Mark|Try|Label|Put|Imagine|List|Look)\b/.test(x.t) ? 'Set up' : /^(So|Since|Because|Therefore|Thus|Hence|This means|That means|But|By)\b/.test(x.t) ? 'Reason' : has(x.t) ? 'Work out' : 'Notice'});
    return {list, check: back(check.replace(/^Check(?:ing)?[:,]?\s*/, ''))};
  }
  // What the question asks for: its last question, or for a proof the sentence that says what to prove.
  function goal(p) {
    const {text, back} = mask(p.q, isTex(p)), S = sentences(text);
    let k = p.kind === 'proof' ? S.findIndex(s => /\b(prove|show|find|determine)\b/i.test(s)) : -1;
    if (k < 0) k = S.findLastIndex(s => /\?/.test(s));
    return back(k < 0 ? S.at(-1) || '' : S[k]);
  }
  const down = '<i class="fl-down" aria-hidden="true"></i>';
  // pt typesets text of this problem, ans is the finished answer, hint is an optional opening question.
  function html(p, {pt, ans, hint}) {
    const {list, check} = steps(p), proof = p.kind === 'proof'; if (!p.sol?.trim() || !list.length) return '';
    let n = 0;
    const node = x => { n++; return x.cases ? `<div class="fl-step fl-split"><span class="fl-n">${n}</span><b>Take each case</b></div><div class="fl-cases" style="--n:${x.cases.length}">${x.cases.map(c => `<div class="fl-case">${pt(cap(c))}</div>`).join('')}</div>`
      : `<div class="fl-step"><span class="fl-n">${n}</span><b>${x.name}</b><span>${pt(x.t)}</span></div>`; };
    const ask = proof ? 'Is every step explained?' : check ? 'Does it check?' : p.kind === 'number' ? 'Does it answer the question?' : 'Is it one of the choices?';
    return `<div class="flow"><div class="fl-goal"><b>${proof ? 'To prove' : 'The question'}</b><span>${pt(goal(p))}</span></div>${down}
      ${hint ? `<div class="fl-ask"><b>Ask yourself</b><span>${hint}</span></div>${down}` : ''}
      <div class="fl-loop">${list.map(node).join(down)}${check ? `${down}<div class="fl-step fl-check"><b>Check</b><span>${pt(cap(check))}</span></div>` : ''}${down}
        <div class="fl-dec"><i></i><div class="fl-dia"><svg viewBox="0 0 240 104" preserveAspectRatio="none" aria-hidden="true"><path d="M120 2 238 52 120 102 2 52Z"/></svg><span>${ask}</span></div><i class="fl-no"><em>No</em></i></div>
        <i class="fl-rail" aria-hidden="true"></i></div>
      <i class="fl-down fl-yes"><em>Yes</em></i>
      <div class="fl-end">${proof ? 'Proved' : ans}</div></div>`;
  }
  const box = (p, o, open, main) => { const h = html(p, o); return h ? `<details class="flowbox${main ? ' main' : ''}" ${open ? 'open' : ''}><summary>Another way: flowchart solution</summary>${h}</details>` : ''; };
  root.Flow = {steps, goal, html, box};
  if (typeof module !== 'undefined') module.exports = root.Flow;
})(typeof window !== 'undefined' ? window : globalThis);

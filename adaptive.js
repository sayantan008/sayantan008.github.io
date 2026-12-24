// Adaptive engine and AI prompts. Shared by the browser (window.Adaptive) and the server (require).
(function (root) {
  const LEVELS = {
    1: 'AMC 8 problems #1 to #5 (warm-up: one step, quick arithmetic)',
    2: 'AMC 8 problems #6 to #10 (two steps, routine ideas)',
    3: 'AMC 8 problems #11 to #15 (several steps, one key idea)',
    4: 'AMC 8 problems #16 to #20 (harder: needs a clever idea or careful casework)',
    5: 'AMC 8 problems #21 to #25 (hardest: multi-idea, elegant insight required)'
  };
  // Levels and AI results are kept per section. AMC 8 keeps the plain key it always had.
  const scope = {track: 'amc8'};
  const key = (t, s, k = scope.track) => (k && k !== 'amc8' ? k + ':' : '') + t + '|' + s;

  // Every other section: who it is for, what level 1 and level 5 feel like, and which kinds of answer it uses.
  // kinds: choice5, choice4, number (a whole number is typed) and proof (the student marks their own proof).
  const STYLE = {
    mathcounts: {name: 'MATHCOUNTS', who: 'strong middle school students, no calculator', easy: 'an early Sprint round problem', hard: 'one of the last Sprint or Target round problems', kinds: ['number'], range: 'a whole number from 0 to 100000'},
    kangaroo: {name: 'Math Kangaroo', who: 'students in grades 5 to 8, no calculator', easy: 'a 3-point puzzle', hard: 'a 5-point puzzle', kinds: ['choice5'], note: 'Prefer playful puzzles that need a neat idea instead of long calculation.'},
    ukmt: {name: 'UKMT Mathematical Challenge', who: 'students aged 11 to 18 in the UK, no calculator', easy: 'question 1 to 5 of the Junior Challenge', hard: 'question 21 to 25 of the Senior Challenge', kinds: ['choice5'], note: 'Use British spelling and metric units.'},
    amc10: {name: 'AMC 10', who: 'students in grade 10 and below, no calculator, no trigonometry or logarithms', easy: 'problems 1 to 5', hard: 'problems 21 to 25', kinds: ['choice5']},
    amc12: {name: 'AMC 12', who: 'students in grade 12 and below, no calculator, no calculus', easy: 'problems 1 to 5', hard: 'problems 21 to 25', kinds: ['choice5']},
    cemc: {name: 'CEMC (University of Waterloo) contests, Gauss to Euclid', who: 'students in grades 7 to 12', easy: 'a Part A question', hard: 'a Part C question', kinds: ['choice5', 'choice5', 'number'], range: 'a whole number from 0 to 9999'},
    aime: {name: 'AIME', who: 'students who qualified through the AMC 10 or AMC 12, no calculator', easy: 'problems 1 to 3', hard: 'problems 13 to 15', kinds: ['number'], range: 'a whole number from 0 to 999'},
    usajmo: {name: 'USAJMO', who: 'national olympiad students in grade 10 and below', easy: 'a gentle warm-up proof', hard: 'a full problem 3 or 6', kinds: ['proof']},
    usamo: {name: 'USAMO', who: 'national olympiad students', easy: 'a gentle warm-up proof', hard: 'a full problem 3 or 6', kinds: ['proof']},
    imo: {name: 'International Mathematical Olympiad', who: 'students training for the IMO', easy: 'a gentle warm-up proof', hard: 'a full problem 2 or 5', kinds: ['proof']},
    other: {name: 'national and regional olympiads', who: 'olympiad students of any country', easy: 'a gentle first proof', hard: 'the last problem of a national olympiad', kinds: ['proof']},
    putnam: {name: 'Putnam Competition', who: 'undergraduate students', easy: 'a warm-up before problem A1', hard: 'problem A4 or B4', kinds: ['proof']},
    school: {name: 'school mathematics', who: 'middle and high school students', easy: 'a first homework question', hard: 'the hardest question of a school test', kinds: ['choice5']},
    sat: {name: 'digital SAT Math section', who: 'students in grades 10 to 12, calculator allowed', easy: 'an easy question of the first module', hard: 'the last questions of the harder second module', kinds: ['choice4', 'choice4', 'choice4', 'number'], range: 'a whole number from 0 to 9999'},
    apcalc: {name: 'AP Calculus AB and BC', who: 'high school students, no calculator', easy: 'an easy Section I question', hard: 'the hardest Section I questions', kinds: ['choice4']},
    college: {name: 'college mathematics courses', who: 'undergraduate students', easy: 'a first homework exercise', hard: 'the hardest question of a final exam', kinds: ['choice5']},
    calculus: {name: 'college calculus I, II and III', who: 'first and second year students', easy: 'a first homework exercise', hard: 'the hardest question of a final exam', kinds: ['choice5']},
    linalg: {name: 'college linear algebra', who: 'first and second year students', easy: 'a first homework exercise', hard: 'the hardest question of a final exam', kinds: ['choice5']}
  };
  const okTrack = k => k === 'amc8' || Object.prototype.hasOwnProperty.call(STYLE, k);
  const kindFor = (k, r = Math.random()) => k === 'amc8' ? 'choice5' : STYLE[k].kinds[Math.floor(r * STYLE[k].kinds.length)];
  const nChoices = kind => kind === 'choice4' ? 4 : kind === 'choice5' ? 5 : 0;
  const levelText = (k, l) => k === 'amc8' ? 'like ' + LEVELS[l].split(' (')[0] : ['like ' + STYLE[k].easy, 'a little above the easy ones', 'middle of the range', 'harder than most', 'like ' + STYLE[k].hard][l - 1];

  // The AMC 8 subtopic list. Adaptive mode can target any of these, even before the bank has problems for it.
  // Add a subtopic here to make it available everywhere; bank problems may also introduce new ones.
  const TAXONOMY = {
    'Arithmetic': ['Fractions', 'Decimals', 'Percents', 'Ratios & proportions', 'Order of operations', 'Unit conversion', 'Money & shopping', 'Estimation & mental math', 'Negative numbers'],
    'Number Theory': ['Divisors & factors', 'Primes & factorization', 'Divisibility rules', 'Remainders', 'GCD & LCM', 'Digits & place value', 'Units digits', 'Parity', 'Perfect squares & cubes', 'Number bases'],
    'Algebra': ['Linear equations', 'Systems of equations', 'Word problems', 'Arithmetic sequences', 'Patterns', 'Ages', 'Work & rates', 'Distance, rate & time', 'Exponents', 'Custom operations'],
    'Geometry': ['Area', 'Perimeter', 'Angles', 'Triangles', 'Polygons', 'Pythagorean theorem', 'Circles', 'Volume & 3D solids', 'Surface area', 'Coordinate geometry', 'Similarity & scaling', 'Symmetry & transformations'],
    'Counting & Probability': ['Basic counting', 'Arrangements', 'Combinations', 'Grid paths', 'Inclusion–exclusion', 'Casework', 'Probability', 'Expected value'],
    'Statistics & Logic': ['Mean', 'Median & mode', 'Weighted averages', 'Clocks', 'Calendars', 'Logic puzzles', 'Tables & charts']
  };
  // AMC 8 uses the list above. The other sections use the topics of their own problem bank.
  function allSubs(problems, track = scope.track) {
    const out = [], seen = new Set();
    const push = (topic, sub) => { const k = key(topic, sub); if (!seen.has(k)) { seen.add(k); out.push({topic, sub}); } };
    if (track === 'amc8') for (const [t, subs] of Object.entries(TAXONOMY)) subs.forEach(s => push(t, s));
    for (const p of problems || []) push(p.topic, p.sub);
    return out;
  }

  // Starting level for a subtopic: from the student's level there, else 2.
  const levelOf = (prog, t, s) => (prog.levels && prog.levels[key(t, s)]) || 2;

  // Move the level after a first try: up when right, down when wrong.
  function bump(prog, t, s, right, track = scope.track) {
    prog.levels = prog.levels || {};
    const k = key(t, s, track), l = prog.levels[k] || 2;
    prog.levels[k] = Math.max(1, Math.min(5, l + (right ? 1 : -1)));
    return prog.levels[k];
  }

  // Pick the next subtopic: the weakest one tried (first-try accuracy, bank + AI),
  // and every fourth pick a subtopic the student has not tried yet, so coverage grows.
  // look finds an answered problem by its id. With it, a mistake comes first: the next problem is on the same subtopic
  // until one there is right at the first try, or until five in a row were missed.
  function owed(prog, topic, look) {
    const by = {};
    for (const [id, a] of Object.entries(prog.answers)) {
      const p = look(id); if (!p || (topic && p.topic !== topic)) continue;
      (by[key(p.topic, p.sub)] ??= []).push({topic: p.topic, sub: p.sub, miss: !a.first, at: a.at0 || a.at || 0});
    }
    let best = null;
    for (const l of Object.values(by)) {
      l.sort((a, b) => b.at - a.at);
      const n = l.findIndex(x => !x.miss), run = n < 0 ? l.length : n;
      if (run && run < 5 && (!best || l[0].at > best.at)) best = l[0];
    }
    return best;
  }
  // more = further problems whose subtopics count too; their results are already in prog.ai.
  function pickTarget(prog, problems, topic, sub, look, more = []) {
    if (topic && sub) return {topic, sub, level: levelOf(prog, topic, sub), why: 'the subtopic you chose'};
    const miss = look && owed(prog, topic, look);
    if (miss) return {topic: miss.topic, sub: miss.sub, level: levelOf(prog, miss.topic, miss.sub), why: 'another go at a subtopic you just missed'};
    const subs = {};
    for (const x of allSubs([...problems, ...more])) if (!topic || x.topic === topic) subs[key(x.topic, x.sub)] = {topic: x.topic, sub: x.sub, tried: 0, first: 0};
    for (const p of problems) {
      const k = key(p.topic, p.sub), a = prog.answers[p.id];
      if (subs[k] && a) { subs[k].tried++; if (a.first) subs[k].first++; }
    }
    for (const [k, v] of Object.entries(prog.ai || {})) if (subs[k]) { subs[k].tried += v.n; subs[k].first += v.first; }
    const all = Object.values(subs);
    if (!all.length) return null;
    const fresh = all.filter(s => !s.tried);
    const n = Object.entries(prog.ai || {}).reduce((a, [k, v]) => a + (subs[k] ? v.n : 0), 0);
    let pick, why;
    if (fresh.length && (n % 4 === 3 || fresh.length === all.length)) {
      pick = fresh[Math.floor(Math.random() * fresh.length)];
      why = 'a subtopic you have not tried yet';
    } else {
      // Smoothed accuracy so one lucky answer does not hide a weak area.
      const score = s => (s.first + 1) / (s.tried + 2);
      const tried = all.filter(s => s.tried).sort((a, b) => score(a) - score(b));
      pick = tried[Math.floor(Math.random() * Math.min(2, tried.length))] || fresh[0];
      why = pick.tried ? `one of your weakest areas: ${pick.first} of ${pick.tried} right on the first try` : 'a subtopic you have not tried yet';
    }
    return {topic: pick.topic, sub: pick.sub, level: levelOf(prog, pick.topic, pick.sub), why};
  }

  // The next problem from a ready-made list that this student has not answered: in the target's subtopic, nearest to
  // the level. Problems with the same fam tell the same story with other numbers: after a miss such a twin comes first,
  // after a right answer it waits. wide = also look in the rest of the topic, then everywhere.
  function pickReady(list, prog, t, {last, wide} = {}) {
    const open = list.filter(p => !prog.answers[p.id] && p.id !== last), want = Math.min(3, Math.ceil(t.level * 3 / 5));
    let pool = open.filter(p => p.topic === t.topic && p.sub === t.sub);
    if (!pool.length && wide) pool = open.filter(p => p.topic === t.topic);
    if (!pool.length && wide) pool = open;
    if (!pool.length) return null;
    const twin = {};
    for (const p of list) if (p.fam != null && prog.answers[p.id]) twin[p.fam] = Math.max(twin[p.fam] || 0, prog.answers[p.id].first ? 1 : 2);
    // A problem the teacher wrote comes before a ready-made one of the same difficulty.
    const rank = p => Math.abs(p.diff - want) * 2 + (p.own ? -1 : 0) + (twin[p.fam] === 2 ? -3 : twin[p.fam] === 1 ? 3 : 0) + Math.random();
    return pool.map(p => [rank(p), p]).sort((a, b) => a[0] - b[0])[0][1];
  }

  const LATEX = '- Write every formula, variable and number that is part of a formula in LaTeX between single dollar signs, such as $x^2+1$. Write \\$ for money. Use only commands that KaTeX supports. No Markdown, no display math and no text formatting outside the dollar signs.';
  // The prompt for every section except AMC 8.
  function sectionPrompt({track, topic, sub, level, kind, examples, avoid}) {
    const T = STYLE[track], n = nChoices(kind), show = e => e.kind === 'proof' ? `Proof: ${e.sol}` : e.kind === 'number' ? `Answer: ${e.ans}` : `Choices: ${e.choices.join(' | ')}\n   Answer: ${e.choices[e.ans]}`;
    const reply = kind === 'proof' ? '{"question": "...", "solution": "...", "hint": "..."}' : kind === 'number' ? '{"question": "...", "answer": 0, "solution": "...", "hint": "..."}'
      : `{"question": "...", "choices": [${Array(n).fill('"..."').join(', ')}], "answer_index": 0, "solution": "...", "hint": "..."}`;
    return `You write original mathematics problems for ${T.name}. The students are ${T.who}.

Write ONE new problem${kind === 'proof' ? ' that asks for a proof' : kind === 'number' ? ' whose answer is ' + T.range : ` with ${n} answer choices`}.
Topic: ${topic}
Subtopic: ${sub}
Difficulty: level ${level} of 5. Level 1 is like ${T.easy}. Level 5 is like ${T.hard}.

Style examples from the teacher's bank (match the style and level of thinking, but do NOT reuse their story, numbers or structure):
${examples.map((e, i) => `${i + 1}. ${e.q}\n   ${show(e)}`).join('\n')}
${avoid.length ? `\nThe student has recently seen these, so make something clearly different:\n${avoid.map(a => '- ' + a).join('\n')}\n` : ''}
Rules:
${kind === 'proof' ? '- The statement must be true, precise and complete, and begin or end with a clear request such as "Prove that".\n- The solution is a complete and rigorous proof that a student can follow. Justify every step, and say which known theorems you use.'
  : kind === 'number' ? `- The answer is ${T.range}, and the question makes clear what to type. There is exactly one right answer.\n- The solution is 1 to 6 short sentences a student can follow.`
  : `- Exactly ${n} answer choices and exactly one correct. If the choices are numbers, list them in increasing order.\n- Wrong choices should come from common mistakes. Never write the letters A to E inside a choice.\n- The solution is 1 to 6 short sentences a student can follow.`}
${LATEX}
- The problem must be fully solvable from the words alone. If it needs a figure, describe it precisely in words.${T.note ? '\n- ' + T.note : ''}
- Use original names and contexts. Never copy a real contest, exam or textbook problem.
- The hint is one sentence that helps a student start without giving away the answer.
- Solve your problem yourself before answering and make sure ${kind === 'proof' ? 'the proof has no gap' : 'the answer is right'}.

Reply with JSON only, no other text:
${reply}${n ? `\nanswer_index is 0 for the first choice through ${n - 1} for the last.` : ''}`;
  }

  function writerPrompt({track = 'amc8', topic, sub, level, kind, examples, avoid}) {
    if (track !== 'amc8') return sectionPrompt({track, topic, sub, level, kind, examples, avoid});
    return `You write original problems in the style of the AMC 8 math competition for students aged 11 to 14.

Write ONE new multiple-choice problem.
Topic: ${topic}
Subtopic: ${sub}
Difficulty: like ${LEVELS[level]}.

Style examples from the teacher's bank (match the style and level of thinking, but do NOT reuse their story, numbers or structure):
${examples.map((e, i) => `${i + 1}. ${e.q}\n   Choices: ${e.choices.join(' | ')}\n   Answer: ${e.choices[e.ans]}`).join('\n')}
${avoid.length ? `\nThe student has recently seen these, so make something clearly different:\n${avoid.map(a => '- ' + a).join('\n')}\n` : ''}
Rules:
- Exactly 5 answer choices and exactly one correct. If the choices are numbers, list them in increasing order.
- Wrong choices should come from common mistakes.
- Plain text only. Write math with Unicode (×, ÷, −, ², ³, √, π, ≤, ≥, ½), never LaTeX or Markdown.
- The problem must be fully solvable from the words alone. If it needs a figure, describe it precisely in words.
- Use original names and contexts. Never copy a real AMC problem.
- The solution is 1 to 4 short sentences a student can follow.
- Solve your problem yourself before answering and make sure the marked answer is right.

Reply with JSON only, no other text:
{"question": "...", "choices": ["...", "...", "...", "...", "..."], "answer_index": 0, "solution": "..."}
answer_index is 0 for the first choice through 4 for the fifth.`;
  }

  // The second, independent call. For a proof there is no answer to compare, so it reads the proof as a strict marker.
  function checkerPrompt(p) {
    if (p.kind === 'proof') return `You are a strict olympiad marker. Check this problem and its model proof before a student sees them.

Problem:
${p.question}

Model proof:
${p.solution}

First decide whether the statement is true, precise and complete. Try small and extreme cases. Then read the proof line by line and look for gaps, wrong claims, missing cases and circular reasoning.
Set valid to true only if the statement is correct and clear and the proof is complete and correct as written.

Reply with JSON only, no other text:
{"valid": true, "note": "one short sentence"}`;
    if (p.kind === 'number') return `Solve this mathematics problem carefully and independently.

${p.question}

Also judge whether the problem is valid: clear wording, solvable from the text alone, and exactly one right answer, which is a whole number.

Reply with JSON only, no other text:
{"answer": 0, "valid": true, "note": "one short sentence"}
answer is your own final answer.`;
    const last = p.choices.length - 1;
    return `Solve this multiple-choice math problem carefully and independently. Check each choice.

${p.question}
${p.choices.map((c, i) => `(${'ABCDE'[i]}) ${c}`).join('\n')}

Also judge whether the problem is valid: clear wording, solvable from the text alone, and exactly one choice correct.

Reply with JSON only, no other text:
{"answer_index": 0, "valid": true, "note": "one short sentence"}
answer_index is 0 for (A) through ${last} for (${'ABCDE'[last]}).`;
  }

  const parse = raw => typeof raw === 'string' ? JSON.parse(raw.replace(/^[^{]*/, '').replace(/[^}]*$/, '')) : raw;
  // A model sometimes writes "\frac" in JSON with one backslash, which JSON reads as a control character. Put it back.
  const mend = v => String(v).replace(/\f/g, '\\f').replace(/\x08/g, '\\b').replace(/\t(?=[a-zA-Z])/g, '\\t').replace(/\r(?=[a-zA-Z])/g, '\\r')
    .replace(/\$[^$]*\$/g, m => m.replace(/\n(?=(?:eq?|u|mid|abla|ot|leq|geq|exists|i)(?![a-z]))/g, '\\n')).trim();
  // Every formula must typeset. katex is the library itself (browser: window.katex, server: require('./katex.js')).
  function badMath(text, katex) {
    const parts = String(text).split(/(?<!\\)\$/);
    if (parts.length % 2 === 0) return true;
    return parts.some((t, i) => {
      if (i % 2 === 0) return /\\[a-zA-Z]/.test(t);
      if (!t.trim()) return true;
      if (!katex) return false;
      try { katex.renderToString(t, {throwOnError: true, strict: false}); return false; } catch { return true; }
    });
  }
  // Validate model JSON into an app problem, or throw.
  function toProblem(raw, target, katex) {
    const o = parse(raw), bad = () => { throw new Error('The AI reply was not a usable problem.'); };
    const track = target.track || 'amc8', kind = target.kind || 'choice5', n = nChoices(kind);
    if (!o || typeof o.question !== 'string' || !o.question.trim() || typeof o.solution !== 'string' || !o.solution.trim()) bad();
    const p = {topic: target.topic, sub: target.sub, diff: Math.min(3, Math.ceil(target.level * 3 / 5)), level: target.level, track};
    const text = track === 'amc8' ? v => String(v).trim() : mend;
    Object.assign(p, {q: text(o.question), sol: text(o.solution), choices: []});
    if (typeof o.hint === 'string' && o.hint.trim()) p.hint = text(o.hint);
    if (n) {
      if (!Array.isArray(o.choices) || o.choices.length !== n || !o.choices.every(c => typeof c === 'string' || typeof c === 'number') ||
        !Number.isInteger(o.answer_index) || o.answer_index < 0 || o.answer_index >= n) bad();
      p.choices = o.choices.map(text); p.ans = o.answer_index;
      if (new Set(p.choices).size !== n || p.choices.some(c => !c)) bad();
    } else {
      p.kind = kind;
      if (kind === 'number') { p.ans = o.answer; const max = track === 'aime' ? 999 : track === 'mathcounts' ? 100000 : 9999; if (!Number.isInteger(p.ans) || p.ans < 0 || p.ans > max) bad(); } else p.ans = '';
    }
    if (track !== 'amc8') { p.x = 1; if ([p.q, p.sol, p.hint || '', ...p.choices].some(t => badMath(t, katex))) throw new Error('A formula in the AI reply could not be typeset.'); }
    return p;
  }
  const checkInput = p => ({question: p.q, choices: p.choices, kind: p.kind, solution: p.sol});
  // Did the second call agree with the writer?
  function agrees(p, raw) {
    const o = parse(raw); if (!o || o.valid !== true) return false;
    return p.kind === 'proof' ? true : p.kind === 'number' ? Number(o.answer) === p.ans : Number(o.answer_index) === p.ans;
  }
  // JSON shapes for structured outputs.
  const obj = props => ({type: 'object', properties: props, required: Object.keys(props), additionalProperties: false});
  const STR = {type: 'string'}, INT = {type: 'integer'}, BOOL = {type: 'boolean'}, NUM = {type: 'number'};
  function schemas(track, kind) {
    const hint = track === 'amc8' ? {} : {hint: STR};
    if (kind === 'proof') return {writer: obj({question: STR, solution: STR, ...hint}), checker: obj({valid: BOOL, note: STR})};
    if (kind === 'number') return {writer: obj({question: STR, answer: INT, solution: STR, ...hint}), checker: obj({answer: NUM, valid: BOOL, note: STR})};
    return {writer: obj({question: STR, choices: {type: 'array', items: STR}, answer_index: INT, solution: STR, ...hint}), checker: obj({answer_index: INT, valid: BOOL, note: STR})};
  }

  // Pick up to 3 bank problems from the subtopic (else topic) closest to the target level as style examples.
  function examplesFor(problems, t) {
    const want = Math.min(3, Math.ceil(t.level * 3 / 5));
    // Only problems that can be read without their drawing, and of the same kind of answer when there are any.
    const plain = problems.filter(p => !p.fig && !p.cfig && !p.img), kind = !t.kind || nChoices(t.kind) ? undefined : t.kind;
    if (plain.some(p => p.kind === kind)) problems = plain.filter(p => p.kind === kind); else if (plain.length) problems = plain;
    let pool = problems.filter(p => p.topic === t.topic && p.sub === t.sub);
    if (pool.length < 2) pool = pool.concat(problems.filter(p => p.topic === t.topic && p.sub !== t.sub));
    if (!pool.length) pool = problems;
    const rank = p => (p.sub === t.sub ? 0 : 10) + Math.abs(p.diff - want);
    return pool.slice().sort((a, b) => rank(a) - rank(b)).slice(0, 3);
  }

  const api = {LEVELS, TAXONOMY, STYLE, scope, okTrack, kindFor, levelText, allSubs, key, levelOf, bump, pickTarget, pickReady, writerPrompt, checkerPrompt, checkInput, toProblem, agrees, schemas, examplesFor};
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Adaptive = api;
})(typeof window !== 'undefined' ? window : globalThis);

// Turns a whiteboard into a PDF file: one page for each board page, drawn as sharp lines, not as a picture. Images that were added are kept as images.
// Used in the browser (Download PDF, Post to the classroom) and on the server (api/boards.js, the saved copy by email).
//   boardPDF({title, note, pages, strokes: [{page, d}]}, deflate)  gives the bytes; deflate compresses bytes to zlib format
(root => {
const W = 1600, H = 1000, K = 842 / W, FOOT = 26;
const INK = [[.07, .08, .2], [.11, .17, .85], [.83, .15, .1], [.03, .48, .27], [.93, .47, 0], [.49, .16, .71]];
// Greek letters and maths signs are in the Symbol font that every PDF reader has.
const SYM = {}; 'αa βb χc δd εe φf γg ηh ιi κk λl μm νn πp θq ρr σs τt υu ωw ξx ψy ζz ΔD ΦF ΓG ΛL ΠP ΘQ ΣS ΩW ΞX ΨY'.split(' ').forEach(p => { SYM[p[0]] = p.charCodeAt(1); });
Object.assign(SYM, {'≤': 163, '∞': 165, '≥': 179, '∝': 181, '≠': 185, '≡': 186, '≈': 187, '√': 214, '∫': 242, '∈': 206, '∪': 200, '∩': 199, '∅': 198, '→': 174, '←': 172, '⇒': 222, '⇔': 219, '∠': 208, '⊂': 204, '∂': 182, '−': 45, '∴': 92, '⊥': 94, '∼': 126});
const WIN = {'€': 128, '‚': 130, '„': 132, '…': 133, '‘': 145, '’': 146, '“': 147, '”': 148, '•': 149, '–': 150, '—': 151, '™': 153};
const n2 = v => String(Math.round(v * 100) / 100);
const oct = c => '\\' + c.toString(8).padStart(3, '0');
// Text in runs of the two fonts. Letters that neither font has (Hindi or Bengali, for example) become "?".
function runs(s) {
  const out = []; for (const ch of String(s)) { const c = ch.codePointAt(0), sym = SYM[ch], code = sym ?? WIN[ch] ?? (c < 256 && c > 31 ? c : 63), f = sym !== undefined ? 'F2' : 'F1'; if (out.at(-1)?.[0] !== f) out.push([f, '']); out.at(-1)[1] += oct(code); }
  return out;
}
const text = (x, y, size, s) => `BT ${n2(x)} ${n2(y)} Td ${runs(s).map(([f, t]) => `/${f} ${n2(size)} Tf (${t}) Tj`).join(' ')} ET\n`;
// The bytes, size and colors of a JPEG picture ("data:image/jpeg;base64,..."), or null.
function jpeg(v) {
  const m = /^data:image\/jpeg;base64,([\w+/=]+)$/.exec(v || ''); if (!m) return null; let u; try { u = Uint8Array.from(atob(m[1]), c => c.charCodeAt(0)); } catch { return null; }
  for (let i = 2; i + 9 < u.length && u[i] === 255;) { const t = u[i + 1], n = u[i + 2] * 256 + u[i + 3]; if (t >= 192 && t <= 207 && ![196, 200, 204].includes(t)) return {u, h: u[i + 5] * 256 + u[i + 6], w: u[i + 7] * 256 + u[i + 8], c: u[i + 9]}; i += 2 + n; } return null;
}
function draw(d) {
  const X = v => n2(v * K), Y = v => n2((H - v) * K + FOOT), p = d.p || [], c = (INK[d.c] || INK[0]).join(' '), w = d.w || 4; let o = `${c} RG ${c} rg `;
  if (d.t === 'i') return d.im ? `q ${n2((p[2] - p[0]) * K)} 0 0 ${n2((p[3] - p[1]) * K)} ${X(p[0])} ${Y(p[3])} cm /${d.im} Do Q\n` : '';
  if (d.t === 'x') return o + String(d.v).split('\n').map((l, i) => text(p[0] * K, (H - p[1] - d.s * (i * 1.25 + .8)) * K + FOOT, d.s * K, l)).join('');
  if (d.t === 'l') return o + `${n2(w * K)} w ${X(p[0])} ${Y(p[1])} m ${X(p[2])} ${Y(p[3])} l S\n`;
  if (d.t === 'r') return o + `${n2(w * K)} w ${X(Math.min(p[0], p[2]))} ${Y(Math.max(p[1], p[3]))} ${n2(Math.abs(p[2] - p[0]) * K)} ${n2(Math.abs(p[3] - p[1]) * K)} re S\n`;
  if (d.t === 'e') { const cx = (p[0] + p[2]) / 2, cy = (p[1] + p[3]) / 2, a = Math.abs(p[2] - p[0]) / 2, b = Math.abs(p[3] - p[1]) / 2, k = .5523, P = (x, y) => X(cx + a * x) + ' ' + Y(cy + b * y); return o + `${n2(w * K)} w ${P(1, 0)} m ${P(1, k)} ${P(k, 1)} ${P(0, 1)} c ${P(-k, 1)} ${P(-1, k)} ${P(-1, 0)} c ${P(-1, -k)} ${P(-k, -1)} ${P(0, -1)} c ${P(k, -1)} ${P(1, -k)} ${P(1, 0)} c S\n`; }
  if (d.t === 'h') { o += `/G1 gs ${n2(w * K)} w ${X(p[0])} ${Y(p[1])} m `; if (p.length < 6) o += `${X(p[0] + .1)} ${Y(p[1])} l `; for (let i = 3; i < p.length; i += 3) o += `${X(p[i])} ${Y(p[i + 1])} l `; return o + 'S /G0 gs\n'; }
  // pen: short curves through the middles of the points, as thick as the pressure says
  const wd = i => w * (.45 + 1.1 * p[i + 2]); let lw = '';
  const width = v => { const s = n2(Math.max(.5, v) * K); if (s === lw) return ''; lw = s; return s + ' w '; };
  if (p.length < 6) return o + width(wd(0)) + `${X(p[0])} ${Y(p[1])} m ${X(p[0] + .1)} ${Y(p[1])} l S\n`;
  for (let i = 3; i < p.length; i += 3) {
    const ax = p[i - 3], ay = p[i - 2], bx = (ax + p[i]) / 2, by = (ay + p[i + 1]) / 2; o += width((wd(i - 3) + wd(i)) / 2);
    if (i === 3) o += `${X(ax)} ${Y(ay)} m ${X(bx)} ${Y(by)} l S\n`;
    else { const sx = (p[i - 6] + ax) / 2, sy = (p[i - 5] + ay) / 2; o += `${X(sx)} ${Y(sy)} m ${X(sx + (ax - sx) * 2 / 3)} ${Y(sy + (ay - sy) * 2 / 3)} ${X(bx + (ax - bx) * 2 / 3)} ${Y(by + (ay - by) * 2 / 3)} ${X(bx)} ${Y(by)} c S\n`; }
  }
  const e = p.length - 3; return o + `${X((p[e - 3] + p[e]) / 2)} ${Y((p[e - 2] + p[e + 1]) / 2)} m ${X(p[e])} ${Y(p[e + 1])} l S\n`;
}
async function boardPDF(b, deflate) {
  const enc = s => Uint8Array.from(s, c => c.charCodeAt(0) & 255), parts = [], at = [0]; let len = 0;
  const put = v => { const u = typeof v === 'string' ? enc(v) : v; parts.push(u); len += u.length; };
  const obj = (n, head, body) => { at[n] = len; put(`${n} 0 obj\n`); if (body) { put(`<<${head}/Length ${body.length}>>\nstream\n`); put(body); put('\nendstream\nendobj\n'); } else put(head + '\nendobj\n'); };
  // Pages after the last used one are left out.
  const last = Math.max(1, ...b.strokes.map(s => s.page)), first = 6, name = [b.title, b.note].filter(Boolean).join('  ·  ').slice(0, 130);
  put('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n');
  obj(1, '<</Type/Catalog/Pages 2 0 R>>'); obj(2, `<</Type/Pages/Count ${last}/Kids[${Array.from({length: last}, (_, i) => first + i * 2 + ' 0 R').join(' ')}]>>`);
  obj(3, '<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>'); obj(4, '<</Type/Font/Subtype/Type1/BaseFont/Symbol>>'); obj(5, '<</G0<</CA 1/ca 1>>/G1<</CA .35/ca .35>>>>');
  const pics = new Map(); for (const s of b.strokes) if (s.d.t === 'i' && !pics.has(s.d.v)) { const j = jpeg(s.d.v); if (j) { j.n = first + last * 2 + pics.size; pics.set(s.d.v, j); } }
  for (let i = 0; i < last; i++) {
    const n = first + i * 2, list = b.strokes.filter(s => s.page === i + 1).map(s => s.d.t === 'i' ? {...s.d, im: pics.has(s.d.v) && 'I' + pics.get(s.d.v).n} : s.d).sort((x, y) => (x.z || 0) - (y.z || 0)), im = [...new Set(list.map(d => d.im).filter(Boolean))];
    const src = enc('1 J 1 j\n' + list.map(draw).join('') + `.82 .84 .9 RG .6 w 24 ${FOOT} m 818 ${FOOT} l S .35 .37 .47 rg ` + text(24, 9, 9, name) + text(760, 9, 9, `Page ${i + 1} of ${last}`)), z = deflate ? await deflate(src) : null;
    obj(n, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 842 ${n2(H * K + FOOT)}]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>/ExtGState 5 0 R${im.length ? `/XObject<<${im.map(k => `/${k} ${k.slice(1)} 0 R`).join('')}>>` : ''}>>/Contents ${n + 1} 0 R>>`);
    obj(n + 1, z ? '/Filter/FlateDecode' : '', z || src);
  }
  for (const j of pics.values()) obj(j.n, `/Type/XObject/Subtype/Image/Width ${j.w}/Height ${j.h}/ColorSpace/${j.c === 1 ? 'DeviceGray' : 'DeviceRGB'}/BitsPerComponent 8/Filter/DCTDecode`, j.u);
  const x = len, total = at.length; put(`xref\n0 ${total}\n0000000000 65535 f \n${at.slice(1).map(v => String(v).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size ${total}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
  const out = new Uint8Array(len); let o = 0; for (const u of parts) { out.set(u, o); o += u.length; } return out;
}
if (typeof module !== 'undefined') module.exports = boardPDF; else root.boardPDF = boardPDF;
})(typeof window === 'undefined' ? globalThis : window);

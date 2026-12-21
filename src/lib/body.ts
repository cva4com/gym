// Hình người giải phẫu dạng vector (nam/nữ, trước/sau), tô cơ chính/phụ. Dùng cho AC-31.
export type Muscle = 'chest' | 'back' | 'shoulders' | 'triceps' | 'biceps' | 'forearms' | 'abs' | 'glutes' | 'quads' | 'hamstrings' | 'calves' | 'traps';
export type View = 'front' | 'back';
export type Sex = 'm' | 'f';

const SIL = 'M93 48 L92 64 C86 70 78 74 70 76 C58 78 48 88 46 104 C44 120 43 138 42 150 C38 168 36 192 39 208 C36 220 38 232 46 236 C50 230 51 220 50 208 C54 190 57 168 57 150 C60 132 63 116 68 106 C68 124 70 150 74 184 C70 206 68 226 68 244 C66 272 70 306 78 340 C74 362 74 390 80 416 C76 426 76 436 80 438 L94 438 C96 430 94 422 92 414 C94 392 94 364 95 340 C98 306 99 276 100 252 Z';
const FRONT: [string, string][] = [
  ['traps', 'M93 64 C86 70 78 74 72 77 C80 80 88 80 97 70 Z'],
  ['shoulders', 'M72 77 C58 78 48 88 46 104 C49 112 56 113 60 107 C64 96 70 88 78 84 Z'],
  ['chest', 'M99 84 C90 79 78 80 70 88 C65 98 67 110 74 117 C84 123 94 122 99 118 Z'],
  ['biceps', 'M61 107 C52 111 47 122 47 138 C48 146 52 150 56 148 C61 140 64 124 65 110 Z'],
  ['forearms', 'M43 152 C39 166 38 186 40 204 L49 206 C53 190 57 170 57 152 C52 156 47 156 43 152 Z'],
  ['abs:obliques', 'M71 119 C78 125 84 128 86 133 L86 206 C80 202 74 192 72 182 C71 160 70 140 71 119 Z'],
  ['abs', 'M88 126 C92 124 97 124 99 125 L99 144 L88 145 Z M88 148 L99 147 L99 168 L88 168 Z M88 171 L99 171 L99 192 L88 191 Z M88 194 L99 195 L99 228 C94 224 90 214 88 204 Z'],
  ['quads', 'M70 238 C66 264 68 300 78 332 C84 338 92 338 96 330 C100 300 100 268 98 250 C88 252 78 246 70 238 Z'],
  ['quads:vm', 'M86 306 C93 302 99 312 96 330 C92 337 86 334 86 306 Z'],
  ['calves', 'M76 362 C72 378 74 400 80 414 L86 414 C88 396 88 376 86 362 Z'],
  ['calves:in', 'M88 364 C94 372 95 392 92 410 L88 410 C90 392 90 376 88 364 Z'],
];
const BACK: [string, string][] = [
  ['traps', 'M100 50 C98 62 90 70 72 77 C82 88 92 104 100 142 Z'],
  ['shoulders', 'M72 77 C58 78 48 88 46 104 C49 112 56 113 60 107 C64 98 68 90 74 86 Z'],
  ['back', 'M70 104 C78 108 90 124 99 150 L99 198 C90 192 80 178 74 162 C70 142 68 122 70 104 Z'],
  ['back:infra', 'M75 90 C82 90 88 98 88 108 C82 110 76 104 75 90 Z'],
  ['back:lower', 'M92 150 C96 160 99 180 99 222 L92 224 C90 200 90 170 92 150 Z'],
  ['triceps', 'M61 107 C52 111 47 122 47 138 C48 146 52 150 56 148 C61 140 64 124 65 110 Z'],
  ['forearms', 'M43 152 C39 166 38 186 40 204 L49 206 C53 190 57 170 57 152 C52 156 47 156 43 152 Z'],
  ['hamstrings', 'M72 272 C68 292 72 316 78 336 C84 340 92 340 96 334 C100 312 100 290 98 274 C90 276 80 276 72 272 Z'],
  ['calves', 'M76 356 C70 372 72 390 80 402 C85 396 86 380 86 358 Z'],
  ['calves:in', 'M88 358 C94 368 95 386 90 398 C86 392 86 376 88 358 Z'],
];
const GLUTE = 'M99 220 C86 218 71 226 69 242 C69 258 82 270 99 268 Z';

function warp(d: string, su: number, sl: number): string {
  const toks = d.match(/[MLCZ]|-?\d+\.?\d*/g) ?? [];
  const f = (y: number) => (y <= 196 ? su : y >= 246 ? sl : su + (sl - su) * ((y - 196) / 50));
  const out: string[] = [];
  for (let i = 0; i < toks.length; ) {
    const tk = toks[i];
    if ('MLCZ'.includes(tk)) { out.push(tk); i++; continue; }
    const x = +toks[i], y = +toks[i + 1];
    out.push(`${(100 + (x - 100) * f(y)).toFixed(1)} ${y}`); i += 2;
  }
  return out.join(' ');
}

let uid = 0;
/** Trả về chuỗi SVG. `primary` tô đỏ, `secondary` tô cam nhạt. */
export function bodySvg(view: View, sex: Sex, primary: string[] = [], secondary: string[] = [], label = ''): string {
  const u = `bd${++uid}`;
  const [su, sl] = sex === 'm' ? [1, 1] : [0.88, 1.07];
  const W = (d: string) => warp(d, su, sl);
  const fill = (key: string) => {
    const g = key.split(':')[0];
    if (primary.includes(g)) return `url(#${u}h)`;
    if (secondary.includes(g)) return `url(#${u}s)`;
    return `url(#${u}m)`;
  };
  const parts = view === 'front' ? FRONT : BACK;
  let half = `<path d="${W(SIL)}" fill="url(#${u}k)"/>`;
  for (const [k, d] of parts) half += `<path d="${W(d)}" fill="${fill(k)}"/>`;
  if (view === 'front') half += `<path d="${W('M72 122 L78 126 M71 130 L78 134 M71 138 L78 142')}" fill="none"/>`;
  else half += `<path d="${W('M85 276 C86 296 86 318 85 338')}" fill="none"/>`;
  const hw = 31 * sl;
  const y0 = sex === 'm' ? 226 : 224, y1 = sex === 'm' ? 266 : 262, y2 = sex === 'm' ? 262 : 256, y3 = sex === 'm' ? 272 : 268;
  const L = (n: number) => (100 - hw + n).toFixed(1), R = (n: number) => (100 + hw + n).toFixed(1);
  const cloth = `M${L(0)} ${y0} C${L(-1)} ${y0 + 18} ${L(-2)} ${y1 - 10} ${L(-2)} ${y1} C${L(8)} ${y3} 94 ${y3} 99 ${y2} L101 ${y2} C106 ${y3} ${R(-8)} ${y3} ${R(2)} ${y1} C${R(2)} ${y1 - 10} ${R(1)} ${y0 + 18} ${R(0)} ${y0} C116 ${y0 + 4} 84 ${y0 + 4} ${L(0)} ${y0} Z`;
  let clothes = `<path d="${cloth}" fill="#2d2f36"/>`;
  if (view === 'back') {
    const g = primary.includes('glutes') ? `url(#${u}h)` : secondary.includes('glutes') ? `url(#${u}s)` : '';
    if (g) clothes += `<g opacity=".92"><path d="${W(GLUTE)}" fill="${g}"/><path d="${W(GLUTE)}" fill="${g}" transform="translate(200 0) scale(-1 1)"/></g>`;
    clothes += '<path d="M100 232 L100 262" stroke="#1d1f24" fill="none"/>';
  }
  if (sex === 'f') {
    if (view === 'front') {
      const op = primary.includes('chest') || secondary.includes('chest') ? '.45' : '1';
      clothes += `<path opacity="${op}" d="M70 92 C76 84 94 84 100 94 C106 84 124 84 130 92 C132 104 130 116 128 124 C116 130 106 128 100 122 C94 128 84 130 72 124 C70 116 68 104 70 92 Z" fill="#2d2f36"/>`;
    } else {
      clothes += '<path d="M70 98 L130 98 L129 120 L71 120 Z M86 76 L84 98 M114 76 L116 98" fill="#2d2f36" stroke="#2d2f36" stroke-width="3"/>';
    }
  }
  let head = `<ellipse cx="100" cy="32" rx="${sex === 'f' ? 14 : 15}" ry="18" fill="url(#${u}k)"/>`;
  if (view === 'front') head += '<path d="M93 32 q3 -2 5 0 M102 32 q3 -2 5 0 M97 42 q3 1.5 6 0" fill="none" stroke-width=".8"/>';
  let hair = sex === 'm'
    ? '<path d="M85 28 C84 12 116 12 115 28 C110 19 90 19 85 28 Z" fill="#55565d"/>'
    : '<path d="M85 34 C80 8 120 8 115 34 C113 21 87 21 85 34 Z" fill="#4b3a32"/>' +
      (view === 'front'
        ? '<path d="M113 18 C124 22 126 44 120 56 C119 42 117 30 111 24 Z" fill="#4b3a32"/>'
        : '<path d="M86 30 C86 14 114 14 114 30 C114 40 106 46 103 60 C102 70 98 70 97 60 C94 46 86 40 86 30 Z" fill="#4b3a32"/>');
  const defs = `<defs><linearGradient id="${u}k" x1="0" x2="1"><stop offset="0" stop-color="#eeeff2"/><stop offset=".6" stop-color="#d4d5da"/><stop offset="1" stop-color="#b3b5bc"/></linearGradient>` +
    `<radialGradient id="${u}m" cx=".38" cy=".35" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#dcdde2"/><stop offset="1" stop-color="#9fa1a9"/></radialGradient>` +
    `<radialGradient id="${u}h" cx=".38" cy=".35" r=".8"><stop offset="0" stop-color="#ffab80"/><stop offset=".5" stop-color="#ee5b33"/><stop offset="1" stop-color="#a32612"/></radialGradient>` +
    `<radialGradient id="${u}s" cx=".38" cy=".35" r=".8"><stop offset="0" stop-color="#ffe2cf"/><stop offset=".6" stop-color="#f7ae88"/><stop offset="1" stop-color="#d27b55"/></radialGradient></defs>`;
  const style = `<style>#${u} path,#${u} ellipse{stroke:#7b7d86;stroke-width:.7;stroke-linejoin:round}</style>`;
  const title = label ? `<title>${label}</title>` : '';
  return `<svg id="${u}" class="body-svg" viewBox="28 4 144 440" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${title}${defs}${style}<g><g>${half}</g><g transform="translate(200 0) scale(-1 1)">${half}</g>${clothes}${head}${hair}</g></svg>`;
}
/** Mặt nào nhìn rõ nhóm cơ hơn. */
export const MUSCLE_VIEW: Record<string, View> = {
  chest: 'front', shoulders: 'front', biceps: 'front', forearms: 'front', abs: 'front', quads: 'front',
  back: 'back', triceps: 'back', glutes: 'back', hamstrings: 'back', calves: 'back', traps: 'back',
};

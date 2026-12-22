import { describe, it, expect } from 'vitest';
import { RepCounter, angle, P, type Landmark, type Exercise, RULES } from '../src/lib/repcounter';

/** Tạo bộ 33 điểm khớp sao cho góc tại khớp giữa (2 bên) bằng `deg`. */
function pose(ex: Exercise, degL: number, degR = degL, vis = 0.9): Landmark[] {
  const lm: Landmark[] = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, visibility: vis }));
  for (const [side, deg] of [['l', degL], ['r', degR]] as const) {
    const [a, b, c] = RULES[ex].joints[side];
    const bx = side === 'l' ? 0.4 : 0.6, by = 0.5;
    lm[b] = { x: bx, y: by, visibility: vis };
    lm[a] = { x: bx, y: by - 0.2, visibility: vis };
    const r = (deg * Math.PI) / 180;
    lm[c] = { x: bx + 0.2 * Math.sin(r), y: by - 0.2 * Math.cos(r), visibility: vis };
  }
  return lm;
}
/** Chạy chuỗi góc qua bộ đếm, mỗi khung 33 ms (30 fps). */
function run(ex: Exercise, seq: number[], seqR?: number[], vis = 0.9) {
  const c = new RepCounter(ex);
  seq.forEach((d, i) => c.push(pose(ex, d, seqR ? seqR[i] : d, vis), i * 33));
  return c;
}
/** n lần lặp: từ góc rest → active → rest, mỗi nửa `frames` khung, có nhiễu nhỏ. */
function reps(from: number, to: number, n: number, frames = 15, noise = 3) {
  const out: number[] = [];
  let seed = 1; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5) * 2 * noise;
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < frames; i++) out.push(from + ((to - from) * i) / frames + rnd());
    for (let i = 0; i < frames; i++) out.push(to + ((from - to) * i) / frames + rnd());
  }
  for (let i = 0; i < 10; i++) out.push(from + rnd());
  return out;
}

describe('angle', () => {
  it('tính đúng góc vuông và góc bẹt', () => {
    expect(angle({ x: 0, y: 1 }, { x: 0, y: 0 }, { x: 1, y: 0 })).toBeCloseTo(90);
    expect(angle({ x: -1, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 0 })).toBeCloseTo(180);
  });
});

describe('đếm rep — sai số ≤ 1/20 (AC-22)', () => {
  const cases: [Exercise, number, number][] = [
    ['squat', 170, 80], ['push-up', 165, 75], ['crunch', 140, 95], ['pull-up', 165, 60], ['jumping-jack', 20, 165], ['dumbbell-curl', 160, 35],
  ];
  for (const [ex, from, to] of cases) {
    it(`${ex}: 20 lần → đếm 19–21`, () => {
      const c = run(ex, reps(from, to, 20));
      expect(c.count).toBeGreaterThanOrEqual(19);
      expect(c.count).toBeLessThanOrEqual(21);
    });
  }
});

describe('chống đếm nhầm', () => {
  it('đứng yên có nhiễu → không đếm', () => {
    const still = Array.from({ length: 900 }, (_, i) => 168 + Math.sin(i) * 6);
    expect(run('squat', still).count).toBe(0);
  });
  it('xuống nửa chừng (không đạt ngưỡng) → không đếm', () => {
    expect(run('squat', reps(170, 125, 10)).count).toBe(0);
  });
  it('độ tin cậy thấp (người khuất khỏi khung) → không đếm', () => {
    expect(run('squat', reps(170, 80, 10), undefined, 0.2).count).toBe(0);
  });
  it('nhiễu nhảy 1 khung → không đếm (cần giữ ≥ 2 khung)', () => {
    const seq = Array.from({ length: 300 }, (_, i) => (i % 50 === 25 ? 70 : 170));
    expect(run('squat', seq).count).toBe(0);
  });
});

describe('cuốn tạ luân phiên', () => {
  it('trái 10 lần rồi phải 10 lần → 10 lần mỗi tay', () => {
    const l = [...reps(160, 35, 10), ...Array(310).fill(160)];
    const r = [...Array(310).fill(160), ...reps(160, 35, 10)];
    const n = Math.max(l.length, r.length);
    const c = run('dumbbell-curl', l.concat(Array(n - l.length).fill(160)), r.concat(Array(n - r.length).fill(160)));
    expect(c.count).toBe(10);
  });
});

describe('sửa số tay', () => {
  it('−1 không làm số âm', () => {
    const c = new RepCounter('squat');
    c.correct(-1);
    expect(c.count).toBe(0);
  });
});

void P;

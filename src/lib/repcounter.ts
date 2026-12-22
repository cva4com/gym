/**
 * Thuật toán đếm rep (T15, AC-22). Module thuần, không phụ thuộc camera hay giao diện, để viết test.
 *
 * Mỗi bài tập đo một "chỉ số" (góc khớp, độ) từ các điểm khớp của MediaPipe Pose (33 điểm).
 * Máy trạng thái có trễ (hysteresis):
 *   rest  --(chỉ số vượt ngưỡng active)-->  active  --(trở lại ngưỡng rest)-->  rest  = 1 lần
 * Chống đếm nhầm: làm mượt bằng trung bình trượt mũ (EMA), bỏ khung có độ tin cậy thấp,
 * bắt buộc giữ trạng thái tối thiểu vài khung, và khoảng cách tối thiểu giữa 2 lần.
 */
export type Landmark = { x: number; y: number; z?: number; visibility?: number };

// Chỉ số điểm khớp của MediaPipe Pose
export const P = {
  nose: 0, lShoulder: 11, rShoulder: 12, lElbow: 13, rElbow: 14, lWrist: 15, rWrist: 16,
  lHip: 23, rHip: 24, lKnee: 25, rKnee: 26, lAnkle: 27, rAnkle: 28,
} as const;

/** Góc ABC (độ) tại điểm B, dùng toạ độ 2D đã chuẩn hoá. */
export function angle(a: Landmark, b: Landmark, c: Landmark): number {
  const v1x = a.x - b.x, v1y = a.y - b.y, v2x = c.x - b.x, v2y = c.y - b.y;
  const dot = v1x * v2x + v1y * v2y;
  const n = Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y);
  if (n === 0) return 180;
  return (Math.acos(Math.max(-1, Math.min(1, dot / n))) * 180) / Math.PI;
}

type Side = 'l' | 'r';
const tri = (s: Side, a: string, b: string, c: string) =>
  [P[`${s}${a}` as keyof typeof P], P[`${s}${b}` as keyof typeof P], P[`${s}${c}` as keyof typeof P]] as const;

export type Exercise = 'squat' | 'push-up' | 'crunch' | 'pull-up' | 'jumping-jack' | 'dumbbell-curl';

export interface ExerciseRule {
  /** Bộ 3 điểm khớp cho mỗi bên (đỉnh góc ở giữa) */
  joints: Record<Side, readonly [number, number, number]>;
  /** Cách gộp 2 bên: 'best' = lấy bên thấy rõ hơn, 'perSide' = đếm riêng từng bên (cuốn tạ luân phiên) */
  combine: 'best' | 'perSide';
  /** 'below': vào trạng thái active khi góc nhỏ hơn ngưỡng (squat, hít đất...); 'above': khi góc lớn hơn (dang tay) */
  direction: 'below' | 'above';
  active: number;
  rest: number;
  /** Khoảng cách tối thiểu giữa 2 lần (ms) */
  minRepMs: number;
  /** Mặt camera nên đặt */
  view: 'side' | 'front';
}

export const RULES: Record<Exercise, ExerciseRule> = {
  squat:          { joints: { l: tri('l', 'Hip', 'Knee', 'Ankle'), r: tri('r', 'Hip', 'Knee', 'Ankle') }, combine: 'best', direction: 'below', active: 105, rest: 155, minRepMs: 600, view: 'side' },
  'push-up':      { joints: { l: tri('l', 'Shoulder', 'Elbow', 'Wrist'), r: tri('r', 'Shoulder', 'Elbow', 'Wrist') }, combine: 'best', direction: 'below', active: 100, rest: 150, minRepMs: 500, view: 'side' },
  crunch:         { joints: { l: tri('l', 'Shoulder', 'Hip', 'Knee'), r: tri('r', 'Shoulder', 'Hip', 'Knee') }, combine: 'best', direction: 'below', active: 105, rest: 125, minRepMs: 500, view: 'side' },
  'pull-up':      { joints: { l: tri('l', 'Shoulder', 'Elbow', 'Wrist'), r: tri('r', 'Shoulder', 'Elbow', 'Wrist') }, combine: 'best', direction: 'below', active: 85, rest: 145, minRepMs: 800, view: 'front' },
  'jumping-jack': { joints: { l: tri('l', 'Hip', 'Shoulder', 'Elbow'), r: tri('r', 'Hip', 'Shoulder', 'Elbow') }, combine: 'best', direction: 'above', active: 130, rest: 50, minRepMs: 350, view: 'front' },
  'dumbbell-curl':{ joints: { l: tri('l', 'Shoulder', 'Elbow', 'Wrist'), r: tri('r', 'Shoulder', 'Elbow', 'Wrist') }, combine: 'perSide', direction: 'below', active: 60, rest: 140, minRepMs: 500, view: 'front' },
};
export const SUPPORTED = Object.keys(RULES) as Exercise[];

export interface CounterOptions { minVisibility?: number; smoothing?: number; minHoldFrames?: number }
export type Feedback = 'ok' | 'not-visible' | 'go-deeper' | 'extend';
export interface FrameResult { count: number; metric: number | null; phase: 'rest' | 'active'; repped: boolean; feedback: Feedback }

class SideMachine {
  phase: 'rest' | 'active' = 'rest';
  ema: number | null = null;
  hold = 0;
  lastRep = -Infinity;
  count = 0;
  minSeen = Infinity; maxSeen = -Infinity;
  constructor(private rule: ExerciseRule, private o: Required<CounterOptions>) {}
  push(raw: number, t: number): boolean {
    this.ema = this.ema == null ? raw : this.ema + this.o.smoothing * (raw - this.ema);
    const m = this.ema;
    const isActive = this.rule.direction === 'below' ? m <= this.rule.active : m >= this.rule.active;
    const isRest = this.rule.direction === 'below' ? m >= this.rule.rest : m <= this.rule.rest;
    this.minSeen = Math.min(this.minSeen, m); this.maxSeen = Math.max(this.maxSeen, m);
    if (this.phase === 'rest' && isActive) {
      if (++this.hold >= this.o.minHoldFrames) { this.phase = 'active'; this.hold = 0; }
    } else if (this.phase === 'active' && isRest) {
      if (++this.hold >= this.o.minHoldFrames) {
        this.phase = 'rest'; this.hold = 0;
        if (t - this.lastRep >= this.rule.minRepMs) { this.count++; this.lastRep = t; this.minSeen = Infinity; this.maxSeen = -Infinity; return true; }
      }
    } else this.hold = 0;
    return false;
  }
}

export class RepCounter {
  readonly rule: ExerciseRule;
  private o: Required<CounterOptions>;
  private sides: Record<Side, SideMachine>;
  private best: SideMachine;
  private adjust = 0;
  constructor(public readonly exercise: Exercise, opts: CounterOptions = {}) {
    this.rule = RULES[exercise];
    this.o = { minVisibility: 0.5, smoothing: 0.5, minHoldFrames: 2, ...opts };
    this.sides = { l: new SideMachine(this.rule, this.o), r: new SideMachine(this.rule, this.o) };
    this.best = new SideMachine(this.rule, this.o);
  }
  get count(): number {
    const base = this.rule.combine === 'perSide' ? Math.max(this.sides.l.count, this.sides.r.count) : this.best.count;
    return Math.max(0, base + this.adjust);
  }
  /** Sửa số tay (nút −1 / +1) */
  correct(delta: number) { this.adjust += delta; }
  private sideMetric(lm: Landmark[], s: Side): { v: number; vis: number } | null {
    const [a, b, c] = this.rule.joints[s];
    const A = lm[a], B = lm[b], C = lm[c];
    if (!A || !B || !C) return null;
    const vis = Math.min(A.visibility ?? 1, B.visibility ?? 1, C.visibility ?? 1);
    return { v: angle(A, B, C), vis };
  }
  /** Đưa vào điểm khớp của 1 khung hình; t = thời gian (ms). */
  push(lm: Landmark[] | null | undefined, t: number): FrameResult {
    const before = this.count;
    if (!lm || lm.length < 29) return { count: before, metric: null, phase: 'rest', repped: false, feedback: 'not-visible' };
    const L = this.sideMetric(lm, 'l'), R = this.sideMetric(lm, 'r');
    const ok = (m: typeof L) => !!m && m.vis >= this.o.minVisibility;
    let metric: number | null = null;
    let machine: SideMachine = this.best;
    if (this.rule.combine === 'perSide') {
      if (ok(L)) this.sides.l.push(L!.v, t);
      if (ok(R)) this.sides.r.push(R!.v, t);
      const pick = ok(L) && ok(R) ? (this.rule.direction === 'below' ? (L!.v < R!.v ? L : R) : (L!.v > R!.v ? L : R)) : ok(L) ? L : ok(R) ? R : null;
      metric = pick ? pick.v : null;
      machine = pick === L ? this.sides.l : this.sides.r;
    } else {
      const pick = ok(L) && ok(R) ? (L!.vis >= R!.vis ? L : R) : ok(L) ? L : ok(R) ? R : null;
      if (pick) { metric = pick.v; this.best.push(pick.v, t); }
    }
    const after = this.count;
    let feedback: Feedback = metric == null ? 'not-visible' : 'ok';
    if (metric != null && machine.phase === 'rest' && machine.minSeen !== Infinity) {
      // Đã có chuyển động nhưng chưa đạt ngưỡng: nhắc xuống sâu hơn / duỗi hết
      const near = this.rule.direction === 'below' ? machine.minSeen < this.rule.rest - 15 && machine.minSeen > this.rule.active : machine.maxSeen > this.rule.rest + 15 && machine.maxSeen < this.rule.active;
      if (near) feedback = 'go-deeper';
    }
    if (metric != null && machine.phase === 'active') feedback = 'extend';
    return { count: after, metric, phase: machine.phase, repped: after > before, feedback };
  }
}

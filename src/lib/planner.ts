// Trình tạo lịch tập theo tuần (T10, AC-16). Module thuần: không đụng DOM, cùng đầu vào luôn cho cùng kết quả.

export type Goal = 'fatloss' | 'muscle' | 'health';
export type Level = 'beginner' | 'intermediate' | 'advanced';
export type Pattern = 'legs' | 'push' | 'pull' | 'core' | 'cardio';
export type Focus = 'full' | 'upper' | 'lower';

export interface PlanExercise {
  id: string; kind?: 'workout' | 'stretch' | 'breath'; places: string[]; equipment: string[]; primary: string[]; level: Level; minutes: number;
  sets: { beginner: string; intermediate: string };
}
export interface PlanInput {
  goal: Goal; place: string;
  /** Dụng cụ người dùng có; tay không luôn được tính. */
  equipment: string[];
  level: Level;
  /** 2–6 buổi mỗi tuần */
  days: number;
  /** Thời lượng tối đa của một buổi, gồm khởi động */
  minutes: number;
  /** Tăng số này để đổi sang bài khác cùng nhóm */
  variant?: number;
}
/** `stretch` = bài cao hơn cấp độ của người dùng một bậc, nên gợi ý biến thể dễ hơn. */
export interface PlanItem { id: string; pattern: Pattern; sets: string; stretch: boolean }
export interface PlanSession { focus: Focus; items: PlanItem[]; rounds: number; minutes: number }
export interface Plan {
  /** 7 phần tử, thứ Hai → Chủ nhật; null = ngày nghỉ */
  week: (PlanSession | null)[];
  rest: number;
  /** Nhóm động tác không có bài phù hợp, để gợi ý thêm dụng cụ hoặc đổi nơi tập */
  missing: Pattern[];
}

export const WARMUP = 3;
const MAX_ITEMS = 8;
const MAX_ROUNDS = 3;
const LEVELS: Level[] = ['beginner', 'intermediate', 'advanced'];
const ORDER: Pattern[] = ['legs', 'push', 'pull', 'core', 'cardio'];
/** Ngày tập trong tuần, xen ngày nghỉ đều nhất có thể (0 = thứ Hai). */
const SCHEDULE: Record<number, number[]> = { 2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 4, 5], 6: [0, 1, 2, 3, 4, 5] };
/** Tỷ trọng số bài của từng nhóm động tác trong tuần. */
const WEIGHT: Record<Goal, Record<Pattern, number>> = {
  fatloss: { legs: 2, push: 1, pull: 1, core: 1, cardio: 2 },
  muscle: { legs: 2, push: 2, pull: 2, core: 1, cardio: 0 },
  health: { legs: 2, push: 1, pull: 1, core: 1, cardio: 1 },
};
export const REST: Record<Goal, number> = { fatloss: 30, muscle: 90, health: 60 };
const FOCUS: Record<Focus, Pattern[]> = { full: ORDER, upper: ['push', 'pull', 'core'], lower: ['legs', 'core', 'cardio'] };

export function patternOf(primary: string[]): Pattern {
  if (primary.includes('cardio')) return 'cardio';
  const m = primary[0];
  if (['quads', 'glutes', 'hamstrings', 'calves'].includes(m)) return 'legs';
  if (['chest', 'shoulders', 'triceps'].includes(m)) return 'push';
  if (['back', 'biceps', 'forearms', 'traps'].includes(m)) return 'pull';
  return 'core';
}

/** Một bài trong lịch: số hiệp và gợi ý biến thể dễ theo cấp độ của người dùng. */
export function planItem(e: PlanExercise, level: Level): PlanItem {
  return {
    id: e.id, pattern: patternOf(e.primary), stretch: LEVELS.indexOf(e.level) > LEVELS.indexOf(level),
    sets: level === 'beginner' ? e.sets.beginner : e.sets.intermediate,
  };
}

export function buildPlan(all: PlanExercise[], input: PlanInput): Plan {
  const days = Math.min(6, Math.max(2, Math.round(input.days)));
  const weight = WEIGHT[input.goal];
  const have = new Set([...input.equipment, 'none']);
  const userLevel = LEVELS.indexOf(input.level);
  const usable = all.filter((e) => (e.kind ?? 'workout') === 'workout' && e.places.includes(input.place) && e.equipment.every((q) => have.has(q)));

  // Bài đúng cấp độ; nhóm nào trống thì lấy bài khó hơn một bậc.
  const pool = new Map<Pattern, PlanExercise[]>();
  for (const p of ORDER) {
    if (!weight[p]) continue;
    const list = usable.filter((e) => patternOf(e.primary) === p);
    const at = (max: number) => list.filter((e) => LEVELS.indexOf(e.level) <= max);
    const chosen = at(userLevel).length ? at(userLevel) : at(userLevel + 1);
    const shift = (input.variant ?? 0) % Math.max(1, chosen.length);
    if (chosen.length) pool.set(p, [...chosen.slice(shift), ...chosen.slice(0, shift)]);
  }
  const missing = ORDER.filter((p) => weight[p] > 0 && !pool.has(p));

  // Từ 4 buổi trở lên chia thân trên / thân dưới để cơ có ngày nghỉ. Thiếu một nửa thì tập toàn thân.
  const split = days >= 4 && pool.has('legs') && (pool.has('push') || pool.has('pull'));
  const patternCount = new Map<Pattern, number>();
  const used = new Map<string, number>();
  const budget = Math.max(0, input.minutes - WARMUP);

  const makeSession = (focus: Focus): PlanSession | null => {
    const picked: PlanExercise[] = [];
    let time = 0;
    while (picked.length < MAX_ITEMS) {
      const options = FOCUS[focus].filter((p) => pool.has(p)).map((p) => ({
        p,
        load: (patternCount.get(p) ?? 0) / weight[p],
        ex: pool.get(p)!.filter((e) => !picked.includes(e) && time + e.minutes <= budget)
          .sort((a, b) => (used.get(a.id) ?? 0) - (used.get(b.id) ?? 0))[0],
      })).filter((o) => o.ex);
      if (!options.length) break;
      const next = options.reduce((a, b) => (b.load < a.load ? b : a));
      picked.push(next.ex);
      time += next.ex.minutes;
      patternCount.set(next.p, (patternCount.get(next.p) ?? 0) + 1);
      used.set(next.ex.id, (used.get(next.ex.id) ?? 0) + 1);
    }
    if (!picked.length) return null;
    const rounds = Math.min(MAX_ROUNDS, Math.floor(budget / time));
    const items = picked
      .map((e) => planItem(e, input.level))
      .sort((a, b) => ORDER.indexOf(a.pattern) - ORDER.indexOf(b.pattern));
    return { focus, items, rounds, minutes: WARMUP + time * rounds };
  };

  const week: Plan['week'] = Array(7).fill(null);
  SCHEDULE[days].forEach((day, i) => { week[day] = makeSession(split ? (i % 2 ? 'lower' : 'upper') : 'full'); });
  return { week, rest: REST[input.goal], missing };
}

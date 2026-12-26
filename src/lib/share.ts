// Link chia sẻ lịch tập (kế hoạch 005). Site không có máy chủ nên cả lịch nằm trong link, sau dấu "#". Module thuần: không đụng DOM.
//
// Mã = {phiên bản}{3 ký tự kiểm tra}{mục tiêu}{nơi tập}{cấp độ}{số buổi}{phút, 2 số}-{dụng cụ}-{biến thể}-{nhóm thiếu bài}-{buổi}-{buổi}...
// Buổi = {thứ}{kiểu buổi}{số vòng}{mã bài, mỗi bài 4 ký tự}. Số hiệp, thời lượng lấy từ thư viện bài tập khi mở link.
import { planItem, REST, WARMUP, type Focus, type Goal, type Level, type Pattern, type Plan, type PlanExercise, type PlanInput } from './planner';

// Link đã gửi đi dùng vị trí trong các danh sách này: chỉ được thêm vào cuối, không đổi thứ tự, không xóa.
const GOALS: Goal[] = ['fatloss', 'muscle', 'health'];
const PLACES = ['home', 'office', 'outdoor', 'gym'];
const LEVELS: Level[] = ['beginner', 'intermediate', 'advanced'];
const FOCUSES: Focus[] = ['full', 'upper', 'lower'];
const PATTERNS: Pattern[] = ['legs', 'push', 'pull', 'core', 'cardio'];
export const GEAR = ['dumbbell', 'kettlebell', 'pullupbar', 'band', 'miniband', 'bench', 'household', 'rope', 'mace', 'ball', 'special', 'bike', 'running'];

const VERSION = '1';
const MINUTES = [10, 20, 30, 45];
const MAX_ITEMS = 8;

/** FNV-1a rút gọn thành `size` ký tự 0-9a-z. */
function hash(s: string, size: number): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193) >>> 0;
  return (h % 36 ** size).toString(36).padStart(size, '0');
}
/** Mã 4 ký tự của một bài, tính từ tên file nên không phải đánh số bài. tests/share.test.ts kiểm tra không trùng nhau. */
export const exerciseCode = (id: string) => hash(id, 4);
const toBits = (all: string[], some: string[]) => all.reduce((n, x, i) => (some.includes(x) ? n + 2 ** i : n), 0).toString(36);
const fromBits = <X extends string>(all: X[], code: string) => { const n = parseInt(code, 36); return all.filter((_, i) => Math.floor(n / 2 ** i) % 2 === 1); };

export function encodePlan(input: PlanInput, plan: Plan): string {
  const body = [
    `${GOALS.indexOf(input.goal)}${PLACES.indexOf(input.place)}${LEVELS.indexOf(input.level)}${input.days}${input.minutes}`,
    toBits(GEAR, input.equipment), (input.variant ?? 0).toString(36), toBits(PATTERNS, plan.missing),
    ...plan.week.flatMap((s, day) => (s ? [`${day}${FOCUSES.indexOf(s.focus)}${s.rounds}${s.items.map((i) => exerciseCode(i.id)).join('')}`] : [])),
  ].join('-');
  return VERSION + hash(body, 3) + body;
}

/** `removed` = số bài trong link không còn trong thư viện. */
export interface SharedPlan { input: PlanInput; plan: Plan; removed: number }
/** null = link bị cắt, bị sửa, thuộc phiên bản khác, hoặc không còn bài nào dùng được. */
export function decodePlan(code: string, library: PlanExercise[]): SharedPlan | null {
  const body = code.slice(4);
  if (code[0] !== VERSION || code.slice(1, 4) !== hash(body, 3)) return null;
  const m = /^([0-2])([0-3])([0-2])([2-6])(\d\d)-([0-9a-z]{1,6})-([0-9a-z]{1,6})-([0-9a-z]{1,2})((?:-[0-6][0-2][1-3](?:[0-9a-z]{4})+)+)$/.exec(body);
  if (!m || !MINUTES.includes(Number(m[5]))) return null;
  const input: PlanInput = {
    goal: GOALS[Number(m[1])], place: PLACES[Number(m[2])], level: LEVELS[Number(m[3])], days: Number(m[4]), minutes: Number(m[5]),
    equipment: fromBits(GEAR, m[6]), variant: parseInt(m[7], 36),
  };
  const byCode = new Map(library.map((e) => [exerciseCode(e.id), e]));
  const week: Plan['week'] = Array(7).fill(null);
  let removed = 0;
  for (const s of m[9].slice(1).split('-')) {
    const day = Number(s[0]), rounds = Number(s[2]), codes = [...new Set(s.slice(3).match(/.{4}/g)!)];
    if (week[day] || codes.length > MAX_ITEMS) return null;
    const list = codes.flatMap((c) => byCode.get(c) ?? []);
    removed += codes.length - list.length;
    if (list.length) week[day] = { focus: FOCUSES[Number(s[1])], rounds, items: list.map((e) => planItem(e, input.level)), minutes: WARMUP + rounds * list.reduce((n, e) => n + e.minutes, 0) };
  }
  return week.some(Boolean) ? { input, plan: { week, rest: REST[input.goal], missing: fromBits(PATTERNS, m[8]) }, removed } : null;
}

const PARAM = '#p=';
/** `page` = địa chỉ đầy đủ của trang xem lịch được chia sẻ. */
export const shareUrl = (page: string, input: PlanInput, plan: Plan) => page + PARAM + encodePlan(input, plan);
/** Phần sau "#" không được trình duyệt gửi lên máy chủ. */
export const codeFromHash = (h: string) => (h.startsWith(PARAM) ? h.slice(PARAM.length) : '');

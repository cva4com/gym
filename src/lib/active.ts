// Lịch đang theo và tiến độ, lưu trên máy người dùng (T10, AC-3, AC-16). Mỗi lúc theo một lịch, các lịch khác được cất kèm tiến độ (kế hoạch 005).
import type { Plan, PlanInput } from './planner';
import { weekStart } from './log';
import { encodePlan } from './share';

interface Base { v: 1; startedAt: string; done: { i: number; at: string }[]; /** Buổi đang tập và các bài đã xong trong buổi */ now?: { i: number; checked: string[] }; /** Tên người dùng đặt */ name?: string; /** Lưu từ link chia sẻ */ shared?: true }
export type Active = Base & ({ kind: 'program'; id: string } | { kind: 'custom'; input: PlanInput; plan: Plan });
const KEY = 'gymA4.plan.v1';
const SAVED = 'gymA4.plans.v1';

function valid(a: any): a is Active {
  if (a?.v !== 1 || !Array.isArray(a.done)) return false;
  return a.kind === 'program' ? typeof a.id === 'string' : a.kind === 'custom' && Array.isArray(a.input?.equipment) && Array.isArray(a.plan?.week) && a.plan.week.every((s: any) => !s || Array.isArray(s.items));
}
function load(key: string): any { try { return JSON.parse(localStorage.getItem(key) ?? 'null'); } catch { return null; } }
export function readActive(): Active | null { const a = load(KEY); return valid(a) ? a : null; }
/** Các lịch đã lưu nhưng đang không theo, mới cất trước. */
export function readSaved(): Active[] { const list = load(SAVED); return Array.isArray(list) ? list.filter(valid) : []; }
function writeSaved(list: Active[]): void { try { localStorage.setItem(SAVED, JSON.stringify(list)); } catch {} }
/** Hai lịch có cùng khóa là một: cùng chương trình, hoặc cùng lựa chọn và cùng bài. */
export function planKey(a: Active): string { return a.kind === 'program' ? a.id : customKey(a.input, a.plan); }
const customKey = (input: PlanInput, plan: Plan) => `#${encodePlan(input, { ...plan, missing: plan.missing ?? [] })}`;
function write(a: Active): Active { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch {} return a; }
/** Ghi tiến độ vào đúng lịch, kể cả khi tab khác vừa đổi sang theo lịch khác. */
function update(a: Active): Active {
  const key = planKey(a), current = readActive();
  if (current && planKey(current) === key) return write(a);
  writeSaved(readSaved().map((x) => (planKey(x) === key ? a : x)));
  return a;
}
const fresh = (): Base => ({ v: 1, startedAt: new Date().toISOString(), done: [] });
/** Theo một lịch: lịch đang theo được cất đi kèm tiến độ. Lịch từng lưu thì tập tiếp, không làm lại từ đầu. */
function follow(a: Active): Active {
  const key = planKey(a), current = readActive(), saved = readSaved();
  if (current && planKey(current) === key) return current;
  const next = saved.find((x) => planKey(x) === key) ?? a, rest = saved.filter((x) => planKey(x) !== key);
  writeSaved(current ? [current, ...rest] : rest);
  return write(next);
}
export function startProgram(id: string): Active { return follow({ ...fresh(), kind: 'program', id }); }
export function saveCustom(input: PlanInput, plan: Plan): Active { return follow({ ...fresh(), kind: 'custom', input, plan }); }
export function followSaved(key: string): void { const a = readSaved().find((x) => planKey(x) === key); if (a) follow(a); }
/** Lưu lịch nhận từ link: chưa theo lịch nào thì theo luôn, đang theo thì chỉ cất vào danh sách. */
export function keepShared(input: PlanInput, plan: Plan): void {
  const a: Active = { ...fresh(), kind: 'custom', input, plan, shared: true };
  if (!readActive()) follow(a);
  else if (!hasPlan(input, plan)) writeSaved([a, ...readSaved()]);
}
/** 'active' = đang theo, 'saved' = có trong danh sách, null = chưa lưu. */
export function hasPlan(input: PlanInput, plan: Plan): 'active' | 'saved' | null {
  const key = customKey(input, plan), current = readActive();
  if (current && planKey(current) === key) return 'active';
  return readSaved().some((x) => planKey(x) === key) ? 'saved' : null;
}
export function stopActive(): void { try { localStorage.removeItem(KEY); } catch {} }
export function removePlan(key: string): void {
  const current = readActive();
  if (current && planKey(current) === key) stopActive();
  else writeSaved(readSaved().filter((x) => planKey(x) !== key));
}
/** Tên trống = dùng lại tên tự đặt theo mục tiêu và số buổi. */
export function renamePlan(key: string, name: string): void {
  const a = [readActive(), ...readSaved()].find((x) => x && planKey(x) === key);
  if (a) update({ ...a, name: name.trim().slice(0, 60) || undefined });
}

/** Các buổi đã xong. Lịch tự tạo lặp lại mỗi tuần nên chỉ tính tuần này. */
export function doneSet(a: Active, now = new Date()): Set<number> {
  const from = a.kind === 'custom' ? weekStart(now).getTime() : 0;
  return new Set(a.done.filter((d) => new Date(d.at).getTime() >= from).map((d) => d.i));
}
/** Buổi nên tập tiếp theo; null = đã xong hết. `all` = số thứ tự các buổi (với lịch tự tạo là thứ trong tuần). */
export function nextSession(a: Active, all: number[], now = new Date()): number | null {
  const done = doneSet(a, now), left = all.filter((i) => !done.has(i));
  if (a.kind === 'custom') { const today = (now.getDay() + 6) % 7; const ahead = left.find((i) => i >= today); if (ahead !== undefined) return ahead; }
  return left[0] ?? null;
}
export function beginSession(a: Active, i: number): Active { return update({ ...a, now: a.now?.i === i ? a.now : { i, checked: [] } }); }
export function toggleItem(a: Active, id: string, on: boolean): Active {
  if (!a.now) return a;
  const rest = a.now.checked.filter((x) => x !== id);
  return update({ ...a, now: { i: a.now.i, checked: on ? [...rest, id] : rest } });
}
export function finishSession(a: Active, i: number, now = new Date()): Active { return update({ ...a, now: undefined, done: [...a.done, { i, at: now.toISOString() }] }); }
export function undoSession(a: Active, i: number, now = new Date()): Active {
  const from = a.kind === 'custom' ? weekStart(now).getTime() : 0;
  return update({ ...a, done: a.done.filter((d) => d.i !== i || new Date(d.at).getTime() < from) });
}

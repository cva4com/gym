// Lịch đang theo và tiến độ, lưu trên máy người dùng (T10, AC-3, AC-16). Mỗi lúc theo một lịch.
import type { Plan, PlanInput } from './planner';
import { weekStart } from './log';

interface Base { v: 1; startedAt: string; done: { i: number; at: string }[]; /** Buổi đang tập và các bài đã xong trong buổi */ now?: { i: number; checked: string[] } }
export type Active = Base & ({ kind: 'program'; id: string } | { kind: 'custom'; input: PlanInput; plan: Plan });
const KEY = 'gymA4.plan.v1';

export function readActive(): Active | null {
  try {
    const a = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    if (a?.v !== 1 || !Array.isArray(a.done)) return null;
    if (a.kind === 'program' ? typeof a.id !== 'string' : !(a.kind === 'custom' && a.input && Array.isArray(a.plan?.week))) return null;
    return a;
  } catch { return null; }
}
function write(a: Active): Active { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch {} return a; }
const fresh = (): Base => ({ v: 1, startedAt: new Date().toISOString(), done: [] });
export function startProgram(id: string): Active { return write({ ...fresh(), kind: 'program', id }); }
export function saveCustom(input: PlanInput, plan: Plan): Active { return write({ ...fresh(), kind: 'custom', input, plan }); }
export function stopActive(): void { try { localStorage.removeItem(KEY); } catch {} }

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
export function beginSession(a: Active, i: number): Active { return write({ ...a, now: a.now?.i === i ? a.now : { i, checked: [] } }); }
export function toggleItem(a: Active, id: string, on: boolean): Active {
  if (!a.now) return a;
  const rest = a.now.checked.filter((x) => x !== id);
  return write({ ...a, now: { i: a.now.i, checked: on ? [...rest, id] : rest } });
}
export function finishSession(a: Active, i: number, now = new Date()): Active { return write({ ...a, now: undefined, done: [...a.done, { i, at: now.toISOString() }] }); }
export function undoSession(a: Active, i: number, now = new Date()): Active {
  const from = a.kind === 'custom' ? weekStart(now).getTime() : 0;
  return write({ ...a, done: a.done.filter((d) => d.i !== i || new Date(d.at).getTime() < from) });
}

// Nhật ký tập lưu trên máy người dùng (AC-26). Dùng localStorage: đủ cho vài nghìn buổi, không cần đăng nhập.
export interface LogEntry { id: string; ex: string; reps: number; seconds: number; at: string; source: 'camera' | 'manual' }
const KEY = 'gymA4.log.v1';
export function readLog(): LogEntry[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}
function write(list: LogEntry[]) { localStorage.setItem(KEY, JSON.stringify(list)); }
export function addLog(e: Omit<LogEntry, 'id' | 'at'> & { at?: string }): LogEntry {
  const entry: LogEntry = { id: Math.random().toString(36).slice(2, 10), at: e.at ?? new Date().toISOString(), ...e } as LogEntry;
  const list = readLog(); list.push(entry); write(list); return entry;
}
export function removeLog(id: string) { write(readLog().filter((e) => e.id !== id)); }
export function clearLog() { localStorage.removeItem(KEY); }
export function exportLog(): string { return JSON.stringify({ app: 'gym-a4', version: 1, exportedAt: new Date().toISOString(), entries: readLog() }, null, 2); }
/** Nhập file đã xuất; gộp với dữ liệu hiện có, bỏ trùng theo id. Trả về số bản ghi mới. */
export function importLog(text: string): number {
  const data = JSON.parse(text);
  const incoming: LogEntry[] = Array.isArray(data) ? data : data?.entries;
  if (!Array.isArray(incoming)) throw new Error('invalid file');
  const list = readLog(); const ids = new Set(list.map((e) => e.id)); let n = 0;
  for (const e of incoming) {
    if (e && typeof e.id === 'string' && typeof e.ex === 'string' && typeof e.reps === 'number' && typeof e.at === 'string' && !ids.has(e.id)) {
      list.push({ id: e.id, ex: e.ex, reps: e.reps, seconds: Number(e.seconds) || 0, at: e.at, source: e.source === 'camera' ? 'camera' : 'manual' }); ids.add(e.id); n++;
    }
  }
  write(list); return n;
}
/** Bắt đầu tuần (thứ Hai) của một ngày, theo giờ máy. */
export function weekStart(d: Date): Date { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }

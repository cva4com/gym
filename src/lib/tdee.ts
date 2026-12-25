// Kết quả tính calo gần nhất, lưu trên máy để trang Dinh dưỡng dùng lại (AC-25, AC-19).
const KEY = 'gymA4.tdee';
/** Chênh lệch so với mức duy trì, giống công cụ TDEE. */
export const GOAL_DELTA = { fatloss: -500, maintain: 0, muscle: 300 } as const;
export function saveTdee(kcal: number) { try { localStorage.setItem(KEY, String(Math.round(kcal))); } catch {} }
export function readTdee(): number | null {
  try { const n = Number(localStorage.getItem(KEY)); return n > 0 ? n : null; } catch { return null; }
}

// Chương trình có sẵn: ghép buổi mẫu, tuần và số hiệp thành danh sách buổi (T10, AC-16). Module thuần.
export interface ProgramWeek { days?: number[]; plan?: string[]; sets?: Record<string, string> }
export interface ProgramData { sessions: Record<string, string[]>; weeks: ProgramWeek[]; totalDays?: number }
export interface ProgramSession { index: number; week: number; day: number; items: { id: string; sets: string }[] }

export function programSessions(name: string, p: ProgramData): ProgramSession[] {
  let days: number[] = [], plan: string[] = [], sets: Record<string, string> = {};
  const out: ProgramSession[] = [];
  p.weeks.forEach((w, week) => {
    days = w.days ?? days; plan = w.plan ?? plan; sets = { ...sets, ...w.sets };
    if (!days.length || days.length !== plan.length) throw new Error(`${name}, tuần ${week + 1}: days và plan phải cùng số phần tử`);
    days.forEach((day, i) => {
      const ids = p.sessions[plan[i]];
      if (!ids) throw new Error(`${name}, tuần ${week + 1}: không có buổi "${plan[i]}"`);
      out.push({ index: out.length, week, day, items: ids.map((id) => {
        if (!sets[id]) throw new Error(`${name}, tuần ${week + 1}: thiếu số hiệp của "${id}"`);
        return { id, sets: sets[id] };
      }) });
    });
  });
  return out;
}

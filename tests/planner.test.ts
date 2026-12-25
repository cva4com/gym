import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildPlan, patternOf, type Goal, type Level, type PlanExercise, type PlanInput } from '../src/lib/planner';

// Đọc thẳng dữ liệu bài tập thật, chỉ cần các trường một dòng ở đầu file.
const dir = 'src/content/exercises/';
const EX: PlanExercise[] = readdirSync(dir).map((f) => {
  const s = readFileSync(dir + f, 'utf8');
  const line = (k: string) => s.match(new RegExp(`^${k}: *(.*?)\\r?$`, 'm'))![1];
  const list = (k: string) => line(k).replace(/[[\]]/g, '').split(',').map((x) => x.trim());
  const sets = [...line('sets').matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  return { id: f.replace('.yaml', ''), kind: (s.match(/^kind: *(\w+)/m)?.[1] ?? 'workout') as PlanExercise['kind'], places: list('places'), equipment: list('equipment'), primary: list('primary'), level: line('level') as Level, minutes: Number(line('minutes')), sets: { beginner: sets[0], intermediate: sets[1] } };
});
const byId = new Map(EX.map((e) => [e.id, e]));
const base: PlanInput = { goal: 'health', place: 'home', equipment: [], level: 'beginner', days: 3, minutes: 20 };
const plan = (o: Partial<PlanInput> = {}, list = EX) => buildPlan(list, { ...base, ...o });
/** Thư viện thiếu vài nhóm động tác, để thử các nhánh dự phòng dù thư viện thật đã đủ bài. */
const only = (...ids: string[]) => EX.filter((e) => ids.includes(e.id));
const sessions = (p: ReturnType<typeof plan>) => p.week.filter((s) => s !== null);

describe('trình tạo lịch (AC-16)', () => {
  it('FE-15: giảm mỡ, văn phòng, không dụng cụ, 3 buổi → 3 buổi chỉ có bài tay không', () => {
    const p = plan({ goal: 'fatloss', place: 'office' });
    expect(sessions(p)).toHaveLength(3);
    for (const i of sessions(p).flatMap((s) => s.items)) expect(byId.get(i.id)!.equipment).toEqual(['none']);
    expect(p.missing).toEqual([]);
  });

  it('mọi tổ hợp: đúng nơi tập, dụng cụ, thời lượng, số buổi, không trùng bài trong buổi', () => {
    let n = 0;
    for (const goal of ['fatloss', 'muscle', 'health'] as Goal[]) for (const place of ['home', 'office', 'outdoor', 'gym'])
      for (const equipment of [[], ['bench'], ['dumbbell'], ['pullupbar', 'running'], ['dumbbell', 'pullupbar', 'bench', 'running']])
        for (const level of ['beginner', 'intermediate', 'advanced'] as Level[]) for (const days of [2, 3, 4, 5, 6]) for (const minutes of [10, 20, 30, 45]) {
          const s = sessions(plan({ goal, place, equipment, level, days, minutes }));
          expect(s).toHaveLength(days);
          for (const x of s) {
            expect(x.minutes).toBeLessThanOrEqual(minutes);
            expect(x.rounds).toBeGreaterThanOrEqual(1);
            expect(new Set(x.items.map((i) => i.id)).size).toBe(x.items.length);
            for (const i of x.items) {
              const e = byId.get(i.id)!;
              expect(e.places).toContain(place);
              expect(e.equipment.every((q) => q === 'none' || equipment.includes(q))).toBe(true);
            }
          }
          n++;
        }
    expect(n).toBe(3 * 4 * 5 * 3 * 5 * 4);
  });

  it('thiếu bài cho nhóm nào thì báo nhóm đó', () => { expect(plan({ goal: 'fatloss' }, only('squat', 'plank')).missing).toEqual(['push', 'pull', 'cardio']); });
  it('không xếp bài giãn cơ vào lịch', () => {
    const stretches = EX.filter((e) => e.kind === 'stretch');
    expect(stretches.length).toBeGreaterThan(0);
    expect(sessions(plan({}, stretches))).toHaveLength(0);
  });
  it('không xếp bài thở vào lịch', () => {
    const breaths = EX.map((e) => ({ ...e, kind: 'breath' as const }));
    expect(sessions(plan({}, breaths))).toHaveLength(0);
  });

  it('có ngày nghỉ xen kẽ: 3 buổi là thứ Hai, Tư, Sáu', () => { expect(plan().week.map((s) => !!s)).toEqual([true, false, true, false, true, false, false]); });

  it('từ 4 buổi chia thân trên và thân dưới', () => {
    const s = sessions(plan({ days: 4, equipment: ['dumbbell'] }));
    expect(s.map((x) => x.focus)).toEqual(['upper', 'lower', 'upper', 'lower']);
    for (const x of s) if (x.focus === 'upper') expect(x.items.some((i) => i.pattern === 'legs')).toBe(false);
  });
  it('không có bài thân trên thì tập toàn thân', () => { expect(sessions(plan({ days: 4 }, only('squat', 'plank'))).every((s) => s.focus === 'full')).toBe(true); });

  it('đủ dụng cụ thì trong tuần có đủ các nhóm động tác', () => {
    const p = plan({ equipment: ['dumbbell', 'pullupbar', 'bench'], minutes: 30 });
    expect(p.missing).toEqual([]);
    expect(new Set(sessions(p).flatMap((s) => s.items.map((i) => i.pattern)))).toEqual(new Set(['legs', 'push', 'pull', 'core', 'cardio']));
  });
  it('tăng cơ không xếp bài cardio', () => { expect(sessions(plan({ goal: 'muscle' })).flatMap((s) => s.items).some((i) => i.pattern === 'cardio')).toBe(false); });

  it('người mới ở công viên có xà: kéo xà được đánh dấu cần biến thể dễ hơn', () => {
    const items = sessions(plan({ place: 'outdoor', equipment: ['pullupbar'], minutes: 30 }, only('squat', 'push-up', 'pull-up', 'plank', 'jumping-jack'))).flatMap((s) => s.items);
    expect(items.find((i) => i.id === 'pull-up')).toMatchObject({ stretch: true, sets: '3 × 3–5' });
    expect(items.filter((i) => i.id !== 'pull-up').every((i) => !i.stretch)).toBe(true);
  });

  it('cùng đầu vào cho cùng lịch, "đổi bài" cho lịch khác', () => {
    expect(plan()).toEqual(plan());
    expect(plan({ variant: 1 })).not.toEqual(plan());
  });
  it('số buổi ngoài giới hạn được đưa về 2–6', () => { expect(sessions(plan({ days: 1 }))).toHaveLength(2); expect(sessions(plan({ days: 9 }))).toHaveLength(6); });
  it('phân nhóm động tác', () => { expect([['cardio', 'quads'], ['quads'], ['chest'], ['back'], ['abs']].map(patternOf)).toEqual(['cardio', 'legs', 'push', 'pull', 'core']); });
});

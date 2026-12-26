import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildPlan, type Goal, type Level, type PlanExercise, type PlanInput } from '../src/lib/planner';
import { codeFromHash, decodePlan, encodePlan, exerciseCode, GEAR, shareUrl } from '../src/lib/share';

// Đọc thẳng dữ liệu bài tập thật, chỉ cần các trường một dòng ở đầu file.
const dir = 'src/content/exercises/';
const EX: PlanExercise[] = readdirSync(dir).map((f) => {
  const s = readFileSync(dir + f, 'utf8');
  const line = (k: string) => s.match(new RegExp(`^${k}: *(.*?)\\r?$`, 'm'))![1];
  const list = (k: string) => line(k).replace(/[[\]]/g, '').split(',').map((x) => x.trim());
  const sets = [...line('sets').matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  return { id: f.replace('.yaml', ''), kind: (s.match(/^kind: *(\w+)/m)?.[1] ?? 'workout') as PlanExercise['kind'], places: list('places'), equipment: list('equipment'), primary: list('primary'), level: line('level') as Level, minutes: Number(line('minutes')), sets: { beginner: sets[0], intermediate: sets[1] } };
});
const base: PlanInput = { goal: 'health', place: 'home', equipment: [], level: 'beginner', days: 3, minutes: 20, variant: 0 };
const make = (o: Partial<PlanInput> = {}) => { const input = { ...base, ...o }; return { input, plan: buildPlan(EX, input) }; };
const encode = (o: Partial<PlanInput> = {}) => { const { input, plan } = make(o); return encodePlan(input, plan); };

describe('link chia sẻ lịch tập (kế hoạch 005)', () => {
  it('mọi tổ hợp: mở link ra đúng lịch đã gửi (AC-3)', () => {
    let longest = 0;
    for (const goal of ['fatloss', 'muscle', 'health'] as Goal[]) for (const place of ['home', 'office', 'outdoor', 'gym'])
      for (const equipment of [[], ['dumbbell'], ['kettlebell', 'band', 'running'], GEAR])
        for (const level of ['beginner', 'intermediate', 'advanced'] as Level[]) for (const days of [2, 3, 4, 5, 6]) for (const minutes of [10, 20, 30, 45]) for (const variant of [0, 7]) {
          const { input, plan } = make({ goal, place, equipment, level, days, minutes, variant });
          const url = shareUrl('https://cva4.com/gym/vi/programs/shared/', input, plan);
          expect(decodePlan(codeFromHash(new URL(url).hash), EX)).toEqual({ input, plan, removed: 0 });
          longest = Math.max(longest, url.length);
        }
    expect(longest).toBeLessThan(300);
  });
  it('link chỉ gồm chữ thường, số và dấu gạch, để ứng dụng chat không cắt giữa chừng (AC-2)', () => { expect(encode({ equipment: GEAR, days: 6, minutes: 45 })).toMatch(/^[0-9a-z-]+[0-9a-z]$/); });
  it('không có hai bài trùng mã', () => { expect(new Set(EX.map((e) => exerciseCode(e.id))).size).toBe(EX.length); });
  it('mã của bài không đổi, để link cũ vẫn mở được', () => { expect([exerciseCode('squat'), exerciseCode('push-up')]).toEqual(['c6ox', 'naot']); });
  it('mọi dụng cụ trong nội dung đều có trong danh sách của link', () => { for (const e of EX) for (const q of e.equipment) if (q !== 'none') expect(GEAR).toContain(q); });
  it('link bị cắt ở bất kỳ chỗ nào, bị sửa hoặc trống → báo hỏng (AC-6)', () => {
    const code = encode({ days: 6, minutes: 45 });
    for (let n = 0; n < code.length; n++) expect(decodePlan(code.slice(0, n), EX)).toBeNull();
    expect(decodePlan(code.replace('-', '-1'), EX)).toBeNull();
    expect(decodePlan(`2${code.slice(1)}`, EX)).toBeNull();
    expect(decodePlan('1<img src=x>', EX)).toBeNull();
    expect(codeFromHash('#s2')).toBe('');
  });
  it('bài đã gỡ khỏi thư viện: bỏ bài đó, giữ phần còn lại, tính lại số phút (AC-7)', () => {
    const { input, plan } = make(), code = encodePlan(input, plan), gone = plan.week[0]!.items[0].id;
    const uses = plan.week.filter((s) => s?.items.some((i) => i.id === gone)).length;
    const r = decodePlan(code, EX.filter((e) => e.id !== gone))!;
    expect(r.removed).toBe(uses);
    expect(r.plan.week[0]!.items).toEqual(plan.week[0]!.items.slice(1));
    expect(r.plan.week[0]!.minutes).toBeLessThan(plan.week[0]!.minutes);
    expect(decodePlan(code, [])).toBeNull();
  });
});

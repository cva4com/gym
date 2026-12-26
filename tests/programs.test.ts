import { readdirSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { programSessions } from '../src/lib/programs';
import { dayName, sessionHtml, setsText } from '../src/lib/session';
import { WARMUP } from '../src/lib/planner';
import { beginSession, doneSet, finishSession, followSaved, hasPlan, keepShared, nextSession, planKey, readActive, readSaved, removePlan, renamePlan, saveCustom, startProgram, stopActive, toggleItem, undoSession } from '../src/lib/active';

const load = (dir: string) => new Map(readdirSync(dir).map((f) => [f.replace('.yaml', ''), parse(readFileSync(`${dir}/${f}`, 'utf8'))]));
const exercises = load('src/content/exercises'), programs = load('src/content/programs');

describe('chương trình có sẵn (AC-16)', () => {
  it.each([...programs])('%s: bài có thật, đúng nơi tập, dụng cụ, thời lượng', (name, p) => {
    const sessions = programSessions(name, p);
    expect(exercises.has(p.figure)).toBe(true);
    for (const s of sessions) {
      let minutes = WARMUP;
      for (const i of s.items) {
        const e = exercises.get(i.id);
        expect(e, i.id).toBeDefined();
        for (const place of p.places) expect(e.places, `${i.id} ở ${place}`).toContain(place);
        for (const q of e.equipment) if (q !== 'none') expect(p.equipment, i.id).toContain(q);
        minutes += e.minutes;
      }
      expect(minutes).toBeLessThanOrEqual(p.minutes);
    }
    expect(sessions.map((s) => s.index)).toEqual(sessions.map((_, i) => i));
  });
  it('tuần sau kế thừa ngày, buổi mẫu và số hiệp; thiếu số hiệp thì báo lỗi', () => {
    const p = { sessions: { a: ['x', 'y'] }, weeks: [{ days: [0], plan: ['a'], sets: { x: '1', y: '1' } }, { sets: { x: '2' } }] };
    expect(programSessions('t', p)[1]).toEqual({ index: 1, week: 1, day: 0, items: [{ id: 'x', sets: '2' }, { id: 'y', sets: '1' }] });
    expect(() => programSessions('t', { ...p, weeks: [{ days: [0], plan: ['a'], sets: { x: '1' } }] })).toThrow('thiếu số hiệp');
  });
});

describe('nội dung bài tập (AC-15)', () => {
  it.each([...exercises])('%s: bản en và vi khớp nhau', (_, e) => {
    const { en, vi: v } = e.i18n;
    expect([v.steps.length, v.mistakes.length, !!v.easier, !!v.harder]).toEqual([en.steps.length, en.mistakes.length, !!en.easier, !!en.harder]);
    expect([...en.steps, ...en.mistakes, ...v.steps, ...v.mistakes].every((x) => typeof x === 'string')).toBe(true);
  });
});

describe('tiến độ lưu trên máy', () => {
  let store: Record<string, string>;
  beforeEach(() => {
    store = {};
    vi.stubGlobal('localStorage', { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v; }, removeItem: (k: string) => { delete store[k]; } });
  });
  const wed = new Date(2026, 11, 23, 10), nextMon = new Date(2026, 11, 28, 10);
  const session = { focus: 'full' as const, items: [], rounds: 1, minutes: 10 };
  const custom = () => saveCustom({ goal: 'health', place: 'home', equipment: [], level: 'beginner', days: 3, minutes: 20 }, { week: [session, null, session, null, session, null, null], rest: 60, missing: [] });

  it('chương trình: bắt đầu, đánh dấu bài, hoàn thành, bỏ đánh dấu', () => {
    let a = toggleItem(beginSession(startProgram('p'), 0), 'squat', true);
    expect(readActive()).toEqual(a);
    expect(a.now).toEqual({ i: 0, checked: ['squat'] });
    expect(beginSession(a, 0).now!.checked).toEqual(['squat']);
    a = finishSession(a, 0, wed);
    expect([a.now, nextSession(a, [0, 1, 2], nextMon)]).toEqual([undefined, 1]);
    expect(nextSession(undoSession(a, 0, nextMon), [0, 1, 2])).toBe(0);
    stopActive(); expect(readActive()).toBeNull();
  });
  it('lịch tự tạo: gợi ý buổi từ hôm nay, sang tuần mới đếm lại', () => {
    let a = custom();
    expect(nextSession(a, [0, 2, 4], wed)).toBe(2);
    a = finishSession(a, 2, wed);
    expect([nextSession(a, [0, 2, 4], wed), [...doneSet(a, wed)]]).toEqual([4, [2]]);
    expect(nextSession(finishSession(a, 4, wed), [0, 2, 4], wed)).toBe(0);
    expect(doneSet(a, nextMon).size).toBe(0);
  });
  const input = { goal: 'muscle' as const, place: 'gym', equipment: ['dumbbell'], level: 'beginner' as const, days: 2, minutes: 30 };
  const plan = { week: [session, null, null, session, null, null, null], rest: 90, missing: [] };
  it('nhiều lịch: đổi lịch không mất tiến độ, không lưu trùng (005 AC-11, AC-12)', () => {
    const first = finishSession(custom(), 0, wed), key = planKey(first);
    const p = finishSession(startProgram('p'), 0, wed);
    expect([readActive(), readSaved()]).toEqual([p, [first]]);
    followSaved(key);
    expect([readActive(), readSaved()]).toEqual([first, [p]]);
    expect(startProgram('p').done).toHaveLength(1);
    custom(); custom();
    expect([planKey(readActive()!), readSaved().length]).toEqual([key, 1]);
  });
  it('lưu lịch từ link: đang theo lịch khác thì chỉ cất, chưa theo lịch nào thì theo luôn (005 AC-4, AC-5)', () => {
    const a = custom();
    keepShared(input, plan); keepShared(input, plan);
    expect([readActive(), readSaved().length, hasPlan(input, plan)]).toEqual([a, 1, 'saved']);
    stopActive(); removePlan(planKey(readSaved()[0]));
    expect(hasPlan(input, plan)).toBeNull();
    keepShared(input, plan);
    expect([hasPlan(input, plan), readSaved()]).toEqual(['active', []]);
  });
  it('đổi tên, xóa đúng lịch (005 AC-13)', () => {
    const a = custom(); keepShared(input, plan);
    const key = planKey(readSaved()[0]);
    renamePlan(key, '  Lịch tập tạ  '); renamePlan(planKey(a), 'Ở nhà');
    expect([readSaved()[0].name, readActive()!.name]).toEqual(['Lịch tập tạ', 'Ở nhà']);
    renamePlan(key, ' '); expect(readSaved()[0].name).toBeUndefined();
    removePlan(planKey(a)); expect([readActive(), readSaved().length]).toEqual([null, 1]);
  });
  it('tab cũ ghi tiến độ sau khi tab khác đã đổi lịch: không đè lịch đang theo', () => {
    const old = custom(), now = startProgram('p');
    finishSession(old, 0, wed);
    expect(readActive()).toEqual(now);
    expect(readSaved()[0].done).toHaveLength(1);
  });
  it('dữ liệu hỏng thì bỏ qua', () => {
    store['gymA4.plans.v1'] = '[null,{"v":1,"kind":"custom","done":[],"input":{},"plan":{"week":[]}}]'; expect(readSaved()).toEqual([]);
    for (const bad of ['{', '{"v":1}', '{"v":1,"kind":"custom","done":[]}', '{"v":2,"kind":"program","id":"x","done":[]}']) { store['gymA4.plan.v1'] = bad; expect(readActive()).toBeNull(); }
  });
});

describe('thẻ buổi tập', () => {
  const T = (k: string) => ({ 'pg.eachLeg': 'mỗi chân', 'pg.eachSide': 'mỗi bên', 'pg.sec': 'giây', 'pg.minute': 'phút' })[k] ?? k;
  it('tên thứ và số hiệp theo ngôn ngữ', () => {
    expect([dayName('en', 0), dayName('vi', 6), dayName('en', 2, 'short')]).toEqual(['Monday', 'Chủ Nhật', 'Wed']);
    expect([setsText(T, '3 × 20 s'), setsText(T, '3 × 8 each leg'), setsText(T, '3 × 8')]).toEqual(['3 × 20 giây', '3 × 8 mỗi chân', '3 × 8']);
    expect([setsText(T, '2 × 20 s each side'), setsText(T, '8 × 1 min')]).toEqual(['2 × 20 giây mỗi bên', '8 × 1 phút']);
  });
  it('mọi số hiệp trong nội dung đều dịch được hết', () => {
    const all = [...exercises.values()].flatMap((e) => Object.values(e.sets as Record<string, string>)).concat([...programs].flatMap(([n, p]) => programSessions(n, p).flatMap((s) => s.items.map((i) => i.sets))));
    for (const s of all) expect(setsText(T, s)).toMatch(/^\d+ × \d+(–\d+)?( giây| phút)?( mỗi chân| mỗi bên)?$/);
  });
  it('mã hóa ký tự HTML trong nội dung', () => {
    const ex = { id: 'x', title: '<b>&"', camera: false, url: '/', thumb: { m: 'm', f: 'f' } };
    expect(sessionHtml(T, { index: 0, title: '<i>', meta: [], items: [{ ex, sets: '1', stretch: false }] }, '/c/')).not.toMatch(/<i>|<b>&"/);
  });
});

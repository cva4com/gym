import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';
import { plain } from '../src/lib/filter';
import { isPublic } from '../src/lib/review';

const read = (f: string) => readFileSync(`src/content/${f}`, 'utf8');
const dir = (d: string) => readdirSync(`src/content/${d}`).map((f) => [f.replace('.yaml', ''), parse(read(`${d}/${f}`))] as const);
const ids = (d: string) => new Set(readdirSync(`src/content/${d}`).map((f) => f.replace('.yaml', '')));
const exercises = ids('exercises'), programs = ids('programs'), products = parse(read('products.yaml'));
const trends = dir('trends'), audiences = dir('audiences'), topics = dir('topics'), posts = Object.entries<any>(parse(read('posts.yaml')));

/** Cấu trúc của phần chữ: bản en và vi phải có cùng trường, cùng số dòng. */
const shape = (x: any): any => (Array.isArray(x) ? x.map(shape) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, shape(x[k])])) : typeof x);
const figureOk = (fig: string) => fig.startsWith('pose:')
  ? ['m', 'f'].every((s) => existsSync(`public/illustrations/poses/${fig.slice(5)}-${s}.webp`)) : exercises.has(fig);

describe('xu hướng (AC-17)', () => {
  it('đủ 5 nhóm cách tập', () => {
    const count = Object.fromEntries(['traditional', 'modern', 'control', 'jump', 'outdoor'].map((k) => [k, trends.filter(([, x]) => x.kind === k).length]));
    expect(count).toEqual({ traditional: 7, modern: 6, control: 4, jump: 4, outdoor: 6 });
  });
  it.each(trends)('%s: hình, bài tập, chương trình có thật; en và vi khớp nhau', (_, x) => {
    expect(figureOk(x.figure)).toBe(true);
    for (const e of x.exercises) expect(exercises, e).toContain(e);
    if (x.program) expect(programs).toContain(x.program);
    expect(shape(x.i18n.vi)).toEqual(shape(x.i18n.en));
  });
});

describe('đối tượng (AC-18)', () => {
  it('đủ 7 nhóm', () => expect(audiences.map(([id]) => id).sort()).toEqual(['beginners', 'children', 'office', 'older-adults', 'overweight', 'pregnancy', 'teens']));
  it.each(audiences)('%s: bài tập có thật, đủ chữ cho từng giai đoạn, có nguồn', (_, x) => {
    expect(figureOk(x.figure)).toBe(true);
    for (const m of x.stages.flat()) expect(exercises, m.ex).toContain(m.ex);
    if (x.program) expect(programs).toContain(x.program);
    expect(x.i18n.en.stages).toHaveLength(x.stages.length);
    expect(shape(x.i18n.vi)).toEqual(shape(x.i18n.en));
    expect(x.sources.length).toBeGreaterThan(0);
  });
  it('trang mang thai chỉ hiện khi đã duyệt', () => {
    expect(audiences.find(([id]) => id === 'pregnancy')![1].sensitive).toBe(true);
    expect([isPublic({ sensitive: true, reviewed: true }), isPublic({ sensitive: false, reviewed: false })]).toEqual([true, true]);
  });
});

describe('chủ đề bài tập (kế hoạch 003)', () => {
  it.each(topics)('%s: bài có thật, không trùng, từ 3 bài; en và vi khớp nhau', (_, x) => {
    const all: string[] = x.groups.flat();
    expect(figureOk(x.figure)).toBe(true);
    for (const e of all) expect(exercises, e).toContain(e);
    expect(new Set(all).size).toBe(all.length);
    expect(all.length).toBeGreaterThanOrEqual(3);
    if (x.program) expect(programs).toContain(x.program);
    expect(x.i18n.en.groups).toHaveLength(x.groups.length);
    expect(shape(x.i18n.vi)).toEqual(shape(x.i18n.en));
  });
  it('chủ đề cho trẻ em và tuổi đang lớn phải có người duyệt mới hiện', () => {
    for (const [id, x] of topics) if (['kids', 'growth'].includes(id)) expect(x.sensitive, id).toBe(true);
  });
});

describe('bài tập', () => {
  it.each(dir('exercises'))('%s: en và vi khớp nhau', (_, x) => expect(shape(x.i18n.vi)).toEqual(shape(x.i18n.en)));
});

describe('lời hứa về sức khỏe (kế hoạch 003, AC-12)', () => {
  it('không nói bài tập làm tăng chiều cao, chữa hay hết đau', () => {
    for (const [id, x] of [...topics, ...dir('exercises'), ...trends, ...audiences]) expect(JSON.stringify(x.i18n), id).not.toMatch(/tăng chiều cao|cao thêm|chữa khỏi|hết đau|grow taller|\bcures?\b/i);
  });
});

describe('blog (AC-19)', () => {
  it.each(posts)('%s: đủ bản en, vi cùng bố cục; bài tập, chương trình, sản phẩm có thật', (id, p) => {
    const body = (l: string) => read(`blog/${id}/${l}.md`);
    const outline = (l: string) => body(l).split('\n').flatMap((x) => x.match(/^(#+ |\[\[moves\]\]|\|)/)?.[0] ?? []);
    expect(outline('vi')).toEqual(outline('en'));
    expect(outline('en').filter((x) => x === '[[moves]]')).toHaveLength(p.moves ? 1 : 0);
    for (const l of ['en', 'vi']) expect(!!parse(body(l).split('---')[1]).videoTitle, `videoTitle ${l}`).toBe(!!p.youtube);
    expect(figureOk(p.figure)).toBe(true);
    for (const m of p.moves ?? []) expect(exercises, m.ex).toContain(m.ex);
    if (p.program) expect(programs).toContain(p.program);
    for (const x of p.products ?? []) expect(products[x], x).toBeDefined();
  });
  it('tìm không cần gõ dấu', () => expect([plain('Đau lưng'), plain('ĐẠM')]).toEqual(['dau lung', 'dam']));
});

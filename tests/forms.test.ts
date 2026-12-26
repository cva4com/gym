import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';
import { reportUrl, restMistakes, shownRefs, type FormRef } from '../src/lib/forms';

const slugs = readdirSync('src/content/forms').map((f) => f.replace('.yaml', ''));
const load = (dir: string, s: string) => parse(readFileSync(`src/content/${dir}/${s}.yaml`, 'utf8'));
const points = JSON.parse(readFileSync('src/data/form-points.json', 'utf8'));

describe('tư thế đúng và sai (kế hoạch 004)', () => {
  it('đủ 24 bài, 40 lỗi', () => {
    expect(slugs).toHaveLength(24);
    expect(slugs.flatMap((s) => load('forms', s).pairs)).toHaveLength(40);
  });
  it.each(slugs)('%s: hình, điểm nối, chữ và nguồn khớp nhau', (s) => {
    const form = load('forms', s), ex = load('exercises', s);
    for (const lang of ['en', 'vi']) {
      expect(form.i18n[lang].pairs, lang).toHaveLength(form.pairs.length);
      for (const p of form.pairs) if (p.mistake !== undefined) expect(ex.i18n[lang].mistakes[p.mistake], `${lang} ${p.id}`).toBeDefined();
      expect(JSON.stringify(form.i18n[lang]).toLowerCase()).not.toMatch(/sẽ chấn thương|chữa|hết đau|will injure|cures?\b|pain-free/);
    }
    for (const p of form.pairs) {
      const pt = points[s][p.id];
      for (const dir of ['form', 'form-energy']) for (const sex of ['m', 'f']) for (const id of [p.id, pt.ref]) {
        expect(existsSync(`public/illustrations/${dir}/${s}-${id}-${sex}.webp`), `${dir} ${id} ${sex}`).toBe(true);
      }
    }
    const refs = form.refs as FormRef[];
    expect(refs.filter((r) => ['guide', 'article', 'study'].includes(r.type)).length).toBeGreaterThanOrEqual(2);
    expect(refs.some((r) => r.type === 'video' || r.type === 'photo')).toBe(true);
  });
  it('lỗi đã có hình không lặp lại', () => expect(restMistakes(['a', 'b', 'c'], [{ mistake: 1 }, {}])).toEqual(['a', 'c']));
  it('video chưa xem thì ẩn', () => {
    const v = { type: 'video', watched: false } as FormRef;
    expect(shownRefs([v])).toEqual([]);
    expect(shownRefs([v], true)).toEqual([v]);
    expect(shownRefs([{ ...v, watched: true } as FormRef])).toHaveLength(1);
  });
  it('link báo sai điền sẵn tên bài và đường dẫn', () => {
    expect(reportUrl('')).toBeNull();
    const u = new URL(reportUrl('https://docs.google.com/forms/d/e/x/viewform?usp=pp_url&entry.1=BAI&entry.2=LINK', 'Plank & co', 'https://cva4.com/gym/vi/')!);
    expect([u.searchParams.get('entry.1'), u.searchParams.get('entry.2')]).toEqual(['Plank & co', 'https://cva4.com/gym/vi/']);
  });
});

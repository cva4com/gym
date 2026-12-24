import type { CollectionEntry } from 'astro:content';
import { t } from '../i18n/ui';
import { asset, href } from './url';
import { exText, type Ex } from './exercises';
import { path3d } from './illustration';
import type { ExView } from './session';
export type Program = CollectionEntry<'programs'>;
/** Văn bản theo ngôn ngữ; thiếu thì dùng tiếng Anh. */
export function programText(p: Program, lang: string) { return p.data.i18n[lang] ?? p.data.i18n.en; }
export function durationText(p: Program, lang: string) {
  return p.data.totalDays ? t(lang, 'pg.days', { n: p.data.totalDays }) : t(lang, 'pg.weeks', { n: p.data.weeks.length });
}
export function perWeek(p: Program) { return p.data.weeks[0].days!.length; }
/** Dữ liệu một bài tập để vẽ trong thẻ buổi tập. Hình theo cấu hình `illustrations`; bài chưa có hình 3D dùng vector (AC-32). */
export function exView(ex: Ex, lang: string): ExView {
  const tx = exText(ex, lang), p3d = path3d(ex.id, ex.data.illustration);
  const src = (sex: string) => asset(p3d ? `${p3d}-${sex}-poster.webp` : `figures/${ex.id}-${sex}.svg`);
  return { id: ex.id, title: tx.title, easier: tx.easier, camera: ex.data.camera, url: href(lang, `exercises/${ex.id}`), thumb: { m: src('m'), f: src('f') } };
}

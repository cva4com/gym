import { getCollection, type CollectionEntry } from 'astro:content';
import { isPublic } from './review';
export type Trend = CollectionEntry<'trends'>;
export type Audience = CollectionEntry<'audiences'>;
const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;
/** Truyền thống trước, hiện đại sau, đúng thứ tự trong mockup M9. */
export async function allTrends(): Promise<Trend[]> { return (await getCollection('trends')).sort(byOrder); }
export async function allAudiences(): Promise<Audience[]> { return (await getCollection('audiences')).filter((a) => isPublic(a.data)).sort(byOrder); }
/** Văn bản theo ngôn ngữ; thiếu thì dùng tiếng Anh. */
export function trendText(x: Trend, lang: string) { return x.data.i18n[lang] ?? x.data.i18n.en; }
export function audienceText(x: Audience, lang: string) { return x.data.i18n[lang] ?? x.data.i18n.en; }
/** Cách tập gần giống: cùng nhóm trước. */
export function relatedTrends(x: Trend, all: Trend[], n = 4): Trend[] {
  const rest = all.filter((y) => y.id !== x.id);
  return [...rest.filter((y) => y.data.kind === x.data.kind), ...rest.filter((y) => y.data.kind !== x.data.kind)].slice(0, n);
}

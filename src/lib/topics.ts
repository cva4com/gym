import { getCollection, type CollectionEntry } from 'astro:content';
import { isPublic } from './review';
export type Topic = CollectionEntry<'topics'>;
/** Chủ đề được hiện trên web; bản nháp nhạy cảm bị ẩn (xem lib/review.ts). */
export async function allTopics(): Promise<Topic[]> {
  return (await getCollection('topics')).filter((x) => isPublic(x.data)).sort((a, b) => a.data.order - b.data.order);
}
/** Văn bản theo ngôn ngữ; thiếu thì dùng tiếng Anh. */
export function topicText(x: Topic, lang: string) { return x.data.i18n[lang] ?? x.data.i18n.en; }
/** Số bài khác nhau; một bài có thể nằm trong nhiều nhóm. */
export function topicSize(x: Topic) { return new Set(x.data.groups.flat()).size; }

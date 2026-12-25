import { getCollection, type CollectionEntry } from 'astro:content';
export interface Post { id: string; data: CollectionEntry<'posts'>['data']; body: CollectionEntry<'blog'>; minutes: number; search: string }
const WORDS_PER_MINUTE = 200;
/** Mọi bài viết theo ngôn ngữ (thiếu thì dùng tiếng Anh), mới nhất trước. */
export async function allPosts(lang: string): Promise<Post[]> {
  const bodies = new Map((await getCollection('blog')).map((b) => [b.id, b]));
  return (await getCollection('posts')).map((p) => {
    const body = bodies.get(`${p.id}/${lang}`) ?? bodies.get(`${p.id}/en`);
    if (!body) throw new Error(`Bài viết "${p.id}" thiếu file blog/${p.id}/en.md`);
    const headings = body.body!.match(/^#+ .+$/gm) ?? [];
    return { id: p.id, data: p.data, body, search: [body.data.title, body.data.summary, ...headings.map((h) => h.replace(/^#+ /, ''))].join(' '), minutes: Math.max(1, Math.round(body.body!.split(/\s+/).length / WORDS_PER_MINUTE)) };
  }).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
/** Đọc tiếp: cùng chủ đề trước. */
export function relatedPosts(p: Post, all: Post[], n = 3): Post[] {
  const rest = all.filter((x) => x.id !== p.id);
  return [...rest.filter((x) => x.data.category === p.data.category), ...rest.filter((x) => x.data.category !== p.data.category)].slice(0, n);
}

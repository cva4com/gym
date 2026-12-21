import { getCollection, type CollectionEntry } from 'astro:content';
import { MUSCLE_VIEW } from './body';
export type Ex = CollectionEntry<'exercises'>;
export async function allExercises(): Promise<Ex[]> {
  return (await getCollection('exercises')).sort((a, b) => a.data.order - b.data.order);
}
/** Văn bản theo ngôn ngữ; thiếu thì dùng tiếng Anh. */
export function exText(ex: Ex, lang: string) {
  const tx = ex.data.i18n[lang] ?? ex.data.i18n.en;
  const fallback = !ex.data.i18n[lang];
  return { ...tx, fallback };
}
export function mainView(ex: Ex) {
  const m = ex.data.primary.find((p) => p !== 'cardio') ?? 'quads';
  return MUSCLE_VIEW[m] ?? 'front';
}
export function durationBucket(min: number) { return min < 5 ? 'short' : min <= 15 ? 'medium' : 'long'; }
export const MUSCLE_GROUPS = [
  { id: 'chest', view: 'front' }, { id: 'back', view: 'back' }, { id: 'shoulders', view: 'front' }, { id: 'triceps', view: 'back' },
  { id: 'biceps', view: 'front' }, { id: 'forearms', view: 'front' }, { id: 'abs', view: 'front' }, { id: 'glutes', view: 'back' },
  { id: 'quads', view: 'front' }, { id: 'hamstrings', view: 'back' }, { id: 'calves', view: 'back' },
] as const;

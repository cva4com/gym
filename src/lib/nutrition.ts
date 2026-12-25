import { getCollection, type CollectionEntry } from 'astro:content';
import { localeInfo } from '../i18n/ui';
import { planMenu, type Foods, type Meals } from './menus';
import { isPublic } from './review';
export type MenuEntry = CollectionEntry<'menus'> & { plan: ReturnType<typeof planMenu> };
const load = async <C extends 'foods' | 'meals'>(c: C) => Object.fromEntries((await getCollection(c)).map((e) => [e.id, e.data])) as Record<string, CollectionEntry<C>['data']>;
export async function nutrition() {
  const foods = await load('foods'), meals = await load('meals');
  const menus: MenuEntry[] = (await getCollection('menus')).filter((m) => isPublic(m.data)).sort((a, b) => a.data.order - b.data.order)
    .map((m) => ({ ...m, plan: planMenu(m.data, meals as Meals, foods as Foods) }));
  return { foods, meals, menus };
}
export function named(i18n: Record<string, string>, lang: string) { return i18n[lang] ?? i18n.en; }
export function num(n: number, lang: string) { return Math.round(n).toLocaleString(localeInfo(lang).hreflang); }
/** Calo hiện tròn chục: số liệu thực phẩm chỉ gần đúng. */
export function kcal(n: number, lang: string) { return num(Math.round(n / 10) * 10, lang); }
/** "180 g cơm trắng", "200 ml sữa tươi", "trứng × 2" */
export function amount(food: CollectionEntry<'foods'>['data'], grams: number, name: string) {
  return food.unit ? `${name} × ${Math.round(grams / food.unit)}` : `${grams} ${food.liquid ? 'ml' : 'g'} ${name}`;
}
export const GOALS = ['fatloss', 'maintain', 'muscle'] as const;
/** Tỷ lệ gợi ý trên đĩa: rau, đạm, tinh bột (%). */
export const PLATE = { fatloss: [50, 30, 20], maintain: [50, 25, 25], muscle: [35, 30, 35] } as const;

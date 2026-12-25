// Tính lượng món, calo và danh sách đi chợ của thực đơn mẫu (T12, AC-19). Module thuần, chỉ chạy lúc build.
export interface Food { group: 'starch' | 'protein' | 'veg' | 'fruit' | 'dairy' | 'fat'; p: number; c: number; f: number; unit?: number; liquid?: boolean; buy?: { factor: number } }
export interface Meal { slot: Slot; vegan?: boolean; items: Record<string, number> }
export interface Menu { goal: Goal; kcal: number; days: string[][] }
export type Slot = 'breakfast' | 'lunch' | 'snack' | 'dinner';
export type Goal = 'fatloss' | 'maintain' | 'muscle';
export type Foods = Record<string, Food>;
export type Meals = Record<string, Meal>;
export interface Macros { p: number; c: number; f: number; kcal: number }
export interface PlannedMeal extends Macros { id: string; slot: Slot; items: { food: string; grams: number }[]; swaps: { id: string; kcal: number }[] }
export interface PlannedDay extends Macros { meals: PlannedMeal[] }

export const SLOTS: Slot[] = ['breakfast', 'lunch', 'snack', 'dinner'];
/** Lượng đạm so với mức cơ bản trong meals.yaml. */
const PROTEIN: Record<Goal, number> = { fatloss: 1, maintain: 1, muscle: 1.3 };
/** Phần tinh bột được phép co giãn tới đâu để ngày đạt mức calo nhắm tới. */
const STARCH = { min: 0.5, max: 2.4 };
const SWAP_LIMIT = 0.2;

const step = (g: number) => (g < 20 ? Math.round(g) : Math.round(g / 10) * 10);
export function macros(items: { food: string; grams: number }[], foods: Foods): Macros {
  const s = { p: 0, c: 0, f: 0 };
  for (const { food, grams } of items) for (const k of ['p', 'c', 'f'] as const) s[k] += (foods[food][k] * grams) / 100;
  return { ...s, kcal: 4 * s.p + 4 * s.c + 9 * s.f };
}
const add = (list: Macros[]): Macros => list.reduce((a, b) => ({ p: a.p + b.p, c: a.c + b.c, f: a.f + b.f, kcal: a.kcal + b.kcal }), { p: 0, c: 0, f: 0, kcal: 0 });
const isStarch = (foods: Foods, id: string) => foods[id].group === 'starch';

function portion(meal: Meal, foods: Foods, protein: number, starch: number) {
  return Object.entries(meal.items).map(([food, g]) => {
    const k = foods[food].group === 'protein' ? protein : isStarch(foods, food) ? starch : 1;
    return { food, grams: k === 1 ? g : step(g * k) };
  });
}

export function planDay(ids: string[], menu: Menu, meals: Meals, foods: Foods): PlannedDay {
  const protein = PROTEIN[menu.goal];
  const base = ids.flatMap((id) => portion(meals[id], foods, protein, 1));
  const starchKcal = macros(base.filter((i) => isStarch(foods, i.food)), foods).kcal;
  const other = macros(base, foods).kcal - starchKcal;
  const starch = Math.min(STARCH.max, Math.max(STARCH.min, (menu.kcal - other) / starchKcal));
  const size = (id: string) => macros(portion(meals[id], foods, protein, starch), foods);
  const vegan = ids.every((id) => meals[id].vegan);
  const planned = ids.map((id) => {
    const { slot } = meals[id], m = size(id);
    const swaps = Object.keys(meals)
      .filter((x) => x !== id && meals[x].slot === slot && (!vegan || meals[x].vegan))
      .map((x) => ({ id: x, kcal: size(x).kcal, gap: Math.abs(size(x).kcal - m.kcal) }))
      .filter((x) => x.gap <= m.kcal * SWAP_LIMIT).sort((a, b) => a.gap - b.gap).slice(0, 2).map(({ id, kcal }) => ({ id, kcal }));
    return { id, slot, items: portion(meals[id], foods, protein, starch), swaps, ...m };
  });
  return { meals: planned, ...add(planned) };
}
export function planMenu(menu: Menu, meals: Meals, foods: Foods): { days: PlannedDay[]; average: Macros } {
  const days = menu.days.map((d) => planDay(d, menu, meals, foods));
  const t = add(days), n = days.length;
  return { days, average: { p: t.p / n, c: t.c / n, f: t.f / n, kcal: t.kcal / n } };
}
/** Gộp nguyên liệu của mọi ngày, nhiều nhất xếp trước; dầu ăn thường có sẵn trong bếp nên bỏ qua. */
export function shoppingList(days: PlannedDay[], foods: Foods): { food: string; grams: number }[] {
  const sum = new Map<string, number>();
  for (const d of days) for (const m of d.meals) for (const i of m.items) if (i.food !== 'oil') sum.set(i.food, (sum.get(i.food) ?? 0) + i.grams * (foods[i.food].buy?.factor ?? 1));
  const order = ['protein', 'dairy', 'veg', 'fruit', 'starch', 'fat'];
  return [...sum].map(([food, g]) => ({ food, grams: foods[food].unit ? g : Math.ceil(g / 10) * 10 }))
    .sort((a, b) => order.indexOf(foods[a.food].group) - order.indexOf(foods[b.food].group) || b.grams - a.grams);
}

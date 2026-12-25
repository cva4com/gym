import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';
import { macros, planMenu, shoppingList, SLOTS, type Foods, type Meals, type Menu } from '../src/lib/menus';

const load = (f: string) => parse(readFileSync(`src/content/${f}.yaml`, 'utf8'));
const foods = load('foods') as Foods, meals = load('meals') as Meals, menus = load('menus') as Record<string, Menu & { tags: string[] }>;

describe('thực đơn mẫu (AC-19)', () => {
  it('mọi món dùng thực phẩm có trong bảng', () => {
    for (const [id, m] of Object.entries(meals)) for (const f of Object.keys(m.items)) expect(foods[f], `${id}: ${f}`).toBeDefined();
  });
  it('món ghi "vegan" không có thịt, cá, trứng, sữa', () => {
    const animal = ['egg', 'chicken', 'beef', 'pork', 'white-fish', 'mackerel', 'tuna', 'shrimp', 'milk', 'yogurt'];
    for (const [id, m] of Object.entries(meals)) expect(!!m.vegan, id).toBe(!Object.keys(m.items).some((f) => animal.includes(f)));
  });
  it('đủ 3 mục tiêu', () => expect(new Set(Object.values(menus).map((m) => m.goal))).toEqual(new Set(['fatloss', 'maintain', 'muscle'])));
  it.each(Object.entries(menus))('%s: đúng bữa, sát mức calo, đủ đạm', (_, menu) => {
    const { days, average } = planMenu(menu, meals, foods);
    expect(days).toHaveLength(3);
    for (const d of days) {
      expect(d.meals.map((m) => m.slot)).toEqual(SLOTS);
      expect(Math.abs(d.kcal - menu.kcal) / menu.kcal).toBeLessThan(0.04);
      expect(d.kcal).toBeCloseTo(d.meals.reduce((s, m) => s + m.kcal, 0));
      if (menu.tags.includes('vegan')) for (const m of d.meals) for (const x of [m.id, ...m.swaps.map((w) => w.id)]) expect(meals[x].vegan, x).toBe(true);
      for (const m of d.meals) expect(m.swaps.map((w) => w.id), m.id).not.toContain(m.id);
    }
    expect(average.p * 4 / average.kcal).toBeGreaterThan(0.13);
  });
  it('danh sách đi chợ gộp đủ lượng, quy đổi cơm chín ra gạo, bỏ dầu ăn', () => {
    const { days } = planMenu(menus['light-vietnamese'], meals, foods), list = shoppingList(days, foods);
    const eaten = (f: string) => days.flatMap((d) => d.meals).flatMap((m) => m.items).filter((i) => i.food === f).reduce((s, i) => s + i.grams, 0);
    const get = (f: string) => list.find((x) => x.food === f)!.grams;
    expect(get('white-fish')).toBe(eaten('white-fish'));
    expect(get('rice')).toBe(Math.ceil((eaten('rice') * 0.4) / 10) * 10);
    expect(list.some((x) => x.food === 'oil')).toBe(false);
  });
  it('calo tính theo 4-4-9', () => expect(macros([{ food: 'x', grams: 200 }], { x: { group: 'veg', p: 10, c: 5, f: 2 } }).kcal).toBeCloseTo(2 * (40 + 20 + 18)));
});

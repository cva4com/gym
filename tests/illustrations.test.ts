import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync } from 'node:fs';

const dir = 'public/illustrations/3d';
const missing = (names: string[]) => names.filter((n) => !existsSync(`${dir}/${n}.webp`));

describe('hình 3D nam và nữ', () => {
  it('mỗi bài tập có đủ ảnh động và ảnh tĩnh', () => {
    const ids = readdirSync('src/content/exercises').map((f) => f.replace(/\.yaml$/, ''));
    expect(missing(ids.flatMap((id) => ['m', 'f'].flatMap((s) => [`${id}-${s}`, `${id}-${s}-poster`])))).toEqual([]);
  });
  it('mỗi nhóm cơ và hình toàn thân có ảnh tĩnh', () => {
    const ids = ['chest', 'back', 'shoulders', 'triceps', 'biceps', 'forearms', 'abs', 'glutes', 'quads', 'hamstrings', 'calves', 'fullbody'];
    expect(missing(ids.flatMap((id) => ['m', 'f'].map((s) => `muscle-${id}-${s}-poster`)))).toEqual([]);
  });
});

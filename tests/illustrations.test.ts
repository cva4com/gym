import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync } from 'node:fs';
import { SITE_CONFIG } from '../src/config/site';
import { path3d } from '../src/lib/illustration';

const dir = 'public/illustrations/3d';
const energyDir = `public/${SITE_CONFIG.energyDir}`;
const missing = (names: string[]) => names.filter((n) => !existsSync(`${dir}/${n}.webp`));

describe('hình 3D nam và nữ', () => {
  it('mỗi bài tập có đủ ảnh động và ảnh tĩnh', () => {
    const ids = readdirSync('src/content/exercises').map((f) => f.replace(/\.yaml$/, ''));
    expect(missing(ids.flatMap((id) => ['m', 'f'].flatMap((s) => [`${id}-${s}`, `${id}-${s}-poster`])))).toEqual([]);
  });
  it('bài nào có ảnh mẫu năng lượng thì có đủ nam, nữ, ảnh động và ảnh tĩnh', () => {
    const files = readdirSync(energyDir);
    const ids = [...new Set(files.map((f) => f.replace(/-[mf](-poster)?\.webp$/, '')))];
    expect(ids.filter((id) => !existsSync(`src/content/exercises/${id}.yaml`))).toEqual([]);
    expect(ids.flatMap((id) => ['m', 'f'].flatMap((s) => [`${id}-${s}.webp`, `${id}-${s}-poster.webp`])).filter((f) => !files.includes(f))).toEqual([]);
  });
  it('bài thiếu ảnh mẫu năng lượng thì không có đường dẫn', () => {
    expect(path3d('khong-co', { style: '3d', src: `${SITE_CONFIG.energyDir}/khong-co` })).toBeNull();
  });
  it('mỗi nhóm cơ và hình toàn thân có ảnh tĩnh', () => {
    const ids = ['chest', 'back', 'shoulders', 'triceps', 'biceps', 'forearms', 'abs', 'glutes', 'quads', 'hamstrings', 'calves', 'fullbody'];
    expect(missing(ids.flatMap((id) => ['m', 'f'].map((s) => `muscle-${id}-${s}-poster`)))).toEqual([]);
  });
});

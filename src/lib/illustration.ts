// Tìm ảnh 3D của bài tập (AC-32). Chỉ dùng lúc build: cần đọc thư mục public.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { SITE_CONFIG } from '../config/site';

/** Đường dẫn ảnh 3D (chưa gồm `-m.webp`, `-m-poster.webp`...), hoặc null nếu dùng vector hay thiếu ảnh.
 *  `still`: chỉ cần ảnh tĩnh (hình nhóm cơ không có ảnh động). */
export function path3d(slug: string, override?: { style: 'vector' | '3d'; src?: string }, still = false): string | null {
  if ((override?.style ?? SITE_CONFIG.illustrations) !== '3d') return null;
  const p = override?.src ?? `illustrations/3d/${slug}`;
  return ['m', 'f'].every((s) => (still ? ['-poster'] : ['', '-poster']).every((k) => existsSync(join(process.cwd(), 'public', `${p}-${s}${k}.webp`)))) ? p : null;
}

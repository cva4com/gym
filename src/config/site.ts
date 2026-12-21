/**
 * Cấu hình chung của Gym A4.
 * `illustrations` chọn bộ hình minh họa giải phẫu (AC-32):
 *   - 'vector': hình vector tự vẽ (mặc định, 0 đồng)
 *   - '3d'    : bộ hình 3D (khi có), đặt tại public/illustrations/3d/{slug}-{sex}.webp
 * Mỗi bài tập có thể ghi đè bằng trường `illustration` trong file nội dung.
 * Bài chưa có hình 3D sẽ tự dùng hình vector.
 */
export const SITE_CONFIG = {
  illustrations: 'vector' as 'vector' | '3d',
  defaultSex: 'm' as 'm' | 'f',
  analytics: { provider: 'none' as 'none' | 'cloudflare' | 'goatcounter', token: '' },
};

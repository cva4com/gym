import type { AffiliateConfig } from '../lib/shop';
/**
 * Cấu hình chung của Gym A4.
 * `illustrations` chọn bộ hình minh họa giải phẫu (AC-32):
 *   - 'vector': hình vector tự vẽ (0 đồng)
 *   - '3d'    : bộ hình 3D dựng bằng Blender, đặt tại public/illustrations/3d/{slug}-{sex}.webp (động) và {slug}-{sex}-poster.webp (tĩnh);
 *              hình nhóm cơ: public/illustrations/3d/muscle-{nhóm}-{sex}-poster.webp
 * Mỗi bài tập có thể ghi đè bằng trường `illustration` trong file nội dung.
 * Bài chưa có hình 3D sẽ tự dùng hình vector.
 */
export const SITE_CONFIG = {
  illustrations: '3d' as 'vector' | '3d',
  defaultSex: 'm' as 'm' | 'f',
  /**
   * Mẫu người 3D ở trang chi tiết bài tập: 'classic' (xám) hoặc 'energy' (vàng). Người dùng đổi được bằng nút.
   * Ảnh mẫu 'energy' đặt trong `energyDir`, tên file giống bộ 3d. Bài thiếu ảnh thì không hiện nút và dùng 'classic'.
   */
  defaultModel: 'classic' as 'classic' | 'energy',
  energyDir: 'illustrations/3d-energy',
  /**
   * Tài khoản affiliate (T17). Để trống = link mua là link tìm kiếm thường, không có hoa hồng và không gắn nhãn affiliate.
   *   amazonTags: { US: 'ma-20', GB: 'ma-21' }  mỗi quốc gia một mã Amazon Associates riêng
   *   wrap: { 'shopee:VN': 'https://.../deeplink?url={url}' }  mẫu deep link của mạng affiliate, {url} = link gốc
   */
  affiliate: { amazonTags: {}, wrap: {} } as AffiliateConfig,
  /**
   * Nút "Báo thông tin sai" (kế hoạch 004): link điền sẵn của Google Form, trong đó câu "bài tập" điền `BAI` và câu "đường dẫn" điền `LINK`.
   * Đang dùng tạm trang Facebook; đổi sang Google Form thì dán link vào đây (cách tạo: docs/specs/004-tu-the-dung-sai/plan.md).
   * Để trống = ẩn nút; trang legal/accuracy dùng link GitHub.
   */
  reportFormUrl: 'https://www.facebook.com/CVA4com' as string,
  /** Thống kê lượt xem. 'ga4' dùng cookie: đổi hoặc tắt thì sửa mục Thống kê ở lib/legal.ts cho khớp. */
  analytics: { provider: 'ga4' as 'none' | 'ga4' | 'cloudflare' | 'goatcounter', token: 'G-0SM6SYKD3T' },
};

// Nội dung nhạy cảm về sức khỏe (mang thai, thực đơn) chỉ lên web khi đã có người chuyên môn duyệt:
// đổi `reviewed: true` trong file nội dung. Khi chạy `npm run dev` hoặc build với SHOW_DRAFTS=1 thì vẫn thấy để duyệt.
export const SHOW_DRAFTS = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';
export function isDraft(d: { sensitive?: boolean; reviewed: boolean }) { return d.sensitive !== false && !d.reviewed; }
export function isPublic(d: { sensitive?: boolean; reviewed: boolean }) { return SHOW_DRAFTS || !isDraft(d); }

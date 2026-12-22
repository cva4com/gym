// Chuỗi giao diện cho script trên trình duyệt: trang chỉ gửi kèm chuỗi của ngôn ngữ đang xem, không tải cả từ điển.
export type T = (key: string, vars?: Record<string, string | number>) => string;
export function fromStrings(strings: Record<string, string>): T {
  return (key, vars) => Object.entries(vars ?? {}).reduce((s, [k, v]) => s.replace(`{${k}}`, String(v)), strings[key] ?? key);
}

# Test: 002 — Chuyển đổi mẫu 3D

- Đồng bộ với spec: CR-1

## Test tự động
- **Framework:** Vitest (đã có) · **Lệnh chạy:** `npm test`
- **Đã viết** trong `tests/illustrations.test.ts`: bài nào có ảnh Năng lượng thì đủ nam, nữ, động và tĩnh (AC-8). Không bắt buộc bài thêm sau này phải có ngay, vì bài thiếu ảnh tự ẩn nút; `path3d()` trả về null khi thiếu ảnh (AC-5).

## Kiểm thử tự động — Bruno
Không áp dụng: site tĩnh, không có API.

## Load test
Không áp dụng: không có máy chủ xử lý. Lượng ảnh tải được kiểm ở FE-7.

## Checklist test thủ công

### FE / UI
Lần test gần nhất: chưa test

| # | Mục kiểm thử | Kết quả | Thời gian | Ghi chú |
|---|---|---|---|---|
| FE-1 | Mở Squat ở máy tính và điện thoại 360px → nút Cổ điển / Năng lượng cùng hàng với Nam / Nữ, không tràn; bản tiếng Anh ghi Classic / Energy (AC-1) | ⬜ Chưa test | | |
| FE-2 | Bấm Năng lượng rồi Nữ → hiện mẫu nữ vàng, trang không tải lại, hình không nhảy vị trí (AC-2) | ⬜ Chưa test | | |
| FE-3 | Chọn Năng lượng, mở bài Hít đất, rồi tải lại trang → vẫn là mẫu vàng, không nháy mẫu xám (AC-3) | ⬜ Chưa test | | |
| FE-4 | Mở bằng cửa sổ ẩn danh → thấy mẫu Cổ điển (AC-4) | ⬜ Chưa test | | |
| FE-5 | Tạm đổi tên ảnh vàng của một bài rồi build → bài đó không có nút, vẫn hiện mẫu xám dù đã chọn Năng lượng (AC-5) | ⬜ Chưa test | | |
| FE-6 | Đổi mẫu → ô màu Cơ chính, Cơ phụ đổi theo (AC-6) | ⬜ Chưa test | | |
| FE-7 | Mở tab Network, tải lại trang → chỉ có 1 ảnh động của mẫu đang chọn (AC-7) | ⬜ Chưa test | | |
| FE-8 | Mở lần lượt vài bài có dụng cụ (tạ đơn, xà, dây, xe đạp) → mẫu vàng cầm đúng dụng cụ, đúng cơ được tô (AC-8) | ⬜ Chưa test | | |
| FE-9 | Trang chủ, thư viện, nhóm cơ, chương trình và "Bài tập liên quan" vẫn dùng mẫu xám (AC-9) | ⬜ Chưa test | | |
| FE-10 | Dùng phím Tab và Enter đổi được mẫu; theme tối đọc rõ nút (AC-1) | ⬜ Chưa test | | |

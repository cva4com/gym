# Spec: 002 — Chuyển đổi mẫu 3D

- Trạng thái: Đang triển khai
- Cập nhật gần nhất: CR-1 · 2026-12-25 13:49 · Model: Opus 5.6
- Liên quan: 001-gym-a4 (AC-15, AC-31, AC-32)

## Mục tiêu
Ở trang chi tiết bài tập, người xem đổi được hình minh họa giữa mẫu 3D hiện tại (xám) và mẫu mới màu năng lượng (vàng), cả nam và nữ.

## Phạm vi
- **Bao gồm:** trang chi tiết của 60 bài tập (`/{lang}/exercises/{slug}/`), tiếng Việt và tiếng Anh.
- **Ngoài phạm vi (để sau):** hình ở trang chủ, thư viện, nhóm cơ, chương trình, xu hướng, đối tượng, blog và thẻ "Bài tập liên quan" ở cuối trang chi tiết; hai mẫu hoạt hình và ma-nơ-canh; xoay mẫu 3D trực tiếp trên web.

## Yêu cầu và tiêu chí nghiệm thu
| Mã | Tiêu chí nghiệm thu | Phần | CR |
|---|---|---|---|
| AC-1 | Khung hình ở trang chi tiết có nút **Cổ điển / Năng lượng** (tiếng Anh: Classic / Energy), nằm cùng hàng với nút Nam / Nữ | FE | CR-1 |
| AC-2 | Bấm nút thì hình đổi ngay, không tải lại trang, cùng động tác và cùng góc nhìn; kết hợp được với Nam / Nữ (4 hình) | FE | CR-1 |
| AC-3 | Lựa chọn được nhớ khi sang bài khác và khi mở lại web; không nháy mẫu cũ khi tải trang | FE | CR-1 |
| AC-4 | Lần đầu vào web vẫn thấy mẫu Cổ điển; đổi được mặc định bằng một dòng cấu hình | FE | CR-1 |
| AC-5 | Bài chưa có đủ ảnh Năng lượng thì không hiện nút và luôn dùng mẫu Cổ điển, kể cả khi người dùng đã chọn Năng lượng ở bài khác | FE | CR-1 |
| AC-6 | Ô màu chú thích Cơ chính / Cơ phụ đổi theo mẫu đang xem | FE | CR-1 |
| AC-7 | Trình duyệt chỉ tải ảnh động của mẫu đang xem, không tải sẵn mẫu kia | FE | CR-1 |
| AC-8 | Đủ ảnh Năng lượng cho 60 bài, nam và nữ, ảnh động và ảnh tĩnh | Ảnh | CR-1 |
| AC-9 | Các trang khác giữ nguyên như hiện tại | FE | CR-1 |

## Giả định
- "Việc chuyển đổi ảnh để làm sau" được hiểu là **hình ở các trang khác để sau**. Đã xác nhận: làm đủ 60 bài.
- Tên nút là "Cổ điển" và "Năng lượng".
- Dự án đang ở giai đoạn phát triển. Tính năng chỉ sửa phía web, không có API.

## Mockup
- Trạng thái: ✅ Đã duyệt 2026-12-25 14:00 · Thư mục: `docs/mockups/`

### M1. Chi tiết bài tập (sửa)
- Dựa trên: giao diện đang chạy (commit bf6725f). Ảnh vàng trong mockup là ảnh render thật của bài squat.
- Thay đổi: thêm nút Cổ điển / Năng lượng; ô màu chú thích đổi theo mẫu.

| Cổ điển (mặc định) | Năng lượng |
|---|---|
| ![Cổ điển](../../mockups/002-chuyen-doi-mau-3d-mockup-01-chi-tiet-bai-tap-co-dien.png) | ![Năng lượng](../../mockups/002-chuyen-doi-mau-3d-mockup-01-chi-tiet-bai-tap.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/002-chuyen-doi-mau-3d-mockup-01-chi-tiet-bai-tap.html)

Trạng thái khác: [Mẫu nữ, theme tối](../../mockups/002-chuyen-doi-mau-3d-mockup-01-chi-tiet-bai-tap-nu-toi.png) · [Điện thoại 390px](../../mockups/002-chuyen-doi-mau-3d-mockup-01-chi-tiet-bai-tap-mobile.png)

# Thiết kế Gym A4

## Giao diện
- Mockup đã duyệt là chuẩn, nằm ở `docs/mockups/`, được dẫn từ từng `spec.md`. Tên file: `NNN-ten-mockup-NN-man-hinh[-trang-thai][-mobile]`.
- Màu, khoảng cách, thành phần dùng chung: `src/styles/global.css`. Dùng biến CSS, không viết mã màu trong trang.

| Biến | Sáng | Tối | Dùng cho |
|---|---|---|---|
| `--bg` / `--surface` | `#FAFAF7` / `#FFFFFF` | `#0F1115` / `#171A21` | nền, thẻ |
| `--text` / `--muted` | `#16181D` / `#555B69` | `#EDEEF0` / `#A3A9B6` | chữ |
| `--brand` | `#C2410C` | `#FF7A3D` | nút chính, nhấn |
| `--accent` | `#06704F` | `#3CCB9A` | nhấn phụ |

- Phông chữ hệ thống. Điểm gãy: 900px (ẩn menu trên) và 760px (hiện thanh dưới). Phải dùng được từ bề rộng 360px.
- Theme, hình nam/nữ và mẫu 3D được đặt trong `<head>` trước khi vẽ trang để không nháy.
- Logo là hai link: **Gym** về trang chủ ngôn ngữ đang xem (từ trang chủ thì về `/gym/`), **A4** về https://cva4.com.

## Hình minh họa
Bộ hình chọn ở `src/config/site.ts` (`illustrations`: `3d` hoặc `vector`); mỗi bài có thể ghi đè. Bài thiếu ảnh 3D tự dùng hình vector.

| Bộ | Thư mục trong `public/illustrations/` | Dùng ở |
|---|---|---|
| Cổ điển (xám) | `3d/` | mọi trang |
| Năng lượng (vàng) | `3d-energy/` | chỉ trang chi tiết bài tập, có nút đổi |
| Tư thế tĩnh | `poses/` | Xu hướng, Tập cho ai, Blog |
| Đúng / sai | `form/`, `form-energy/` | 24 bài có file trong `src/content/forms/` |

- Mỗi bài có 4 ảnh mỗi bộ: `{bài}-{m|f}.webp` (động) và `{bài}-{m|f}-poster.webp` (tĩnh). Nhóm cơ: `muscle-{nhóm}-{m|f}-poster.webp`.
- Màu cơ: cơ chính đỏ, cơ phụ cam. Mẫu Năng lượng theo bảng màu vàng, cam, đỏ, xanh điện, quần áo đen.
- Đường nối khớp ở hình đúng/sai vẽ bằng SVG từ `src/data/form-points.json`, không nằm trong ảnh. Hai mẫu lệch khung tới 16 px nên mỗi mẫu có tọa độ riêng.

## Mẫu 3D gốc
File `.blend`, `.glb` và script Python dựng hình **không có trong git** (quá nặng). Bản lưu trên máy: `_luu-tru/3d/`, xem `_luu-tru/DOC-TRUOC.md`.

- Lưới cơ thể và khung xương lấy từ dữ liệu của MakeHuman, giấy phép CC0, dùng thương mại được. Cơ, màu, quần áo, tư thế tự dựng.
- Có 4 mẫu, mỗi mẫu nam và nữ, chung khung 54 xương: Cổ điển, Năng lượng (đang dùng trên web), hoạt hình, ma-nơ-canh bóng (chưa dùng). Mẫu hoạt hình không tô được nhóm cơ.
- File `.glb` không có động tác, nên hình động trên web phải render sẵn ra webp.

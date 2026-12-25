# Changelog: 001 — Gym A4

## CR-3 · 2026-12-21 23:47 · Model: Opus 5.5
- **Loại:** Đổi hành vi

### Prompt
```text
hình minh họa giải phẫu có thể thay đổi và cấu hình
tạm thời dùng A: Vecor như mockup, nâng cấp sau
```

### Câu hỏi làm rõ
| # | Câu hỏi | Trả lời của người dùng |
|---|---|---|
| 1 | Mockup đã sẵn sàng. Bạn duyệt chưa? | (góp ý bằng tin nhắn → Cần sửa mockup, xem CR-2) |
| 2 | Bản thật dùng loại hình minh họa giải phẫu nào? | tạm thời dùng A: Vecor như mockup, nâng cấp sau |

### Đã sửa
- spec: thêm AC-32
- plan: ghi quyết định vào T26; T27 thêm AC-32 và lớp nguồn minh họa theo cấu hình
- test: thêm FE-27

## CR-2 · 2026-12-21 23:50 · Model: Opus 5.5
- **Loại:** Đổi hành vi

### Prompt
```text
thêm Mockup khác tập truy vào hình minh họa hình người giống thật hơn, cơ bắp thật hơn, hình người có thể là nữ
```
(kèm 3 ảnh tham khảo: hình người 3D giải phẫu, tô đỏ nhóm cơ, nút Nam/Nữ)

### Câu hỏi làm rõ
Không có ("tập truy" hiểu là "tập trung").

### Đã sửa
- spec: thêm AC-31; thêm mockup M5
- plan: thêm T26, T27
- test: thêm FE-25, FE-26

## CR-1 · 2026-12-21 23:25 · Model: Opus 5.5
- **Loại:** Tạo tính năng

### Prompt
```text
lên kế hoạch tạo trang web Gym A4:

* hướng dẫn tập thể dục, tập thể hình tại nhà, văn phòng, nơi công cộng
* bài tập dựa dùng tay không hoặc các thiết bị như: xe đạp, tạ, xà đơn, chạy .v.v.
* giới thiệu các xu hương tập thể dục truyền thống, hiện đại, cho các đối tượng khác nhau
* có các bài báo, ảnh, video, blog chủ đề về thể dục, thể hình, cách lên thực đơn .v.v.
* có 2 theme sáng tối
* hỗ trợ nhiều ngôn ngữ nhất có thể
* phải hỗ trợ ngôn ngữ của các quốc gia quan tâm nhiều đến thể dục, thể hình:
   * Mỹ
   * Trung Quốc
   * Ba Lan
   * Úc
   * Vương quốc Anh
   * Canada
   * Nga
   * New Zealand
   * Hàn Quốc
   * Singapore
   * Ấn Độ
   * Nhật Bản
   * Brazil
   * Pháp
   * Đức
   * Việt Nam
   * .v.v.
* không có chức năng Login
* khi chạy trên điện thoại có chức năng: sử dụng camera để đếm số lần tập: one two, three .v.v.
* chức năng mua sắm (liệt kê sản phẩm và link đến bên thứ 3)
* thêm chức năng quan trọng khác nếu cần
* thêm các thông tin quan trọng khác nếu cần
* hãy hỏi thêm những vấn đề chưa dõ
```

```text
đây là web app: ứng dụng truy cập qua cva4.com/gym
```

```text
Github Pages sau này có thể sẽ chuyển sang Cloudflare Pages
```

### Câu hỏi làm rõ
| # | Câu hỏi | Trả lời của người dùng |
|---|---|---|
| 1 | Nội dung bài viết, ảnh, video sẽ lấy từ đâu? | Kết hợp cả hai |
| 2 | Dịch nội dung sang nhiều ngôn ngữ bằng cách nào? | AI dịch toàn bộ, duyệt ngôn ngữ chính |
| 3 | Chức năng mua sắm liên kết tới đâu? | Affiliate theo quốc gia |
| 4 | Camera đếm số lần tập, bản đầu hỗ trợ những bài nào? | 5-6 bài phổ biến |
| 5 | Chi phí vận hành và nguồn thu mong muốn thế nào? | Gần 0 đồng, thu từ affiliate |
| 6 | Xác nhận yêu cầu (lần 1) | Tôi muốn bổ sung thông tin |
| 7 | Tên miền cva4.com hiện đang chạy trên đâu? | Tôi sẽ gõ câu trả lời → "Github Pages sau này có thể sẽ chuyển sang Cloudflare Pages" |
| 8 | Xác nhận yêu cầu (lần 2) | Đúng, hãy bắt đầu |

### Đã sửa
- spec: tạo AC-1 → AC-30
- plan: tạo T1 → T24
- test: tạo Checklist FE, PWA/Camera, Nội dung, Triển khai

## Nhật ký triển khai
- 2026-12-24 16:00 — T11, T12 hoàn thành (Opus 5.6): Xu hướng, Tập cho ai, Blog, Dinh dưỡng, Thêm. Soạn 12 xu hướng, 6 đối tượng, 10 bài viết, 10 thực đơn (en + vi). Trang mang thai và thực đơn ẩn tới khi được duyệt. Thêm 47 test
- 2026-12-24 15:40 — Người dùng duyệt mockup M9–M16
- 2026-12-24 15:35 — T21: đủ 60 bài tập và 10 chương trình (en + vi) (Opus 5.6). Sửa số hiệp tiếng Anh ở trang chi tiết bản tiếng Việt, tên nhóm cơ "Cầu vai" bị thiếu; thẻ buổi tập dùng ảnh 3D tĩnh, bài chưa có ảnh 3D dùng vector. Tổng 115 test đạt
- 2026-12-22 23:55 — T10 hoàn thành (Opus 5.6): 5 chương trình, trang danh sách, chi tiết, tạo lịch. Thêm 11 test, tổng 47 test đạt
- 2026-12-22 23:46 — Người dùng duyệt mockup M6–M8
- 2026-12-22 23:42 — T10: xong thuật toán tạo lịch và 11 test; vẽ mockup M6–M8, chờ duyệt (Opus 5.6)
- 2026-12-22 23:18 — T17, T18, T19 hoàn thành (Opus 5.6). Cửa hàng không hiện giá (khác M4). Thêm 12 test, tổng 25 test đạt. Chân trang thêm link Công cụ, Cửa hàng, nút cài ứng dụng
- 2026-12-22 13:15 — T15, T16, T14 hoàn thành (Opus 5.5). Thêm Vitest, 13 test đạt. Workflow chạy `npm test` trước build
- 2026-12-22 00:10 — T2, T4, T5, T6, T7, T8, T9, T13, T23, T26, T27 hoàn thành; T21 16/60 bài (Opus 5.5) · CR-3. Còn T15–T16 (đếm rep camera)
- 2026-12-21 23:47 — Người dùng duyệt mockup M1–M5, yêu cầu lưu vào G:\GitHub\gym và bắt đầu code FE/UI
- 2026-12-21 23:47 — Chốt hình vector, cấu hình đổi được (Opus 5.5) · CR-3
- 2026-12-21 23:50 — Thêm mockup M5 minh họa giải phẫu nam/nữ (Opus 5.5) · CR-2
- 2026-12-21 23:25 — Lập spec, plan, test, mockup (Opus 5.5) · CR-1

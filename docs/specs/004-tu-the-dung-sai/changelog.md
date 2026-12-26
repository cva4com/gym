# Changelog: 004 — Tư thế đúng và sai

## CR-1 · 2026-12-25 17:37 · Model: Opus 5.6
- **Loại:** Tạo tính năng

### Prompt
```text
Lên kế hoạch cho chức năng mới:

* Tư thế sai và tư thế đúng (tham khảo ảnh đính kèm)
* Cảnh báo: thông tin này chỉ có mục đích tham khảo. Hãy liên hệ với chúng tôi để chỉnh sửa/báo cáo thông tin bị sai lệch
* Thêm 1 trang chi tiết cung cấp đủ thông tin hơn về cảnh báo ở trên.
* Tài liệu tham khảo: bài viết, báo cáo, trang uy tín, ảnh người tập thật, video người tập thật .v.v.
```
Ảnh đính kèm: hai hình plank, hình trên có dấu X đỏ và đường nối vai, hông, cổ chân bị gãy; hình dưới có dấu tích xanh và đường nối thẳng.

### Câu hỏi làm rõ
| # | Câu hỏi | Trả lời của người dùng |
|---|---|---|
| 1 | Duyệt kế hoạch và mockup, người xem báo sai qua kênh nào? | Duyệt, dùng Google Form |

Những điều chưa rõ khác được ghi ở mục Giả định trong `spec.md`.

### Đã sửa
- spec: tạo AC-1 → AC-13, mockup M1, M2
- plan: tạo T1 → T13
- test: tạo FE-1 → FE-15

## Nhật ký triển khai
- 2026-12-26 08:55 — Theo TAn: thêm nội dung Google Form bằng tiếng Anh vào phần hướng dẫn trong plan (Sonnet 5.6)
- 2026-12-26 08:50 — Theo TAn: nút báo sai tạm dùng https://www.facebook.com/CVA4com; thêm hướng dẫn tạo Google Form vào plan; trang Quyền riêng tư ghi theo kênh đang dùng (Sonnet 5.6)
- 2026-12-26 — TAn duyệt 25 video, đổi sang `watched: true` để hiện trên web
- 2026-12-26 08:37 — T2 đến T5, T13 hoàn thành: khu đúng và sai, tài liệu tham khảo, cảnh báo, trang legal/accuracy, sửa câu "được người duyệt" ở trang Giới thiệu; 454 test đạt, build 456 trang (Sonnet 5.6)
- 2026-12-25 18:21 — T9, T10, T11, T12 hoàn thành: thêm 16 bài, 24 lỗi, 172 ảnh. Tổng 24 bài, 40 lỗi, 288 ảnh, 60 nguồn chữ, 25 video chờ xem (Opus 5.6)
- 2026-12-25 18:07 — T6, T7, T8 hoàn thành cho đợt 1: 8 bài, 16 lỗi, 116 ảnh, nội dung en và vi, 20 nguồn chữ và 9 video chờ xem (Opus 5.6)
- 2026-12-25 17:48 — T1: mockup được duyệt, kênh liên hệ là Google Form
- 2026-12-25 17:37 — T1: vẽ xong 2 mockup, chờ duyệt (Opus 5.6)
- 2026-12-25 17:37 — T6: thử dựng plank đúng, võng hông, đẩy hông cao, nam và nữ, mẫu Cổ điển (Opus 5.6)

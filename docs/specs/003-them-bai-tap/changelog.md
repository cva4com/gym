# Changelog: 003 — Thêm bài tập mới

## CR-1 · 2026-12-25 14:50 · Model: Opus 5.6
- **Loại:** Tạo tính năng

### Prompt
```text
Lên kế hoạch thêm các bài tập khác:

* Bài tập plank chống cẳng tay
* Các bài tập Squat
* Các bài tập Yoga
* Các bài tập Thiền, hít thở sâu
* Các bài tập đơn giản cho trẻ em, thiếu niên
* Các bài tập nhằm kích thích phát triển chiều cao
* Các bài tập cho dân văn phòng tập trung vào: cổ, vai, gáy, thắt lưng, đầu gối
* Các bài tập Với Dây Mini Band, Dây kháng lực
* Nhóm chuyển động & kiểm soát cơ thể
   * Animal flow
   * Gyrotonic
   * Slacklining / Balance flow
   * .v.v.
* Nhóm "bay nhảy" & dụng cụ đặc thù
   * Bungee fitness
   * Kangoo jumps
   * Clubbell / Steel mace (chùy tập lực)
   * .v.v.
* Nhóm lai ghép & trải nghiệm ngoài trời
   * Rucking
   * Paddleboard yoga / Aqua cycling
   * Capoeira / Flow arts
   * HYROX (dạng thi đấu/chuỗi bài lai)
   * .v.v.
* Chó úp mặt nâng chân kết hợp đưa gối
* Các bài tập với bàn, ghế .v.v.
* Các bài tập với vật nặng có sẵn như xô nước, thớt
* .v.v.
```

### Câu hỏi làm rõ
| # | Câu hỏi | Trả lời của người dùng |
|---|---|---|
| 1 | Duyệt kế hoạch và mockup để bắt đầu làm (thẻ lựa chọn, 2026-12-25 15:50) | Duyệt, làm lần lượt 5 đợt |

Những điều chưa rõ khác được ghi ở mục Giả định trong `spec.md`.

### Đã sửa
- spec: tạo AC-1 → AC-14, mockup M1 → M4
- plan: tạo T1 → T18
- test: tạo FE-1 → FE-16

## Nhật ký triển khai
- 2026-12-25 14:50 — T1: vẽ xong 4 mockup, chờ duyệt (Opus 5.6)
- 2026-12-25 15:50 — T1: mockup được duyệt
- 2026-12-25 16:00 — T2–T5: dữ liệu, trang chủ đề, vòng thở, nhóm Xu hướng (Opus 5.6). Bộ lọc Dụng cụ chỉ hiện dụng cụ đã có bài, nên Mini band, Đồ có sẵn trong nhà... hiện dần theo đợt. Vòng thở thêm ô "Báo tiếng khi hết giờ" vì mockup ghi tiếng báo tắt được.
- 2026-12-25 16:12 — T7, T18 (phần 1a): 6 bài Plank, chủ đề Plank; test và build đạt, xem ở 1280, 390, 360px (Opus 5.6)
- 2026-12-25 16:39 — T7 (phần 1b): 7 bài Squat, chủ đề Squat; 257 test đạt, build được, xem ở 1280, 390, 360px (Opus 5.6)
- 2026-12-25 17:21 — T8–T10, T18 (đợt 2): 18 bài Văn phòng, thở và thiền, ba trang chủ đề, chương trình Cổ vai lưng 5 phút; 297 test đạt, build được, xem ở 1280, 390, 360px. Sửa Thư viện bị tràn ngang trên điện thoại khi có từ 5 chủ đề (Opus 5.6)
- 2026-12-25 18:00 — T11–T13, T18 (đợt 3): 20 bài Yoga, trẻ em, tuổi đang lớn, chương trình Yoga 15 phút; trang Trẻ em (2 trang) và Tuổi đang lớn ẩn chờ người chuyên môn duyệt, danh sách câu cần duyệt ở plan.md. Trang Thanh thiếu niên thêm nhóm Bật nhảy tốt hơn. 342 test đạt, build được, xem ở 1280, 390, 360px (Opus 5.6)
- 2026-12-25 18:59 — T14–T15, T18 (đợt 4): 21 bài Dây kháng lực, bàn ghế, đồ trong nhà, hai trang chủ đề, chương trình Mini band 20 phút và Đồ trong nhà 20 phút; 388 test đạt, build được, xem ở 1280, 390, 360px (Opus 5.6)
- 2026-12-25 19:26 — T16–T17, T18 (đợt 5): 11 bài và 15 cách tập ở Xu hướng, trang Vận động sàn; thêm loại dụng cụ Dụng cụ chuyên dụng vì 8 cách tập như Bungee, Yoga bay cần đồ riêng; 426 test đạt, build được. Đối chiếu AC-1 đến AC-14 với code: đủ 83 bài (143 bài tất cả), mỗi bài đủ hình nam, nữ ở hai mẫu, 14 chương trình, 27 cách tập, ba trang Trẻ em và Tuổi đang lớn không mở được trên bản build (Opus 5.6)

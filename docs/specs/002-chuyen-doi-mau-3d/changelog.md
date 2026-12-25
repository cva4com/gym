# Changelog: 002 — Chuyển đổi mẫu 3D

## CR-1 · 2026-12-25 13:49 · Model: Opus 5.6
- **Loại:** Tạo tính năng

### Prompt
```text
lên kế hoạch cho tính năng: chuyển đổi mẫu 3D

* mẫu hiện tại
* và mẫu mới tạo
   * gym-a4-nang-luong-nam
   * gym-a4-nang-luong-nu

để nhanh nhất thì chỉ hỗ trợ chuyển đổi ở những trang chi tiết của các bài tập
việc chuyển đổi ảnh để làm sau khi có thời gian
```

### Câu hỏi làm rõ
| # | Câu hỏi | Trả lời của người dùng |
|---|---|---|
| 1 | Duyệt kế hoạch và mockup, làm theo cách nào? | Làm đủ 60 bài nhưng chia nhỏ thành các đợt, mỗi đợt hoàn thành sau 20 hoặc 25 phút |

### Đã sửa
- spec: tạo AC-1 → AC-9, mockup M1
- plan: tạo T1 → T6
- test: tạo FE-1 → FE-10

## Nhật ký triển khai
- 2026-12-25 15:40 — T1 đợt 7: 60/60 bài có ảnh Năng lượng (Opus 5.6)
- 2026-12-25 15:31 — T1 đợt 6: 56/60 bài có ảnh Năng lượng (Opus 5.6)
- 2026-12-25 15:17 — T1 đợt 5: 49/60 bài có ảnh Năng lượng (Opus 5.6)
- 2026-12-25 15:01 — T1 đợt 4: 42/60 bài có ảnh Năng lượng (Opus 5.6)
- 2026-12-25 14:44 — T1 đợt 3: 35/60 bài có ảnh Năng lượng (Opus 5.6)
- 2026-12-25 14:29 — T1 đợt 2: 28/60 bài có ảnh Năng lượng (Opus 5.6)
- 2026-12-25 14:15 — T1 đợt 1: 21/60 bài có ảnh Năng lượng (Opus 5.6)
- 2026-12-25 14:00 — T3, T4, T5 hoàn thành (Opus 5.6). Chạy thử bằng Chrome tự động ở 360 và 1280px: đổi mẫu, nam/nữ, nhớ lựa chọn, bài thiếu ảnh, chỉ tải ảnh đang xem đều đạt
- 2026-12-25 14:00 — Người dùng duyệt mockup M1
- 2026-12-25 13:49 — T2: vẽ mockup M1; render thử squat và hít đất, nam và nữ (Opus 5.6)

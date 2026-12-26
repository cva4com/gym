# Changelog: 005 — Chia sẻ lịch tập

## CR-2 · 2026-12-26 09:36 · Model: Opus 5.6
- **Loại:** Đổi hành vi

### Prompt
```text
Duyệt, nhưng giữ được nhiều lịch
```
Lựa chọn trên thẻ hỏi ở CR-1.

### Câu hỏi làm rõ
| # | Câu hỏi | Trả lời của người dùng |
|---|---|---|
| 1 | Duyệt màn hình "Lịch của tôi" để đưa code vào web chưa? | Duyệt, đưa code vào web |

### Đã sửa
- spec: sửa AC-4, AC-5; thêm AC-11 → AC-13; sửa M2, M3
- plan: thêm T6, T7
- test: sửa FE-4, FE-5; thêm FE-13 → FE-15

## CR-1 · 2026-12-26 09:20 · Model: Opus 5.6
- **Loại:** Tạo tính năng

### Prompt
```text
Thêm chức năng mới: Chia sẻ lịch tập -> 1 link -> người khác mở link ra lịch tập đã chưa sẻ -> lưu thành lịch tập của mình
```

### Câu hỏi làm rõ
| # | Câu hỏi | Trả lời của người dùng |
|---|---|---|
| 1 | Duyệt giao diện chia sẻ lịch tập để đưa code vào web chưa? | Duyệt, nhưng giữ được nhiều lịch |

Những điều chưa rõ khác được ghi ở mục Giả định trong `spec.md`.

### Đã sửa
- spec: tạo AC-1 → AC-10, mockup M1 → M4
- plan: tạo T1 → T5
- test: tạo FE-1 → FE-12

## Nhật ký triển khai
- 2026-12-26 09:48 — Mockup được duyệt; T1, T3, T4, T5, T7 hoàn thành, chép code vào repo. 465 test đạt, build 458 trang, chạy thử trên Chrome ở 1280, 390, 360px (Opus 5.6)
- 2026-12-26 09:36 — T6 hoàn thành, dựng bản chạy thử T7 và chụp lại mockup, chờ duyệt M2, M3: 465 test đạt (Opus 5.6)
- 2026-12-26 09:20 — T1: dựng bản chạy thử ngoài repo và chụp mockup, chờ duyệt. T2 hoàn thành: 461 test đạt (Opus 5.6)

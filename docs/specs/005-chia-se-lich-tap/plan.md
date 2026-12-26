# Plan: 005 — Chia sẻ lịch tập

- Model lập Plan: Opus 5.6 · Trạng thái: Hoàn thành code, chờ test thủ công
- Đồng bộ với spec: CR-2

## Thiết kế

### Lưu lịch ở đâu
| Phương án | Ưu điểm | Nhược điểm |
|---|---|---|
| ✅ Cả lịch nằm trong link, sau dấu `#` | 0 đồng, không cần máy chủ, không có dữ liệu người dùng phải bảo vệ, link không hết hạn | Link dài khoảng 100 đến 250 ký tự; không thu hồi và không cập nhật được |
| Lưu trên máy chủ, link ngắn | Link ngắn, cập nhật và thu hồi được | Cần máy chủ và cơ sở dữ liệu, có chi phí, phải chống lạm dụng và sửa trang Quyền riêng tư |

Muốn link ngắn sau này thì thêm dịch vụ rút gọn trước trang này, không phải đổi định dạng.

### Định dạng link
`https://cva4.com/gym/vi/programs/shared/#p={mã}`

- Mã gồm phiên bản, 3 ký tự kiểm tra (phát hiện link bị cắt), các lựa chọn của lịch, rồi từng buổi. Chi tiết ở đầu file `src/lib/share.ts`.
- Mỗi bài là 4 ký tự tính từ tên file. Thêm bài mới không ảnh hưởng link cũ; **đổi tên file bài tập thì link cũ mất bài đó** (AC-7). Test báo lỗi nếu hai bài trùng mã.
- Số hiệp, số phút không nằm trong link mà lấy từ thư viện khi mở, nên link không chứa chữ tự do và không chèn được nội dung lạ.
- Các danh sách trong `share.ts` (nơi tập, dụng cụ...) chỉ được thêm vào cuối.

### Lưu nhiều lịch
- Lịch đang theo vẫn nằm ở `gymA4.plan.v1` như cũ, các lịch khác ở `gymA4.plans.v1`. Người đang dùng web không mất lịch và tiến độ.
- Hai lịch có cùng lựa chọn và cùng bài được coi là một, nên không lưu trùng.
- Tiến độ ghi theo đúng lịch, kể cả khi tab khác vừa đổi lịch.

### Quyền riêng tư
- Phần sau `#` không được trình duyệt gửi lên máy chủ. `Base.astro` cắt phần này khỏi địa chỉ gửi cho Google Analytics.
- Trang xem lịch có `noindex` và không nằm trong sitemap.
- Trang Quyền riêng tư thêm hai câu về chia sẻ lịch.

### File thay đổi
| File | Thay đổi |
|---|---|
| `src/lib/share.ts` | Mới: tạo và đọc mã |
| `src/lib/sharePanel.ts`, `src/components/SharePanel.astro` | Mới: khung chia sẻ |
| `src/lib/planView.ts` | Mới: phần vẽ lịch tuần, chuyển từ trang tạo lịch để dùng chung |
| `src/pages/[lang]/programs/shared/index.astro` | Mới: trang xem lịch được chia sẻ |
| `src/pages/[lang]/programs/builder/index.astro`, `programs/index.astro`, `programs/[slug].astro` | Nút Chia sẻ; danh sách "Lịch của tôi"; bỏ câu hỏi thay lịch |
| `src/lib/active.ts` | Cất, đổi, đổi tên, xóa lịch |
| `src/lib/planner.ts` | Tách `planItem`, cho phép dùng `REST`; kết quả tạo lịch không đổi |
| `src/components/SessionStyles.astro` | Nhận CSS lịch tuần từ trang tạo lịch |
| `src/i18n/ui.ts`, `src/lib/legal.ts` | Chuỗi en và vi, trang Quyền riêng tư |
| `src/layouts/Base.astro`, `astro.config.mjs` | Google Analytics, sitemap |
| `tests/share.test.ts`, `tests/programs.test.ts` | Test mới |

**Nguyên tắc:** sửa ít nhất, theo cách viết có sẵn, không format lại code, không thêm thư viện.

## Tổng quan phân công Model
| Model | Số việc | Công sức (điểm) | Tỷ lệ công sức |
|---|---|---|---|
| SONNET | 6 | 15 | 75% |
| OPUS | 1 | 5 | 25% |

## Danh sách công việc
> Sonnet KHÔNG được triển khai các việc gắn nhãn [OPUS].

### Phần FE / UI
#### T1. Mockup `[SONNET]`
- **AC:** AC-1, AC-4, AC-5, AC-6, AC-12, AC-13 · **Công sức:** 2 · **Phụ thuộc:** —
- **Trạng thái:** ✅ Hoàn thành
#### T2. Mã hóa và đọc link, test `[OPUS]`
- **AC:** AC-2, AC-3, AC-6, AC-7, AC-8 · **Công sức:** 5 · **Phụ thuộc:** —
- **Lý do cần Opus:** định dạng khó đổi sau khi link đã được gửi đi
- **Trạng thái:** ✅ Hoàn thành
#### T3. Khung chia sẻ ở 3 trang `[SONNET]`
- **AC:** AC-1, AC-10 · **Công sức:** 3 · **Phụ thuộc:** T1, T2
- **Trạng thái:** ✅ Hoàn thành
#### T4. Trang xem lịch được chia sẻ `[SONNET]`
- **AC:** AC-3, AC-4, AC-5, AC-6, AC-7, AC-9 · **Công sức:** 3 · **Phụ thuộc:** T1, T2
- **Trạng thái:** ✅ Hoàn thành
#### T5. Google Analytics, sitemap, trang Quyền riêng tư `[SONNET]`
- **AC:** AC-8 · **Công sức:** 1 · **Phụ thuộc:** T4
- **Trạng thái:** ✅ Hoàn thành
#### T6. Lưu nhiều lịch kèm tiến độ, test `[SONNET]`
- **AC:** AC-4, AC-5, AC-11 · **Công sức:** 3 · **Phụ thuộc:** T2
- **Trạng thái:** ✅ Hoàn thành
#### T7. Danh sách "Lịch của tôi" `[SONNET]`
- **AC:** AC-12, AC-13 · **Công sức:** 3 · **Phụ thuộc:** T1, T6
- **Trạng thái:** ✅ Hoàn thành

## Rủi ro và rollback
- **Mở link trong Zalo, Messenger:** ứng dụng dùng trình duyệt riêng nên lịch lưu ở đó không có trong Chrome hay Safari. Trang có câu nhắc, nhưng chưa thử trên điện thoại thật (FE-9).
- **Rollback:** bỏ commit là hết; lịch đã lưu trên máy người dùng vẫn mở được vì cùng định dạng với lịch tự tạo, nhưng các lịch đang cất sẽ không hiện.

## Git (người dùng tự làm)
- Commit gợi ý: `feat: share a workout plan with a link, keep several plans`

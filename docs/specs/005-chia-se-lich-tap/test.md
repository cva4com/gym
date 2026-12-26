# Test: 005 — Chia sẻ lịch tập

- Đồng bộ với spec: CR-2

## Test tự động
- **Framework:** Vitest (đã có) · **Lệnh chạy:** `npm test` · **File:** `tests/share.test.ts`, `tests/programs.test.ts`
  - 5.760 tổ hợp lựa chọn: mở link ra đúng lịch đã gửi, link dưới 300 ký tự (AC-2, AC-3).
  - Link bị cắt ở từng vị trí, bị sửa, khác phiên bản → không mở (AC-6).
  - Bài đã gỡ khỏi thư viện (AC-7); không có hai bài trùng mã; mã bài không đổi.
  - Nhiều lịch: đổi lịch giữ tiến độ, không lưu trùng, đổi tên, xóa, tab cũ không đè lịch đang theo (AC-4, AC-5, AC-11, AC-12, AC-13).

## Kiểm thử tự động — Bruno
Không áp dụng: site tĩnh, không có API.

## Load test
Không áp dụng: không có máy chủ xử lý.

## Checklist test thủ công

### FE / UI
Lần test gần nhất: chưa test

| # | Mục kiểm thử | Kết quả | Thời gian | Ghi chú |
|---|---|---|---|---|
| FE-1 | Trang tạo lịch: bấm "Chia sẻ" → hiện link; bấm "Chép link" → dán ra đúng link đó (AC-1, AC-2) | ⬜ Chưa test | | |
| FE-2 | Trên điện thoại: bấm "Gửi qua ứng dụng" → mở bảng chia sẻ của máy, gửi được qua Zalo (AC-1) | ⬜ Chưa test | | |
| FE-3 | Mở link trên máy khác → đúng ngày, bài, số hiệp như máy gửi (AC-3) | ⬜ Chưa test | | |
| FE-4 | Máy chưa theo lịch nào: bấm "Lưu thành lịch của tôi" → trang Chương trình hiện "Đang theo", 0 buổi đã xong, bấm Bắt đầu tập được (AC-4) | ⬜ Chưa test | | |
| FE-5 | Đang theo lịch khác, bấm lưu → lịch cũ và tiến độ còn nguyên, lịch mới nằm trong "Lịch của tôi" (AC-5, AC-11) | ⬜ Chưa test | | |
| FE-6 | Mở lại link của lịch đang theo → hiện "Mở lịch của tôi", không có nút lưu (AC-5) | ⬜ Chưa test | | |
| FE-7 | Xóa vài ký tự cuối link rồi mở → báo link không mở được (AC-6) | ⬜ Chưa test | | |
| FE-8 | Đang xem lịch được chia sẻ, đổi sang English → vẫn thấy lịch đó (AC-9) | ⬜ Chưa test | | |
| FE-9 | Mở link ngay trong Zalo và Messenger → đọc được lịch và câu nhắc mở bằng Chrome hoặc Safari (AC-4) | ⬜ Chưa test | | |
| FE-10 | Chia sẻ một chương trình có sẵn → người nhận mở đúng trang chương trình (AC-10) | ⬜ Chưa test | | |
| FE-11 | Mở link có bài đã gỡ → báo số bài đã bỏ (AC-7) | ⬜ Chưa test | | Test tự động đã phủ |
| FE-12 | Google Analytics, báo cáo trang: địa chỉ trang shared không có phần `#p=` (AC-8) | ⬜ Chưa test | | |
| FE-13 | Tập xong 1 buổi, theo lịch khác, rồi quay lại lịch đầu → vẫn còn 1 buổi đã xong (AC-11, AC-12) | ⬜ Chưa test | | |
| FE-14 | Trong "Lịch của tôi": bấm tên để xem, chia sẻ, đổi tên, xóa → đúng lịch đã chọn, xóa có hỏi lại (AC-13) | ⬜ Chưa test | | |
| FE-15 | Máy đã có lịch từ bản web cũ → sau khi cập nhật vẫn thấy lịch và tiến độ đó (AC-11) | ⬜ Chưa test | | |

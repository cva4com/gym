# Test: 004 — Tư thế đúng và sai

- Đồng bộ với spec: CR-1

## Test tự động
- **Framework:** Vitest (đã có) · **Lệnh chạy:** `npm test`
- **Viết mới (`tests/forms.test.ts`):**
  - Mỗi file `forms` trỏ tới bài có thật; đủ ảnh đúng và sai, nam và nữ, hai mẫu; có tọa độ khớp (AC-1, AC-4).
  - Bản en và vi có cùng số lỗi, cùng trường (AC-3); số thứ tự `mistake` có thật (AC-5).
  - Mỗi bài có từ 2 nguồn chữ và từ 1 ảnh hoặc video (AC-9); ảnh có tác giả, giấy phép, link gốc (AC-10).
  - Video `watched: false` không có trong bản build (AC-11).
  - Quét cụm từ cấm: "sẽ chấn thương", "chữa khỏi", "hết đau", "will injure", "cure" (AC-12).

## Kiểm thử tự động — Bruno
Không áp dụng: site tĩnh, không có API.

## Load test
Không áp dụng: không có máy chủ xử lý.

## Checklist test thủ công

### FE / UI
Lần test gần nhất: chưa test

| # | Mục kiểm thử | Kết quả | Thời gian | Ghi chú |
|---|---|---|---|---|
| FE-1 | Mở bài Plank → có 2 lỗi, mỗi lỗi một hình sai và một hình đúng, khớp mockup (AC-1) | ⬜ Chưa test | | |
| FE-2 | Che chữ, nhìn hình 24 bài → vẫn thấy khác nhau giữa đúng và sai; đường nối nằm đúng trên vai, hông, chân (AC-1, AC-2) | ⬜ Chưa test | | |
| FE-3 | Chuyển màn hình sang đen trắng → vẫn phân biệt được Sai và Đúng nhờ dấu ✕, ✓ và chữ (AC-2) | ⬜ Chưa test | | |
| FE-4 | Bấm Nam / Nữ, Cổ điển / Năng lượng → mọi hình đúng / sai đổi theo (AC-4) | ⬜ Chưa test | | |
| FE-5 | Bài Plank: "Lỗi thường gặp" còn "Nín thở", không còn "Võng hông" (AC-5) | ⬜ Chưa test | | |
| FE-6 | Đọc phần chữ của mỗi lỗi → có tư thế đúng, vì sao, cách sửa, dễ hiểu (AC-3) | ⬜ Chưa test | | |
| FE-7 | Mở một bài chưa có hình đúng / sai và một bài hít thở → vẫn có cảnh báo và hai nút (AC-6) | ⬜ Chưa test | | |
| FE-8 | Bấm "Tìm hiểu thêm" và link ở chân trang → mở trang cảnh báo, đủ các mục, bản tiếng Anh cũng có (AC-7) | ⬜ Chưa test | | |
| FE-9 | Bấm "Báo thông tin sai ở bài này", gửi thử → mở đúng kênh, có tên bài, bạn nhận được báo cáo (AC-8) | ⬜ Chưa test | | |
| FE-10 | Mở từng link nguồn của 24 bài → đúng trang, đúng bài tập (AC-9) | ⬜ Chưa test | | |
| FE-11 | Ảnh người thật có tác giả, giấy phép, link gốc mở được (AC-10) | ⬜ Chưa test | | |
| FE-12 | Mở trang khi chưa bấm video → không có kết nối tới YouTube; bấm thì phát đúng bài (AC-11) | ⬜ Chưa test | | |
| FE-13 | Đọc lại nội dung → không dọa chấn thương, không hứa chữa bệnh (AC-12) | ⬜ Chưa test | | |
| FE-14 | Có dòng "AI soạn, chưa có người duyệt"; đổi `reviewed: true` thì thành "có người duyệt" (AC-13) | ⬜ Chưa test | | |
| FE-15 | Xem ở điện thoại 360px, nền sáng và tối → không tràn ngang, hình không bị nhỏ quá (AC-1) | ⬜ Chưa test | | |

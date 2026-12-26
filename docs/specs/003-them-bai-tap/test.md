# Test: 003 — Thêm bài tập mới

- Đồng bộ với spec: CR-1

## Test tự động
- **Framework:** Vitest (đã có) · **Lệnh chạy:** `npm test`
- **Dùng lại:** test ảnh đủ nam, nữ, động, tĩnh (AC-2); test bản en và vi khớp nhau (AC-1); test chương trình đúng nơi tập, dụng cụ, thời lượng (AC-13).
- **Sửa:** số cách tập theo từng nhóm: 7, 6, 4, 4, 6 (AC-9); danh sách đối tượng có thêm Trẻ em (AC-11).
- **Viết mới:**
  - Mỗi bài trong chủ đề có thật, không trùng trong cùng một vùng (AC-5).
  - Chủ đề Trẻ em, Tuổi đang lớn có `sensitive: true` và không công khai khi chưa duyệt (AC-11).
  - Tạo lịch không bao giờ trả về bài thở (AC-8). Thêm bài mới thì lịch tạo mới có thể khác trước, còn lịch đã lưu giữ nguyên (AC-14).
  - Vòng thở tính đúng nhịp và thời gian còn lại (AC-7).
  - Quét cụm từ cấm như "tăng chiều cao", "chữa khỏi", "hết đau", "grow taller", "cure" trong nội dung mới (AC-12).

## Kiểm thử tự động — Bruno
Không áp dụng: site tĩnh, không có API.

## Load test
Không áp dụng: không có máy chủ xử lý.

## Checklist test thủ công

### FE / UI
Lần test gần nhất: chưa test

| # | Mục kiểm thử | Kết quả | Thời gian | Ghi chú |
|---|---|---|---|---|
| FE-1 | Mở Thư viện ở máy tính và điện thoại 360px → có khu "Chọn theo chủ đề", không tràn; bấm Plank mở đúng trang (AC-4) | ⬜ Chưa test | | |
| FE-2 | Trang Văn phòng: bấm Cổ, Vai gáy, Thắt lưng, Đầu gối → chỉ hiện bài của vùng đó; có dấu hiệu cần đi khám và nguồn (AC-5) | ⬜ Chưa test | | |
| FE-3 | Lọc Dụng cụ lần lượt Mini band, Đồ có sẵn trong nhà, Dây nhảy, Chùy tập, Bóng tập → chỉ ra bài dùng dụng cụ đó (AC-6) | ⬜ Chưa test | | |
| FE-4 | Thở hộp: chọn 1 phút, bấm Bắt đầu → đủ 4 nhịp mỗi nhịp 4 giây, tự dừng khi hết giờ; bấm Dừng giữa chừng được (AC-7) | ⬜ Chưa test | | |
| FE-5 | Bật "Không nín thở" → chỉ còn Hít vào và Thở ra (AC-7) | ⬜ Chưa test | | |
| FE-6 | Bật giảm chuyển động trong hệ điều hành → vòng thở không phóng to thu nhỏ, chữ và số vẫn chạy (AC-7) | ⬜ Chưa test | | |
| FE-7 | Tạo lịch tập ở nhà, tay không → không có bài thở, không có bài cần mini band hay chùy (AC-8) | ⬜ Chưa test | | |
| FE-8 | Tạo lịch tập có chọn Mini band → có bài mini band (AC-8) | ⬜ Chưa test | | |
| FE-9 | Xu hướng: bấm từng nhóm lọc → đúng số cách tập; Bungee và Gyrotonic có nhãn "Tập ở phòng có HLV" (AC-9, AC-10) | ⬜ Chưa test | | |
| FE-10 | Trang Gyrotonic, Animal Flow, HYROX → có câu không liên kết với thương hiệu và link trang chính thức; trang Giày bật → có câu đó và link bài của BC Medical Journal (AC-10) | ⬜ Chưa test | | |
| FE-11 | Bản build thường: không mở được trang Trẻ em, Tuổi đang lớn, không thấy trong Thư viện và sơ đồ trang; chạy `npm run dev` thì thấy kèm nhãn bản nháp (AC-11) | ⬜ Chưa test | | |
| FE-12 | Đọc lại trang Văn phòng, Tuổi đang lớn, Thở → không có câu nói tăng chiều cao, chữa hay hết đau (AC-12) | ⬜ Chưa test | | |
| FE-13 | Mở vài bài mới mỗi đợt ở cả Nam / Nữ và Cổ điển / Năng lượng → hình đúng động tác, đúng dụng cụ, đúng cơ được tô (AC-1, AC-2) | ⬜ Chưa test | | |
| FE-14 | Mở bài plank → tên "Plank chống cẳng tay", đường dẫn cũ vẫn vào được (AC-3) | ⬜ Chưa test | | |
| FE-15 | Bắt đầu 4 chương trình mới, đánh dấu xong một buổi → tiến độ được lưu (AC-13) | ⬜ Chưa test | | |
| FE-16 | Máy đang có lịch tập đã lưu từ trước → mở lại vẫn đúng lịch cũ (AC-14) | ⬜ Chưa test | | |

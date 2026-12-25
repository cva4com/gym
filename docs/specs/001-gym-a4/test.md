# Test: 001 — Gym A4

- Đồng bộ với spec: CR-3

## Test tự động
- **Framework:** **Vitest** (đã thêm). Playwright cho e2e: chưa thêm.
- **Đã có:** `tests/repcounter.test.ts`: 13 test (góc khớp; 6 bài × 20 lần đếm đúng 19–21; đứng yên, xuống nửa chừng, khuất khung, nhiễu 1 khung không đếm; cuốn tạ luân phiên; sửa số không âm). Kết quả 2026-12-22: 13/13 đạt.
- `tests/shop.test.ts`: 12 test (link theo quốc gia, nhãn affiliate, đoán quốc gia). Kết quả 2026-12-22: 12/12 đạt.
- **Đã chạy bằng Chrome tự động, máy chủ giả lập GitHub Pages (2026-12-22 23:18):** cửa hàng VN/US, lọc, nhớ quốc gia, 360px không tràn; đủ điều kiện cài PWA; tắt máy chủ vẫn mở được trang đã xem, công cụ, nhật ký, đếm rep (camera giả); nâng phiên bản dọn cache cũ. Tất cả đạt. Script không nằm trong repo.
- `tests/planner.test.ts`: 11 test, gồm 3.600 tổ hợp lựa chọn đều đúng nơi tập, dụng cụ, thời lượng, số buổi. Kết quả 2026-12-22: 11/11 đạt (tổng 36/36).
- `tests/programs.test.ts`: 11 test (dữ liệu 5 chương trình đúng bài, nơi tập, dụng cụ, thời lượng; tiến độ, sang tuần mới, dữ liệu hỏng; dịch số hiệp). Kết quả 2026-12-22: 11/11 đạt (tổng 47/47).
- **Cập nhật 2026-12-24:** thêm test cho bài giãn cơ, đơn vị số hiệp, bản en/vi khớp nhau của 60 bài. Ba test tạo lịch dựa vào việc thư viện thiếu bài được chuyển sang danh sách bài thu gọn. Tổng 115/115 đạt.
- `tests/menus.test.ts`: 15 test (thực đơn sát mức calo trong 4%, đủ đạm, món chay không có đồ động vật, danh sách đi chợ). `tests/content.test.ts`: 32 test (hình, bài tập, chương trình, sản phẩm được nhắc đều có thật; en và vi cùng bố cục). Kết quả 2026-12-24: đạt, tổng 162/162.
- **Đã chạy bằng Chrome tự động (2026-12-24 16:00):** 12 trang mới ở 1280, 390, 360px không tràn, sáng và tối; lọc, tìm, đổi giai đoạn, đổi ngày, nhớ món đã mua, chép danh sách, video chỉ gọi YouTube sau khi bấm, múi giờ Trung Quốc hiện thẻ thay thế.
- **Đã chạy bằng Chrome tự động (2026-12-22 23:52):** lọc, theo chương trình, tập và hoàn thành buổi, bỏ đánh dấu, tải lại vẫn giữ; tạo lịch, đổi bài, lưu, hỏi trước khi thay lịch; 360px không tràn; mở danh sách và tạo lịch khi tắt máy chủ.
- **Test sẽ viết:**
  - Đếm rep: cho chuỗi điểm khớp ghi sẵn từ video mẫu → số lần đúng, cho cả 6 bài (AC-22)
  - Công cụ BMI/TDEE/1RM: so với công thức chuẩn (AC-25)
  - Mọi trang build ra đều có hreflang đủ 20 ngôn ngữ; không có link thiếu tiền tố `/gym` (AC-1, AC-13)
- **Lệnh chạy:** `npm test` (chạy cả trong GitHub Actions trước khi build)

## Kiểm thử tự động — Bruno
Không áp dụng: Gym A4 là site tĩnh, không có API riêng.

## Checklist test thủ công

### Triển khai
Lần test gần nhất: chưa test

| # | Mục kiểm thử | Kết quả | Thời gian | Ghi chú |
|---|---|---|---|---|
| DEP-1 | Mở https://cva4.com/gym → hiện trang chủ, ảnh và CSS tải đủ (AC-1) | ⬜ Chưa test | | |
| DEP-2 | Mở https://cva4.com → trang chính cũ vẫn bình thường (AC-1) | ⬜ Chưa test | | |
| DEP-3 | Mở https://cva4.com/gym/vi/khong-ton-tai → trang 404 của Gym A4 (AC-1) | ⬜ Chưa test | | |
| DEP-4 | Build thử với `base` khác (giả lập Cloudflare) → site chạy, không sửa code (AC-2) | ⬜ Chưa test | | |
| DEP-5 | Kiểm tra hóa đơn GitHub: không phát sinh phí (AC-4) | ⬜ Chưa test | | |

### FE / UI
Lần test gần nhất: chưa test

| # | Mục kiểm thử | Kết quả | Thời gian | Ghi chú |
|---|---|---|---|---|
| FE-1 | Không có nút/trang đăng nhập, không có ô nhập email ở bất kỳ đâu (AC-3) | ⬜ Chưa test | | |
| FE-2 | Thiết bị để chế độ tối → web mở theme tối; bấm nút đổi theme → sáng; tải lại vẫn sáng, không nháy (AC-5) | ⬜ Chưa test | | |
| FE-3 | Xem trên điện thoại 360px, máy tính bảng, máy tính: không tràn ngang, chữ đọc được (AC-6) | ⬜ Chưa test | | |
| FE-4 | Dùng phím Tab đi qua menu, bộ lọc, nút → thấy rõ ô đang chọn, thao tác được hết (AC-7) | ⬜ Chưa test | | |
| FE-5 | Chạy Lighthouse mobile trang chủ và trang bài tập: đạt ngưỡng AC-8 (AC-8) | ⬜ Chưa test | | |
| FE-6 | Trình duyệt để tiếng Nhật, mở `/gym/` → chuyển sang `/gym/ja/` (AC-10) | ⬜ Chưa test | | |
| FE-7 | Đổi ngôn ngữ sang Deutsch ở menu → đang ở trang nào chuyển sang đúng trang đó bản tiếng Đức, tải lại vẫn giữ (AC-10) | ⬜ Chưa test | | |
| FE-8 | Kiểm tra đủ 20 ngôn ngữ trong danh sách chọn (AC-9) | ⬜ Chưa test | | |
| FE-9 | Mở `/gym/ar/` → bố cục từ phải sang trái, menu và nút đúng phía (AC-12) | ⬜ Chưa test | | |
| FE-10 | Xem mã nguồn trang → có thẻ `hreflang` cho các ngôn ngữ; sitemap có đủ (AC-13) | ⬜ Chưa test | | |
| FE-11 | Bài viết bản tiếng Ba Lan chưa duyệt → có dòng "Bản dịch tự động" (AC-11) | ⬜ Chưa test | | |
| FE-12 | Thư viện bài tập: lọc "Văn phòng" + "Tay không" → chỉ hiện bài phù hợp; bỏ lọc → hiện lại đủ (AC-14) | ⬜ Chưa test | | |
| FE-13 | Lọc theo dụng cụ "Xà đơn", nhóm cơ "Lưng", cấp độ "Mới tập" → kết quả đúng; không có kết quả → hiện thông báo rỗng (AC-14) | ⬜ Chưa test | | |
| FE-14 | Mở chi tiết "Squat": có các bước, ảnh, video, lỗi thường gặp, biến thể, lưu ý an toàn, nút "Đếm bằng camera" (AC-15) | ⬜ Chưa test | | |
| FE-25 | Trang chọn nhóm cơ: bấm "Mông" → danh sách bài tập mông; đổi Nữ → mọi hình chuyển sang hình nữ, tải lại vẫn giữ (AC-31) | ⬜ Chưa test | | |
| FE-26 | Chi tiết "Hít đất": ngực tô đỏ (cơ chính), vai trước và tay sau tô cam nhạt (cơ phụ), có mặt trước và sau (AC-31) | ⬜ Chưa test | | |
| FE-27 | Đổi cấu hình `illustrations` sang giá trị khác và build lại → hình đổi theo, trang không lỗi; bài chưa có hình mới tự dùng hình vector (AC-32) | ⬜ Chưa test | | |
| FE-15 | Tạo lịch: mục tiêu giảm mỡ, nơi tập văn phòng, không dụng cụ, 3 buổi/tuần → lịch chỉ có bài tay không, đủ 3 buổi (AC-16) | ⬜ Chưa test | | |
| FE-29 | Mở "Xà đơn công viên cho người mới" → bấm "Theo chương trình này" → "Bắt đầu", đánh dấu vài bài, "Hoàn thành buổi" → tiến độ 1/12, trang danh sách hiện thẻ "Đang theo" (AC-16) | ⬜ Chưa test | | |
| FE-30 | Tạo lịch, lưu, đóng rồi mở lại trình duyệt → lịch và tiến độ còn nguyên; tạo lịch khác → hỏi trước khi thay (AC-16) | ⬜ Chưa test | | |
| FE-31 | Mở "Giãn cơ tại bàn làm việc" và "Chạy bộ 20 phút không dừng" bản tiếng Việt → số hiệp hiện "giây", "phút", "mỗi bên", không còn chữ tiếng Anh; mọi bài đều có hình (AC-16, AC-32) | ⬜ Chưa test | | |
| FE-16 | Mục Xu hướng có cả nhóm truyền thống và hiện đại (AC-17) | ⬜ Chưa test | | |
| FE-17 | Mục Đối tượng có đủ 6 nhóm (AC-18) | ⬜ Chưa test | | |
| FE-18 | Blog có bài, ảnh, video; video chỉ tải khi bấm; mục Dinh dưỡng có thực đơn cho 3 mục tiêu (AC-19) | ⬜ Chưa test | | Thực đơn chỉ hiện khi chạy `npm run dev` cho tới khi được duyệt |
| FE-32 | Điện thoại: bấm "Thêm" → mở được Xu hướng, Tập cho ai, Blog, Dinh dưỡng; đổi được ngôn ngữ và giao diện tối (AC-17, AC-18, AC-19) | ⬜ Chưa test | | |
| FE-33 | Trên web thật: không có nhóm "Mang thai và sau sinh", trang Dinh dưỡng báo thực đơn đang chờ duyệt (AC-20) | ⬜ Chưa test | | |
| FE-34 | Bấm phát 6 video: Yoga, Thái cực quyền, Khí công, Calisthenics, "Ngồi 8 tiếng", "Hít đất sai ở đâu" → phát được và đúng nội dung (AC-19) | ⬜ Chưa test | | |
| FE-35 | Tính calo ở Công cụ rồi mở Dinh dưỡng → hiện lần tính gần nhất (AC-19, AC-25) | ⬜ Chưa test | | |
| FE-19 | Tìm "plank" ở bản tiếng Anh và "hít đất" ở bản tiếng Việt → có kết quả đúng ngôn ngữ; tắt mạng sau khi đã mở trang vẫn tìm được (AC-21) | ⬜ Chưa test | | |
| FE-20 | Hẹn giờ Tabata 20s/10s × 8 vòng chạy đúng, có âm báo; BMI 70kg 175cm = 22,9; TDEE và 1RM ra số hợp lý (AC-25) | ⬜ Chưa test | | |
| FE-21 | Nhật ký: thêm 3 buổi → xem theo tuần đúng; xuất file, xóa hết, nhập lại → dữ liệu quay về đủ (AC-26) | ⬜ Chưa test | | |
| FE-22 | Cửa hàng: chọn quốc gia Việt Nam → link Shopee/Lazada; chọn Mỹ → Amazon US; sản phẩm có `exclude` quốc gia đó bị ẩn (AC-28) | ⬜ Chưa test | | |
| FE-28 | Bấm thử link của từng sàn ở quốc gia mình quan tâm → ra đúng trang kết quả tìm kiếm (AC-28) | ⬜ Chưa test | | |
| FE-23 | Sau khi điền tài khoản affiliate: link sản phẩm có nhãn "Link affiliate", mở tab mới; xem mã có `rel="sponsored noopener"` (AC-29) | ⬜ Chưa test | | |
| FE-24 | Có đủ trang miễn trừ y tế, quyền riêng tư, công bố affiliate, giới thiệu, liên hệ; không có bảng hỏi cookie và trình duyệt không lưu cookie theo dõi (AC-30) | ⬜ Chưa test | | |

### Camera và PWA (test trên điện thoại thật: 1 iPhone, 1 Android tầm trung)
Lần test gần nhất: chưa test

| # | Mục kiểm thử | Kết quả | Thời gian | Ghi chú |
|---|---|---|---|---|
| CAM-1 | Bấm "Đếm bằng camera" lần đầu → hiện thông báo "Hình ảnh chỉ xử lý trên máy" và miễn trừ y tế trước khi trình duyệt hỏi quyền (AC-24, AC-30) | ⬜ Chưa test | | |
| CAM-2 | Từ chối quyền camera → hiện hướng dẫn bật lại, không lỗi trắng trang (AC-24) | ⬜ Chưa test | | |
| CAM-3 | Squat 20 lần → app đếm 19–21 (AC-22) | ⬜ Chưa test | | |
| CAM-4 | Hít đất 20 lần → đếm 19–21 (AC-22) | ⬜ Chưa test | | |
| CAM-5 | Gập bụng 20 lần → đếm 19–21 (AC-22) | ⬜ Chưa test | | |
| CAM-6 | Kéo xà 10 lần → đếm 9–11 (AC-22) | ⬜ Chưa test | | |
| CAM-7 | Nhảy dang tay chân 20 lần → đếm 19–21 (AC-22) | ⬜ Chưa test | | |
| CAM-8 | Cuốn tạ tay 20 lần → đếm 19–21 (AC-22) | ⬜ Chưa test | | |
| CAM-9 | Đứng yên 30 giây trước camera → không đếm thêm lần nào (AC-22) | ⬜ Chưa test | | |
| CAM-10 | Ngôn ngữ tiếng Anh → đọc "one, two, three"; tiếng Việt → "một, hai, ba" (AC-23) | ⬜ Chưa test | | |
| CAM-11 | Thiết bị không có giọng đọc của ngôn ngữ đang chọn → có tiếng bíp và số lớn (AC-23) | ⬜ Chưa test | | |
| CAM-12 | Mở tab Network khi đang đếm → không có ảnh/video nào gửi ra ngoài (AC-24) | ⬜ Chưa test | | |
| CAM-13 | Màn hình không tự tắt khi đang đếm; kết thúc → kết quả lưu vào nhật ký (AC-22, AC-26) | ⬜ Chưa test | | |
| PWA-1 | "Thêm vào màn hình chính" trên iPhone và Android → mở như ứng dụng (AC-27) | ⬜ Chưa test | | |
| PWA-2 | Đã mở đếm rep 1 lần, bật chế độ máy bay → vẫn đếm được; trang đã xem vẫn mở được; trang chưa xem hiện "Bạn đang ngoại tuyến" (AC-27) | ⬜ Chưa test | | |

### Nội dung
Lần test gần nhất: chưa test

| # | Mục kiểm thử | Kết quả | Thời gian | Ghi chú |
|---|---|---|---|---|
| CT-1 | Mọi bài đã đăng có `reviewed: true` (AC-11, AC-20) | ⬜ Chưa test | | |
| CT-2 | Người bản xứ duyệt xong bản en, vi, zh-Hans của các bài chính (AC-11) | ⬜ Chưa test | | |
| CT-3 | Đổi 1 bài AI sang bài tự viết → đường dẫn không đổi (AC-20) | ⬜ Chưa test | | |

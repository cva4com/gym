# Quyết định đã chốt

Chi tiết và nguyên văn yêu cầu nằm ở `changelog.md` của từng kế hoạch. File này gom những điều áp dụng cho cả dự án. Đổi quyết định thì sửa ngay dòng đó.

## Sản phẩm
| Ngày | Quyết định | Ghi chú |
|---|---|---|
| 2026-12-21 | Tên là **Gym A4**, chạy ở cva4.com/gym | là web app, không làm ứng dụng native |
| 2026-12-21 | Không đăng nhập; có theme sáng và tối | dữ liệu lưu trên máy người xem |
| 2026-12-21 | Chi phí gần 0 đồng, thu từ affiliate, không quảng cáo | GitHub Pages, sau này có thể sang Cloudflare Pages |
| 2026-12-21 | Nội dung do AI soạn trước, người duyệt, nhúng YouTube; sau thay dần bằng nội dung tự làm | |
| 2026-12-21 | AI dịch toàn bộ, người bản xứ duyệt các ngôn ngữ chính trước | mới có `en`, `vi` |
| 2026-12-21 | Affiliate theo quốc gia người xem | chưa có tài khoản affiliate, link đang là link tìm kiếm thường |
| 2026-12-21 | Đếm rep bằng camera: squat, hít đất, gập bụng, kéo xà, nhảy dang tay chân, cuốn tạ | xử lý trên máy người xem |
| 2026-12-22 | Cửa hàng không hiện giá | Amazon không cho hiện giá tĩnh |
| 2026-12-24 | Trang mang thai và thực đơn ẩn đến khi người chuyên môn duyệt | 2026-12-25 thêm trang trẻ em, tuổi đang lớn |
| 2026-12-25 | Toàn bộ hình minh họa dùng ảnh từ mẫu 3D nam/nữ | hình vector chỉ là dự phòng |
| 2026-12-25 | Nút đổi mẫu Cổ điển / Năng lượng chỉ ở trang chi tiết bài tập; các trang khác để sau | kế hoạch 002 |
| 2026-12-25 | Môn cần máy, địa điểm hoặc huấn luyện viên chỉ có trang giới thiệu, không hướng dẫn từng bước | kế hoạch 003 |
| 2026-12-26 | Báo thông tin sai: chọn Google Form, tạm dùng trang Facebook CVA4com cho đến khi có form | cách tạo form ở [plan 004](specs/004-tu-the-dung-sai/plan.md) |
| 2026-12-26 | Cả 25 video của kế hoạch 004 được duyệt để hiện | |
| 2026-12-26 | Chia sẻ lịch bằng link, mỗi người giữ được nhiều lịch | kế hoạch 005 |
| 2026-12-26 | Bấm logo Gym từ trang chủ thì `/gym/` hiện trang chọn ngôn ngữ; mở thẳng vẫn tự chuyển | |

## Chưa chốt
- Thống kê: web đang dùng Google Analytics 4 (có cookie), còn AC-30 của spec 001 ghi là không cookie.
- Các việc chờ duyệt khác: [TODO.md](TODO.md).

## Bằng chứng cho nội dung sức khỏe
Dùng lại khi viết bài mới. Đọc ngày 2026-12-25; nguồn của từng bài tập nằm trong `src/content/forms/`.

| Chủ đề | Nguồn nói gì |
|---|---|
| Chiều cao | [Tổng quan trên SciELO](https://www.scielo.br/j/jped/a/wJXB3374FfPsCZGjdvRNV9Q/?lang=en): tập luyện có vẻ không cản trở chiều cao và góp phần tạo xương, cơ. Chưa đọc được nguồn nào cho thấy tập làm cao hơn |
| Trẻ 6–17 tuổi | [CDC](https://www.cdc.gov/physical-activity-education/guidelines/): từ 60 phút vận động mỗi ngày; tập cơ và xương, mỗi loại ít nhất 3 ngày mỗi tuần |
| Đau cổ ở dân văn phòng | [PMC6093121](https://pmc.ncbi.nlm.nih.gov/articles/PMC6093121/): bài tăng sức mạnh có thể giảm đau; riêng giãn cơ chưa đủ bằng chứng |
| Đau lưng dưới mạn tính | Cochrane 2021: tập luyện có lẽ giảm đau, độ chắc chắn trung bình |
| Thiền | [NCCIH](https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety): ít rủi ro; khoảng 8% người tham gia nghiên cứu gặp tác động không tốt |
| Rucking | [Cleveland Clinic](https://health.clevelandclinic.org/what-is-rucking): bắt đầu khoảng 5 pound, mỗi tuần chỉ tăng một thứ khoảng 10% |
| Plank | [Calgary](https://ucalgary.ca/shred-injuries/all-sports/ringette/front-plank), Harvard Health, NASM: lỗi hông võng; Calgary và Harvard thêm lỗi hông nhô cao |
| Squat | [Myer 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4262933): gối đổ vào trong, nhấc gót, gù lưng. Chưa đọc được nguồn nào coi "gối vượt mũi chân" là lỗi của squat |
| Hít đất | NASM khuyên khép khuỷu khoảng 45 độ; [ACE](https://www.acefitness.org/resources/everyone/exercise-library/41/push-up/) cho mở khuỷu ở kiểu thường. Ghi cả hai |
| Kangoo Jumps | Không dẫn trang của hãng: một trang đã thành trang cá cược, trang kia có quảng cáo cờ bạc. Dùng BC Medical Journal |

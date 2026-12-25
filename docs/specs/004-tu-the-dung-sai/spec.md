# Spec: 004 — Tư thế đúng và sai

- Trạng thái: Đã duyệt
- Cập nhật gần nhất: CR-1 · 2026-12-25 17:37 · Model: Opus 5.6
- Liên quan: 001-gym-a4 (AC-20, AC-30), 003-them-bai-tap (trang chi tiết bài tập)

## Mục tiêu
Người tập nhìn vào là biết mình đang sai chỗ nào, biết thông tin lấy từ đâu và báo được khi thấy chỗ sai.

## Phạm vi
- **Bao gồm:** cặp hình đúng / sai cho 24 bài (40 lỗi), cảnh báo ở mọi trang bài tập, 1 trang chi tiết về cảnh báo, tài liệu tham khảo cho 24 bài đó; tiếng Việt và tiếng Anh; hình nam và nữ, mẫu Cổ điển và Năng lượng.
- **Ngoài phạm vi:** dùng camera để chấm tư thế, tự quay video, trang quản lý báo cáo, các bài còn lại (làm tiếp bằng CR sau, cùng cách).

## Yêu cầu và tiêu chí nghiệm thu
| Mã | Tiêu chí nghiệm thu | Phần | CR |
|---|---|---|---|
| AC-1 | 24 bài trong `plan.md` có khu "Tư thế đúng và sai"; mỗi lỗi có một hình sai và một hình đúng cùng góc nhìn | FE, Ảnh | CR-1 |
| AC-2 | Hình sai có dấu ✕ và chữ "Sai", hình đúng có dấu ✓ và chữ "Đúng", để người mù màu vẫn phân biệt được; đường nối khớp vẽ chồng lên hình | FE | CR-1 |
| AC-3 | Mỗi lỗi có chữ: tư thế đúng, vì sao nên tránh, cách sửa | Nội dung | CR-1 |
| AC-4 | Hình đổi theo nút Nam / Nữ và Cổ điển / Năng lượng đang có | FE, Ảnh | CR-1 |
| AC-5 | Lỗi đã có hình không lặp lại ở mục "Lỗi thường gặp"; lỗi không vẽ được (ví dụ nín thở) vẫn ở đó | FE | CR-1 |
| AC-6 | Mọi trang bài tập, kể cả bài chưa có hình đúng / sai, có câu: "Cảnh báo: thông tin này chỉ có mục đích tham khảo. Hãy liên hệ với chúng tôi để chỉnh sửa/báo cáo thông tin bị sai lệch." kèm nút "Tìm hiểu thêm" và "Báo thông tin sai ở bài này" | FE | CR-1 |
| AC-7 | Trang chi tiết về cảnh báo có đủ: nội dung được làm ra thế nào, giới hạn của hình, nguồn tham khảo, sức khỏe, cách báo sai, cách yêu cầu gỡ ảnh hoặc video; có link ở chân trang | FE, Nội dung | CR-1 |
| AC-8 | Bấm "Báo thông tin sai" mở kênh liên hệ đã chọn, điền sẵn tên bài và đường dẫn nếu kênh đó cho phép | FE | CR-1 |
| AC-9 | Mỗi bài trong 24 bài có ít nhất 2 nguồn chữ, và ít nhất 1 ảnh hoặc video người tập thật; mỗi nguồn ghi loại, tên, đơn vị, ngôn ngữ, ngày xem | Nội dung | CR-1 |
| AC-10 | Ảnh người thật chỉ dùng khi giấy phép cho phép, có tác giả, giấy phép và link gốc | Nội dung | CR-1 |
| AC-11 | Video chỉ tải khi bấm, và chỉ hiện sau khi có người đã xem hết và xác nhận đúng bài | FE, Nội dung | CR-1 |
| AC-12 | Mỗi câu "vì sao nên tránh" dựa trên nguồn đã đọc; không viết "sẽ chấn thương", "chữa", "hết đau" | Nội dung | CR-1 |
| AC-13 | Phần này ghi "AI soạn, chưa có người duyệt" cho đến khi có người duyệt | FE | CR-1 |

## Giả định
Đây là những điều bạn chưa nói và mình tự quyết định:
1. Khu đúng / sai nằm trong trang chi tiết từng bài, không làm trang riêng.
2. Không dùng ảnh bạn gửi trên web, vì ảnh có in tên một trang khác. Mình dựng hình tương tự bằng mẫu 3D của Gym A4.
3. Làm 24 bài phổ biến trước. Bài trong kế hoạch 003 thêm được sau, không phải sửa code.
4. Trang mới bổ sung cho trang "Miễn trừ trách nhiệm y tế" đang có, không thay thế: một trang nói về độ chính xác, một trang nói về sức khỏe.
5. Dự án đang ở giai đoạn phát triển, chỉ sửa phía web.

## Nguồn đã đọc cho bài Plank và Squat
| Nguồn | Dùng cho |
|---|---|
| [University of Calgary: Front plank](https://ucalgary.ca/shred-injuries/all-sports/ringette/front-plank) | Đường thẳng từ đầu đến cổ chân, khuỷu dưới vai; lỗi hông cao, hông võng; trang có video YouTube |
| [Harvard Health: Straight talk on planking](https://www.health.harvard.edu/blog/straight-talk-on-planking-2019111318304) | Không để hông nhô lên hay võng xuống |
| [NASM: Plank](https://www.nasm.org/resource-center/exercise-library/plank) | Lỗi hông võng, ưỡn lưng dưới, nín thở |
| [Mayo Clinic: video plank](https://www.mayoclinic.org/connected-care/want-to-strengthen-your-abs-try-a-plank/vid-20307379?p=1) | Khuỷu dưới vai, giữ lưng ở vị trí tự nhiên. Chỉ dẫn link, không chép nội dung |
| [Myer và cộng sự, 2014: The back squat](https://pmc.ncbi.nlm.nih.gov/articles/PMC4262933) | Gối đổ vào trong, nhấc gót, gù lưng khi squat |
| [Straub và Powers, 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10987311/) | Cong lưng dưới khi squat; chỉ xuống sâu trong mức còn giữ được lưng |
| [NHS: Strength exercises](https://www.nhs.uk/live-well/exercise/strength-exercises) | Squat nông: gối hướng ra trước, lưng thẳng; có ảnh từng bước |

## Mockup
- Trạng thái: ✅ Đã duyệt 2026-12-25 17:48 · Thư mục: `docs/mockups/` · Khung tím nét đứt là phần mới.
- Hình plank đúng và sai trong mockup là hình 3D dựng thật, không phải vẽ tạm. Ô ảnh người thật còn trống vì chưa chọn ảnh.

### M1. Chi tiết bài tập (sửa)
- Dựa trên trang bài plank đang có.

![M1](../../mockups/004-tu-the-dung-sai-mockup-01-chi-tiet-bai-tap.png)
[🔍 Xem mockup chi tiết (HTML)](../../mockups/004-tu-the-dung-sai-mockup-01-chi-tiet-bai-tap.html) · [Điện thoại](../../mockups/004-tu-the-dung-sai-mockup-01-chi-tiet-bai-tap-mobile.png) · [Hình nữ, nền tối](../../mockups/004-tu-the-dung-sai-mockup-01-chi-tiet-bai-tap-nu-toi.png)

### M2. Trang "Thông tin chỉ để tham khảo" (mới)
![M2](../../mockups/004-tu-the-dung-sai-mockup-02-trang-canh-bao.png)
[🔍 Xem mockup chi tiết (HTML)](../../mockups/004-tu-the-dung-sai-mockup-02-trang-canh-bao.html) · [Điện thoại](../../mockups/004-tu-the-dung-sai-mockup-02-trang-canh-bao-mobile.png)

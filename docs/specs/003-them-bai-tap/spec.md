# Spec: 003 — Thêm bài tập mới

- Trạng thái: Đang triển khai
- Cập nhật gần nhất: CR-1 · 2026-12-25 14:50 · Model: Opus 5.6
- Liên quan: 001-gym-a4 (AC-15, AC-16, AC-17, AC-18), 002-chuyen-doi-mau-3d (ảnh Năng lượng)

## Mục tiêu
Thư viện tăng từ 60 lên **143 bài** (83 bài mới), có trang theo chủ đề để tìm nhanh, và mục Xu hướng tăng từ 12 lên **27 cách tập**.

## Phạm vi
- **Bao gồm:** 83 bài tập, 15 cách tập, 11 trang chủ đề, 1 trang đối tượng Trẻ em, 4 chương trình tập, vòng thở đếm nhịp; tiếng Việt và tiếng Anh; hình 3D nam và nữ.
- **Ngoài phạm vi:** đếm rep bằng camera cho bài mới, video, thêm sản phẩm vào Cửa hàng, ngôn ngữ khác, hình nhân vật trẻ em.

## Yêu cầu của bạn được xếp vào đâu
Nguyên tắc: **động tác tập được ở nhà hoặc văn phòng thành bài tập; bộ môn cần máy, địa điểm hoặc huấn luyện viên thành trang Xu hướng.** Hướng dẫn từng bước cho người tự treo dây bungee hay lên máy Gyrotonic một mình thì không an toàn.

| Yêu cầu của bạn | Đưa vào đâu |
|---|---|
| Plank chống cẳng tay | Bài `plank` đang có chính là bài này, nên đổi tên cho rõ và thêm 6 biến thể |
| Squat, Yoga, Dây mini band / kháng lực | Bài tập mới, mỗi nhóm một trang chủ đề |
| Thiền, hít thở sâu | 7 bài kèm vòng thở đếm nhịp, thêm 1 trang ở Xu hướng |
| Trẻ em, thiếu niên | Trang chủ đề Trẻ em và trang đối tượng Trẻ em (6–12 tuổi); thiếu niên đã có trang riêng, chỉ thêm bài |
| Kích thích phát triển chiều cao | Trang chủ đề "Tuổi đang lớn": bật nhảy, treo xà, vươn người. Không hứa tăng chiều cao, xem mục Bằng chứng |
| Văn phòng: cổ, vai, gáy, thắt lưng, đầu gối | Trang chủ đề chia theo 4 vùng: Cổ · Vai, gáy · Thắt lưng · Đầu gối |
| Animal flow | Động tác sàn tập được ở nhà thành bài tập, thêm 1 trang Xu hướng |
| Gyrotonic, Slackline, Bungee, Kangoo jumps, ván chèo, Aqua cycling | Trang Xu hướng, vì cần máy, dây treo, hồ nước hoặc huấn luyện viên |
| Clubbell / Steel mace, Rucking, Capoeira, HYROX | Trang Xu hướng, kèm vài bài nền tập được ở nhà |
| Flow arts | Trang Xu hướng |
| Chó úp mặt nâng chân kết hợp đưa gối | Bài `three-legged-dog-knee-drive` |
| Bàn, ghế; xô nước, thớt | Hai trang chủ đề riêng |
| .v.v. (mình đề xuất thêm) | Yoga bay, nhảy trampoline mini; balo làm tạ; nhảy dây; thiền đi bộ |

## Yêu cầu và tiêu chí nghiệm thu
| Mã | Tiêu chí nghiệm thu | Phần | CR |
|---|---|---|---|
| AC-1 | Có đủ 83 bài mới theo danh sách trong `plan.md`, mỗi bài có tên, tóm tắt, các bước, lỗi thường gặp, bản dễ hơn / khó hơn bằng tiếng Việt và tiếng Anh | Nội dung | CR-1 |
| AC-2 | Mỗi bài mới có hình 3D nam và nữ ở mẫu Cổ điển và mẫu Năng lượng | Ảnh | CR-1 |
| AC-3 | Bài `plank` hiện tên "Plank chống cẳng tay" (tiếng Anh: Forearm plank), đường dẫn giữ nguyên | Nội dung | CR-1 |
| AC-4 | Trang Thư viện có khu "Chọn theo chủ đề"; bấm vào mở trang chủ đề tương ứng | FE | CR-1 |
| AC-5 | Trang chủ đề có lời giới thiệu, danh sách bài, dấu hiệu cần dừng tập (nếu có) và nguồn; trang Văn phòng lọc được theo Cổ · Vai, gáy · Thắt lưng · Đầu gối | FE, Nội dung | CR-1 |
| AC-6 | Bộ lọc Dụng cụ có thêm Mini band, Đồ có sẵn trong nhà, Dây nhảy, Chùy tập, Bóng tập; "Ghế / bậc thang" đổi thành "Bàn / ghế / bậc thang" | FE | CR-1 |
| AC-7 | Bài thở có vòng thở: chọn 1, 3 hoặc 5 phút, bắt đầu và dừng được, hiện nhịp hiện tại và thời gian còn lại; Thở hộp có lựa chọn không nín thở | FE | CR-1 |
| AC-8 | Tạo lịch tập không xếp bài thở vào lịch, chỉ xếp bài cần dụng cụ mới khi người dùng chọn có dụng cụ đó | FE | CR-1 |
| AC-9 | Xu hướng có thêm 15 cách tập và 3 nhóm lọc: Kiểm soát cơ thể, Bật nhảy và dụng cụ, Ngoài trời và thi đấu | FE, Nội dung | CR-1 |
| AC-10 | Cách tập cần huấn luyện viên có nhãn "Tập ở phòng có HLV"; trang của bộ môn có tên thương hiệu ghi rõ Gym A4 không liên kết với thương hiệu đó | FE, Nội dung | CR-1 |
| AC-11 | Trang chủ đề Trẻ em, Tuổi đang lớn và trang đối tượng Trẻ em **không hiện trên web** cho đến khi có người chuyên môn duyệt (`reviewed: true`) | FE, Nội dung | CR-1 |
| AC-12 | Không nội dung nào nói bài tập làm tăng chiều cao, chữa hay hết đau; trang liên quan có nguồn và dấu hiệu cần đi khám | Nội dung | CR-1 |
| AC-13 | Có 4 chương trình mới: Yoga 15 phút, Cổ vai lưng 5 phút, Mini band 20 phút, Tập với đồ trong nhà 20 phút | Nội dung | CR-1 |
| AC-14 | 60 bài, 10 chương trình và lịch tập người dùng đã lưu vẫn dùng được như trước | FE | CR-1 |

## Bằng chứng và cách diễn đạt
| Chủ đề | Nguồn đã đọc nói gì | Web sẽ viết |
|---|---|---|
| Chiều cao | [Tổng quan về vận động và tăng trưởng ở trẻ](https://www.scielo.br/j/jped/a/wJXB3374FfPsCZGjdvRNV9Q/?lang=en): tập luyện có vẻ không cản trở tăng chiều cao, và góp phần tạo xương và cơ; nghiên cứu tốt còn ít. Trong các nguồn mình đọc, chưa có nguồn nào cho thấy bài tập làm người cao hơn | "Giúp xương và cơ khỏe, giữ dáng thẳng trong tuổi đang lớn". Không viết "tăng chiều cao" |
| Trẻ em, thiếu niên | [CDC](https://www.cdc.gov/physical-activity-education/guidelines/): 6–17 tuổi nên vận động từ 60 phút mỗi ngày, tập cho cơ và cho xương ít nhất 3 ngày mỗi tuần | Ghi đúng mức này, tập như trò chơi, có người lớn trông |
| Đau cổ ở dân văn phòng | [Tổng quan 8 thử nghiệm](https://pmc.ncbi.nlm.nih.gov/articles/PMC6093121/): bài tăng sức mạnh có thể giảm đau; riêng giãn cơ thì chưa đủ bằng chứng | Mỗi vùng có cả bài tăng sức mạnh, không chỉ giãn cơ |
| Đau thắt lưng mạn tính | [Tổng quan Cochrane](https://research.vu.nl/en/publications/exercise-therapy-for-chronic-low-back-pain/): tập luyện có lẽ giúp giảm đau, độ chắc chắn trung bình; cải thiện vận động ít | "Có thể giúp giảm đau", không hứa khỏi |
| Đầu gối | Chưa đọc nguồn riêng | Tìm nguồn ở việc T10 trước khi viết |
| Thiền | [NCCIH](https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety): thường ít rủi ro; khoảng 8% người tham gia nghiên cứu gặp tác động không tốt, hay gặp nhất là lo âu, trầm cảm | Có câu "thấy bất an thì dừng lại", không hứa trị lo âu |
| Rucking | [Nike](https://www.nike.com/a/what-is-rucking): những buổi đầu không quá 10% cân nặng cơ thể | Ghi mức 10%, tăng dần |
| HYROX | [Trang hỗ trợ HYROX](https://hyroxapac.zendesk.com/hc/en-us/articles/8314161522319): 8 lượt chạy 1 km, sau mỗi lượt là một trạm | Liệt kê 8 trạm và bài thay thế ở nhà |

## Giả định
Đây là những điều bạn chưa nói và mình tự quyết định:
1. Các bộ môn cần máy, dây treo, hồ nước hoặc huấn luyện viên chỉ có trang giới thiệu, không có bài hướng dẫn từng bước.
2. Nhóm "chiều cao" đổi tên thành **"Tuổi đang lớn"** và không hứa tăng chiều cao.
3. Trang Trẻ em và Tuổi đang lớn ẩn đến khi có người chuyên môn duyệt. Từng bài lẻ như Gấu bò, Nhảy dây vẫn hiện trong thư viện vì người lớn cũng tập được.
4. Trẻ em là 6–12 tuổi. Hình minh họa vẫn dùng người mẫu trưởng thành.
5. Bài mới có hình ở cả hai mẫu 3D. Nếu muốn nhanh hơn thì làm mẫu Cổ điển trước; bài chưa có ảnh Năng lượng tự ẩn nút chuyển mẫu.
6. Trang Văn phòng hiện ngay, vì chỉ nói giảm cứng mỏi và có dấu hiệu cần đi khám.
7. Dự án đang ở giai đoạn phát triển, chỉ sửa phía web.

## Mockup
- Trạng thái: ✅ Đã duyệt 2026-12-25 15:50 · Thư mục: `docs/mockups/` · Khung tím nét đứt là phần mới hoặc sửa. Ô "Hình 3D sẽ dựng" là bài chưa có hình.

### M1. Thư viện bài tập (sửa)
- Dựa trên giao diện đang chạy (commit 1f6ef82). Thêm khu chủ đề và 5 loại dụng cụ.

![M1](../../mockups/003-them-bai-tap-mockup-01-thu-vien.png)
[🔍 Xem mockup chi tiết (HTML)](../../mockups/003-them-bai-tap-mockup-01-thu-vien.html) · [Điện thoại](../../mockups/003-them-bai-tap-mockup-01-thu-vien-mobile.png)

### M2. Trang chủ đề, ví dụ Văn phòng (mới)
![M2](../../mockups/003-them-bai-tap-mockup-02-chu-de-van-phong.png)
[🔍 Xem mockup chi tiết (HTML)](../../mockups/003-them-bai-tap-mockup-02-chu-de-van-phong.html) · [Điện thoại](../../mockups/003-them-bai-tap-mockup-02-chu-de-van-phong-mobile.png)

### M3. Chi tiết bài hít thở (sửa trang chi tiết bài tập)
![M3](../../mockups/003-them-bai-tap-mockup-03-bai-hit-tho.png)
[🔍 Xem mockup chi tiết (HTML), bấm Bắt đầu để thử](../../mockups/003-them-bai-tap-mockup-03-bai-hit-tho.html) · [Điện thoại](../../mockups/003-them-bai-tap-mockup-03-bai-hit-tho-mobile.png)

### M4. Xu hướng (sửa)
![M4](../../mockups/003-them-bai-tap-mockup-04-xu-huong.png)
[🔍 Xem mockup chi tiết (HTML)](../../mockups/003-them-bai-tap-mockup-04-xu-huong.html)

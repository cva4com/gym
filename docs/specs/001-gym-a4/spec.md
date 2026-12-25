# Spec: 001 — Gym A4

- Trạng thái: Đã duyệt
- Cập nhật gần nhất: CR-3 · 2026-12-21 23:47 · Model: Opus 5.5

## Mục tiêu
Web app **Gym A4** tại **cva4.com/gym** hướng dẫn tập thể dục, thể hình ở nhà, văn phòng và nơi công cộng cho người dùng nhiều quốc gia, không cần đăng nhập. Trên điện thoại có thể dùng camera đếm số lần tập. Chi phí vận hành gần 0 đồng, nguồn thu từ link affiliate.

## Phạm vi
- **Bao gồm:** thư viện bài tập, chương trình tập mẫu, xu hướng tập, blog/bài báo/video, dinh dưỡng và thực đơn, công cụ (hẹn giờ, BMI, calo), đếm rep bằng camera, nhật ký tập lưu trên máy, cửa hàng affiliate, 2 theme, ~20 ngôn ngữ, cài như ứng dụng (PWA).
- **Ngoài phạm vi:** đăng nhập, tài khoản, bình luận, đồng bộ giữa các máy qua server, bán hàng trực tiếp/thanh toán, quảng cáo, ứng dụng native trên App Store/Google Play, huấn luyện viên trực tuyến.

## Yêu cầu và tiêu chí nghiệm thu

### Nền tảng và triển khai
| Mã | Tiêu chí nghiệm thu | Phần | CR |
|---|---|---|---|
| AC-1 | Truy cập https://cva4.com/gym mở được web app; mọi link, ảnh, file đều chạy đúng dưới đường dẫn `/gym`, không làm hỏng các trang khác của cva4.com | Triển khai | CR-1 |
| AC-2 | Web là site tĩnh, chạy trên GitHub Pages; đổi sang Cloudflare Pages chỉ cần đổi cấu hình triển khai, không sửa code | Triển khai | CR-1 |
| AC-3 | Không có chức năng đăng nhập, không thu thập email hay thông tin cá nhân | FE | CR-1 |
| AC-4 | Chi phí hosting 0 đồng (ngoài tên miền đã có) | Triển khai | CR-1 |

### Giao diện
| Mã | Tiêu chí nghiệm thu | Phần | CR |
|---|---|---|---|
| AC-5 | Có theme sáng và tối; lần đầu theo cài đặt của thiết bị, người dùng đổi được bằng nút, lựa chọn được nhớ; không bị nháy màu khi tải trang | FE | CR-1 |
| AC-6 | Hiển thị tốt trên điện thoại (từ 360px), máy tính bảng, máy tính | FE | CR-1 |
| AC-7 | Đạt chuẩn truy cập WCAG 2.2 mức AA ở cả 2 theme (độ tương phản, dùng được bằng bàn phím, có chữ thay thế cho ảnh) | FE | CR-1 |
| AC-8 | Lighthouse trên điện thoại: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95 | FE | CR-1 |

### Đa ngôn ngữ
| Mã | Tiêu chí nghiệm thu | Phần | CR |
|---|---|---|---|
| AC-9 | Hỗ trợ 20 ngôn ngữ: en, zh-Hans, zh-Hant, ja, ko, vi, hi, ru, pl, de, fr, es, pt-BR, it, nl, tr, ar, id, th, ms | FE, Nội dung | CR-1 |
| AC-10 | Mỗi ngôn ngữ có đường dẫn riêng (ví dụ `/gym/vi/`, `/gym/ja/`); lần đầu vào `/gym/` tự chuyển theo ngôn ngữ trình duyệt; người dùng đổi được ngôn ngữ và lựa chọn được nhớ | FE | CR-1 |
| AC-11 | Giao diện và toàn bộ bài viết được dịch bằng AI; bản en, vi, zh-Hans được người bản xứ duyệt trước khi đăng; bài chưa duyệt có dòng ghi "Bản dịch tự động" | Nội dung | CR-1 |
| AC-12 | Tiếng Ả Rập hiển thị từ phải sang trái (RTL) đúng bố cục | FE | CR-1 |
| AC-13 | Có thẻ hreflang, sitemap theo ngôn ngữ để Google hiển thị đúng bản ngôn ngữ | FE | CR-1 |

### Nội dung tập luyện
| Mã | Tiêu chí nghiệm thu | Phần | CR |
|---|---|---|---|
| AC-14 | Thư viện bài tập lọc được theo: nơi tập (nhà, văn phòng, công viên/nơi công cộng, phòng gym), dụng cụ (tay không, tạ đơn, tạ ấm, xà đơn, dây kháng lực, ghế/bậc thang, xe đạp, chạy bộ), nhóm cơ, cấp độ, thời lượng | FE | CR-1 |
| AC-31 | Bài tập minh họa bằng hình người giải phẫu (không phải hình que), cơ chính và cơ phụ được tô màu khác nhau; người dùng chọn hình Nam hoặc Nữ và lựa chọn được nhớ; có trang chọn bài theo nhóm cơ trên sơ đồ cơ thể | FE, Nội dung | CR-2 |
| AC-32 | Bộ hình minh họa giải phẫu đổi được bằng cấu hình (một dòng trong file cấu hình, ví dụ `illustrations: vector` → `3d`), cho phép đổi riêng từng bài; không cần sửa trang hay component. Bản đầu dùng hình vector như mockup M5 | FE | CR-3 |
| AC-15 | Trang chi tiết bài tập có: các bước thực hiện, ảnh minh họa, video nhúng, lỗi thường gặp, biến thể dễ/khó, lưu ý an toàn; bài được hỗ trợ có nút "Đếm bằng camera" | FE | CR-1 |
| AC-16 | Có chương trình tập mẫu (ví dụ "10 phút buổi sáng", "Giãn cơ tại bàn làm việc", "30 ngày tay không", "Xà đơn công viên cho người mới") và trình tạo lịch tập theo mục tiêu, nơi tập, dụng cụ, số buổi/tuần | FE | CR-1 |
| AC-17 | Mục Xu hướng giới thiệu cách tập truyền thống (yoga, thái cực quyền, khí công, dưỡng sinh...) và hiện đại (HIIT, calisthenics, CrossFit, Pilates, chạy bộ...) | FE, Nội dung | CR-1 |
| AC-18 | Mục Đối tượng có hướng dẫn riêng cho: người mới, dân văn phòng, người cao tuổi, phụ nữ mang thai và sau sinh, thanh thiếu niên, người thừa cân | FE, Nội dung | CR-1 |
| AC-19 | Có blog/bài báo, ảnh, video (nhúng YouTube) về thể dục, thể hình; có mục Dinh dưỡng với thực đơn mẫu theo mục tiêu (giảm mỡ, tăng cơ, giữ dáng) | FE, Nội dung | CR-1 |
| AC-20 | Nội dung ban đầu do AI soạn và người duyệt, video nhúng từ YouTube; cấu trúc cho phép thay dần bằng nội dung tự sản xuất mà không đổi đường dẫn | Nội dung | CR-1 |
| AC-21 | Có tìm kiếm toàn site theo ngôn ngữ đang xem, chạy được không cần server | FE | CR-1 |

### Công cụ và đếm rep bằng camera
| Mã | Tiêu chí nghiệm thu | Phần | CR |
|---|---|---|---|
| AC-22 | Trên điện thoại, chức năng camera đếm được 6 bài: squat, hít đất, gập bụng, kéo xà, nhảy dang tay chân, cuốn tạ tay; sai số ≤ 1 lần trên 20 lần trong điều kiện ánh sáng bình thường | FE | CR-1 |
| AC-23 | Mỗi lần đếm được, app đọc số bằng giọng nói theo ngôn ngữ đang chọn ("one, two, three", "một, hai, ba"...); thiết bị không có giọng đọc ngôn ngữ đó thì phát tiếng bíp và hiện số lớn | FE | CR-1 |
| AC-24 | Hình ảnh camera chỉ xử lý trên điện thoại, không gửi đi đâu; có thông báo rõ điều này trước khi xin quyền camera | FE | CR-1 |
| AC-25 | Có công cụ: hẹn giờ HIIT/Tabata, tính BMI, tính calo cần mỗi ngày (TDEE), tính mức tạ tối đa (1RM) | FE | CR-1 |
| AC-26 | Nhật ký tập (bài, số lần, thời gian) lưu trên máy người dùng, xem được theo tuần/tháng, xuất/nhập file để chuyển máy, xóa được toàn bộ | FE | CR-1 |
| AC-27 | Cài được lên màn hình chính như ứng dụng (PWA); các trang đã xem, công cụ và đếm rep dùng được khi không có mạng | FE | CR-1 |

### Mua sắm
| Mã | Tiêu chí nghiệm thu | Phần | CR |
|---|---|---|---|
| AC-28 | Trang Cửa hàng liệt kê sản phẩm theo nhóm (dụng cụ, trang phục, dinh dưỡng, thiết bị đo); mỗi sản phẩm có link affiliate tới sàn phù hợp với quốc gia người xem; người dùng đổi được quốc gia | FE | CR-1 |
| AC-29 | Link affiliate được ghi rõ là link có hoa hồng (theo quy định FTC/ASA/ACCC...), mở tab mới, có `rel="sponsored noopener"` | FE | CR-1 |

### Pháp lý và an toàn
| Mã | Tiêu chí nghiệm thu | Phần | CR |
|---|---|---|---|
| AC-30 | Có trang: miễn trừ trách nhiệm y tế (hiện ngắn ở bài tập và khi dùng camera lần đầu), chính sách quyền riêng tư, công bố affiliate, giới thiệu, liên hệ; đo lượng truy cập không dùng cookie nên không cần bảng hỏi cookie | FE, Nội dung | CR-1 |

## Giả định
- 20 ngôn ngữ ở AC-9. Tiếng Anh dùng chung cho Mỹ, Anh, Úc, Canada, New Zealand, Singapore, Ấn Độ; đơn vị đo (kg/lb, cm/ft) đổi được trong cài đặt, mặc định theo quốc gia.
- Tiếng Trung có cả giản thể (Trung Quốc, Singapore) và phồn thể (Đài Loan, Hồng Kông).
- Ra mắt theo 2 đợt ngôn ngữ: đợt 1 là 12 ngôn ngữ phủ các quốc gia anh/chị liệt kê (en, zh-Hans, zh-Hant, ja, ko, vi, hi, ru, pl, de, fr, pt-BR), đợt 2 là es, it, nl, tr, ar, id, th, ms.
- cva4.com là "user site" trên GitHub Pages; web app nằm trong repo riêng tên `gym` nên tự hiện ở cva4.com/gym. Nếu cva4.com không phải user site thì cần đổi cách triển khai (xem plan, Rủi ro).
- Dịch bằng AI tốn phí API nhỏ (ước tính dưới 20 USD cho lần dịch đầu), hoặc 0 đồng nếu chạy bằng gói Claude đang có. Đây là chi phí duy nhất ngoài tên miền.
- Không có đăng nhập nên nhật ký tập và cài đặt mất khi người dùng xóa dữ liệu trình duyệt; có xuất/nhập file để khắc phục.
- Ở Trung Quốc đại lục, YouTube và Google Fonts bị chặn: video hiện ảnh và link thay thế (Bilibili nếu có), font tự host.
- Quốc gia của người xem đoán từ ngôn ngữ và múi giờ trình duyệt (GitHub Pages không có thông tin quốc gia); khi chuyển sang Cloudflare sẽ dùng thông tin quốc gia chính xác hơn.

## Mockup

- Trạng thái: ✅ M9–M16 đã duyệt 2026-12-24 15:40 · ✅ M6–M8 đã duyệt 2026-12-22 23:46 · ✅ M1–M5 đã duyệt 2026-12-21 23:47 ( M5 là phương án hình minh họa được chọn)
- Thư mục: `docs/mockups/`

### M1. Trang chủ (mới)
| Sáng (desktop) | Tối (desktop) | Điện thoại |
|---|---|---|
| ![M1 sáng](../../mockups/001-gym-a4-mockup-01-trang-chu.png) | ![M1 tối](../../mockups/001-gym-a4-mockup-01-trang-chu-toi.png) | ![M1 mobile](../../mockups/001-gym-a4-mockup-01-trang-chu-mobile.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/001-gym-a4-mockup-01-trang-chu.html) — có nút đổi theme

### M2. Thư viện bài tập và chi tiết bài tập (mới)
| Thư viện (sáng) | Chi tiết bài tập (tối) |
|---|---|
| ![M2](../../mockups/001-gym-a4-mockup-02-bai-tap.png) | ![M2 chi tiết](../../mockups/001-gym-a4-mockup-02-bai-tap-chi-tiet-toi.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/001-gym-a4-mockup-02-bai-tap.html)

### M3. Đếm rep bằng camera, trên điện thoại (mới)
| Xin quyền | Đang đếm | Kết thúc |
|---|---|---|
| ![](../../mockups/001-gym-a4-mockup-03-dem-rep-xin-quyen-mobile.png) | ![](../../mockups/001-gym-a4-mockup-03-dem-rep-mobile.png) | ![](../../mockups/001-gym-a4-mockup-03-dem-rep-ket-qua-mobile.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/001-gym-a4-mockup-03-dem-rep.html)

### M5. Phương án B: minh họa giải phẫu nam/nữ (mới, CR-2)
Hình người cơ bắp thật hơn, tô đỏ cơ chính và cam nhạt cơ phụ, có nút đổi Nam/Nữ, xem mặt trước và sau. Dùng cho trang chọn nhóm cơ, thẻ bài tập và chi tiết bài tập.

| Nam (sáng) | Nữ (tối) | Nữ (điện thoại) |
|---|---|---|
| ![](../../mockups/001-gym-a4-mockup-05-nhom-co-giai-phau.png) | ![](../../mockups/001-gym-a4-mockup-05-nhom-co-giai-phau-nu-toi.png) | ![](../../mockups/001-gym-a4-mockup-05-nhom-co-giai-phau-nu-mobile.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/001-gym-a4-mockup-05-nhom-co-giai-phau.html)

### M6. Chương trình tập: danh sách (mới, AC-16)
| Desktop | Điện thoại |
|---|---|
| ![M6](../../mockups/001-gym-a4-mockup-06-chuong-trinh.png) | ![M6 mobile](../../mockups/001-gym-a4-mockup-06-chuong-trinh-mobile.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/001-gym-a4-mockup-06-chuong-trinh.html)

### M7. Chi tiết chương trình và theo dõi tiến độ (mới, AC-16)
| Tối (desktop) | Điện thoại |
|---|---|
| ![M7](../../mockups/001-gym-a4-mockup-07-chi-tiet-chuong-trinh-toi.png) | ![M7 mobile](../../mockups/001-gym-a4-mockup-07-chi-tiet-chuong-trinh-mobile.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/001-gym-a4-mockup-07-chi-tiet-chuong-trinh.html)

### M8. Tạo lịch tập (mới, AC-16)
File HTML chạy đúng thuật toán thật: đổi lựa chọn là lịch đổi theo.

| Có lịch | Thiếu dụng cụ | Điện thoại |
|---|---|---|
| ![M8](../../mockups/001-gym-a4-mockup-08-tao-lich.png) | ![M8 thiếu dụng cụ](../../mockups/001-gym-a4-mockup-08-tao-lich-thieu-dung-cu.png) | ![M8 mobile](../../mockups/001-gym-a4-mockup-08-tao-lich-mobile.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/001-gym-a4-mockup-08-tao-lich.html)

### M9. Xu hướng (mới, AC-17, AC-18)
| Desktop | Điện thoại |
|---|---|
| ![M9 Desktop](../../mockups/001-gym-a4-mockup-09-xu-huong.png) | ![M9 Điện thoại](../../mockups/001-gym-a4-mockup-09-xu-huong-mobile.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/001-gym-a4-mockup-09-xu-huong.html)

### M10. Chi tiết một cách tập (mới, AC-17)
Bản đã code thay dòng "Đếm bằng camera: chưa hỗ trợ" bằng dòng "Chương trình hợp".

| Tối (desktop) | Điện thoại |
|---|---|
| ![M10 Tối (desktop)](../../mockups/001-gym-a4-mockup-10-chi-tiet-xu-huong-toi.png) | ![M10 Điện thoại](../../mockups/001-gym-a4-mockup-10-chi-tiet-xu-huong-mobile.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/001-gym-a4-mockup-10-chi-tiet-xu-huong.html)

### M11. Tập cho ai (mới, AC-18)
| Desktop | Điện thoại |
|---|---|
| ![M11 Desktop](../../mockups/001-gym-a4-mockup-11-doi-tuong.png) | ![M11 Điện thoại](../../mockups/001-gym-a4-mockup-11-doi-tuong-mobile.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/001-gym-a4-mockup-11-doi-tuong.html)

### M12. Blog (mới, AC-19)
| Desktop | Không có kết quả | Điện thoại |
|---|---|---|
| ![M12 Desktop](../../mockups/001-gym-a4-mockup-12-blog.png) | ![M12 Không có kết quả](../../mockups/001-gym-a4-mockup-12-blog-rong.png) | ![M12 Điện thoại](../../mockups/001-gym-a4-mockup-12-blog-mobile.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/001-gym-a4-mockup-12-blog.html)

### M13. Bài viết (mới, AC-19)
| Desktop | Điện thoại |
|---|---|
| ![M13 Desktop](../../mockups/001-gym-a4-mockup-13-bai-viet.png) | ![M13 Điện thoại](../../mockups/001-gym-a4-mockup-13-bai-viet-mobile.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/001-gym-a4-mockup-13-bai-viet.html)

### M14. Dinh dưỡng (mới, AC-19)
Khi thực đơn chưa được duyệt, trang không hiện thực đơn mà báo "đang chờ duyệt".

| Desktop | Điện thoại |
|---|---|
| ![M14 Desktop](../../mockups/001-gym-a4-mockup-14-dinh-duong.png) | ![M14 Điện thoại](../../mockups/001-gym-a4-mockup-14-dinh-duong-mobile.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/001-gym-a4-mockup-14-dinh-duong.html)

### M15. Chi tiết thực đơn (mới, AC-19)
| Tối (desktop) | Điện thoại |
|---|---|
| ![M15 Tối (desktop)](../../mockups/001-gym-a4-mockup-15-chi-tiet-thuc-don-toi.png) | ![M15 Điện thoại](../../mockups/001-gym-a4-mockup-15-chi-tiet-thuc-don-mobile.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/001-gym-a4-mockup-15-chi-tiet-thuc-don.html)

### M16. Thêm (mới)
Lối vào mọi mục trên điện thoại, thay cho nút "Thêm" mở trang Giới thiệu.

| Điện thoại |
|---|
| ![M16 Điện thoại](../../mockups/001-gym-a4-mockup-16-menu-them-mobile.png) |

[🔍 Xem mockup chi tiết (HTML)](../../mockups/001-gym-a4-mockup-16-menu-them.html)

### M4. Cửa hàng affiliate (mới)
Bản đã code khác mockup một điểm: không hiện giá, vì Amazon cấm hiện giá tĩnh và giá trên sàn đổi liên tục. Ảnh bản đã code: [app-cua-hang.png](../../screenshots/app-cua-hang.png)

![M4](../../mockups/001-gym-a4-mockup-04-cua-hang.png)

[🔍 Xem mockup chi tiết (HTML)](../../mockups/001-gym-a4-mockup-04-cua-hang.html)

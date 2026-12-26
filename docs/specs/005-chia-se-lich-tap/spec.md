# Spec: 005 — Chia sẻ lịch tập

- Trạng thái: Đã duyệt
- Cập nhật gần nhất: CR-2 · 2026-12-26 09:36 · Model: Opus 5.6
- Liên quan: 001-gym-a4 (AC-16, tạo lịch và theo lịch)

## Mục tiêu
Người dùng gửi lịch tập của mình bằng một link; người nhận mở link thấy đúng lịch đó và lưu thành lịch của họ, không cần đăng nhập. Mỗi người giữ được nhiều lịch.

## Phạm vi
- **Bao gồm:** nút Chia sẻ ở trang tạo lịch, thẻ "Đang theo" và trang chi tiết chương trình; trang xem lịch được chia sẻ; danh sách "Lịch của tôi"; tiếng Việt và tiếng Anh.
- **Ngoài phạm vi:** theo hai lịch cùng lúc, đồng bộ khi người gửi đổi lịch, tên người gửi, lời nhắn, mã QR, chia sẻ tiến độ hoặc nhật ký.

## Yêu cầu và tiêu chí nghiệm thu
| Mã | Tiêu chí nghiệm thu | Phần | CR |
|---|---|---|---|
| AC-1 | Ở trang tạo lịch và thẻ "Đang theo", bấm "Chia sẻ" hiện một link, có nút "Chép link"; trình duyệt hỗ trợ thì có thêm "Gửi qua ứng dụng" | FE | CR-1 |
| AC-2 | Link dưới 300 ký tự, chỉ gồm ký tự mà ứng dụng chat không cắt giữa chừng | FE | CR-1 |
| AC-3 | Mở link trên máy khác thấy đúng lịch đã gửi: ngày tập, bài, số hiệp, số vòng, thời gian nghỉ | FE | CR-1 |
| AC-4 | Bấm "Lưu thành lịch của tôi" khi chưa theo lịch nào thì theo luôn lịch đó, tiến độ bắt đầu từ 0; tập và đổi bài như lịch tự tạo | FE | CR-2 |
| AC-5 | Người nhận đang theo lịch khác: chỉ lưu vào "Lịch của tôi", lịch đang theo giữ nguyên, có nút "Theo lịch này". Lịch đã lưu rồi thì không lưu trùng | FE | CR-2 |
| AC-6 | Link bị cắt hoặc bị sửa: báo link không mở được, không hiện lịch sai | FE | CR-1 |
| AC-7 | Bài trong link đã bị gỡ khỏi thư viện: bỏ bài đó, giữ phần còn lại và báo số bài đã bỏ | FE | CR-1 |
| AC-8 | Link không chứa tên, tiến độ, nhật ký; lịch không được gửi cho máy chủ hay Google Analytics | FE | CR-1 |
| AC-9 | Đổi ngôn ngữ khi đang xem lịch được chia sẻ thì vẫn thấy lịch đó | FE | CR-1 |
| AC-10 | Chia sẻ chương trình có sẵn thì gửi link trang chương trình; người nhận bấm "Theo chương trình này" như hiện nay | FE | CR-1 |
| AC-11 | Lưu lịch mới hoặc theo chương trình khác không xóa lịch cũ; lịch cũ được cất kèm tiến độ | FE | CR-2 |
| AC-12 | Có từ 2 lịch thì trang Chương trình tập hiện "Lịch của tôi": tên, tiến độ, nhãn "Đang theo", "Được chia sẻ"; bấm "Theo lịch này" thì đổi lịch và tập tiếp từ tiến độ cũ | FE | CR-2 |
| AC-13 | Trong "Lịch của tôi" xem, chia sẻ, đổi tên và xóa được từng lịch; xóa thì hỏi lại | FE | CR-2 |

## Giả định
Đây là những điều bạn chưa nói và mình tự quyết định:
1. Giữ được nhiều lịch nhưng mỗi lúc chỉ theo một lịch. Đổi lịch lúc nào cũng được.
2. Link là bản chụp tại lúc gửi. Người gửi đổi lịch sau đó thì phải gửi link mới.
3. Ai có link đều xem được, không có mật khẩu và không thu hồi được, vì site không có máy chủ.
4. Chia sẻ được cả lịch đang xem thử, chưa cần bấm Lưu.
5. Đổi lựa chọn hoặc đổi bài ở trang tạo lịch rồi bấm Lưu thì thành một lịch mới, lịch cũ vẫn còn trong danh sách.
6. Lịch chưa đặt tên thì lấy tên theo mục tiêu và số buổi. Tên bạn đặt không nằm trong link chia sẻ.
7. Dự án đang ở giai đoạn phát triển, chỉ sửa phía web.

## Mockup
- Trạng thái: ✅ Đã duyệt 2026-12-26 09:47 · Thư mục: `docs/mockups/` · Khung tím nét đứt trong M1, M3 là phần mới.

### M1. Tạo lịch tập (sửa)
- Dựa trên trang tạo lịch đang có (mockup M8 của 001).

![M1](../../mockups/005-chia-se-lich-tap-mockup-01-chia-se.png)
[🔍 Xem mockup chi tiết (HTML)](../../mockups/005-chia-se-lich-tap-mockup-01-chia-se.html) · [Điện thoại](../../mockups/005-chia-se-lich-tap-mockup-01-chia-se-mobile.png)

### M2. Lịch tập được chia sẻ với bạn (mới, sửa ở CR-2)
![M2](../../mockups/005-chia-se-lich-tap-mockup-02-xem-lich.png)
[🔍 Xem mockup chi tiết (HTML)](../../mockups/005-chia-se-lich-tap-mockup-02-xem-lich.html) · [Đã lưu và theo luôn](../../mockups/005-chia-se-lich-tap-mockup-02-xem-lich-da-luu.png) · [Đã lưu, đang theo lịch khác](../../mockups/005-chia-se-lich-tap-mockup-02-xem-lich-da-cat.png) · [Trước khi lưu, đang theo lịch khác](../../mockups/005-chia-se-lich-tap-mockup-02-xem-lich-dang-theo-lich-khac.png) · [Link hỏng](../../mockups/005-chia-se-lich-tap-mockup-02-xem-lich-link-hong.png) · [Điện thoại, nền tối](../../mockups/005-chia-se-lich-tap-mockup-02-xem-lich-mobile-toi.png)

### M3. Lịch của tôi, trong trang Chương trình tập (mới)
![M3](../../mockups/005-chia-se-lich-tap-mockup-03-chuong-trinh.png)
[🔍 Xem mockup chi tiết (HTML)](../../mockups/005-chia-se-lich-tap-mockup-03-chuong-trinh.html) · [Mở khung chia sẻ](../../mockups/005-chia-se-lich-tap-mockup-03-chuong-trinh-chia-se.png) · [Điện thoại](../../mockups/005-chia-se-lich-tap-mockup-03-chuong-trinh-mobile.png) · [Điện thoại, nền tối](../../mockups/005-chia-se-lich-tap-mockup-03-chuong-trinh-mobile-toi.png)

### M4. Chi tiết chương trình (sửa)
![M4](../../mockups/005-chia-se-lich-tap-mockup-04-chi-tiet-chuong-trinh.png)

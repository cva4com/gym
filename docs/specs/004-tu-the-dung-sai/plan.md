# Plan: 004 — Tư thế đúng và sai

- Model lập Plan: Opus 5.6 · Trạng thái: Đang triển khai
- Đồng bộ với spec: CR-1

## Thiết kế

### Bối cảnh
- Web tĩnh Astro, không có máy chủ, nên chỉ sửa phía FE và nội dung.
- Kế hoạch 003 đang sửa trang chi tiết bài tập và thêm file bài tập. **Phần code ở đây bắt đầu sau khi 003 chép xong**, để hai bên không ghi chồng.

### Dữ liệu
Mỗi bài có một file riêng `src/content/forms/{bài}.yaml`, không sửa file bài tập. Bài chưa có file thì trang tự ẩn khu này và phần tài liệu, chỉ còn cảnh báo.

```yaml
reviewed: false
pairs:
  - id: sag            # hình sai: {bài}-sag, hình đúng: {bài}-right
    right: right       # đổi khi lỗi cần góc nhìn khác
    mistake: 0         # dòng tương ứng trong "Lỗi thường gặp", để không lặp lại
refs:
  - { type: guide, title: "...", publisher: "...", url: "...", lang: en, seen: 2026-12-25 }
  - { type: video, youtube: "...", title: "...", publisher: "...", lang: en, watched: false }
  - { type: photo, src: "...", title: "...", author: "...", license: "...", url: "..." }
i18n:
  vi: { hint: "...", pairs: [{ title: "...", right: "...", why: "...", fix: "..." }] }
  en: { hint: "...", pairs: [{ title: "...", right: "...", why: "...", fix: "..." }] }
```

### Hình
- Ảnh tĩnh: `public/illustrations/form/{bài}-{lỗi}-{m|f}.webp`, mẫu Năng lượng ở `form-energy/`.
- Đường nối khớp **không vẽ chết vào ảnh**. Script 3D xuất tọa độ khớp ra file dữ liệu, web vẽ bằng SVG, nên đường luôn nét và đổi màu được mà không phải render lại.
- Đã thử: script dựng plank đúng, võng hông, đẩy hông cao cho cả nam và nữ, mẫu Cổ điển, mỗi hình 2 đến 5 giây. Mẫu Năng lượng chưa thử.
- Ước tính khoảng 270 ảnh, mỗi ảnh khoảng 16 KB, tổng khoảng 4 đến 5 MB.

### Kênh liên hệ
Đặt trong `src/config/site.ts`, đổi được mà không sửa trang.

| Phương án | Ưu điểm | Nhược điểm |
|---|---|---|
| ✅ Google Form (đã chọn) | Người xem không cần tài khoản; điền sẵn được tên bài; không lộ email | Bạn phải tạo form một lần; người ở Trung Quốc khó mở; phải ghi Google vào trang Quyền riêng tư |
| GitHub Issues (đang dùng ở trang Giới thiệu) | Có sẵn; điền sẵn được; theo dõi được đã sửa hay chưa | Người xem phải có tài khoản GitHub; báo cáo hiện công khai |
| Email riêng cho Gym A4 | Quen thuộc với mọi người | Địa chỉ hiện công khai nên dễ nhận thư rác; cần tạo địa chỉ mới, không dùng email cá nhân |

Chọn Google Form hoặc email thì trang chi tiết vẫn giữ link GitHub làm đường dự phòng.

### Quy tắc chọn nguồn
| Loại | Được dùng | Cách hiện |
|---|---|---|
| Bài viết, báo cáo | Cơ quan y tế, trường đại học, tổ chức đào tạo huấn luyện viên, nghiên cứu có bình duyệt | Chỉ dẫn link và viết lại bằng lời mình, không chép nguyên văn |
| Ảnh người thật | Wikimedia Commons (kiểm tra giấy phép từng ảnh), [Unsplash](https://unsplash.com/license), hoặc ảnh bạn tự chụp có người trong ảnh đồng ý | Lưu bản nhỏ trong repo, ghi tác giả, giấy phép, link gốc |
| Ảnh ở trang khác, không rõ giấy phép | Không chép về | Chỉ dẫn link tới trang có ảnh |
| Video người thật | Kênh chính thức của đơn vị uy tín | Nhúng YouTube, chỉ tải khi bấm |

Không đặt ảnh người thật cạnh chữ "Sai": người trong ảnh có thể bị hiểu là đang bị chê. Hình sai luôn là mẫu 3D.

### File dự kiến thay đổi
| File | Thay đổi |
|---|---|
| `src/content.config.ts` | Thêm collection `forms` |
| `src/content/forms/*.yaml` | 24 file mới |
| `src/data/form-points.json` | Tọa độ khớp, do script xuất |
| `src/components/FormPairs.astro`, `Refs.astro`, `InfoNotice.astro` | Component mới |
| `src/pages/[lang]/exercises/[slug].astro` | Gắn 3 component, ẩn lỗi đã có hình |
| `src/lib/legal.ts`, `src/pages/[lang]/legal/[page].astro` | Trang `legal/accuracy`, cho phép danh sách và link trong nội dung |
| `src/components/Footer.astro`, `src/i18n/ui.ts`, `src/config/site.ts` | Link chân trang, chuỗi en và vi, kênh liên hệ |
| `tests/forms.test.ts` | Test mới |

**Nguyên tắc:** sửa ít nhất, theo cách viết có sẵn, không format lại code, không thêm thư viện, không sửa lỗi ngoài phạm vi.

## Danh sách 24 bài và 40 lỗi
Lấy từ "Lỗi thường gặp" đang có, chỉ giữ lỗi nhìn thấy được bằng hình. Khi viết, lỗi nào không tìm được nguồn thì bỏ hoặc đổi.

### Đợt 1 (8 bài, 16 lỗi)
| Bài | Lỗi có hình |
|---|---|
| Plank chống cẳng tay | Võng hông · Đẩy hông lên cao |
| Squat tay không | Gối chụm vào trong · Nhón gót · Cong lưng dưới |
| Hít đất | Võng hông · Khuỷu tay bẻ ngang |
| Lunge lùi | Gối trước đổ vào trong · Nghiêng thân quá nhiều |
| Nâng hông | Ưỡn lưng dưới |
| Plank nghiêng | Hông chùng xuống · Xoay ngực úp xuống |
| Kéo tạ đơn một tay | Gù lưng · Xoay người để nhấc tạ |
| Gập hông với tạ đơn | Gù lưng · Gập gối thành squat |

### Đợt 2 (8 bài, 13 lỗi)
| Bài | Lỗi có hình |
|---|---|
| Plank thẳng tay | Võng hông · Vai lùi ra sau cổ tay |
| Squat ôm tạ | Nhấc gót · Gù lưng trên |
| Squat chân rộng | Gối chụm vào trong · Đổ người về trước |
| Quỳ duỗi tay chân đối diện | Võng lưng dưới · Hông nghiêng một bên |
| Nằm ngửa hạ tay chân đối diện | Lưng dưới cong khỏi sàn |
| Leo núi tại chỗ | Đẩy hông lên cao |
| Nhấc tạ ấm từ sàn | Gù lưng · Ngả người ra sau |
| Hít đất nghiêng trên bàn | Võng hông |

### Đợt 3 (8 bài, 11 lỗi)
| Bài | Lỗi có hình |
|---|---|
| Kéo xà đơn | Nhún vai sát tai |
| Cuốn tạ tay | Đung đưa người · Khuỷu đưa ra trước |
| Đẩy tạ đơn qua đầu | Ưỡn lưng dưới · Đẩy tạ ra trước |
| Vung tạ ấm | Ngồi xổm thay vì gập hông · Gù lưng |
| Chống đẩy trên ghế | Khuỷu tay mở rộng |
| Gập bụng | Dùng tay kéo cổ |
| Siêu nhân | Ngửa đầu |
| Chùng chân tại chỗ | Gối trước đổ vào trong |

## Tiến độ theo đợt
Thời gian là ước tính Claude tự làm.

| Đợt | Công việc | Dự kiến | Bắt đầu | Kết thúc | Trạng thái |
|---|---|---|---|---|---|
| 1a | T2–T6: giao diện, trang cảnh báo, bài Plank hoàn chỉnh | 30 phút | | | ⬜ Chưa làm |
| 1b | T7, T8: 7 bài còn lại của đợt 1 | 30 phút | | | ⬜ Chưa làm |
| 2 | T9, T10: 8 bài | 30 phút | | | ⬜ Chưa làm |
| 3 | T11, T12: 8 bài | 30 phút | | | ⬜ Chưa làm |

## Tổng quan phân công Model
| Model | Số việc | Công sức (điểm) | Tỷ lệ công sức |
|---|---|---|---|
| SONNET | 6 | 18 | 38% |
| OPUS | 7 | 29 | 62% |

## Danh sách công việc
> Sonnet KHÔNG được triển khai các việc gắn nhãn [OPUS].

### Phần FE / UI
#### T1. Mockup 2 màn hình `[SONNET]`
- **AC:** AC-1, AC-2, AC-6, AC-7 · **Công sức:** 2 · **Phụ thuộc:** —
- **Mô tả:** M1, M2 ở mục Mockup trong spec.
- **Tiêu chí hoàn thành:** bạn duyệt mockup.
- **Trạng thái:** ✅ Hoàn thành
#### T2. Collection `forms` và test dữ liệu `[SONNET]`
- **AC:** AC-3, AC-9, AC-10, AC-11 · **Công sức:** 3 · **Phụ thuộc:** T1, kế hoạch 003 chép xong
- **Mô tả:** khai báo dữ liệu như trên; ảnh bắt buộc có `author`, `license`, `url`; video mặc định `watched: false`.
- **Tiêu chí hoàn thành:** thiếu trường thì build báo lỗi.
- **Trạng thái:** ⬜ Chưa làm (chờ kế hoạch 003 chép xong)
#### T3. Khu "Tư thế đúng và sai" `[SONNET]`
- **AC:** AC-1, AC-2, AC-4, AC-5, AC-13 · **Công sức:** 5 · **Phụ thuộc:** T2, T6
- **Mô tả:** `FormPairs.astro`, đường nối SVG, đổi theo nút Nam / Nữ và mẫu 3D, chữ thay thế cho ảnh.
- **Tiêu chí hoàn thành:** khớp M1; bài không có dữ liệu không đổi giao diện.
- **Trạng thái:** ⬜ Chưa làm (chờ kế hoạch 003 chép xong)
#### T4. Phần "Tài liệu tham khảo" `[SONNET]`
- **AC:** AC-9, AC-10, AC-11 · **Công sức:** 3 · **Phụ thuộc:** T2
- **Mô tả:** `Refs.astro`, dùng lại `Video.astro`. Video chưa có người xem thì không hiện ở bản build.
- **Tiêu chí hoàn thành:** khớp M1.
- **Trạng thái:** ⬜ Chưa làm (chờ kế hoạch 003 chép xong)
#### T5. Cảnh báo, trang chi tiết, kênh liên hệ `[SONNET]`
- **AC:** AC-6, AC-7, AC-8 · **Công sức:** 3 · **Phụ thuộc:** T1, bạn gửi link Google Form
- **Mô tả:** `InfoNotice.astro` ở mọi trang bài tập, trang `legal/accuracy` en và vi, link chân trang. Thêm Google Form vào trang Quyền riêng tư.
- **Tiêu chí hoàn thành:** khớp M2; nút báo sai mở đúng kênh, có tên bài.
- **Trạng thái:** ⬜ Chưa làm (chờ kế hoạch 003 chép xong)

### Phần Hình và nội dung
#### T6. Script render tư thế sai và xuất tọa độ khớp `[OPUS]`
- **AC:** AC-1, AC-2, AC-4 · **Công sức:** 3 · **Phụ thuộc:** —
- **Lý do cần Opus:** suy luận không gian, là nền cho mọi hình sau
- **Mô tả:** mở rộng `form_poses.py` (bản thử đã chạy cho plank): khung cắt chung cho cặp đúng / sai, mẫu Năng lượng, đóng gói webp.
- **Tiêu chí hoàn thành:** plank đủ 2 mẫu × 2 giới, đường nối khớp nằm đúng trên người.
- **Trạng thái:** 🔄 Đã thử với plank, mẫu Cổ điển
#### T7. Đợt 1: tư thế 3D `[OPUS]`
- **AC:** AC-1, AC-4 · **Công sức:** 5 · **Phụ thuộc:** T6
- **Lý do cần Opus:** gù lưng, gối chụm cần chỉnh nhiều khớp mà người vẫn tự nhiên
- **Mô tả:** 16 lỗi; gối chụm nhìn từ trước, lỗi lưng nhìn ngang.
- **Tiêu chí hoàn thành:** nhìn hình không cần đọc chữ vẫn thấy khác nhau; không khớp nào gãy.
- **Trạng thái:** ⬜ Chưa làm
#### T8. Đợt 1: nội dung và nguồn `[OPUS]`
- **AC:** AC-3, AC-9, AC-10, AC-11, AC-12 · **Công sức:** 5 · **Phụ thuộc:** T2, T7
- **Lý do cần Opus:** nghiên cứu nhiều nguồn, nội dung sức khỏe
- **Mô tả:** đọc nguồn trước rồi mới viết; chọn ảnh có giấy phép; lập danh sách video cho bạn xem.
- **Tiêu chí hoàn thành:** mỗi câu "vì sao" có nguồn; en và vi khớp nhau.
- **Trạng thái:** ⬜ Chưa làm
#### T9. Đợt 2: tư thế 3D `[OPUS]`
- **AC:** AC-1, AC-4 · **Công sức:** 5 · **Phụ thuộc:** T7 · **Lý do cần Opus:** như T7
- **Mô tả:** 13 lỗi · **Tiêu chí hoàn thành:** như T7
- **Trạng thái:** ⬜ Chưa làm
#### T10. Đợt 2: nội dung và nguồn `[OPUS]`
- **AC:** AC-3, AC-9, AC-10, AC-11, AC-12 · **Công sức:** 3 · **Phụ thuộc:** T9 · **Lý do cần Opus:** như T8
- **Mô tả:** 8 bài · **Tiêu chí hoàn thành:** như T8
- **Trạng thái:** ⬜ Chưa làm
#### T11. Đợt 3: tư thế 3D `[OPUS]`
- **AC:** AC-1, AC-4 · **Công sức:** 5 · **Phụ thuộc:** T9 · **Lý do cần Opus:** như T7
- **Mô tả:** 11 lỗi · **Tiêu chí hoàn thành:** như T7
- **Trạng thái:** ⬜ Chưa làm
#### T12. Đợt 3: nội dung và nguồn `[OPUS]`
- **AC:** AC-3, AC-9, AC-10, AC-11, AC-12 · **Công sức:** 3 · **Phụ thuộc:** T11 · **Lý do cần Opus:** như T8
- **Mô tả:** 8 bài · **Tiêu chí hoàn thành:** như T8
- **Trạng thái:** ⬜ Chưa làm

### Phần Kiểm tra
#### T13. Kiểm tra trên trình duyệt sau mỗi đợt `[SONNET]`
- **AC:** AC-1 → AC-13 · **Công sức:** 2 · **Phụ thuộc:** T3, T4, T5, T8, T10, T12
- **Mô tả:** test, build, xem ở 1280, 390 và 360px, nền sáng và tối.
- **Tiêu chí hoàn thành:** test đạt, không tràn chữ.
- **Trạng thái:** ⬜ Chưa làm

## Việc cần bạn làm
1. ✅ Duyệt mockup và chọn kênh liên hệ.
2. Tạo Google Form theo danh sách câu hỏi mình đưa, rồi gửi lại link.
3. Xem các video mình lập danh sách và xác nhận video nào dùng được. Mình không mở được YouTube từ đây.
4. Cho phép truy cập trang lưu ảnh (`upload.wikimedia.org`, `images.unsplash.com`) khi đến T8, để mình tải và xem ảnh trước khi chọn.

## Phát hiện thêm (chưa sửa, cần xác nhận)
| Vấn đề | Vị trí | Mức độ | Đề xuất |
|---|---|---|---|
| Trang Giới thiệu nói bài viết "được người duyệt trước khi đăng", trong khi nội dung bài tập chưa có người duyệt. Câu này sẽ trái với trang cảnh báo mới | `src/lib/legal.ts`, mục `about` | Trung bình | Sửa thành "AI soạn, phần đã có người duyệt được ghi rõ", làm cùng T5 |

## Rủi ro và rollback
- **Hình sai trông không tự nhiên:** gù lưng và gối chụm khó dựng hơn plank. Không đạt thì để lỗi đó ở dạng chữ.
- **Thiếu ảnh người thật có giấy phép:** bài hiếm thì dùng video thay ảnh (AC-9 chỉ cần một trong hai).
- **Video bị gỡ hoặc cấm nhúng:** vẫn còn nguồn chữ và link tới trang gốc.
- **Lỗi chưa đủ bằng chứng:** mình bỏ lỗi "gối vượt mũi chân" của bài Ngồi xổm dựa tường vì chưa đọc được nguồn nào xác nhận.
- **Rollback:** xóa file trong `forms/` thì bài đó trở lại như cũ; mỗi đợt là một commit riêng.

## Git (người dùng tự làm)
- Commit gợi ý cho bộ kế hoạch: `docs: kế hoạch 004 tư thế đúng và sai`

# Plan: 004 — Tư thế đúng và sai

- Model lập Plan: Opus 5.6 · Trạng thái: Đang triển khai
- Đồng bộ với spec: CR-1

## Thiết kế

### Bối cảnh
- Web tĩnh Astro, không có máy chủ, nên chỉ sửa phía FE và nội dung.
- Kế hoạch 003 đang sửa trang chi tiết bài tập và thêm file bài tập. Đã kiểm tra: đợt 3 đến 5 của 003 không sửa file nào ở mục "File dự kiến thay đổi", nên làm được ngay. Lấy bản mới nhất trong repo làm gốc và để test ở `tests/forms.test.ts`, không sửa `tests/content.test.ts`.

### Dữ liệu
Mỗi bài có một file riêng `src/content/forms/{bài}.yaml`, không sửa file bài tập. Bài chưa có file thì trang tự ẩn khu này và phần tài liệu, chỉ còn cảnh báo.

```yaml
reviewed: false
pairs:
  - id: sag            # hình sai: {bài}-sag; tên hình đúng ở trường `ref` của form-points.json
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
- `src/data/form-points.json`: `{bài: {lỗi: {ref, w, h, classic: {m, f}, energy: {m, f}}}}`, mỗi `m`, `f` là `{wrong: [đường], right: [đường]}`, mỗi đường là các điểm `[x, y]` từ 0 đến 1. `ref` là tên hình đúng cùng góc nhìn, `w` và `h` là kích thước ảnh. Hai mẫu có tọa độ riêng vì khung hình lệch nhau vài điểm ảnh.
- Hình ngang (`w > h`, ví dụ plank) xếp trên và dưới như mockup; hình đứng xếp cạnh nhau, sai trước, đúng sau.
- Cả 24 bài có 288 ảnh, khoảng 5 MB (đợt 1 có 116 ảnh). Dựng bằng `form_poses.py`, đóng gói bằng `pack_form.py`.

### Kênh liên hệ
Đặt trong `src/config/site.ts`, đổi được mà không sửa trang.

| Phương án | Ưu điểm | Nhược điểm |
|---|---|---|
| ✅ Google Form (đã chọn) | Người xem không cần tài khoản; điền sẵn được tên bài; không lộ email | Bạn phải tạo form một lần; người ở Trung Quốc khó mở; phải ghi Google vào trang Quyền riêng tư |
| GitHub Issues (đang dùng ở trang Giới thiệu) | Có sẵn; điền sẵn được; theo dõi được đã sửa hay chưa | Người xem phải có tài khoản GitHub; báo cáo hiện công khai |
| Email riêng cho Gym A4 | Quen thuộc với mọi người | Địa chỉ hiện công khai nên dễ nhận thư rác; cần tạo địa chỉ mới, không dùng email cá nhân |

Chọn Google Form hoặc email thì trang chi tiết vẫn giữ link GitHub làm đường dự phòng.

### Cách tạo link Google Form
Theo [trang trợ giúp của Google](https://support.google.com/docs/answer/2839588) (đọc 2026-12-26). Tên nút ghi bằng tiếng Anh, giao diện tiếng Việt có thể ghi khác.

1. Mở [forms.google.com](https://forms.google.com), tạo biểu mẫu trống.
2. Dán nội dung tiếng Anh dưới đây. Dòng mô tả của từng câu: bật **⋮ → Description** ở câu đó.

**Title**

```text
Gym A4: Report a mistake
```

**Form description**

```text
Found something wrong or unclear on Gym A4? Tell us here. We will check it, then fix or hide the wrong part. Please do not include your name, contact details or any health information.
```

| # | Question | Description | Type | Required |
|---|---|---|---|---|
| 1 | Exercise or page | Filled in for you when you come from an exercise page. | Short answer | No |
| 2 | Page link | Filled in for you when you come from an exercise page. | Short answer | No |
| 3 | What is wrong, and what do you think is right? | You can write in English or Vietnamese. | Paragraph | Yes |
| 4 | Source (optional) | A link or the name of a book or organisation that supports your correction. | Paragraph | No |

**Confirmation message** (Settings → Presentation → Confirmation message)

```text
Thank you. We will check your report and update the page if needed.
```

3. Ở phần cài đặt: không thu thập email, không bắt người gửi đăng nhập (tắt "Limit to 1 response").
4. Bấm **Publish** (góc trên bên phải) → **Manage** → General access: cho bất kỳ ai có link → **Done** → **Publish**.
5. Bấm **More** (⋮) → **Pre-fill form**. Gõ `BAI` vào câu "Exercise or page", `LINK` vào câu "Page link", để trống hai câu còn lại. Bấm **Get link** rồi chép link.
6. Dán link vào `reportFormUrl` trong `src/config/site.ts`, thay link Facebook (hoặc gửi link cho Claude).
7. Kiểm tra: mở một trang bài tập trong cửa sổ ẩn danh, bấm "Báo thông tin sai ở bài này". Biểu mẫu phải mở được mà không cần đăng nhập, có sẵn tên bài và đường dẫn. Gửi thử một lần và xem ở tab **Responses**.

Đang dùng tạm: `https://www.facebook.com/CVA4com` (từ 2026-12-26). Trang Facebook không điền sẵn được tên bài, người báo phải tự ghi.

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
| 1a | T6, T7, T8: hình, nội dung và nguồn của 8 bài | 45 phút | 2026-12-25 17:48 | 2026-12-25 18:07 | ✅ Hoàn thành |
| 1b | T2–T5, T13: giao diện, trang cảnh báo | 30 phút | 2026-12-26 08:31 | 2026-12-26 08:37 | ✅ Hoàn thành |
| 2 | T9, T10: 8 bài | 30 phút | 2026-12-25 18:07 | 2026-12-25 18:16 | ✅ Hoàn thành |
| 3 | T11, T12: 8 bài | 30 phút | 2026-12-25 18:16 | 2026-12-25 18:21 | ✅ Hoàn thành |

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
- **AC:** AC-3, AC-9, AC-10, AC-11 · **Công sức:** 3 · **Phụ thuộc:** T1
- **Mô tả:** khai báo dữ liệu như trên; ảnh bắt buộc có `author`, `license`, `url`; video mặc định `watched: false`.
- **Tiêu chí hoàn thành:** thiếu trường thì build báo lỗi.
- **Trạng thái:** ✅ Hoàn thành
#### T3. Khu "Tư thế đúng và sai" `[SONNET]`
- **AC:** AC-1, AC-2, AC-4, AC-5, AC-13 · **Công sức:** 5 · **Phụ thuộc:** T2, T6
- **Mô tả:** `FormPairs.astro`, đường nối SVG, đổi theo nút Nam / Nữ và mẫu 3D, chữ thay thế cho ảnh.
- **Tiêu chí hoàn thành:** khớp M1; bài không có dữ liệu không đổi giao diện.
- **Trạng thái:** ✅ Hoàn thành
#### T4. Phần "Tài liệu tham khảo" `[SONNET]`
- **AC:** AC-9, AC-10, AC-11 · **Công sức:** 3 · **Phụ thuộc:** T2
- **Mô tả:** `Refs.astro`, dùng lại `Video.astro`. Video chưa có người xem thì không hiện ở bản build.
- **Tiêu chí hoàn thành:** khớp M1.
- **Trạng thái:** ✅ Hoàn thành
#### T5. Cảnh báo, trang chi tiết, kênh liên hệ `[SONNET]`
- **AC:** AC-6, AC-7, AC-8 · **Công sức:** 3 · **Phụ thuộc:** T1, bạn gửi link Google Form
- **Mô tả:** `InfoNotice.astro` ở mọi trang bài tập, trang `legal/accuracy` en và vi, link chân trang. Thêm Google Form vào trang Quyền riêng tư.
- **Tiêu chí hoàn thành:** khớp M2; nút báo sai mở đúng kênh, có tên bài.
- **Trạng thái:** ✅ Hoàn thành; nút báo sai đang mở trang Facebook CVA4com, chờ đổi sang Google Form

### Phần Hình và nội dung
#### T6. Script render tư thế sai và xuất tọa độ khớp `[OPUS]`
- **AC:** AC-1, AC-2, AC-4 · **Công sức:** 3 · **Phụ thuộc:** —
- **Lý do cần Opus:** suy luận không gian, là nền cho mọi hình sau
- **Mô tả:** mở rộng `form_poses.py` (bản thử đã chạy cho plank): khung cắt chung cho cặp đúng / sai, mẫu Năng lượng, đóng gói webp.
- **Tiêu chí hoàn thành:** plank đủ 2 mẫu × 2 giới, đường nối khớp nằm đúng trên người.
- **Trạng thái:** ✅ Hoàn thành
#### T7. Đợt 1: tư thế 3D `[OPUS]`
- **AC:** AC-1, AC-4 · **Công sức:** 5 · **Phụ thuộc:** T6
- **Lý do cần Opus:** gù lưng, gối chụm cần chỉnh nhiều khớp mà người vẫn tự nhiên
- **Mô tả:** 16 lỗi; gối chụm nhìn từ trước, lỗi lưng nhìn ngang.
- **Tiêu chí hoàn thành:** nhìn hình không cần đọc chữ vẫn thấy khác nhau; không khớp nào gãy.
- **Trạng thái:** ✅ Hoàn thành
#### T8. Đợt 1: nội dung và nguồn `[OPUS]`
- **AC:** AC-3, AC-9, AC-10, AC-11, AC-12 · **Công sức:** 5 · **Phụ thuộc:** T7
- **Lý do cần Opus:** nghiên cứu nhiều nguồn, nội dung sức khỏe
- **Mô tả:** đọc nguồn trước rồi mới viết; chọn ảnh có giấy phép; lập danh sách video cho bạn xem.
- **Tiêu chí hoàn thành:** mỗi câu "vì sao" có nguồn; en và vi khớp nhau.
- **Trạng thái:** ✅ Phần chữ và nguồn xong. Dùng video thay ảnh (AC-9 cần một trong hai); 25 video của cả 3 đợt đã được TAn duyệt ngày 2026-12-26
#### T9. Đợt 2: tư thế 3D `[OPUS]`
- **AC:** AC-1, AC-4 · **Công sức:** 5 · **Phụ thuộc:** T7 · **Lý do cần Opus:** như T7
- **Mô tả:** 13 lỗi · **Tiêu chí hoàn thành:** như T7
- **Trạng thái:** ✅ Hoàn thành
#### T10. Đợt 2: nội dung và nguồn `[OPUS]`
- **AC:** AC-3, AC-9, AC-10, AC-11, AC-12 · **Công sức:** 3 · **Phụ thuộc:** T9 · **Lý do cần Opus:** như T8
- **Mô tả:** 8 bài · **Tiêu chí hoàn thành:** như T8
- **Trạng thái:** ✅ Phần chữ và nguồn xong; video đã được TAn duyệt ngày 2026-12-26
#### T11. Đợt 3: tư thế 3D `[OPUS]`
- **AC:** AC-1, AC-4 · **Công sức:** 5 · **Phụ thuộc:** T9 · **Lý do cần Opus:** như T7
- **Mô tả:** 11 lỗi · **Tiêu chí hoàn thành:** như T7
- **Trạng thái:** ✅ Hoàn thành
#### T12. Đợt 3: nội dung và nguồn `[OPUS]`
- **AC:** AC-3, AC-9, AC-10, AC-11, AC-12 · **Công sức:** 3 · **Phụ thuộc:** T11 · **Lý do cần Opus:** như T8
- **Mô tả:** 8 bài · **Tiêu chí hoàn thành:** như T8
- **Trạng thái:** ✅ Phần chữ và nguồn xong; video đã được TAn duyệt ngày 2026-12-26

### Phần Kiểm tra
#### T13. Kiểm tra trên trình duyệt sau mỗi đợt `[SONNET]`
- **AC:** AC-1 → AC-13 · **Công sức:** 2 · **Phụ thuộc:** T3, T4, T5, T8, T10, T12
- **Mô tả:** test, build, xem ở 1280, 390 và 360px, nền sáng và tối.
- **Tiêu chí hoàn thành:** test đạt, không tràn chữ.
- **Trạng thái:** ✅ Hoàn thành (plank, squat, legal/accuracy ở 1280, 390, 360px)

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
- **Lỗi chưa đủ bằng chứng:** mình không làm lỗi "gối vượt mũi chân". Cleveland Clinic và Đại học Sussex có nêu lỗi này ở bài lunge, nhưng mình chưa đọc được nguồn nào nêu nó ở bài squat.
- **Nguồn không thống nhất:** ở bài hít đất, NASM khuyên khép khuỷu, ACE cho mở khuỷu ở kiểu thường. Phần "vì sao" của bài này ghi cả hai.
- **Rollback:** xóa file trong `forms/` thì bài đó trở lại như cũ; mỗi đợt là một commit riêng.

## Git (người dùng tự làm)
- Commit gợi ý cho bộ kế hoạch: `docs: kế hoạch 004 tư thế đúng và sai`

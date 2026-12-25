# Plan: 001 — Gym A4

- Model lập Plan: Opus 5.5 · Trạng thái: Đang triển khai (giai đoạn 1)
- Đồng bộ với spec: CR-3

## Thiết kế

### Giai đoạn dự án
Dự án mới, chưa có code (thư mục `gym` mới có README). Không có ràng buộc tương thích ngược. Repo: `github.com/cva4com/gym` (đã có, nhánh `main`); user site là `cva4com.github.io` nên Pages tự phục vụ ở cva4.com/gym.

### Công nghệ đề xuất
| Thành phần | Chọn | Lý do |
|---|---|---|
| Framework | **Astro 7** (bản hiện tại 7.5) xuất site tĩnh | Nhanh, ít JavaScript, có sẵn i18n routing và content collections, hỗ trợ `base: '/gym'` |
| Phần tương tác | "Islands" bằng Preact hoặc Svelte | Chỉ tải JS ở chỗ cần: bộ lọc, công cụ, camera |
| Nội dung | Markdown/MDX trong repo (content collections), sửa qua GitHub hoặc Sveltia CMS (miễn phí, dùng Git) | Không cần database, không tốn phí |
| Tìm kiếm | Pagefind | Tìm kiếm tĩnh, có chỉ mục theo ngôn ngữ |
| Đếm rep | **MediaPipe Pose Landmarker** (`@mediapipe/tasks-vision`, chạy WebAssembly/WebGL trên máy) | Chạy hoàn toàn trên điện thoại, 33 điểm khớp cơ thể, model "lite" nhẹ |
| Giọng đọc | Web Speech API (`speechSynthesis`), dự phòng tiếng bíp + số lớn | Không cần file âm thanh cho 20 ngôn ngữ |
| Lưu dữ liệu | IndexedDB (nhật ký), localStorage (cài đặt) | Không có đăng nhập |
| PWA | Service worker tự viết (không cần thêm thư viện) + manifest | Cài như app, chạy offline |
| Thống kê | Cloudflare Web Analytics hoặc GoatCounter (không cookie) | Miễn phí, không cần bảng hỏi cookie |
| Hosting | GitHub Pages + GitHub Actions; sau này Cloudflare Pages | 0 đồng |
| Dịch | Script gọi Claude API (Sonnet 5.5), có bảng thuật ngữ chung | Dịch hàng loạt, giữ thuật ngữ nhất quán |

### Cấu trúc đường dẫn
```
cva4.com/gym/                → tự chuyển sang ngôn ngữ phù hợp
cva4.com/gym/{lang}/         → trang chủ
  /bai-tap/ (exercises/)     → thư viện; /exercises/{slug}/ chi tiết
  /programs/                 → chương trình tập mẫu + tạo lịch
  /trends/  /for/{nhom}/     → xu hướng, đối tượng
  /blog/  /nutrition/        → bài viết, dinh dưỡng, thực đơn
  /tools/{hiit|bmi|tdee|1rm}/
  /counter/{exercise}/       → đếm rep bằng camera
  /log/                      → nhật ký tập
  /shop/                     → cửa hàng affiliate
  /about/ /privacy/ /disclaimer/ /affiliate-disclosure/
```
Slug dùng tiếng Anh cho mọi ngôn ngữ để đường dẫn ổn định khi đổi nội dung (AC-20).

### Triển khai dưới cva4.com/gym
- Repo GitHub riêng tên `gym`, bật GitHub Pages bằng GitHub Actions. Khi repo user site (`<tên>.github.io`) đã gắn tên miền cva4.com, repo `gym` tự hiện ở cva4.com/gym.
- `astro.config`: `site: 'https://cva4.com'`, `base: '/gym'`, đọc từ biến môi trường để đổi nhanh khi sang Cloudflare (AC-2).
- Không dùng tính năng riêng của GitHub Pages (header tùy chỉnh, redirect server). Trang 404 riêng của `/gym`.

### Đếm rep bằng camera (thiết kế chính)
- Mỗi bài định nghĩa: khớp cần đo (ví dụ squat: góc hông–gối–cổ chân), ngưỡng "xuống" và "lên", hướng camera (nghiêng hay chính diện).
- Máy trạng thái: `lên → xuống → lên` = 1 lần; làm mượt bằng trung bình trượt; bỏ qua khung có độ tin cậy thấp; thời gian tối thiểu giữa 2 lần để tránh đếm nhầm.
- Tải model khi người dùng bấm "Bắt đầu" (không tải sẵn); model và file wasm tự host trong `/gym/models/` để chạy offline và ở Trung Quốc.
- Màn hình hiện khung xương lên video, số đếm lớn, nút tạm dừng/kết thúc; xong thì lưu vào nhật ký.
- Lưu ý iOS Safari: cần thao tác người dùng trước khi phát giọng nói; khóa màn hình không tắt khi đang đếm (Wake Lock API).

### Cửa hàng affiliate theo quốc gia
- File `products.yaml`: mỗi sản phẩm có tên, ảnh, nhóm, và danh sách link theo quốc gia (`US: amazon.com…`, `VN: shopee.vn…`, `CN: jd.com…`, `IN: amazon.in/flipkart`, `BR: amazon.com.br/mercadolivre`, `PL: allegro`...).
- Chọn quốc gia: lựa chọn đã lưu → đoán từ ngôn ngữ + múi giờ → mặc định Amazon US. Sản phẩm không có link cho quốc gia đó thì ẩn.
- Chương trình affiliate cần anh/chị tự đăng ký: Amazon Associates (+ OneLink), Shopee Affiliate, Lazada Affiliate, AliExpress Portals... (danh sách trong T17).

### Quy trình nội dung và dịch
1. AI soạn bản tiếng Anh và tiếng Việt theo mẫu có sẵn cho từng loại (bài tập, bài viết, thực đơn).
2. Người duyệt nội dung (đúng chuyên môn, an toàn) → đánh dấu `reviewed: true`.
3. Script dịch sang các ngôn ngữ còn lại, dùng bảng thuật ngữ chung; bài dịch có `translation: machine`.
4. Người bản xứ duyệt en, vi, zh-Hans → `translation: reviewed`. Bài `machine` hiện dòng "Bản dịch tự động".
5. Khi bản gốc thay đổi, script phát hiện và dịch lại chỉ phần đổi.

### Lộ trình
| Giai đoạn | Nội dung | Việc |
|---|---|---|
| 1. MVP (en, vi) | Khung site, theme, thư viện bài tập, chi tiết, công cụ, đếm rep 6 bài, trang pháp lý | T2–T9, T13, T15, T16, T23 |
| 2. Mở rộng | Chương trình tập, xu hướng, đối tượng, blog, dinh dưỡng, nhật ký, cửa hàng, PWA, 12 ngôn ngữ đợt 1 | T10–T12, T14, T17–T22, T24 |
| 3. Hoàn thiện | 8 ngôn ngữ đợt 2, thay dần nội dung tự sản xuất, chuyển Cloudflare (nếu muốn) | T22 (đợt 2), T25 |

## Tổng quan phân công Model

| Model  | Số việc | Công sức (điểm) | Tỷ lệ công sức |
|--------|---------|-----------------|----------------|
| SONNET | 15      | 49              | 49%            |
| OPUS   | 12      | 50              | 51%            |

## Danh sách công việc
> Sonnet KHÔNG được triển khai các việc gắn nhãn [OPUS].

### Phần chung / Kiến trúc
#### T1. Thiết kế kiến trúc, chọn công nghệ `[OPUS]`
- **AC:** AC-1, AC-2, AC-4 · **Công sức:** 5 · **Phụ thuộc:** —
- **Lý do cần Opus:** thiết kế kiến trúc, chọn công nghệ, đánh đổi lâu dài
- **Mô tả:** mục "Thiết kế" ở trên. · **Tiêu chí hoàn thành:** người dùng duyệt plan.
- **Trạng thái:** ✅ Hoàn thành

#### T2. Khởi tạo repo `gym`, Astro, base `/gym`, GitHub Actions deploy `[SONNET]`
- **AC:** AC-1, AC-2, AC-4 · **Công sức:** 2 · **Phụ thuộc:** T1
- **Mô tả:** tạo repo, cấu hình `site`/`base` qua biến môi trường, workflow deploy Pages, trang 404.
- **Tiêu chí hoàn thành:** cva4.com/gym hiện trang "Hello" và trang cva4.com chính không đổi.
- **Trạng thái:** ✅ Hoàn thành

#### T3. Mockup giao diện `[OPUS]`
- **AC:** AC-5, AC-6, AC-14, AC-15, AC-22, AC-28 · **Công sức:** 3 · **Phụ thuộc:** —
- **Lý do cần Opus:** thiết kế luồng UX mới, nhiều trạng thái (camera)
- **Mô tả:** M1–M5 trong spec. · **Tiêu chí hoàn thành:** người dùng duyệt.
- **Trạng thái:** ✅ Hoàn thành (duyệt 2026-12-21 23:47)

#### T4. Design system: màu, chữ, theme sáng/tối không nháy `[SONNET]`
- **AC:** AC-5, AC-7 · **Công sức:** 3 · **Phụ thuộc:** T2, T3
- **Mô tả:** biến CSS theo mockup, script đặt theme trong `<head>`, font tự host (có bộ chữ CJK, Thái, Ả Rập, Devanagari).
- **Tiêu chí hoàn thành:** đổi theme không nháy, tương phản đạt AA.
- **Trạng thái:** ✅ Hoàn thành

#### T5. Hệ thống đa ngôn ngữ (routing, tự chọn ngôn ngữ, RTL, hreflang) `[OPUS]`
- **AC:** AC-9, AC-10, AC-12, AC-13 · **Công sức:** 5 · **Phụ thuộc:** T2
- **Lý do cần Opus:** logic nhiều điều kiện (dự phòng ngôn ngữ, zh-Hans/zh-Hant, RTL), ảnh hưởng SEO lâu dài
- **Mô tả:** Astro i18n, file chuỗi giao diện theo ngôn ngữ, trang `/gym/` chuyển hướng bằng JS + link dự phòng, bản thiếu dịch thì dùng tiếng Anh.
- **Tiêu chí hoàn thành:** 20 ngôn ngữ có đường dẫn; ar hiển thị RTL; sitemap có hreflang.
- **Trạng thái:** ✅ Hoàn thành (bật en, vi; 18 ngôn ngữ khác đã khai báo, chờ dịch T22)

#### T6. Layout chung: header, menu, footer, chọn ngôn ngữ/theme/quốc gia, tìm kiếm `[SONNET]`
- **AC:** AC-5, AC-6, AC-10, AC-21 · **Công sức:** 3 · **Phụ thuộc:** T4, T5
- **Trạng thái:** ✅ Hoàn thành (chưa có tìm kiếm Pagefind toàn site; thư viện có ô tìm bài tập)

#### T7. Mô hình dữ liệu nội dung `[OPUS]`
- **AC:** AC-14, AC-15, AC-16, AC-19, AC-20, AC-28 · **Công sức:** 3 · **Phụ thuộc:** T1
- **Lý do cần Opus:** thiết kế dữ liệu dùng lâu dài cho mọi trang và mọi ngôn ngữ
- **Mô tả:** schema cho exercise, program, trend, audience, article, recipe, product; trường `reviewed`, `translation`, `source` (ai/own).
- **Trạng thái:** ✅ Hoàn thành

### Phần FE / UI — Nội dung
#### T8. Thư viện bài tập + bộ lọc `[SONNET]`
- **AC:** AC-14 · **Công sức:** 5 · **Phụ thuộc:** T6, T7 · **Trạng thái:** ✅ Hoàn thành
#### T9. Trang chi tiết bài tập `[SONNET]`
- **AC:** AC-15 · **Công sức:** 3 · **Phụ thuộc:** T8 · **Trạng thái:** ✅ Hoàn thành
#### T10. Chương trình tập mẫu + trình tạo lịch tập `[OPUS]`
- **AC:** AC-16 · **Công sức:** 5 · **Phụ thuộc:** T7, T8
- **Lý do cần Opus:** logic nhiều điều kiện chồng chéo (mục tiêu, nơi tập, dụng cụ, cấp độ, ngày nghỉ, cân bằng nhóm cơ)
- **Đã xong:** thuật toán `src/lib/planner.ts`; 5 chương trình trong `src/content/programs/`; trang danh sách, chi tiết, tạo lịch theo M6–M8; lưu lịch và tiến độ trên máy (`src/lib/active.ts`).
- **Quy tắc tạo lịch:** chỉ lấy bài đúng nơi tập và dụng cụ đang có; đúng cấp độ, nhóm nào trống thì lấy bài khó hơn một bậc và gợi ý biến thể dễ; cân bằng chân / đẩy / kéo / bụng / cardio theo mục tiêu; dưới 4 buổi tập toàn thân, từ 4 buổi chia thân trên / thân dưới; nghỉ 30, 60 hoặc 90 giây theo mục tiêu; nhóm không có bài phù hợp thì báo cho người dùng.
- **Để lại cho T21:** 5 chương trình còn lại, cần thêm bài tập (ví dụ bài giãn cơ). Đã xong 2026-12-24.
- **Bài giãn cơ** (`kind: stretch`) không được dùng khi tự tạo lịch, chỉ có trong thư viện và chương trình có sẵn.
- **Bổ sung so với mockup:** bấm "Bắt đầu" thì thẻ buổi tập có ô đánh dấu từng bài và nút "Hoàn thành buổi".
- **Trạng thái:** ✅ Hoàn thành
#### T11. Xu hướng và Đối tượng `[SONNET]`
- **AC:** AC-17, AC-18 · **Công sức:** 2 · **Phụ thuộc:** T6, T7
- **Đã xong:** trang Xu hướng, chi tiết cách tập, "Tập cho ai" (`/for/`), trang "Thêm" cho điện thoại, theo M9–M11 và M16. Nội dung ở `src/content/trends/`, `src/content/audiences/`; hình 7 tư thế riêng ở `public/illustrations/poses/`.
- **Trạng thái:** ✅ Hoàn thành
#### T12. Blog, video, Dinh dưỡng và thực đơn `[SONNET]`
- **AC:** AC-19 · **Công sức:** 3 · **Phụ thuộc:** T6, T7
- **Mô tả:** YouTube nhúng dạng "nhấn mới tải" (youtube-nocookie) để nhẹ và không cookie; ở Trung Quốc hiện ảnh + link thay thế.
- **Đã xong:** blog (tìm không cần gõ dấu, lọc), bài viết, Dinh dưỡng, chi tiết thực đơn, danh sách đi chợ, theo M12–M15.
- **Thêm bài viết:** một mục trong `src/content/posts.yaml` và file `src/content/blog/{bài}/en.md`, `vi.md`; dòng `[[moves]]` là chỗ chèn danh sách bài tập.
- **Thực đơn:** chỉ khai báo món và mức calo trong `menus.yaml`; lượng món, calo, món thay thế và danh sách đi chợ tự tính (`src/lib/menus.ts`) từ `meals.yaml` và `foods.yaml`.
- **Quy tắc duyệt:** trang mang thai và thực đơn chỉ hiện trên web khi có người chuyên môn duyệt và đổi `reviewed: true` (`src/lib/review.ts`). Xem bản nháp: `npm run dev`, hoặc build với `SHOW_DRAFTS=1`. Nội dung khác chưa duyệt vẫn hiện, có dòng "AI soạn, chưa có người duyệt".
- **Trạng thái:** ✅ Hoàn thành

#### T26. Chọn nguồn và quy chuẩn hình minh họa giải phẫu nam/nữ `[OPUS]`
- **AC:** AC-31 · **Công sức:** 3 · **Phụ thuộc:** T7
- **Lý do cần Opus:** quyết định có đánh đổi lâu dài (chi phí, bản quyền, độ đồng nhất của hàng trăm hình)
- **Mô tả:** so sánh: (a) hình vector giải phẫu tự vẽ như mockup M5, 0 đồng; (b) dựng 3D bằng Blender với mô hình người miễn phí (CC0), xuất ảnh/hình động; (c) mua bộ hình 3D giải phẫu có bản quyền. Quy định góc nhìn, màu tô cơ chính/phụ, định dạng (SVG/WebP/WebM).
- **Quyết định (CR-3):** tạm thời dùng (a) hình vector như mockup M5, nâng cấp sau. Việc còn lại của T26: chốt quy chuẩn (góc nhìn, màu cơ chính/phụ, danh sách nhóm cơ) và định dạng cấu hình cho AC-32.
- **Trạng thái:** ✅ Hoàn thành (vector, cấu hình `illustrations` trong src/config/site.ts)
#### T27. Component sơ đồ cơ thể + trang chọn nhóm cơ + hình trên thẻ/chi tiết bài tập `[SONNET]`
- **AC:** AC-31, AC-32 · **Công sức:** 5 · **Phụ thuộc:** T8, T9, T26
- **Mô tả:** component nhận danh sách cơ chính/phụ và giới tính, vẽ mặt trước/sau; nút Nam/Nữ lưu trong cài đặt; trang `/exercises/muscles/`. Hình lấy qua một lớp "nguồn minh họa" đọc từ cấu hình `illustrations` (mặc định `vector`, sau thêm `3d`/`video`), mỗi bài có thể ghi đè riêng; thiếu hình 3D thì tự dùng vector.
- **Trạng thái:** ✅ Hoàn thành

### Phần FE / UI — Công cụ
#### T13. Hẹn giờ HIIT/Tabata, BMI, TDEE, 1RM `[SONNET]`
- **AC:** AC-25 · **Công sức:** 3 · **Phụ thuộc:** T6 · **Trạng thái:** ✅ Hoàn thành
#### T14. Nhật ký tập trên máy, xuất/nhập/xóa `[SONNET]`
- **AC:** AC-26 · **Công sức:** 3 · **Phụ thuộc:** T6 · **Trạng thái:** ✅ Hoàn thành (localStorage, xuất/nhập JSON, biểu đồ tuần)
#### T15. Thuật toán đếm rep 6 bài `[OPUS]`
- **AC:** AC-22 · **Công sức:** 8 · **Phụ thuộc:** T1
- **Lý do cần Opus:** thuật toán phức tạp, cần đo đạc độ chính xác
- **Mô tả:** module thuần (không phụ thuộc giao diện): nhận điểm khớp → trả số lần; bộ dữ liệu test bằng video mẫu.
- **Tiêu chí hoàn thành:** sai số ≤ 1/20 trên bộ video mẫu cho cả 6 bài.
- **Trạng thái:** ✅ Hoàn thành (src/lib/repcounter.ts, 13 test tự động đạt; cần test trên điện thoại thật CAM-3…CAM-9)
#### T16. Màn hình camera, giọng đọc đa ngôn ngữ `[OPUS]`
- **AC:** AC-22, AC-23, AC-24 · **Công sức:** 5 · **Phụ thuộc:** T13, T15
- **Lý do cần Opus:** quyền camera, hiệu năng trên điện thoại yếu, khác biệt iOS/Android khó debug
- **Trạng thái:** ✅ Hoàn thành (MediaPipe Pose Landmarker lite tự host, giọng đọc Web Speech, Wake Lock, sửa số ±1)

### Phần FE / UI — Mua sắm, PWA
#### T17. Quy tắc chọn sàn affiliate theo quốc gia + danh sách chương trình cần đăng ký `[OPUS]`
- **AC:** AC-28, AC-29 · **Công sức:** 2 · **Phụ thuộc:** T7
- **Lý do cần Opus:** quyết định có đánh đổi (độ chính xác đoán quốc gia, quy định công bố affiliate từng nước)
- **Trạng thái:** ✅ Hoàn thành (`src/lib/shop.ts`, 31 quốc gia; cấu hình `affiliate` trong `src/config/site.ts`)
- **Quy tắc đã chốt:**
  - Đoán quốc gia: lựa chọn đã lưu → múi giờ → vùng trong ngôn ngữ trình duyệt → ngôn ngữ trang → Mỹ.
  - Chưa có tài khoản affiliate thì link là link tìm kiếm thường, không gắn nhãn affiliate. Điền tài khoản vào cấu hình thì link, nhãn và dòng công bố tự đổi.
  - Không hiện giá (khác mockup M4): Amazon chỉ cho hiện giá lấy từ API của họ và có ghi giờ cập nhật.
- **Chương trình người dùng tự đăng ký:**

| Ưu tiên | Chương trình | Quốc gia | Đăng ký | Điền vào đâu |
|---|---|---|---|---|
| 1 | Shopee Affiliate | VN trước, sau đó SG, MY, PH, TH, ID, TW (mỗi nước riêng) | affiliate.shopee.vn, duyệt khoảng 3–5 ngày làm việc | `links` từng sản phẩm, hoặc `wrap['shopee:VN']` |
| 2 | Amazon Associates | US trước, sau đó GB, CA, AU, DE, FR, JP, IN... (mỗi nước một tài khoản) | affiliate-program.amazon.com; cần 3 đơn hợp lệ trong 180 ngày, tự mua không tính | `amazonTags: { US: '...' }` |
| 3 | Lazada, Tiki và các sàn còn lại | theo quốc gia | chưa tìm hiểu điều kiện, xem trang của từng sàn | `links` hoặc `wrap` |

#### T18. Trang Cửa hàng `[SONNET]`
- **AC:** AC-28, AC-29 · **Công sức:** 3 · **Phụ thuộc:** T6, T17 · **Trạng thái:** ✅ Hoàn thành (15 sản phẩm trong `src/content/products.yaml`)
#### T19. PWA: cài đặt và chạy offline `[OPUS]`
- **AC:** AC-27 · **Công sức:** 3 · **Phụ thuộc:** T5, T16
- **Lý do cần Opus:** chiến lược cache cho 20 ngôn ngữ và model lớn, lỗi cache khó debug
- **Trạng thái:** ✅ Hoàn thành (`src/pwa/`, không dùng Workbox; cần test trên điện thoại thật PWA-1, PWA-2)

### Phần Nội dung
#### T20. Quy trình soạn và dịch bằng AI (script, mẫu, bảng thuật ngữ) `[OPUS]`
- **AC:** AC-11, AC-20 · **Công sức:** 5 · **Phụ thuộc:** T7
- **Lý do cần Opus:** thiết kế quy trình nhiều bước, nội dung sức khỏe sai sót gây hậu quả
- **Trạng thái:** ⬜ Chưa làm
#### T21. Nội dung khởi đầu (en + vi): 60 bài tập, 10 chương trình, 20 bài viết, 10 thực đơn, 6 nhóm đối tượng, 12 xu hướng `[SONNET]`
- **AC:** AC-14 → AC-19 · **Công sức:** 8 · **Phụ thuộc:** T20 · **Trạng thái:** 🔄 Đang làm
- **Đã xong:** 60/60 bài tập (48 bài tập, 12 bài giãn cơ), 10/10 chương trình, đều có en + vi, chưa có người duyệt (`reviewed: false`)
- **Đã soạn 2026-12-24 (en + vi, chưa có người duyệt):** 12/12 xu hướng, 6/6 nhóm đối tượng, 10/20 bài viết, 10/10 thực đơn. Trang mang thai và 10 thực đơn đang ẩn chờ duyệt
- **Còn lại:** 10 bài viết; người duyệt nội dung; hình 3D cho 44 bài mới (đang dùng hình vector)
#### T22. Dịch sang các ngôn ngữ còn lại và gửi duyệt `[SONNET]`
- **AC:** AC-9, AC-11 · **Công sức:** 3 · **Phụ thuộc:** T5, T21 · **Trạng thái:** ⬜ Chưa làm
#### T23. Trang pháp lý: miễn trừ y tế, quyền riêng tư, công bố affiliate, giới thiệu, liên hệ `[SONNET]`
- **AC:** AC-24, AC-29, AC-30 · **Công sức:** 2 · **Phụ thuộc:** T6 · **Trạng thái:** ✅ Hoàn thành

### Phần Kiểm tra chất lượng và vận hành
#### T24. SEO, thống kê không cookie, kiểm tra accessibility và hiệu năng `[OPUS]`
- **AC:** AC-7, AC-8, AC-13, AC-30 · **Công sức:** 3 · **Phụ thuộc:** T8–T19
- **Lý do cần Opus:** tối ưu hiệu năng cần đo đạc và phân tích
- **Trạng thái:** ⬜ Chưa làm
#### T25. Tài liệu chuyển sang Cloudflare Pages `[SONNET]`
- **AC:** AC-2 · **Công sức:** 1 · **Phụ thuộc:** T2 · **Trạng thái:** ⬜ Chưa làm

## Phát hiện thêm (chưa sửa, cần xác nhận)
- Cần biết cva4.com đang là repo user site (`<tên>.github.io`) hay project site có gắn tên miền. Nếu là project site thì `gym` phải là thư mục con trong repo đó.
- Anh/chị cần tự đăng ký các chương trình affiliate (Amazon Associates, Shopee, Lazada...); mỗi chương trình có điều kiện duyệt riêng, thường cần site đã có nội dung.

- URL tìm kiếm của các sàn chưa được bấm thử từ từng quốc gia, xem FE-28.
- Từ khóa tìm kiếm ngoài tiếng Anh và tiếng Việt do AI dịch, nên nhờ người bản xứ xem lại cùng T22.
- 6 video YouTube trong xu hướng và bài viết tìm được qua tìm kiếm nhưng chưa phát thử được từ máy soạn, xem FE-34.
- Số liệu thành phần thực phẩm trong `foods.yaml` là gần đúng, cần đối chiếu bảng thành phần thực phẩm khi duyệt thực đơn.
- `npm run check` đòi cài thêm `@astrojs/check`; chạy thử thì báo 4 lỗi kiểu có sẵn từ trước (ExerciseCard, programs/[slug], shop, tests/programs), không ảnh hưởng build.
- Thư viện chưa có bộ lọc riêng cho bài giãn cơ; hiện tìm bằng ô tìm kiếm (gõ "giãn" hoặc "stretch"). Thêm bộ lọc cần duyệt mockup.

## Rủi ro và rollback
| Rủi ro | Cách giảm |
|---|---|
| Đếm rep sai khi ánh sáng yếu, góc camera xấu | Hướng dẫn đặt máy trước khi đếm, hiện khung xương, cho phép sửa số tay |
| Điện thoại yếu chạy chậm | Dùng model "lite", giảm độ phân giải xử lý, báo không hỗ trợ khi FPS quá thấp |
| Nội dung sức khỏe sai do AI | Bắt buộc người duyệt trước khi đăng (`reviewed: true`), miễn trừ y tế |
| Bản dịch máy kém | Dòng "Bản dịch tự động", người bản xứ duyệt ngôn ngữ chính, nút báo lỗi dịch (link email/GitHub issue) |
| YouTube bị chặn ở Trung Quốc | Ảnh + link thay thế, ưu tiên nội dung tự sản xuất về sau |
| GitHub Pages giới hạn 1 GB/site, ~100 GB băng thông/tháng | Video không host trên site, ảnh nén AVIF/WebP; vượt thì chuyển Cloudflare |
| Rollback | Mỗi lần deploy là 1 commit; quay lại bằng revert commit và chạy lại workflow |

## Git (người dùng tự làm)
- Tạo repo `gym` trên tài khoản GitHub đang host cva4.com và bật Pages với nguồn "GitHub Actions".

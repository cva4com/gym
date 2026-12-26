# Kiến trúc Gym A4

Cập nhật 2026-12-26, theo commit `b4af760` (465 test đạt, build ra 458 trang). Lý do chọn công nghệ: [plan 001](specs/001-gym-a4/plan.md). Bảng đường dẫn thư mục: [README](../README.md).

## Tổng quan
- Astro 7, xuất HTML tĩnh. JavaScript trên trang là script thuần của Astro, không dùng React, Preact hay Svelte.
- Triển khai: push `main` → GitHub Actions → GitHub Pages. Tên miền cva4.com gắn ở repo `cva4com.github.io`; repo này tự hiện ở `/gym`.
- `SITE_URL`, `BASE_PATH` đổi qua biến môi trường để chuyển sang Cloudflare Pages mà không sửa code. Vì vậy mọi link nội bộ phải đi qua `src/lib/url.ts`, không viết cứng `/gym`.
- Phụ thuộc: `astro`, `@astrojs/sitemap`, `@mediapipe/tasks-vision`, `vitest`.

## Nội dung (`src/content/`)
| Loại | Số lượng | Ghi chú |
|---|---|---|
| `exercises/` | 143 | `kind`: `workout`, `stretch`, `breath`; chỉ `workout` được dùng khi tự tạo lịch |
| `programs/` | 14 | tuần sau thiếu gì thì lấy theo tuần trước |
| `trends/` | 27 | cách tập; môn cần dụng cụ chuyên dụng (bungee, yoga bay...) dùng `special` |
| `audiences/`, `topics/` | 7, 11 | trang "Tập cho ai" và trang chủ đề |
| `forms/` | 24 | tư thế đúng/sai, 40 lỗi; tọa độ đường nối khớp ở `src/data/form-points.json` |
| `posts.yaml` + `blog/` | 10 | `[[moves]]` là chỗ chèn danh sách bài tập |
| `menus.yaml`, `meals.yaml`, `foods.yaml` | 10 thực đơn | lượng món, calo, danh sách đi chợ tự tính; số liệu thực phẩm là gần đúng |
| `products.yaml` | 15 | từ khóa tìm kiếm và link affiliate |

Schema nằm ở `src/content.config.ts`. Ngôn ngữ khai báo ở `src/i18n/locales.mjs` (20 ngôn ngữ, đang bật `en` và `vi`), chuỗi giao diện ở `src/i18n/ui.ts`.

## Nội dung bị ẩn trên web
`src/lib/review.ts` ẩn phần nhạy cảm (mang thai, trẻ em, tuổi đang lớn, thực đơn) cho đến khi file nội dung có `reviewed: true`. Xem bản nháp bằng `npm run dev` hoặc build với `SHOW_DRAFTS=1`. Video trong `forms/` chỉ hiện khi `watched: true`.

## Dữ liệu trên máy người xem (localStorage)
| Khóa | Nội dung |
|---|---|
| `gymA4.plan.v1` | lịch đang theo và tiến độ |
| `gymA4.plans.v1` | các lịch đã cất |
| `gymA4.log.v1` | nhật ký tập |
| `gymA4.lang`, `.theme`, `.sex`, `.model`, `.country` | lựa chọn hiển thị |
| `gymA4.shopping`, `gymA4.tdee` | danh sách đi chợ, kết quả tính calo |

Người dùng thật đã có dữ liệu ở các khóa này. Đổi cấu trúc thì phải đọc được dữ liệu cũ, hoặc dùng phiên bản khóa mới và chuyển dữ liệu sang.

## Các phần chính
| Phần | File | Điều cần biết |
|---|---|---|
| Tạo lịch tập | `lib/planner.ts` | hàm thuần, có test |
| Chia sẻ lịch | `lib/share.ts` | cả lịch nằm sau dấu `#` của link; `Base.astro` cắt phần này trước khi gửi Google Analytics |
| Đếm rep bằng camera | `lib/repcounter.ts`, trang `counter/` | MediaPipe chạy trên máy người xem, model ở `public/models/`; `public/mediapipe/` được chép tự động khi build |
| Cửa hàng | `lib/shop.ts` | đoán quốc gia: lựa chọn đã lưu → múi giờ → vùng trình duyệt → ngôn ngữ trang → Mỹ |
| Chạy offline | `src/pwa/` | `dist/sw.js` tạo lúc build; bản mới chỉ thay khi người xem đóng hết tab |
| Trang pháp lý | `lib/legal.ts` | đổi thống kê hoặc kênh báo sai trong `config/site.ts` thì sửa mục Quyền riêng tư cho khớp |
| Trang `/gym/` | `pages/index.astro` | mở thẳng thì tự chuyển ngôn ngữ; bấm logo Gym từ trang chủ thì hiện trang chọn ngôn ngữ |

## Chỗ dễ làm hỏng
- **Đổi tên hoặc xóa file bài tập:** link chia sẻ đã gửi mất bài đó, vì mã bài tính từ tên file. Danh sách trong `share.ts` chỉ được thêm vào cuối.
- **YAML sai schema:** `npm test` vẫn đạt, chỉ `npm run build` hoặc `npm run dev` báo lỗi. Ví dụ: mỗi giai đoạn trong `audiences/` phải có đúng 3 động tác.
- **Thêm bài tập mà thiếu ảnh mẫu Năng lượng:** nút đổi mẫu tự ẩn ở bài đó, không test nào báo. Thiếu ảnh Cổ điển thì `tests/illustrations.test.ts` báo lỗi.
- **`deploy.yml` đang chạy chưa có bước `npm test`:** test hỏng vẫn lên web. Bản có test là `docs/setup/deploy.yml`.
- **`npm run check`:** cần cài thêm `@astrojs/check`, và báo 4 lỗi kiểu có từ trước, không ảnh hưởng build.
- **Cuối dòng:** file trên Windows là CRLF. Chạy git từ Linux trên cùng thư mục thì dùng `git -c core.autocrlf=true diff` để không thấy cả file bị đổi.
- **Commit lúc đang chép file dở:** đã từng tạo ra commit thiếu file, build lỗi. Chạy `git status` trước khi push.

## Chưa kiểm tra được
Điện thoại thật (đếm rep, cài ứng dụng, chia sẻ qua Zalo và Messenger), và link tìm kiếm của các sàn từ từng quốc gia. Danh sách ở các file `test.md`.

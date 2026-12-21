# Gym A4

Web app hướng dẫn tập luyện ở nhà, văn phòng và nơi công cộng. Chạy tại **https://cva4.com/gym**. Không có đăng nhập.

- Kế hoạch: [`docs/specs/001-gym-a4/`](docs/specs/001-gym-a4/) (spec, plan, test, changelog)
- Mockup: [`docs/mockups/`](docs/mockups/)

## Chạy trên máy

Cần Node.js 22 trở lên.

```bash
npm install
npm run dev      # mở http://localhost:4321/gym/
npm run build    # xuất site tĩnh ra thư mục dist/
npm run preview  # xem bản build
```

## Triển khai

- Push lên nhánh `main` → GitHub Actions (`.github/workflows/deploy.yml`) build và đưa lên GitHub Pages.
- Lần đầu: vào **Settings → Pages** của repo `cva4com/gym`, chọn **Source: GitHub Actions**.
- Repo `cva4com.github.io` đã gắn tên miền cva4.com nên site tự hiện ở `cva4.com/gym`.
- Chuyển sang Cloudflare Pages: lệnh build `npm run build`, thư mục `dist`, đặt biến môi trường `SITE_URL` và `BASE_PATH` (mặc định `https://cva4.com` và `/gym`).

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `src/content/exercises/*.yaml` | Bài tập: thông tin chung + văn bản theo ngôn ngữ (`i18n.en`, `i18n.vi`, ...) |
| `src/i18n/locales.mjs` | 20 ngôn ngữ; bật ngôn ngữ bằng `enabled: true` khi đã dịch xong |
| `src/i18n/ui.ts` | Chuỗi giao diện theo ngôn ngữ (thiếu thì dùng tiếng Anh) |
| `src/config/site.ts` | Cấu hình chung, gồm `illustrations: 'vector' \| '3d'` để đổi bộ hình minh họa |
| `src/lib/body.ts` | Hình người giải phẫu vector (nam/nữ, trước/sau) |
| `src/lib/calc.ts` | Công thức BMI, TDEE (Mifflin–St Jeor), 1RM (Epley) |

## Thêm bài tập

Tạo file `src/content/exercises/ten-bai.yaml` theo mẫu `squat.yaml`. Tên file là đường dẫn của bài (`/gym/vi/exercises/ten-bai/`).

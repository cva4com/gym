# Plan: 002 — Chuyển đổi mẫu 3D

- Model lập Plan: Opus 5.6 · Trạng thái: Hoàn thành code, chờ test thủ công
- Đồng bộ với spec: CR-1

## Thiết kế

### Phương án hiển thị
| Phương án | Ưu điểm | Nhược điểm |
|---|---|---|
| ✅ **Render sẵn ảnh động WebP** (đề xuất) | Giống cách web đang làm nên sửa rất ít code; nhẹ như hiện tại; giữ được viền đen; script render và đóng gói đã có | Phải render 60 bài; thêm khoảng 49 MB ảnh vào repo |
| Tải file `.glb` và vẽ trực tiếp | Xoay được mẫu | Mỗi file khoảng 20 MB, chưa có động tác của 60 bài, mất viền đen, phải thêm thư viện 3D |

### Số liệu đo thử (squat và hít đất, nam và nữ, 2026-12-25)
| | Mẫu hiện tại | Mẫu năng lượng |
|---|---|---|
| Ảnh động mỗi bài | 466–519 KB | 581–601 KB (nặng hơn khoảng 21%) |
| Ảnh tĩnh mỗi bài | khoảng 16 KB | khoảng 13 KB |
| Tổng 60 bài, nam và nữ | 40,7 MB | **khoảng 49 MB** (ước tính) |
| Thời gian render | khoảng 2 giờ | 4,1 giây/khung × 2.172 khung = **khoảng 2,5 giờ** (ước tính, máy 4 nhân) |

Khung ảnh hai mẫu lệch nhau không quá 3 px nên khi đổi mẫu hình không bị nhảy.

### Cách làm
- Ảnh mới đặt ở `public/illustrations/3d-energy/{slug}-{m|f}.webp` và `-poster.webp`, tên file giống bộ cũ.
- `Figure.astro` và `path3d()` đã nhận đường dẫn ảnh riêng qua `override.src` và tự kiểm tra đủ file lúc build, nên **không cần sửa hai file này**. Trang chi tiết gọi `Figure` thêm một lần với `override={{ style: '3d', src: 'illustrations/3d-energy/' + ex.id }}`.
- `path3d()` trả về null thì không vẽ hình thứ hai, không có nút và khung không có class `has-energy` (AC-5).
- Lựa chọn lưu ở `localStorage` khóa `gymA4.model` và thuộc tính `html[data-model]`, giống hệt cách `gymA4.sex` đang làm. CSS ẩn mẫu không chọn bằng `display:none`; ảnh có `loading="lazy"` nên không bị tải (AC-7).
- CSS chỉ ẩn mẫu Cổ điển khi khung có `has-energy`.
- Màu chú thích dùng 2 biến CSS: Cổ điển `#ee5b33` / `#f7ae88`; Năng lượng `#e0201a` / `#f5822a`.

### File dự kiến thay đổi
| File | Thay đổi |
|---|---|
| `src/config/site.ts` | Thêm `defaultModel: 'classic'` và `energyDir` |
| `src/components/ModelToggle.astro` | Mới, theo mẫu `SexToggle.astro` |
| `src/pages/[lang]/exercises/[slug].astro` | Vẽ hình thứ hai, thêm nút, CSS, màu chú thích |
| `src/layouts/Base.astro` | Đặt `data-model` trong đoạn script chạy trước khi vẽ trang |
| `src/lib/client.ts` | Thêm `setModel()` cạnh `setSex()` |
| `src/i18n/ui.ts` | 3 chuỗi mới, en và vi |
| `tests/illustrations.test.ts` | Kiểm tra bộ ảnh mới |
| `public/illustrations/3d-energy/` | 240 ảnh mới |

**Nguyên tắc:** sửa ít nhất, theo cách viết có sẵn, không format lại code, không thêm thư viện, không sửa lỗi ngoài phạm vi.

## Tổng quan phân công Model
| Model | Số việc | Công sức (điểm) | Tỷ lệ công sức |
|---|---|---|---|
| SONNET | 6 | 10 | 100% |
| OPUS | 0 | 0 | 0% |

Phần khó (chọn phương án, thiết kế) đã xong trong Plan này nên các việc còn lại đều là việc dễ.

## Danh sách công việc
> Sonnet KHÔNG được triển khai các việc gắn nhãn [OPUS].

### Phần Ảnh
#### T1. Render và đóng gói ảnh Năng lượng cho 58 bài còn lại `[SONNET]`
- **AC:** AC-2, AC-8 · **Công sức:** 3 · **Phụ thuộc:** duyệt mockup
- **Chia đợt:** 7 đợt, mỗi đợt khoảng 20–25 phút, xong đợt nào chép vào repo đợt đó.
- **Mô tả:** chạy `render_all.py` với `STYLE=nang-luong`, rồi `pack.py`. Dừng giữa chừng thì chạy tiếp được. Squat và hít đất đã render, để ở `gym-3d/nang-luong/web/` trong thư mục dự án.
- **Tiêu chí hoàn thành:** đủ 240 file; xem bảng ảnh tĩnh của 60 bài, không bài nào lỗi hình hay mất dụng cụ.
- **Trạng thái:** ✅ Hoàn thành

### Phần FE / UI
#### T2. Mockup trang chi tiết `[SONNET]`
- **AC:** AC-1, AC-6 · **Công sức:** 1 · **Phụ thuộc:** — · **Trạng thái:** ✅ Hoàn thành
#### T3. Nút, hình thứ hai và màu chú thích ở trang chi tiết `[SONNET]`
- **AC:** AC-1, AC-2, AC-4, AC-5, AC-6, AC-7, AC-9 · **Công sức:** 2 · **Phụ thuộc:** T2
- **Mô tả:** sửa `site.ts`, `[slug].astro`, `ui.ts`; thêm `ModelToggle.astro`.
- **Tiêu chí hoàn thành:** khớp mockup; bài thiếu ảnh không có nút.
- **Trạng thái:** ✅ Hoàn thành
#### T4. Nhớ lựa chọn `[SONNET]`
- **AC:** AC-3, AC-4 · **Công sức:** 1 · **Phụ thuộc:** T3
- **Mô tả:** sửa `Base.astro`, `client.ts`. Giá trị lạ trong `localStorage` thì dùng mặc định.
- **Tiêu chí hoàn thành:** sang bài khác và tải lại vẫn giữ mẫu, không nháy.
- **Trạng thái:** ✅ Hoàn thành
#### T5. Test tự động `[SONNET]`
- **AC:** AC-5, AC-8 · **Công sức:** 1 · **Phụ thuộc:** T1, T3 · **Trạng thái:** ✅ Hoàn thành
#### T6. Kiểm tra trên trình duyệt và chép vào repo `[SONNET]`
- **AC:** AC-1 → AC-9 · **Công sức:** 2 · **Phụ thuộc:** T1, T3, T4, T5
- **Mô tả:** build, chạy thử ở 1280, 390 và 360px, chép vào `C:\Github\gym`, so mã băm sau khi chép.
- **Trạng thái:** ✅ Hoàn thành

## Phát hiện thêm (chưa sửa, cần xác nhận)
| Vấn đề | Vị trí | Mức độ | Đề xuất |
|---|---|---|---|
| 8 file `.blend` và `.glb` (khoảng 183 MB) đang nằm trong `docs/`, chưa commit. Repo công khai, và file đã commit thì nằm lại trong lịch sử git | `docs/gym-a4-hoat-hinh-*`, `docs/gym-a4-nang-luong-*` | Trung bình | Đừng commit; chuyển ra ngoài repo hoặc thêm vào `.gitignore`. Bản gốc vẫn còn trong thư mục dự án |

## Rủi ro và rollback
- **Dung lượng:** repo tăng khoảng 49 MB. Người xem không bị nặng thêm vì chỉ tải mẫu đang chọn.
- **Thời gian render** là ước tính từ 2 bài; bài có dụng cụ có thể lâu hơn.
- **Tắt nhanh:** xóa hoặc đổi tên thư mục `3d-energy` rồi build lại thì nút tự ẩn. Khi đó test ảnh mẫu năng lượng sẽ báo lỗi, cần bỏ test đó cùng lúc.

## Git (người dùng tự làm)
- Branch gợi ý: `feature/model-switch` · Commit gợi ý: `Switch 3D model on exercise pages`

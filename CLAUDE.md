# Gym A4

Web app hướng dẫn tập luyện, chạy tại https://cva4.com/gym. Site tĩnh Astro, không đăng nhập, không có máy chủ. Người dùng dự án viết tiếng Việt; tài liệu và chú thích trong code cũng bằng tiếng Việt.

## Đọc gì trước
| Cần biết | File |
|---|---|
| Còn việc gì, đang chờ ai | `docs/TODO.md` |
| Làm gì, vì sao (yêu cầu, tiêu chí AC) | `docs/specs/NNN-*/spec.md`; tổng thể ở `001-gym-a4` |
| Làm thế nào, tiến độ từng việc | `docs/specs/NNN-*/plan.md`, `test.md`, `changelog.md` |
| Kiến trúc, dữ liệu, chỗ dễ làm hỏng | `docs/ARCHITECTURE.md` |
| Giao diện, hình 3D | `docs/DESIGN.md` |
| Quyết định đã chốt và lý do | `docs/DECISIONS.md` |
| Cách chạy, triển khai, thêm bài tập | `README.md` |
| Câu lệnh mẫu để người dùng giao việc | `docs/PROMPTS.md` |
| File 3D gốc, script Blender, skill, chuyển máy | `_luu-tru/DOC-TRUOC.md` (chỉ có trên máy, git bỏ qua) |

Tài liệu lệch với code thì code trên nhánh `main` là đúng; sửa lại tài liệu.

## Lệnh
```bash
npm install
npm run dev      # http://localhost:4321/gym/ , hiện cả nội dung đang ẩn chờ duyệt
npm test         # vitest
npm run build    # bắt buộc chạy sau khi sửa file YAML: vitest không kiểm tra schema nội dung
```

## Quy tắc
- Người dùng tự commit và push. Push lên `main` là lên web ngay. Làm xong thì đưa lệnh `git add` đúng file và commit gợi ý.
- Repo công khai: không ghi thông tin cá nhân, mật khẩu, khóa vào file hay commit. Không commit `.blend`, `.glb`, `.zip`.
- Tính năng mới hoặc đổi yêu cầu: làm theo `docs/specs/NNN-ten/` (spec → plan → test, lịch sử ở changelog). Có giao diện thì phải có mockup được duyệt trước khi code.
- Chỉ sửa đúng phần được yêu cầu; việc phát hiện thêm thì ghi vào plan, không tự sửa.
- Chuỗi giao diện và nội dung luôn có đủ tiếng Anh và tiếng Việt.
- Nội dung sức khỏe: không hứa chữa bệnh, hết đau hay tăng chiều cao; phải có nguồn đã đọc. Không tự đổi `reviewed: true`: chỉ đổi khi người dùng báo đã có người duyệt.
- Không đổi tên hay xóa file trong `src/content/exercises/`, không đổi thứ tự danh sách trong `src/lib/share.ts` (hỏng link chia sẻ đã gửi).
- Không hiện giá sản phẩm ở Cửa hàng.

## Giai đoạn dự án
- Giai đoạn: Đang phát triển
- Cập nhật: 2026-12-26

## Quản lý công việc
- Dùng docs/TODO.md: Có

# Câu lệnh mẫu để phát triển tiếp Gym A4

Chép khối cần dùng, thay phần trong `[...]` rồi gửi. Các câu lệnh ngắn vì quy tắc chung đã nằm trong `CLAUDE.md`, Claude tự đọc khi mở thư mục repo.

**Thứ tự cho một tính năng mới:** 1 → 2 → 3 → 4 → 5 → 6. Mỗi tính năng nên dùng một phiên chat riêng.

## 1. Mở đầu phiên
```text
Đọc CLAUDE.md, docs/TODO.md, docs/DECISIONS.md và docs/ARCHITECTURE.md.
Chạy git status và git log -5. Còn thay đổi chưa commit thì báo tôi trước khi làm gì khác.
Chưa sửa gì. Tóm tắt ngắn: dự án đang ở đâu, việc nào chờ tôi, nên làm gì tiếp.
```

## 2. Lập kế hoạch tính năng mới
```text
Lên kế hoạch cho tính năng mới: [tên tính năng]

- Người dùng làm được gì: [mô tả]
- Hiện ở trang nào: [trang]
- Không làm: [phần để sau, nếu có]
- Tham khảo: [ảnh hoặc link, nếu có]

Trước khi viết, đọc các spec liên quan trong docs/specs và code đang có, dùng lại phần đã có.
Chỗ nào chưa rõ hoặc trái với docs/DECISIONS.md thì hỏi tôi, từng câu một, kèm lựa chọn.
Tạo docs/specs/NNN-ten/ gồm spec, plan, test, changelog, và mockup nếu có giao diện.
Trong plan ghi rõ: file sẽ sửa, tính năng cũ có thể bị ảnh hưởng, cách quay lại nếu hỏng.
Chưa code. Xong thì đưa tôi mockup và mục Giả định để duyệt.
```

## 3. Duyệt và bắt đầu code
```text
Duyệt kế hoạch [NNN]. Bắt đầu code đúng theo spec và mockup đã duyệt.

- Chia đợt 20–25 phút. Hết mỗi đợt: chạy npm test và npm run build, cập nhật plan, đưa lệnh commit.
- Chỉ sửa file có trong plan. Cần sửa thêm file khác thì nói lý do trước.
- Lỗi khác phát hiện được thì ghi vào "Phát hiện thêm", không tự sửa.
- Dữ liệu người dùng đã lưu và link chia sẻ cũ phải vẫn dùng được.
```

Muốn sửa kế hoạch thay vì duyệt:
```text
Chưa duyệt kế hoạch [NNN]. Sửa: [điều cần đổi]. Cập nhật spec, plan, test và mockup cho khớp, rồi đưa tôi duyệt lại.
```

## 4. Kiểm tra trước khi commit
```text
Trước khi tôi commit kế hoạch [NNN]:
1. Đối chiếu từng tiêu chí AC trong spec với code: đạt, chưa đạt, hay chưa kiểm tra được.
2. Xem git diff: có file nào ngoài plan bị đổi không, có thông tin riêng tư hoặc file .blend, .glb, .zip không.
3. Chạy npm test và npm run build, cho tôi xem kết quả.
4. Mở thử trang vừa sửa ở bản tiếng Việt và tiếng Anh, máy tính và điện thoại, sáng và tối.
Báo thật những gì chưa kiểm tra được, rồi đưa lệnh commit chỉ gồm file của kế hoạch này.
```

## 5. Test thủ công
```text
bắt đầu test kế hoạch [NNN]
```
Có mục hỏng thì sửa xong gõ `test lại fail`.

## 6. Kết thúc phiên, không để mất thông tin
```text
Kết thúc phiên. Lưu mọi thứ cần nhớ vào file trong repo, không chỉ để trong chat:
- plan và changelog: việc đã xong, việc còn dở, bước tiếp theo
- docs/TODO.md: thêm việc mới, xóa việc đã xong
- docs/DECISIONS.md: quyết định tôi vừa chốt, kèm ngày
- docs/ARCHITECTURE.md: chỉ khi cấu trúc đổi hoặc gặp bẫy mới
Repo công khai nên không ghi thông tin riêng tư. Sau đó đưa lệnh commit và liệt kê những gì chưa lưu.
```

---

## Các việc hay gặp

### Làm tiếp việc đang dở
```text
Làm tiếp kế hoạch [NNN]. Đọc plan.md và changelog.md, đối chiếu với code xem thực tế đã xong đến đâu, rồi nói bước tiếp theo trước khi làm.
```

### Đổi yêu cầu của tính năng đã có
```text
Đổi yêu cầu của kế hoạch [NNN]: [đang thế nào] thành [muốn thế nào].
Ghi CR mới vào changelog, sửa spec, plan, test và mockup cho khớp. Cho tôi duyệt trước khi code.
```

### Sửa lỗi
```text
Lỗi: [mô tả]
- Trang: [đường dẫn] · Thiết bị, trình duyệt: [...]
- Các bước gây lỗi: [...]
- Mong đợi: [...] · Thực tế: [...]

Tìm nguyên nhân gốc trước, chưa sửa. Cho tôi biết nguyên nhân, cách sửa và phần có thể bị ảnh hưởng.
Khi sửa: viết test tái hiện lỗi trước, rồi sửa ít nhất có thể.
```

### Thêm bài tập
```text
Thêm bài tập: [danh sách].
Kiểm tra thư viện đã có bài trùng hoặc gần giống chưa. Làm theo mẫu bài đang có, đủ tiếng Việt và tiếng Anh, reviewed: false.
Hình 3D: đủ nam và nữ, cả Cổ điển và Năng lượng, dựng bằng script trong _luu-tru/3d/scripts (đọc _luu-tru/DOC-TRUOC.md trước). Cho tôi xem tư thế trước khi render cả bộ.
Không đổi tên file bài tập đã có.
```

### Thêm bài viết hoặc nội dung sức khỏe
```text
Viết [bài viết / trang] về [chủ đề], tiếng Việt và tiếng Anh, theo mẫu nội dung đang có.
Đọc nguồn thật trước khi viết và dẫn link. Không hứa chữa bệnh, hết đau hay tăng chiều cao.
Để reviewed: false và liệt kê những câu cần người chuyên môn đọc lại.
```

### Thêm ngôn ngữ
```text
Lên kế hoạch thêm tiếng [ngôn ngữ], theo T20 và T22 trong plan 001. Chưa bật enabled: true.
Nêu rõ: phần nào cần dịch, bảng thuật ngữ, cách đánh dấu bản dịch máy, và ai duyệt.
```

### Quay lại bản trước khi web bị hỏng
```text
Web bị hỏng sau commit mới nhất: [mô tả]. Xem git log và lỗi build, tìm commit gây lỗi.
Đưa lệnh git revert cho tôi tự chạy. Không dùng reset --hard hay force push.
```

---

## Nên và không nên
| Nên | Không nên |
|---|---|
| Nói rõ phần "Không làm" | "Làm luôn cho tôi" với tính năng lớn |
| Một tính năng mỗi phiên, commit xong mới sang việc khác | Hai phiên cùng sửa một thư mục |
| Chờ Claude báo xong rồi mới commit | Commit lúc Claude đang ghi file: từng tạo ra commit thiếu file |
| `git pull` khi đổi sang máy khác | Sửa trên hai máy khi chưa đồng bộ |
| Nhắn "lưu vào docs/DECISIONS.md" khi chốt điều gì | Để quyết định chỉ nằm trong chat |

Câu lệnh không loại bỏ hết lỗi. Hai bước đáng giữ nhất là duyệt mockup trước khi code (2) và kiểm tra trước khi commit (4).

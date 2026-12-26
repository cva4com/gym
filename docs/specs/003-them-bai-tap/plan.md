# Plan: 003 — Thêm bài tập mới

- Model lập Plan: Opus 5.6 · Trạng thái: Đang triển khai
- Đồng bộ với spec: CR-1

## Thiết kế

### Bối cảnh
- Dự án đang phát triển, web tĩnh Astro, không có API nên chỉ sửa phía FE và nội dung.
- Mỗi bài là một file YAML trong `src/content/exercises/`. Test bắt buộc mỗi bài có đủ ảnh Cổ điển nam và nữ, nên **nội dung và ảnh phải vào repo cùng lúc**.
- Kế hoạch 002 đang chép ảnh Năng lượng vào repo theo đợt. Đợt 1 ở đây bắt đầu chép **sau khi 002 xong**, để hai bên không ghi chồng.

### Chia đợt
Mỗi đợt dùng được ngay. Trong một đợt, việc render chia thành các lượt 20–25 phút.

| Đợt | Nội dung | Bài mới | Render hai mẫu (ước tính) | Ảnh thêm (ước tính) |
|---|---|---|---|---|
| 1 | Plank và Squat | 13 | 0,9 giờ | 15 MB |
| 2 | Văn phòng, thở và thiền | 18 | 1,1 giờ | 20 MB |
| 3 | Yoga, trẻ em, tuổi đang lớn | 20 | 1,0 giờ | 18 MB |
| 4 | Dây kháng lực, bàn ghế, đồ trong nhà | 21 | 2,0 giờ | 32 MB |
| 5 | Vận động sàn, chùy, ngoài trời, HYROX | 11 | 0,8 giờ | 15 MB |
| | **Tổng** | **83** | **5,8 giờ** | **100 MB** |

Cách tính: 16 hoặc 25 khung cho bài động, 1 khung cho bài tĩnh, nhân 2 người mẫu, theo tốc độ đã đo ở kế hoạch 002 (3,3 giây/khung mẫu Cổ điển, 4,1 giây/khung mẫu Năng lượng). Chỉ làm mẫu Cổ điển thì còn khoảng 2,6 giờ.

### Tiến độ theo đợt
| Đợt | Công việc | Dự kiến | Bắt đầu | Kết thúc | Trạng thái |
|---|---|---|---|---|---|
| 1a | T2–T5: giao diện; 6 bài Plank | 25 phút | 2026-12-25 15:51 | 2026-12-25 16:12 | ✅ Hoàn thành |
| 1b | 7 bài Squat | 25 phút | 2026-12-25 16:12 | 2026-12-25 16:39 | ✅ Hoàn thành |
| 2 | Văn phòng, thở và thiền (18 bài), chia 3 lượt | 75 phút | 2026-12-25 16:39 | 2026-12-25 17:21 | ✅ Hoàn thành |
| 3 | Yoga, trẻ em, tuổi đang lớn (20 bài), chia 3 lượt | 75 phút | 2026-12-25 17:21 | 2026-12-25 18:00 | ✅ Hoàn thành |
| 4 | Dây kháng lực, bàn ghế, đồ trong nhà (21 bài), chia 5 lượt | 130 phút | 2026-12-25 18:00 | 2026-12-25 18:59 | ✅ Hoàn thành |
| 5 | Vận động sàn, chùy, ngoài trời, HYROX (11 bài), 15 cách tập, chia 3 lượt | 75 phút | 2026-12-25 18:59 | 2026-12-25 19:26 | ✅ Hoàn thành |

### Trang chủ đề
| Chủ đề | Bài mới | Bài đã có, dùng lại | Tổng | Hiện trên web |
|---|---|---|---|---|
| Plank | 7 | 3: `plank`, `side-plank`, `mountain-climber` | 10 | Có |
| Squat | 9 | 5: `squat`, `goblet-squat`, `jump-squat`, `wall-sit`, `bulgarian-split-squat` | 14 | Có |
| Yoga | 11 | 3: `cat-cow`, `childs-pose`, `hip-flexor-stretch` | 14 | Có |
| Thở và thiền | 7 | 0 | 7 | Có |
| Văn phòng | 16 | 9: `neck-stretch`, `cross-body-shoulder-stretch`, `wall-angel`, `doorway-chest-stretch`, `seated-spinal-twist`, `bird-dog`, `seated-knee-extension`, `wall-sit`, `wrist-forearm-stretch` | 25 | Có |
| Dây kháng lực | 11 | 2: `band-row`, `band-pull-apart` | 13 | Có |
| Bàn và ghế | 9 | 4: `desk-push-up`, `bench-dip`, `step-up`, `inverted-row` | 13 | Có |
| Đồ có sẵn trong nhà | 7 | 0 | 7 | Có |
| Vận động sàn | 10 | 1: `bird-dog` | 11 | Có |
| Trẻ em | 9 | 3: `jumping-jack`, `high-knees`, `march-in-place` | 12 | Ẩn đến khi có người chuyên môn duyệt |
| Tuổi đang lớn | 7 | 4: `dead-hang`, `pull-up`, `jumping-jack`, `jump-squat` | 11 | Ẩn đến khi có người chuyên môn duyệt |

Khu chủ đề ở Thư viện chỉ hiện chủ đề đã có từ 3 bài trở lên, nên chủ đề chưa tới đợt không bị trống. Danh sách bài nằm trong file của chủ đề, nên **không phải thêm trường nào vào 60 bài cũ**. Một bài có thể thuộc nhiều chủ đề.

### Vì sao cần sửa code
| Chỗ | Lý do |
|---|---|
| `src/content.config.ts` | Danh sách dụng cụ và loại bài là danh sách đóng; thêm collection `topics`, nhóm Xu hướng mới |
| `src/lib/planner.ts` | Đang loại riêng `stretch`; không sửa thì bài thở lọt vào lịch tập |
| `src/pages/[lang]/exercises/index.astro` | Khu chủ đề, bộ lọc dụng cụ |
| `src/pages/[lang]/exercises/topics/[slug].astro` | Trang mới |
| `src/pages/[lang]/exercises/[slug].astro` | Gắn vòng thở, ẩn mục cơ cho bài thở |
| `src/pages/[lang]/programs/builder/index.astro` | Danh sách dụng cụ đang ghi sẵn trong code |
| `src/pages/[lang]/trends/index.astro`, `[slug].astro` | Nhóm lọc và nhãn huấn luyện viên |
| `src/components/BreathGuide.astro`, `TopicStrip.astro` | Component mới |
| `src/i18n/ui.ts` | Chuỗi en và vi |
| `tests/content.test.ts`, `planner.test.ts` | Hai test đang ghi cứng 6 cách tập mỗi nhóm và 6 đối tượng; thêm test cho chủ đề và bài thở |

**Nguyên tắc:** sửa ít nhất, theo cách viết có sẵn, không format lại code, không thêm thư viện, không sửa lỗi ngoài phạm vi.

## Danh sách 83 bài mới
"Động" là ảnh động, "Tĩnh" là bài giữ tư thế. Ghi chú ở bài văn phòng là vùng cơ thể.

### Đợt 1: Plank và Squat (13 bài)
| # | Mã bài | Tên tiếng Việt | Chủ đề | Dụng cụ | Cấp độ | Hình | Ghi chú |
|---|---|---|---|---|---|---|---|
| 1 | `high-plank` | Plank thẳng tay | Plank | Tay không | Mới tập | Tĩnh |  |
| 2 | `plank-shoulder-tap` | Plank chạm vai | Plank | Tay không | Trung bình | Động |  |
| 3 | `plank-leg-lift` | Plank nâng chân | Plank | Tay không | Trung bình | Động |  |
| 4 | `plank-jack` | Plank bật mở chân | Plank | Tay không | Trung bình | Động |  |
| 5 | `reverse-plank` | Plank ngửa | Plank | Tay không | Trung bình | Tĩnh |  |
| 6 | `side-plank-hip-dip` | Plank nghiêng hạ hông | Plank | Tay không | Trung bình | Động |  |
| 7 | `sumo-squat` | Squat chân rộng | Squat | Tay không | Mới tập | Động |  |
| 8 | `chair-squat` | Ngồi xuống đứng lên với ghế | Squat, Văn phòng, Bàn và ghế | Bàn / ghế | Mới tập | Động |  |
| 9 | `split-squat` | Chùng chân tại chỗ | Squat | Tay không | Mới tập | Động |  |
| 10 | `squat-pulse` | Squat nhún | Squat | Tay không | Trung bình | Động |  |
| 11 | `cossack-squat` | Squat một bên | Squat | Tay không | Trung bình | Động |  |
| 12 | `deep-squat-hold` | Giữ ngồi xổm | Squat | Tay không | Mới tập | Tĩnh |  |
| 13 | `single-leg-chair-squat` | Squat một chân với ghế | Squat, Bàn và ghế | Bàn / ghế | Nâng cao | Động |  |

### Đợt 2: Văn phòng, thở và thiền (18 bài)
| # | Mã bài | Tên tiếng Việt | Chủ đề | Dụng cụ | Cấp độ | Hình | Ghi chú |
|---|---|---|---|---|---|---|---|
| 14 | `chin-tuck` | Thu cằm | Văn phòng | Tay không | Mới tập | Động | Cổ |
| 15 | `neck-isometric` | Ép đầu vào tay | Văn phòng | Tay không | Mới tập | Tĩnh | Cổ |
| 16 | `levator-scapulae-stretch` | Giãn cơ gáy chéo | Văn phòng | Tay không | Mới tập | Tĩnh | Cổ |
| 17 | `shoulder-blade-squeeze` | Siết bả vai | Văn phòng | Tay không | Mới tập | Động | Vai, gáy |
| 18 | `shoulder-rolls` | Xoay vai | Văn phòng | Tay không | Mới tập | Động | Vai, gáy |
| 19 | `chair-thoracic-extension` | Ngửa lưng trên với ghế | Văn phòng, Bàn và ghế | Bàn / ghế | Mới tập | Động | Vai, gáy |
| 20 | `seated-cat-cow` | Mèo bò trên ghế | Văn phòng, Bàn và ghế | Bàn / ghế | Mới tập | Động | Thắt lưng |
| 21 | `standing-back-extension` | Đứng ngửa lưng | Văn phòng | Tay không | Mới tập | Động | Thắt lưng |
| 22 | `desk-lat-stretch` | Chống bàn gập hông | Văn phòng, Bàn và ghế | Bàn / ghế | Mới tập | Tĩnh | Thắt lưng |
| 23 | `straight-leg-raise` | Nằm nâng chân thẳng | Văn phòng | Tay không | Mới tập | Động | Đầu gối |
| 24 | `chair-hip-abduction` | Vịn ghế nâng chân ngang | Văn phòng, Bàn và ghế | Bàn / ghế | Mới tập | Động | Đầu gối |
| 25 | `belly-breathing` | Thở bụng | Thở và thiền | Tay không | Mới tập | Động | 4 giây vào, 4 giây ra |
| 26 | `long-exhale-breathing` | Thở ra dài | Thở và thiền | Tay không | Mới tập | Động | 4 giây vào, 6 giây ra |
| 27 | `box-breathing` | Thở hộp | Thở và thiền | Tay không | Mới tập | Động | 4 · 4 · 4 · 4, có bản không nín thở |
| 28 | `alternate-nostril-breathing` | Thở luân phiên hai mũi | Thở và thiền | Tay không | Mới tập | Động |  |
| 29 | `seated-meditation` | Ngồi thiền | Thở và thiền | Tay không | Mới tập | Tĩnh |  |
| 30 | `body-scan` | Nằm thư giãn quét cơ thể | Thở và thiền, Yoga | Tay không | Mới tập | Tĩnh | Tư thế xác chết trong yoga |
| 31 | `walking-meditation` | Thiền đi bộ | Thở và thiền | Tay không | Mới tập | Động |  |

### Đợt 3: Yoga, trẻ em, tuổi đang lớn (20 bài)
| # | Mã bài | Tên tiếng Việt | Chủ đề | Dụng cụ | Cấp độ | Hình | Ghi chú |
|---|---|---|---|---|---|---|---|
| 32 | `downward-dog` | Chó úp mặt | Yoga | Tay không | Mới tập | Tĩnh |  |
| 33 | `three-legged-dog-knee-drive` | Chó úp mặt nâng chân, đưa gối về ngực | Yoga, Vận động sàn | Tay không | Trung bình | Động | Đúng bài bạn nêu |
| 34 | `cobra-pose` | Rắn hổ mang | Yoga, Tuổi đang lớn | Tay không | Mới tập | Động |  |
| 35 | `warrior-1` | Chiến binh 1 | Yoga | Tay không | Mới tập | Tĩnh |  |
| 36 | `warrior-2` | Chiến binh 2 | Yoga | Tay không | Mới tập | Tĩnh |  |
| 37 | `triangle-pose` | Tam giác | Yoga | Tay không | Mới tập | Tĩnh |  |
| 38 | `tree-pose` | Cái cây | Yoga, Trẻ em | Tay không | Mới tập | Tĩnh |  |
| 39 | `chair-pose` | Cái ghế | Yoga | Tay không | Mới tập | Tĩnh |  |
| 40 | `pigeon-pose` | Bồ câu | Yoga | Tay không | Trung bình | Tĩnh |  |
| 41 | `seated-forward-fold` | Ngồi gập người | Yoga | Tay không | Mới tập | Tĩnh |  |
| 42 | `bear-crawl` | Gấu bò | Trẻ em, Vận động sàn | Tay không | Mới tập | Động |  |
| 43 | `crab-walk` | Cua bò | Trẻ em, Vận động sàn | Tay không | Mới tập | Động |  |
| 44 | `frog-jump` | Ếch nhảy | Trẻ em, Tuổi đang lớn | Tay không | Mới tập | Động |  |
| 45 | `inchworm` | Sâu đo | Trẻ em, Vận động sàn | Tay không | Mới tập | Động |  |
| 46 | `single-leg-balance` | Đứng một chân | Trẻ em, Vận động sàn | Tay không | Mới tập | Tĩnh |  |
| 47 | `line-hop` | Nhảy qua vạch | Trẻ em, Tuổi đang lớn | Tay không | Mới tập | Động |  |
| 48 | `jump-rope` | Nhảy dây | Tuổi đang lớn, Trẻ em | Dây nhảy | Mới tập | Động |  |
| 49 | `standing-side-bend` | Vươn tay nghiêng người | Tuổi đang lớn, Văn phòng | Tay không | Mới tập | Động |  |
| 50 | `reach-tiptoe` | Kiễng chân vươn cao | Tuổi đang lớn, Trẻ em | Tay không | Mới tập | Động |  |
| 51 | `broad-jump` | Bật xa tại chỗ | Tuổi đang lớn | Tay không | Trung bình | Động |  |

### Đợt 4: Dây kháng lực, bàn ghế, đồ trong nhà (21 bài)
| # | Mã bài | Tên tiếng Việt | Chủ đề | Dụng cụ | Cấp độ | Hình | Ghi chú |
|---|---|---|---|---|---|---|---|
| 52 | `band-lateral-walk` | Đi ngang với mini band | Dây kháng lực | Mini band | Mới tập | Động |  |
| 53 | `band-clamshell` | Mở gối nằm nghiêng với mini band | Dây kháng lực, Văn phòng | Mini band | Mới tập | Động | Đầu gối |
| 54 | `band-glute-bridge` | Cầu mông với mini band | Dây kháng lực | Mini band | Mới tập | Động |  |
| 55 | `band-kickback` | Đá chân sau với mini band | Dây kháng lực | Mini band | Mới tập | Động |  |
| 56 | `band-squat` | Squat với mini band | Dây kháng lực, Squat | Mini band | Mới tập | Động |  |
| 57 | `band-chest-press` | Đẩy ngực với dây | Dây kháng lực | Dây kháng lực | Mới tập | Động |  |
| 58 | `band-overhead-press` | Đẩy vai với dây | Dây kháng lực | Dây kháng lực | Mới tập | Động |  |
| 59 | `band-curl` | Cuốn tay với dây | Dây kháng lực | Dây kháng lực | Mới tập | Động |  |
| 60 | `band-deadlift` | Deadlift với dây | Dây kháng lực | Dây kháng lực | Mới tập | Động |  |
| 61 | `band-face-pull` | Kéo dây về mặt | Dây kháng lực, Văn phòng | Dây kháng lực | Mới tập | Động | Vai, gáy |
| 62 | `band-hamstring-curl` | Gập gối với dây | Dây kháng lực, Văn phòng | Dây kháng lực | Mới tập | Động | Đầu gối |
| 63 | `chair-knee-tuck` | Ngồi ghế co gối | Bàn và ghế | Bàn / ghế | Mới tập | Động |  |
| 64 | `desk-mountain-climber` | Leo núi chống tay lên bàn | Bàn và ghế | Bàn / ghế | Mới tập | Động |  |
| 65 | `feet-up-glute-bridge` | Cầu mông gác chân lên ghế | Bàn và ghế | Bàn / ghế | Trung bình | Động |  |
| 66 | `bucket-carry` | Xách xô nước đi bộ | Đồ có sẵn trong nhà, HYROX | Đồ trong nhà | Mới tập | Động |  |
| 67 | `bucket-deadlift` | Nhấc xô nước | Đồ có sẵn trong nhà | Đồ trong nhà | Mới tập | Động |  |
| 68 | `bucket-row` | Kéo xô nước một tay | Đồ có sẵn trong nhà | Đồ trong nhà | Mới tập | Động |  |
| 69 | `board-overhead-press` | Đẩy thớt qua đầu | Đồ có sẵn trong nhà | Đồ trong nhà | Mới tập | Động |  |
| 70 | `board-halo` | Xoay thớt quanh đầu | Đồ có sẵn trong nhà | Đồ trong nhà | Mới tập | Động |  |
| 71 | `board-twist` | Ngồi xoay người cầm thớt | Đồ có sẵn trong nhà | Đồ trong nhà | Trung bình | Động |  |
| 72 | `backpack-squat` | Squat đeo balo | Đồ có sẵn trong nhà, Squat | Đồ trong nhà | Mới tập | Động |  |

### Đợt 5: Vận động sàn, chùy, ngoài trời, HYROX (11 bài)
| # | Mã bài | Tên tiếng Việt | Chủ đề | Dụng cụ | Cấp độ | Hình | Ghi chú |
|---|---|---|---|---|---|---|---|
| 73 | `bear-hold` | Gấu giữ gối cách sàn | Vận động sàn, Plank | Tay không | Mới tập | Tĩnh |  |
| 74 | `crab-reach` | Cua vươn tay | Vận động sàn | Tay không | Trung bình | Động |  |
| 75 | `kick-through` | Xoay hông đá chân | Vận động sàn | Tay không | Nâng cao | Động |  |
| 76 | `lateral-ape-hop` | Khỉ nhảy ngang | Vận động sàn | Tay không | Trung bình | Động |  |
| 77 | `ginga` | Ginga (bước nền Capoeira) | Vận động sàn | Tay không | Mới tập | Động |  |
| 78 | `mace-360` | Xoay chùy sau đầu | Chùy | Chùy | Nâng cao | Động |  |
| 79 | `club-pendulum` | Đung đưa chùy ngắn | Chùy | Chùy | Trung bình | Động |  |
| 80 | `rucking` | Đi bộ đeo balo nặng | Ngoài trời | Đồ trong nhà | Mới tập | Động |  |
| 81 | `walking-lunge` | Bước chùng chân | HYROX | Tay không | Trung bình | Động |  |
| 82 | `burpee-broad-jump` | Burpee bật xa | HYROX | Tay không | Nâng cao | Động |  |
| 83 | `wall-ball` | Squat ném bóng lên tường | HYROX | Bóng tập | Trung bình | Động |  |

## Danh sách 15 cách tập mới ở Xu hướng
| Mã | Tên | Nhóm | Hình đại diện | Nơi tập |
|---|---|---|---|---|
| `meditation` | Thiền và hít thở | Truyền thống | Bài `seated-meditation` | Ở nhà |
| `animal-flow` | Animal Flow | Kiểm soát cơ thể | Bài `crab-reach` | Ở nhà |
| `gyrotonic` | Gyrotonic | Kiểm soát cơ thể | Tư thế mới: ngồi ghế đẩu xoay thân | Phòng tập có huấn luyện viên |
| `slackline` | Slackline | Kiểm soát cơ thể | Tư thế mới: đứng trên dây | Công viên |
| `aerial-yoga` | Yoga bay | Kiểm soát cơ thể | Tư thế mới: võng vải | Phòng tập có huấn luyện viên |
| `bungee` | Bungee fitness | Bật nhảy và dụng cụ | Tư thế mới: dây treo ở hông | Phòng tập có huấn luyện viên |
| `rebound-boots` | Giày bật (Kangoo Jumps) | Bật nhảy và dụng cụ | Tư thế mới: giày bật | Phòng tập, công viên |
| `mini-trampoline` | Trampoline mini | Bật nhảy và dụng cụ | Tư thế mới: bạt nhảy | Ở nhà, phòng tập |
| `steel-mace` | Steel mace / Clubbell | Bật nhảy và dụng cụ | Bài `mace-360` | Ở nhà, phòng tập |
| `rucking` | Rucking | Ngoài trời và thi đấu | Bài `rucking` | Công viên |
| `sup-yoga` | Yoga trên ván chèo | Ngoài trời và thi đấu | Tư thế mới: trên ván | Hồ, biển lặng, có người hướng dẫn |
| `aqua-cycling` | Aqua cycling | Ngoài trời và thi đấu | Tư thế đạp xe đang có | Hồ bơi có lớp |
| `capoeira` | Capoeira | Ngoài trời và thi đấu | Bài `ginga` | Ở nhà, lớp học |
| `flow-arts` | Flow arts (poi, gậy, vòng) | Ngoài trời và thi đấu | Tư thế mới: xoay poi | Ở nhà, công viên |
| `hyrox` | HYROX | Ngoài trời và thi đấu | Bài `wall-ball` | Phòng tập, giải đấu |

Gyrotonic, Animal Flow, HYROX và Kangoo Jumps là tên thương hiệu: chỉ dùng tên để giới thiệu, không dùng logo hay ảnh của họ, có câu "Gym A4 không liên kết với thương hiệu này" và link tới trang chính thức. Riêng Kangoo Jumps: ngày 2026-12-25 kangoojumps.ch đã thành trang mẹo cá cược và kangoojumps.com có chèn quảng cáo cờ bạc, nên trang Giày bật dẫn bài của BC Medical Journal thay cho trang hãng.

## Tổng quan phân công Model
| Model | Số việc | Công sức (điểm) | Tỷ lệ công sức |
|---|---|---|---|
| SONNET | 10 | 32 | 43% |
| OPUS | 8 | 42 | 57% |

## Danh sách công việc
> Sonnet KHÔNG được triển khai các việc gắn nhãn [OPUS].

### Phần FE / UI
#### T1. Mockup 4 màn hình `[SONNET]`
- **AC:** AC-4, AC-5, AC-6, AC-7, AC-9 · **Công sức:** 2 · **Phụ thuộc:** —
- **Mô tả:** M1–M4 ở mục Mockup trong spec.
- **Tiêu chí hoàn thành:** bạn duyệt mockup.
- **Trạng thái:** ✅ Hoàn thành
#### T2. Mở rộng dữ liệu bài tập và tạo lịch tập `[SONNET]`
- **AC:** AC-6, AC-8, AC-14 · **Công sức:** 3 · **Phụ thuộc:** T1
- **Mô tả:** thêm `kind: 'breath'`, trường `breath` (danh sách nhịp giây), 5 dụng cụ mới và nhãn en/vi; bài thở được để trống `primary`. Sửa `planner.ts` để chỉ nhận bài `workout` (hiện chỉ loại `stretch` nên bài thở sẽ lọt vào lịch). Thêm dụng cụ mới vào danh sách `gear` của trang tạo lịch.
- **Tiêu chí hoàn thành:** 60 bài cũ qua kiểm tra dữ liệu, test tạo lịch cũ không đổi kết quả.
- **Trạng thái:** ✅ Hoàn thành
#### T3. Trang chủ đề và khu chủ đề trong Thư viện `[SONNET]`
- **AC:** AC-4, AC-5, AC-11 · **Công sức:** 5 · **Phụ thuộc:** T2
- **Mô tả:** collection `topics` (mỗi chủ đề một file YAML gồm nhóm con, danh sách bài, giới thiệu, dấu hiệu dừng tập, nguồn, `sensitive`, `reviewed`); trang `exercises/topics/[slug]`; khu chủ đề ở trang Thư viện. Ẩn bản nháp bằng `lib/review.ts` đang có. Chủ đề chỉ liệt kê bài đã có file, nên mỗi đợt tự dài thêm.
- **Tiêu chí hoàn thành:** khớp M1, M2; chủ đề chưa duyệt không có trong bản build.
- **Trạng thái:** ✅ Hoàn thành
#### T4. Vòng thở đếm nhịp `[SONNET]`
- **AC:** AC-7 · **Công sức:** 3 · **Phụ thuộc:** T2
- **Mô tả:** component `BreathGuide.astro` ở trang chi tiết, chỉ hiện khi bài có `breath`. Tắt chuyển động khi máy bật giảm chuyển động, vẫn hiện chữ và số. Bài thở ẩn dòng Cơ chính và chú thích màu cơ.
- **Tiêu chí hoàn thành:** khớp M3; chạy đúng nhịp và tự dừng.
- **Trạng thái:** ✅ Hoàn thành
#### T5. Thêm nhóm và nhãn cho Xu hướng `[SONNET]`
- **AC:** AC-9, AC-10 · **Công sức:** 2 · **Phụ thuộc:** T1
- **Mô tả:** thêm 3 giá trị `kind`, trường `coach` và nhãn; sửa test đang bắt buộc mỗi nhóm đúng 6 cách tập.
- **Tiêu chí hoàn thành:** khớp M4; 12 cách tập cũ giữ nguyên.
- **Trạng thái:** ✅ Hoàn thành

### Phần Nội dung và hình, theo đợt
#### T6. Đợt 1: tư thế 3D cho 13 bài Plank và Squat `[OPUS]`
- **AC:** AC-2 · **Công sức:** 5 · **Phụ thuộc:** T1
- **Lý do cần Opus:** dựng tư thế cần suy luận không gian, sai thì phải render lại
- **Mô tả:** dùng `@ex(...)` trong `exercises2.py`; xem ảnh tĩnh của từng bài trước khi render cả bộ.
- **Tiêu chí hoàn thành:** không bài nào sai khớp, lơ lửng hay lệch dụng cụ.
- **Trạng thái:** ✅ Hoàn thành
#### T7. Đợt 1: nội dung, render, chép `[SONNET]`
- **AC:** AC-1, AC-2, AC-3 · **Công sức:** 3 · **Phụ thuộc:** T2, T3, T6
- **Mô tả:** viết en + vi, đổi tên bài `plank`, render hai mẫu (khoảng 0,9 giờ máy), đóng gói, chép.
- **Tiêu chí hoàn thành:** test dữ liệu và test ảnh đạt.
- **Trạng thái:** ✅ Hoàn thành
#### T8. Đợt 2: tư thế 3D cho 18 bài Văn phòng, thở và thiền `[OPUS]`
- **AC:** AC-2 · **Công sức:** 5 · **Phụ thuộc:** T6
- **Lý do cần Opus:** như T6
- **Mô tả:** bài thở cần chuyển động nhỏ ở ngực và bụng.
- **Tiêu chí hoàn thành:** như T6.
- **Trạng thái:** ✅ Hoàn thành
#### T9. Đợt 2: nội dung, render, chép `[SONNET]`
- **AC:** AC-1, AC-2 · **Công sức:** 3 · **Phụ thuộc:** T4, T8
- **Mô tả:** viết en + vi, render (khoảng 1,1 giờ máy), chép.
- **Tiêu chí hoàn thành:** như T7.
- **Trạng thái:** ✅ Hoàn thành
#### T10. Đợt 2: trang Văn phòng và Thở, có nguồn y khoa `[OPUS]`
- **AC:** AC-5, AC-12, AC-13 · **Công sức:** 3 · **Phụ thuộc:** T3, T9
- **Lý do cần Opus:** nội dung sức khỏe, sai sót gây hậu quả
- **Mô tả:** viết lời giới thiệu, dấu hiệu cần đi khám, tìm thêm nguồn cho đầu gối; chương trình Cổ vai lưng 5 phút.
- **Tiêu chí hoàn thành:** mỗi khẳng định về sức khỏe có nguồn.
- **Trạng thái:** ✅ Hoàn thành
#### T11. Đợt 3: tư thế 3D cho 20 bài Yoga, trẻ em, tuổi đang lớn `[OPUS]`
- **AC:** AC-2 · **Công sức:** 8 · **Phụ thuộc:** T8
- **Lý do cần Opus:** như T6
- **Mô tả:** nhiều tư thế yoga có xoay và gập sâu.
- **Tiêu chí hoàn thành:** như T6.
- **Trạng thái:** ✅ Hoàn thành
#### T12. Đợt 3: nội dung, render, chép `[SONNET]`
- **AC:** AC-1, AC-2, AC-13 · **Công sức:** 3 · **Phụ thuộc:** T11
- **Mô tả:** viết en + vi, render (khoảng 1,0 giờ máy), chương trình Yoga 15 phút, chép.
- **Tiêu chí hoàn thành:** như T7.
- **Trạng thái:** ✅ Hoàn thành
#### T13. Đợt 3: trang Trẻ em, Tuổi đang lớn `[OPUS]`
- **AC:** AC-5, AC-11, AC-12 · **Công sức:** 3 · **Phụ thuộc:** T3, T12
- **Lý do cần Opus:** nội dung cho trẻ em và sức khỏe
- **Mô tả:** 2 trang chủ đề và trang đối tượng Trẻ em; thêm bài mới vào trang Thanh thiếu niên đang có; đặt `sensitive: true`; sửa test đang bắt buộc đúng 6 đối tượng; soạn danh sách câu cần người chuyên môn duyệt.
- **Tiêu chí hoàn thành:** không hiện trên bản build khi chưa duyệt.
- **Trạng thái:** ✅ Hoàn thành
#### T14. Đợt 4: tư thế 3D cho 21 bài Dây kháng lực, bàn ghế, đồ trong nhà `[OPUS]`
- **AC:** AC-2 · **Công sức:** 8 · **Phụ thuộc:** T11
- **Lý do cần Opus:** như T6, thêm dụng cụ mới
- **Mô tả:** dựng thêm mini band, xô nước, thớt, balo; dây phải bám tay chân trong cả động tác.
- **Tiêu chí hoàn thành:** như T6.
- **Trạng thái:** ✅ Hoàn thành
#### T15. Đợt 4: nội dung, render, chép `[SONNET]`
- **AC:** AC-1, AC-2, AC-13 · **Công sức:** 5 · **Phụ thuộc:** T14
- **Mô tả:** viết en + vi, render (khoảng 2,0 giờ máy), 2 chương trình Mini band và Đồ trong nhà, chép. Ghi rõ: đổ ít nước trước, xô phải có quai chắc, bàn ghế không có bánh xe.
- **Tiêu chí hoàn thành:** như T7.
- **Trạng thái:** ✅ Hoàn thành
#### T16. Đợt 5: tư thế 3D cho 11 bài và 8 tư thế Xu hướng `[OPUS]`
- **AC:** AC-2, AC-9 · **Công sức:** 5 · **Phụ thuộc:** T14
- **Lý do cần Opus:** như T6, thêm dụng cụ mới
- **Mô tả:** dựng chùy, bóng, dây slackline, võng, giày bật, bạt nhảy, ván, poi ở mức đơn giản.
- **Tiêu chí hoàn thành:** như T6.
- **Trạng thái:** ✅ Hoàn thành
#### T17. Đợt 5: nội dung bài tập và 15 trang Xu hướng `[OPUS]`
- **AC:** AC-1, AC-2, AC-9, AC-10, AC-12 · **Công sức:** 5 · **Phụ thuộc:** T5, T16
- **Lý do cần Opus:** nghiên cứu nhiều nguồn, bộ môn có rủi ro chấn thương
- **Mô tả:** tra nguồn chính thức cho từng bộ môn, viết en + vi, render (khoảng 0,8 giờ máy), chép.
- **Tiêu chí hoàn thành:** mỗi trang có nguồn và cảnh báo.
- **Trạng thái:** ✅ Hoàn thành

### Phần Kiểm tra
#### T18. Kiểm tra trên trình duyệt sau mỗi đợt `[SONNET]`
- **AC:** AC-1 → AC-14 · **Công sức:** 3 · **Phụ thuộc:** T7, T9, T10, T12, T13, T15, T17
- **Mô tả:** build, chạy test, xem ở 1280, 390 và 360px; so mã băm sau khi chép.
- **Tiêu chí hoàn thành:** test đạt, không tràn chữ.
- **Trạng thái:** ✅ Hoàn thành

## Câu cần người chuyên môn duyệt (đợt 3)
Ba trang dưới đây đang ẩn trên web. Xem bằng `npm run dev`. Duyệt xong trang nào thì thêm dòng `reviewed: true` vào file của trang đó.

| Trang | File | Câu cần đọc kỹ |
|---|---|---|
| Bài tập cho trẻ em | `src/content/topics/kids.yaml` | "Từ 6 đến 12 tuổi"; "Vận động ít nhất 60 phút mỗi ngày"; "Chọn ba động tác, chơi mười phút"; "Dừng tập và đi khám nếu trẻ đau ngực, ngất, khó thở kéo dài, hoặc khớp sưng đau sau khi ngã" |
| Bài tập cho tuổi đang lớn | `src/content/topics/growth.yaml` | "Bật nhảy, treo xà và vươn người giúp xương và cơ khỏe, giữ dáng thẳng"; "Chiều cao khi trưởng thành chủ yếu do di truyền, dinh dưỡng, giấc ngủ và sức khỏe"; "Các nghiên cứu chúng tôi đã đọc không cho thấy bài tập nào làm người cao hơn"; "đau gối, gót chân hoặc lưng kéo dài hơn một tuần" |
| Vận động cùng trẻ 6 đến 12 tuổi | `src/content/audiences/children.yaml` | "Tập cho cơ và xương 3 ngày mỗi tuần"; số hiệp và thời gian của 9 động tác; mục Nên và Không nên |

Trang Thanh thiếu niên đang hiện trên web có thêm nhóm "Bật nhảy tốt hơn" (nhảy dây 3 × 30 giây, bật xa tại chỗ 3 × 4, nhảy qua vạch 3 × 20 giây), cũng nên nhờ đọc lại.

## Phát hiện thêm (chưa sửa, cần xác nhận)
Không có.

## Rủi ro và rollback
- **Dung lượng:** ảnh tăng khoảng 100 MB, cộng ảnh của kế hoạch 002. Thư mục `.git` trên máy hiện 105 MB. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) giới hạn trang đã xuất bản 1 GB và khuyên repo không quá 1 GB, nên vẫn còn chỗ. Băng thông có giới hạn mềm 100 GB mỗi tháng.
- **Lịch tập tự tạo:** thư viện nhiều bài hơn nên cùng lựa chọn có thể ra lịch khác trước. Lịch đã lưu không đổi vì lưu nguyên danh sách bài.
- **Nội dung sức khỏe:** do AI soạn. Trang Trẻ em và Tuổi đang lớn phải có người chuyên môn duyệt mới hiện.
- **Hình khó dựng:** chùy, dây treo, võng. Nếu dựng không đạt thì dùng tư thế nền không có dụng cụ và ghi rõ trong ghi chú.
- **Rollback:** mỗi đợt là một commit riêng, hoàn tác đợt nào thì revert commit đó.

## Git (người dùng tự làm)
- Commit gợi ý mỗi đợt: `Add exercises batch 1: plank and squat`

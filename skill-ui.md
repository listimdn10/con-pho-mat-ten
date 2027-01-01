---
name: con-pho-mat-ten-ui
description: Dùng khi làm hoặc sửa phần nhìn của game "Con phố mất tên" - cảnh 3D, nhân vật, cún, màu sắc, camera, bảng từ vựng, nút bấm, bố cục điện thoại.
---

# Skill UI: Con phố mất tên

Game học ngoại ngữ 3D chibi chạy trên web. Người chơi điều khiển một cô gái và bé cún vàng đi trong phố, camera đặt sau lưng nhân vật.

Đọc kèm: `cốt truyện.md` (nội dung), `skill-feature.md` (tính năng và dữ liệu).

## 1. Cảm giác cần đạt

- Dễ thương, ấm, giống đồ chơi nhựa mềm. Khối tròn, không có cạnh sắc.
- Phố nhiều màu pastel, nắng xiên từ bên trái, bóng đổ dài và mềm.
- Giao diện là các tấm thẻ màu kem nổi trên cảnh, chữ to và dễ đọc.
- Đây là thiết kế riêng. Không sao chép nhân vật, logo, tên hay bố cục y hệt của app khác.

## 2. Màu giao diện

| Tên biến | Mã màu | Dùng cho |
| --- | --- | --- |
| `--ink` | `#3d2a2e` | Chữ chính |
| `--soft` | `#75595c` | Chữ phụ, cách đọc |
| `--paper` | `#fff7e9` | Nền thẻ |
| `--line` | `#d9b98c` | Viền ngoài của thẻ |
| viền trong | `#ead5b3` | Đường viền mảnh thứ hai của thẻ |
| `--rose` | `#fce0da` | Nền nút thường, mục đang chọn |
| `--deep` | `#a32f3c` | Chữ và icon trên nút hồng |
| `--sun` | `#ffd46b` | Nút hành động chính |
| `--blue` / `--bluebg` | `#2459b8` / `#dbe7fb` | Mạo từ giống đực, viền focus |
| giống cái | `#b3245a` trên `#fbd9e4` | Mạo từ giống cái |

Mỗi lúc chỉ có **một** nút màu vàng trên màn hình, là việc nên làm tiếp theo.

## 3. Chữ

- Font: `"Be Vietnam Pro", "PingFang SC", "Noto Sans SC", system-ui, sans-serif`. Chữ Trung dùng font hệ thống vì font Trung đầy đủ rất nặng.
- Từ chính 32px đậm 700. Nghĩa 18px đậm 600. Câu ví dụ 18px. Chữ thường 16px. Không dùng chữ nhỏ hơn 14px.
- Viết hoa chữ đầu câu, không viết hoa toàn bộ.
- Đặt thuộc tính `lang` (`vi-VN`, `pt-BR`, `zh-CN`) cho mọi đoạn chữ ngoại ngữ.

## 4. Thẻ và nút

```css
.card {
  background: var(--paper);
  border: 2px solid var(--line);
  border-radius: 20px;
  box-shadow: inset 0 0 0 3px var(--paper), inset 0 0 0 4px #ead5b3, 0 6px 18px #3d2a2e2e;
}
button {
  min-height: 44px;
  border: 0;
  border-radius: 14px;
  background: var(--rose);
  color: var(--deep);
  font-weight: 600;
}
```

- Vùng chạm tối thiểu 44 × 44px.
- Có viền focus rõ khi dùng bàn phím.
- Icon vẽ bằng SVG nét đơn. Không dùng emoji làm icon.

## 5. Bố cục màn hình

| Vị trí | Thành phần | Nội dung |
| --- | --- | --- |
| Trên trái | Thẻ địa điểm | Tên khu và số món đã có màu |
| Trên phải | Chọn tiếng đang học | Português, 中文. Ngôn ngữ giao diện nằm trong phần cài đặt |
| Trên phải, cạnh ngôn ngữ | Nút kho từ | Icon đánh dấu và "Kho 3/10" |
| Bên phải | Bảng từ vựng | Hiện khi chạm vào đồ vật |
| Dưới giữa | Nút Gọi tên | Hiện khi đứng gần món còn xám |
| Dưới trái | Cần điều khiển | Chỉ hiện trên màn hình cảm ứng |
| Trên đầu nhân vật | Bong bóng thoại | Tên, câu nói, cách đọc, nghĩa, nút nghe |

**Điện thoại (rộng dưới 700px):** bảng từ vựng chuyển xuống cạnh dưới, cao tối đa 54% màn hình và cuộn được. Khi bảng mở thì ẩn cần điều khiển và thanh dưới.

Thanh nút "Bé cún, Cô ấy, Dì Hoa..." trong bản xem hình chỉ để duyệt nhân vật. Bỏ khi làm game thật.

## 6. Bảng từ vựng

Thứ tự từ trên xuống:

1. "Từ vựng · Danh từ" và nút đóng.
2. Từ chính, kèm nút loa và nút Lưu. Tiếng Bồ: mạo từ nằm trong ô màu, xanh là giống đực, hồng là giống cái.
3. Cách đọc. Tiếng Bồ ghi "đọc gần như: ..."; tiếng Trung ghi pinyin và lượng từ.
4. Nghĩa tiếng Việt.
5. Câu ví dụ: từng chữ có gạch chân, cách đọc nằm ngay dưới từng chữ.
6. Nghĩa của câu ví dụ.
7. Nút: "Đi tới và gọi tên" (vàng, chỉ khi món còn xám), "Nghe câu ví dụ", "Đọc chậm".

Từ chính luôn là tiếng đang học, kể cả khi giao diện là tiếng Việt.

### Nút Lưu và thẻ báo đầy

- Icon dấu trang: rỗng khi chưa lưu, đặc khi đã lưu. Đã lưu thì nền `--deep`, chữ trắng.
- Kho đầy: khung vàng nhạt `#fff0c9`, viền `#e0ac3c`, nằm trong bảng từ, có nút vàng "Học ngay". Không dùng popup che màn hình.

### Bảng kho từ

Cùng vị trí và kiểu thẻ với bảng từ vựng. Mỗi lúc chỉ mở một trong hai bảng.

1. Hai tab: Tiếng Bồ, Tiếng Trung, kèm số từ.
2. Thanh 10 ô, ô có từ tô màu `--deep`.
3. Nút vàng "Học ngay". Khi đầy đổi thành "Kho đầy rồi, học ngay".
4. Danh sách từ: từ, 3 chấm tiến độ (xanh `#2f8f6b`), cách đọc, nghĩa, nút loa.
5. "Đã thuộc": các thẻ nhỏ nền `#d8f0e3`, chạm để nghe.

**Màn học:** câu hỏi 30px ở giữa, 3 đáp án xếp dọc cao từ 54px. Đúng thì nền `#bfe8d3`, sai thì nền `#f3b5b0`, và luôn có câu chữ báo kết quả, không chỉ dựa vào màu.

## 7. Nhân vật

Tỉ lệ chibi: cao khoảng 1,5 m, đầu gần bằng một nửa chiều cao. Mắt là hai hạt bầu dục sẫm `#38222b` có đốm sáng, má hồng, miệng cười nhỏ. Tay, chân, đầu là khối riêng để làm động tác.

| Nhân vật | Tóc | Trang phục | Dấu hiệu nhận ra |
| --- | --- | --- | --- |
| Cô ấy | Nâu `#7a4a3a`, dài, mái bằng | Áo kem `#fff4e8`, váy hồng `#f2607d`, giày đỏ `#e8453c` | Nơ vàng `#ffd257` sau đầu |
| Dì Hoa | Tím than `#4d3a55`, búi cao | Áo xanh ngọc `#2f9aa0`, tạp dề kem chấm hồng | Búi tóc |
| Chú Bo | Nâu đen `#4a342c` | Áo trắng, quần `#4a6272`, mũ đầu bếp | Ria mép, to hơn người khác 16% |
| Linh | Xanh đen `#33324a`, hai bím | Áo vàng `#ffe08a`, váy xanh `#5b72c0` | Kính tròn, ôm sách tím |
| Mèo Đậu | Nâu `#c5a68b`, vằn `#8b6b53` | | Đuôi cong có khoang |
| Cô bán đồ gia dụng | Xám `#b9b0b8`, búi | Áo kem `#fff4e0`, tạp dề xanh `#5f93b8` | Kính tròn |
| Người gửi thư (nữ) | Đen `#2b2430`, luôn dài, nơ đỏ nhỏ | Áo khoác dài màu be `#dcc3a1`, khăn len đỏ `#d8343f` quàng ngoài tóc | Chỉ thấy lưng tới chương 8, luôn có chiếc khăn len |

### Bé cún

- Golden con mập ú: thân phình ngang, bụng xệ gần chạm đất, chân ngắn, má phính, bàn chân màu kem. Lông dài ở ngực, tai và đuôi.
- Đừng phủ lông bằng nhiều lọn nhọn xếp lớp, đừng để chỏm lông dựng trên đầu hay đuôi dựng đứng: nhìn thành con gà.
- Tai cụp dài quá má, màu vàng đậm hơn thân.
- **Hai vòng màu kem quanh mắt**. Mũi nâu to, lưỡi hồng.
- Vòng cổ xanh ngọc `#2f9aa0`, thẻ tròn. Thẻ trống đến chương 8.

| Phần | Màu |
| --- | --- |
| Thân | `#f3b544` |
| Lông sáng | `#f9c868`, `#fbd98f` |
| Tai | `#d98f2b` |
| Vòng mắt, mõm, bàn chân | `#fff3d8` |

Màu theo tiến độ: chương 1 lông phai gần xám, mỗi chương đậm thêm 1/8, chương 8 vàng óng. Thân là khối mịn; lông dài là vài chùm lớn liền khối có rãnh dọc (`plume` trong `models.ts`).

### Động tác

| Ai | Động tác |
| --- | --- |
| Cô ấy | Đứng thở nhẹ, đi có vung tay chân và nhún |
| Cún | Đi lạch bạch lắc mông, chạy thì tai bay, đứng yên 1 giây thì ngồi, đuôi vẫy liên tục |
| Người trong phố | Lại gần dưới 3 m thì quay sang và vẫy tay |
| Mèo | Đuôi đung đưa chậm |

Tôn trọng `prefers-reduced-motion`: tắt các động tác tự chạy, giữ lại di chuyển do người chơi điều khiển.

## 8. Cảnh phố

- Nền gạch hồng kem, vòng tròn trang trí quanh đài phun nước, hai bãi cỏ hai bên.
- Các khu nằm quanh quảng trường theo bảng trong `cốt truyện.md`: công viên phía bắc, tiệm dì Hoa phía tây, quán chú Bo phía đông, phòng cô ấy phía nam. Mặt tiền tiệm quay vào quảng trường.
- Tiệm: mặt tiền màu đậm, tường tầng trên pastel, mái hiên sọc, tủ kính bày đồ thật để chạm vào được.
- Nhà bao quanh cả bốn phía, không để lộ khoảng trống.

| Tiệm | Mặt tiền | Mái hiên | Đồ trong tủ kính |
| --- | --- | --- | --- |
| Dì Hoa | `#4fa79a` | `#f0657d` | Váy, mũ, giày |
| Son và trang sức | `#a77bd0` | `#a77bd0` | Son, gương, nơ |
| Chú Bo | `#e98a4b` | `#f2b13e` | Nồi, bánh mì, cà chua |
| Đồ gia dụng | `#5f93b8` | `#8fc3e8` | Cốc nhiều màu |

Trang trí theo tiếng đang học, không đổi bản đồ:

| Ngôn ngữ | Trang trí |
| --- | --- |
| Bồ | Cờ dây nhiều màu, thêm cây cọ ở chỗ chỉ để trang trí; cái cây dùng để gọi tên luôn là cây thường |
| Trung | Đèn lồng đỏ |

Bảng hiệu tiệm cũng theo tiếng đang học.

Kệ hàng học từ đặt sát tường bắc của góc nới thêm bên phải (tiệm dì Hoa: ngay cạnh quầy, vào cửa là thấy), cùng màu với tiệm. Dưới mỗi món có nhãn bằng tiếng đang học. Đang xem kệ thì ẩn nhân vật và cún, camera nhìn thẳng vào kệ hoặc lại gần món đang chọn; trên điện thoại ẩn thêm khung nhiệm vụ. Riêng món thử được ở tiệm dì Hoa thì cô ấy và cún hiện ra trước kệ; nút vàng là "Gọi tên và mua", lời nhắn số xu nằm dưới nút để điện thoại luôn thấy nút.

### Màu xám và màu thật

Món chưa gọi tên hiện màu xám ấm. Gọi đúng thì chuyển dần về màu gốc trong 0,7 giây. Riêng đài phun nước, nước cũng đổi từ xám sang xanh.

Chương 1, trước khi đài phun nước có tên, **cả phố xám hết**: đất, nhà, cây, trời, mây, dây cờ, dì Hoa và chú Bo; bảng hiệu trống chữ. Chỉ cô gái, khăn của cún và mũi tên vàng còn màu, để nhìn là biết việc cần làm.

Gọi đúng một món thì màu loang từ món đó ra xung quanh trong 1,5 giây (cái cây và ghế 9,5 m, bông hoa 10 m), camera lùi ra cho thấy. Vật cùng loại ở khắp phố cũng lên màu theo: gọi "cái cây" thì mọi cây (cả cây cọ và cây trong công viên) xanh lại, ghế và hoa cũng vậy. Món chưa có tên nằm trong vùng loang vẫn xám. Đủ ba món thì đài phun nước loang 24 m, trời xanh lại, chữ bay về bảng hiệu.

Trong code: vật liệu của phố dùng `townMat`, vùng loang nằm ở `POOLS` (`kit.ts`), bán kính ở `SPREAD` (`town.ts`).

## 9. Camera và ánh sáng (Three.js)

| Mục | Giá trị |
| --- | --- |
| Góc nhìn | 46° màn ngang, 56° màn dọc |
| Khoảng cách | 6,2 m, phóng to/nhỏ từ 3,4 đến 10 m |
| Độ cao nhìn vào | 1,35 m |
| Xoay | Kéo chuột hoặc ngón tay; khi đi, camera tự xoay nhẹ theo hướng đi |
| Nắng | Hướng từ `(-17, 24, 17)`, màu `#ffe6bd`, cường độ 0,92 |
| Ánh sáng trời | Hemisphere `#e6f3ff` / `#c9a68f`, cường độ 0,72 |
| Bóng | PCF mềm, shadow map 2048, `normalBias` 0,09 |
| Sương xa | `#d5ecef`, từ 38 đến 95 m |
| Đêm hội (chương 5) | Trời và nắng dịu xuống nhưng vẫn phải thấy rõ mặt nhân vật; đèn dây và đèn sân khấu bật khi Linh hát. Đèn chiếu chỉ có trên sân khấu; dưới khán đài tối, chỉ có quầng sáng dưới chân người gửi thư |
| Phòng (chương 6) | Trước khi bật đèn: tối, ngả xanh tím, vẫn thấy rõ hình các món đồ. Bật đèn: sáng ấm dần trong 1,6 giây |
| Đêm mưa (chương 7) | Trời xanh thẫm, đất ướt hơi bóng, vẫn thấy rõ nhân vật. Đèn đường và đèn xách tay có quầng ấm vẽ cộng màu, không thêm đèn thật. Sấm chỉ chớp dịu một lần, tắt hẳn khi bật giảm chuyển động. Ô của cô ấy màu vàng, ô của người gửi thư màu đỏ |
| Rạng đông (chương 8) | Trời tím hồng, phố nhạt màu, đèn đường còn sáng. Đặt tên cún xong thì màu lan thành vòng tròn từ cún ra cả phố, trời chuyển sang nắng sớm, đèn tắt. Tên cún viết trên tấm thẻ vàng dưới chiếc nơ |

Các cường độ trên dành cho Three.js r128. Bản mới hơn tính ánh sáng khác nên phải chỉnh lại bằng mắt.

## 10. Kiểm tra trước khi xong

- [ ] Xem ở 390px, 768px và 1280px, không bị cuộn ngang.
- [ ] Chữ tiếng Việt có dấu và chữ Trung hiện đủ, không bị cắt.
- [ ] Bảng từ vựng không che mất nhân vật trên máy tính.
- [ ] Bóng trên váy và lông không bị sọc.
- [ ] Mọi nút dùng được bằng bàn phím.
- [ ] Điện thoại tầm trung chạy từ 30 khung hình/giây.

---
name: con-pho-mat-ten-feature
description: Dùng khi code hoặc sửa tính năng của game "Con phố mất tên" - di chuyển, cún đi theo, gọi tên đồ vật, giọng nói, nhiệm vụ, đổi ngôn ngữ, kho từ vựng tối đa 10 từ, lưu tiến độ JSON, deploy GitHub Pages.
---

# Skill tính năng: Con phố mất tên

Web game 3D học tiếng Bồ (Brazil) và tiếng Trung. **Tiếng đang học** (Bồ hoặc Trung) chọn lúc mới vào game, tách khỏi **ngôn ngữ giao diện** (mặc định tiếng Việt). Gọi tên, mic, nhiệm vụ và tiến độ luôn theo tiếng đang học.

Máy đích: iPhone 12 (Safari) là chính, laptop là phụ.

Đọc kèm: `cốt truyện.md` (thoại, nhiệm vụ, từ vựng), `skill-ui.md` (phần nhìn).

## 1. Ràng buộc

- Web tĩnh, chạy trên GitHub Pages miễn phí: **không server, không database, không API key trong code**.
- Tiến độ lưu dạng JSON trong trình duyệt, kèm nút tải file về và nạp lại.
- Luôn chơi được khi không có mic, không có giọng đọc hoặc không lưu được.
- Nội dung truyện và từ vựng nằm trong JSON, không viết cứng trong code.

## 2. Tình trạng

Bản xem hình chỉ để tham khảo phần nhìn và cách điều khiển. Bản thật dựng lại theo bản đồ trong `cốt truyện.md`, đoạn code nào hợp thì dùng lại.

| Tính năng | Hiện có | Việc còn lại |
| --- | --- | --- |
| Đi lại, camera, cún đi theo và đánh hơi dẫn đường | Có | Cún nghe lệnh "Ngồi xuống!" |
| Bảng từ, 69 từ trong `words.json` | Có | |
| Gọi tên và câu nói bằng chọn đáp án | Có | |
| Mic | Nút "Nói" hiện sẵn, hỏi đồng ý ở lần đầu, tắt được trong Cài đặt. Đã chạy trên iPhone 14 | Thử trên iPhone 12 |
| Kho từ, giới hạn 10 từ | Có | |
| Nhiệm vụ | Chương 1 đến 7, có loại bước `buy`, `place` và `lamp` | Chương 8 |
| Lưu, tải, nạp tiến độ | Có | |
| Lịch ôn | Đã ghi hộp và ngày | Trộn từ đến hạn vào phố, mục 8 |
| Giọng đọc | Giọng của trình duyệt | mp3 thu sẵn |
| Xu, mua sắm | Mua đồ theo truyện bằng hội thoại | Mua thêm đồ ngoài truyện, mục 9 |
| Trang trí phòng | Kéo thả, xoay, cất vào tủ đồ, lấy ra. Lưu trong `room` | Thêm món mới |
| Cảnh bên trong | Tiệm dì Hoa, quán chú Bo, lớp học, tiệm son, tiệm đồ gia dụng, phòng | Các khu còn lại |
| Tự chọn tóc và quần áo | Chọn màu và cỡ áo ở chương 2. Son và bông tai của Linh cũng lưu trong `outfit`, dạng `lip_<màu>` và `ear_<cỡ>` | Mục 9 |

## 3. Công nghệ và thư mục

TypeScript, Vite, Three.js, `pinyin-pro` (so khớp tiếng Trung). Giao diện dùng HTML/CSS đè lên canvas.

```text
public/
  audio/pt/c1_01.mp3        thoại, tên file = mã câu
  audio/pt/w_dog.mp3        từ vựng, w_ + mã từ
  audio/zh/...
  models/                   mô hình .glb, nếu dùng
src/
  main.ts, game.ts          khởi tạo; chạy nhiệm vụ và nối các phần
  mic.ts                    trang thử mic (mic.html)
  world/                    kit (dựng hình), props, area (khung chung), town, shop, view (camera)
  actors/                   models (hình), cast (cử động)
  systems/                  store (lưu, kho, lịch ôn), voice, grade, content, types
  data/                     words, lines, quests, map, ui (chữ giao diện 3 thứ tiếng)
  ui/                       panels, ask, dialogs, dom
tests/                      npm test
```

## 4. Tính năng cốt lõi

### Di chuyển

- Mũi tên hoặc WASD, cần ảo trên cảm ứng, chạm xuống đất để đi tới. Hướng đi tính theo hướng camera.
- Tốc độ 3,7 m/giây. Chạm vật cản thì trượt theo cạnh, không đứng khựng.
- Kéo quá 7px là xoay camera, dưới 7px là chạm.
- Va chạm: mỗi vật là một hình tròn `[x, z, bán kính]`, cộng giới hạn ngoài của khu.

### Cún đi theo

- Lưu đường người chơi vừa đi. Cún bắt đầu chạy khi cách trên 1,75 m, chạy nhanh hơn khi cách trên 3 m.
- Đứng yên 1 giây thì ngồi.
- Lệnh: "Lại đây!", "Ngồi xuống!", "Đánh hơi đi!".
- Đánh hơi: đi theo danh sách điểm trong `map.json`, dừng đợi nếu người chơi cách quá 4 m.

### Chạm để học từ

- Chạm vào món nào cũng mở bảng từ và đọc từ đó. Phần nhỏ ưu tiên hơn phần chứa nó: chạm vào mũ thì ra "cái mũ", không ra "cửa hàng".
- Mỗi khối 3D có một mã từ, ví dụ `userData.w = "hat"`.
- Đi tiếp, bấm Esc hoặc nút đóng thì đóng bảng.

### Gọi tên và tô màu

1. Đứng cách món còn xám dưới 1,5 m thì hiện nút "Gọi tên".
2. Từ chưa gặp thì cho nghe và nhớ trước. Mặc định cho chọn 1 trong 3 đáp án. Máy có mic dùng được thì thêm nút phụ "Nói": nghe rồi chấm.
3. Đúng: món lên màu trong 0,7 giây, cộng 5 xu, ghi vào lịch ôn. Ở chương 1, màu còn loang ra vùng quanh món đó.
4. Sai: nhân vật phản ứng buồn cười, không trừ gì.

### Giải thích câu thoại

- Mỗi câu thoại, lá thư và bước "Nghe và nhớ" có nút chấm than cạnh nút nghe. Bấm vào thì mở bảng. Mở ra chỉ thấy câu và ô vàng: sắc thái, giáo trình thường dạy gì, ngoài đời hay nói gì. Bên dưới là ba nút, bấm mới sổ ra, mỗi lúc chỉ mở một phần để màn hình không quá nhiều chữ: **Cách nói khác** (kèm sắc thái, có nút nghe), **Từng từ và cách ghép câu**, **Điểm ngữ pháp** (kèm ví dụ).
- Lời giải thích viết bằng tiếng Việt nên nút chỉ hiện khi giao diện là tiếng Việt. Lúc đang phải chọn đáp án thì không có nút, kẻo lộ câu đúng.
- Cách dùng thật ở `src/data/usage.json`, câu nào cũng đủ ba bản `br`, `pt`, `zh`, vì mỗi nước nói mỗi khác.
- Nguồn đối chiếu và những chỗ chưa có nguồn ở `nguon-giai-thich.md`. Không viết "nhất", "ai cũng", "không ai" khi chưa có nguồn.
- Ngữ pháp ở `src/data/grammar.json`. Cả hai tệp chỉ tải khi bấm lần đầu. Mỗi câu có bản `br`, `zh`, và `pt` nếu khác bản Brazil. Sửa hay thêm câu thoại thì phải sửa cả ở đây, `tests/grammar.test.ts` sẽ báo nếu lệch.

### Kho từ

Nơi giữ những từ đang học. **Tối đa 10 từ cho mỗi ngôn ngữ**: kho tiếng Bồ và kho tiếng Trung tách riêng.

**Lưu**

- Bảng từ nào cũng có nút "Lưu", lưu vào kho từ của tiếng đang học.
- Nút có ba trạng thái: "Lưu", "Đã lưu", "Học lại" (từ đã thuộc).
- Bấm nhầm thì bấm lại lần nữa để bỏ lưu, chỉ được khi bảng từ đó còn mở. Sau đó từ chỉ rời kho khi đã thuộc, để giới hạn 10 từ có ý nghĩa.

**Khi kho đầy**

- Không lưu thêm. Hiện: "Kho đã đầy 10/10 từ. Học thuộc bớt rồi mới lưu tiếp được nhé!" và nút "Học ngay".
- Nhớ từ vừa bị chặn. Khi có chỗ trống, hiện nút "Lưu ... vào chỗ trống".

**Học**

- Đúng 3 lần là thuộc. Đúng thì thêm 1 chấm, sai thì bớt 1 chấm (không dưới 0).
- Xen kẽ hai kiểu câu, mỗi câu 3 đáp án: nghe và nhìn từ rồi chọn nghĩa; nhìn nghĩa rồi chọn từ.
- Học theo nhóm 3 từ, ưu tiên từ sắp thuộc. Không hỏi một từ hai lần liền nếu kho còn từ khác.
- Trả lời xong luôn đọc to từ đúng.
- Có mic thì chấm thứ ba là nhìn nghĩa rồi nói. Nghe nhầm không trừ chấm, và luôn có nút "Chọn đáp án".
- Từ đã thuộc chuyển sang mục "Đã thuộc", nhường chỗ trong kho và vào lịch ôn ở mục 8.

**Phải kiểm tra**

- [ ] Từ thứ 11 không lưu được, kể cả sau khi tải lại trang.
- [ ] Kho Bồ đầy vẫn lưu được vào kho Trung.
- [ ] Tải lại trang vẫn còn từ và số chấm.

### Giọng đọc

Thử lần lượt: file mp3 → `speechSynthesis` của trình duyệt → báo "Máy này chưa có giọng...". Đọc thường ở tốc độ 0,9, đọc chậm 0,7. Chỉ phát sau khi người chơi đã chạm hoặc bấm phím.

Chọn giọng (`rankVoices` trong `voice.ts`): đúng vùng trước (pt-BR hoặc pt-PT theo kiểu đang học, zh-CN), rồi ưu tiên Premium, Neural, Enhanced, Google, Luciana, Tingting; đẩy eSpeak và giọng Eloquence (Eddy, Flo, Reed...) xuống cuối; mất mạng thì tránh giọng cần mạng. Người chơi đổi giọng trong Cài đặt, lưu ở `voices` theo `voiceURI`; máy khác không có giọng đó thì game tự chọn lại.

**Kiểu tiếng Bồ** (Cài đặt, lưu ở `ptKind`: `br` mặc định, `pt`): bản Brazil nằm trong `words.json` và `lines.json`; bản Bồ Đào Nha nằm trong `pt-pt.json` (đủ mọi từ kèm cách đọc; câu thoại chỉ ghi câu nào khác). `setPtKind` trong `content.ts` thay chữ tại chỗ và đổi mã giọng đọc, mic. Mã từ giữ nguyên nên kho từ và lịch ôn không mất. **Thêm từ mới thì phải thêm ở cả `pt-pt.json`** (test sẽ báo nếu thiếu). Nút bấm của giao diện tiếng Bồ vẫn là kiểu Brazil.

## 5. Nói vào mic (STT)

```ts
const SR = (window as any).SpeechRecognition ?? (window as any).webkitSpeechRecognition;
const CODE = { vi: "vi-VN", pt: "pt-BR", zh: "zh-CN" } as const;

export const canListen = !!SR;

export function listen(lang: keyof typeof CODE): Promise<string[]> {
  return new Promise((resolve, reject) => {
    if (!SR) return reject(new Error("unsupported"));
    const r = new SR();
    r.lang = CODE[lang];
    r.maxAlternatives = 5;
    r.onresult = (e: any) =>
      resolve(Array.from(e.results[0] as ArrayLike<any>, (a) => a.transcript));
    r.onerror = (e: any) => reject(new Error(e.error));
    r.onend = () => reject(new Error("no-speech")); // không ảnh hưởng nếu đã resolve
    r.start();
  });
}
```

**Chấm**

1. Đổi về chữ thường, bỏ dấu câu và khoảng trắng thừa.
2. So với câu mẫu và mọi câu trong `accept`, lấy điểm cao nhất.
3. Bồ và Việt: giống nhau từ 80% ký tự là đúng (khoảng cách Levenshtein). Từ có dưới 5 chữ cái thì phải đúng hẳn.
4. Trung: đổi cả hai sang pinyin không dấu rồi so.
5. Tiếng Bồ: chấp nhận cả khi thiếu mạo từ, nhưng nhắc lại mạo từ đúng.

**Khi sai:** lần 2 đọc mẫu chậm, lần 3 chuyển sang chọn đáp án.

**Lưu ý**

- Mic cần HTTPS hoặc `localhost`. Gọi `listen` ngay trong sự kiện bấm nút.
- Firefox không hỗ trợ. Safari kém ổn định hơn Chrome. Kiểm tra `canListen`, không đoán theo tên trình duyệt.
- Tắt nhạc và giọng đọc khi đang nghe.
- STT chỉ cho biết đã nói từ gì, không chấm phát âm hay thanh điệu. Đừng hiện "điểm phát âm".
- Chrome thường gửi âm thanh lên máy chủ Google. Báo cho người chơi trước lần dùng mic đầu tiên.

## 6. Nhiệm vụ

Mỗi chương là danh sách bước chạy lần lượt.

```json
{
  "id": "ch2",
  "chapter": 2,
  "steps": [
    { "type": "talk", "area": "shop_hoa", "npc": "hoa", "lines": ["c2_01", "c2_02"] },
    { "type": "name", "area": "shop_hoa", "object": "shoe_left" },
    { "type": "follow", "trail": "to_bread" },
    { "type": "speak", "line": "c1_06", "dog": [13.2, -2.4], "goal": "goalBread" }
  ]
}
```

`area` là nơi bước diễn ra, mặc định ngoài phố. Người chơi đang ở chỗ khác thì game tự dẫn tới cửa, nên không cần bước "vào khu" riêng.

| Loại bước | Xong khi |
| --- | --- |
| `say` | Nghe hết các câu |
| `talk` | Tới gần nhân vật và nghe hết các câu |
| `name` | Gọi đúng tên món đồ |
| `speak` | Nói hoặc chọn đúng câu |
| `follow` | Tới cuối đường cún dẫn |
| `choose` | Chọn xong; mọi lựa chọn đều đi tiếp được |
| `event` | Cảnh dựng sẵn chạy xong |
| `buy` | Mua đúng món và đúng giá |
| `place` | Đặt món đồ vào phòng và nói đúng nó đang ở đâu |
| `lamp` | Nhớ lại đúng từ của ngọn đèn thứ `n` trong đêm mưa |

Nhiệm vụ không bao giờ được kẹt: bước nào cũng có cách qua mà không cần mic.

**Đáp án cho bước `speak`:** 1 câu đúng và 2 câu sai lấy từ các câu `mode: "speak"` khác, ưu tiên cùng chương. Câu nào cần đáp án sai riêng thì ghi mã câu vào `wrong`. Không hiện nghĩa của các đáp án trước khi chọn.

### Dữ liệu câu thoại

```json
{
  "id": "c1_06",
  "speaker": "player",
  "mode": "speak",
  "vi": "Lại đây!",
  "pt": "Vem cá!",
  "zh": "过来!",
  "py": "Guòlái!",
  "accept": { "pt": ["vem cá", "vem aqui"], "zh": ["过来"] }
}
```

Trong câu có thể có `{ten}` (tên cô ấy) và `{cun}` (tên cún). Câu có tên riêng thì dùng giọng trình duyệt, không dùng mp3.

### Dữ liệu từ vựng

Mỗi mã từ chỉ có một nghĩa. Bản xem hình dùng `lamp` cho cột đèn và `window` cho tủ kính; bản thật đổi thành `street_lamp` và `shop_window`, để `lamp` là cái đèn và `window` là cửa sổ.

```json
{
  "id": "dog",
  "area": "pets",
  "vi": "con chó",
  "pt": { "article": "o", "word": "cachorro", "read": "ca-sô-hu" },
  "zh": { "word": "狗", "py": "gǒu", "measure": "只", "measurePy": "zhī" },
  "example": {
    "vi": "Con chó dễ thương.",
    "pt": [["O", "u"], ["cachorro", "ca-sô-hu"], ["é", "é"], ["fofo.", "phô-phu"]],
    "zh": [["这只", "zhè zhī"], ["狗", "gǒu"], ["很可爱", "hěn kě'ài"]]
  }
}
```

## 7. Lưu tiến độ

Khóa `localStorage`: `conpho.save`.

```json
{
  "version": 1,
  "player": { "name": "", "outfit": ["shirt_cream", "skirt_pink"], "coins": 40, "closet": [] },
  "dogName": null,
  "ui": "vi",
  "learning": "pt",
  "mic": "ask",
  "story": { "chapter": 2, "step": 3, "colored": ["tree", "bench"] },
  "learn": {
    "pt": {
      "words": { "dog": { "box": 2, "ok": 2, "wrong": 1, "next": "2027-01-02" } },
      "kho": { "items": [{ "k": "hat", "ok": 1 }], "done": ["dog"] }
    },
    "zh": { "words": {}, "kho": { "items": [], "done": [] } }
  },
  "room": [{ "item": "lamp", "x": 4, "z": 2, "ry": 0 }]
}
```

- `kho.items` là từ đang học, tối đa 10, `ok` là số chấm từ 0 đến 2. `kho.done` là từ đã thuộc.
- Lưu sau mỗi bước, mỗi lần lưu từ hoặc trả lời, mỗi lần mua, và khi trang bị ẩn (`visibilitychange`).
- Truyện, màu phố, tên cún, xu, quần áo và phòng dùng chung. Chỉ kho từ và lịch ôn (`learn`) tách theo tiếng đang học. Đổi tiếng giữa chừng thì chơi tiếp đúng bước đó.
- `dogName` là `null` tới khi đặt tên ở chương 8, tối đa 16 ký tự. Sau đó đổi được trong Cài đặt. Chơi lại từ đầu thì đặt lại.
- Hết truyện thì `story.chapter` là 9: phố đủ màu, người gửi thư là hàng xóm.
- Bọc đọc/ghi trong `try/catch`. Không lưu được thì vẫn chơi, và báo một dòng.
- **Tải tiến độ:** tạo file `con-pho-tien-do.json`. **Nạp lại:** kiểm tra `version` và cấu trúc trước khi ghi đè, hỏi xác nhận.
- Đổi cấu trúc thì tăng `version` và viết hàm chuyển đổi, không xóa dữ liệu cũ.
- Trình duyệt có thể tự xóa dữ liệu nếu lâu không mở, nên nhắc tải file sau mỗi chương.

## 8. Ôn từ

| Hộp | Ôn lại sau |
| --- | --- |
| 1 | 1 ngày |
| 2 | 3 ngày |
| 3 | 7 ngày |

- Chỉ ôn những từ đã thuộc trong kho hoặc đã gọi đúng tên ngoài phố. Ôn sai không đưa từ trở lại kho.
- Đúng thì lên một hộp, ở hộp 3 thì giữ nguyên. Sai thì về hộp 1.
- Ngày tính theo giờ trên máy, không dùng `toISOString()` vì có thể lệch một ngày.
- Từ đến hạn được trộn vào phố: món đó phai màu nhẹ và cún kéo tới xem. Mỗi ngày tối đa 10 từ.
- Chương 7 lấy 12 từ: từ hay sai trước, rồi tối đa 3 từ của chương 1 đến 3, còn lại là từ học sau, ưu tiên hộp thấp và từ dài. Không đọc trước đáp án; sai hai lần mới đọc mẫu. Đáp án sai lấy từ nhóm gần nghĩa (`NEAR` trong `src/systems/content.ts`). Đèn 1–4 có 3 đáp án, đèn 5–8 có 4, đèn 9–12 chỉ nghe tiếng rồi chọn nghĩa; máy không đọc được thì hiện chữ. Chọn một lần, lưu vào `rain`, nên tải lại hay đổi tiếng vẫn giữ nguyên. Tiếng nào chưa học đủ thì lấy từ đã gặp trong truyện và cho nghe trước.

## 9. Mua sắm, phòng và khu mới

- Xu: gọi đúng 5, xong nhiệm vụ 30, ôn xong trong ngày 20.
- Mua hàng bằng hội thoại: chọn món → hỏi giá → trả giá hoặc trả đủ → nhận đồ.
- Quần áo mặc ngay lên nhân vật. Đồ gia dụng vào **tủ đồ**, rồi đặt vào phòng.
- Phòng: kéo thả theo ô 0,5 m, xoay từng 90°, cất lại được.
- **Kệ hàng học từ:** quán chú Bo, tiệm đồ gia dụng, tiệm son và tiệm dì Hoa có một kệ lớn 16–21 món. Bấm vào món thì mở bảng từ (nghe, lưu, câu ví dụ, "Món tiếp theo"); không cần gọi tên, không tính vào số món có màu. Mở được từ xa bằng nút "Kệ hàng". Thêm món: thêm từ vào `words.json`, mô hình vào `goods.ts`, mã vào `STOCK` trong `cabinet.ts`.
- **Thử đồ ở tiệm dì Hoa:** bấm món trên kệ (20 món trong `WEAR`, `src/actors/clothes.ts`) thì cô ấy mặc ngay, xoay một vòng, cún nhảy. Muốn giữ thì gọi đúng tên rồi trả 5–25 xu. Món đã mua lưu ở `player.closet`, món đang mặc lưu trong `outfit` dạng `wear_<mã từ>`; váy và quần thay nhau; khăn và cà vạt thay nhau; túi, ví và ví đựng thẻ mỗi lúc cầm một món; giày, thắt lưng, balo riêng. Lúc truyện cho cô ấy xách giỏ, cầm giày, che ô hay đeo cặp thì món cầm tay hoặc balo tạm ẩn; lúc đang thử thì ngược lại. Đóng bảng khi chưa mua thì mặc lại đồ cũ. "Đồ ngủ gợi cảm" chỉ để học từ, không thử được. Cảnh thử áo của chương 2 bỏ váy (và phụ kiện, lúc áo quá rộng) ra để thấy áo.
- **Cảnh chào tiệm dì Hoa:** lần đầu vào tiệm ở chương 2, camera lướt qua kệ, dì Hoa vẫy tay, mèo Đậu ló đầu sau quầy rồi thụp xuống (khoảng 7 giây, một lần mỗi lần mở trang).
- Lá thư ở quán chú Bo hiện ra khi món súp có tên, từ đó lúc nào cũng đọc lại được.
- Mỗi khu bên trong là một cảnh riêng, tải khi mở cửa. Rời khu thì giải phóng bộ nhớ.

## 10. Đưa lên GitHub Pages

**Đang dùng:** `npm run deploy` build trên máy rồi đẩy lên nhánh `gh-pages`. Cách tự động bằng GitHub Actions dưới đây cần token có quyền `workflow`.

1. Repo công khai (gói GitHub miễn phí yêu cầu vậy).
2. `vite.config.ts`: `base: "/ten-repo/"`. Gọi file trong `public` bằng `import.meta.env.BASE_URL`.
3. Settings → Pages → Source: GitHub Actions.
4. Thêm `.github/workflows/deploy.yml`:

```yaml
name: Deploy
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.pages.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - id: pages
        uses: actions/deploy-pages@v4
```

Lá thư cuối nằm trong `lines.json` cùng các câu thoại khác. Repo công khai nên ai cũng đọc được thư: **không ghi tên thật, ảnh thật hay thông tin riêng.**

## 11. Hiệu năng

- Gộp các khối tĩnh cùng vật liệu thành một mesh. Mục tiêu dưới 150 lần vẽ mỗi khung hình.
- `pixelRatio` tối đa 1,75. Máy yếu thì giảm xuống 1 và tắt bóng của đồ nhỏ.
- Lần tải đầu dưới 5 MB. Âm thanh tải theo chương.
- Tab bị ẩn thì dừng vẽ.

## 12. Thứ tự làm

**Bản đầu tiên: chương 1 trọn vẹn, chơi được trên iPhone 12**

1. Trang thử mic và giọng đọc, mở trên iPhone 12.
2. Dựng dự án Vite, cảnh phố theo bản đồ, dữ liệu ra JSON.
3. Gọi tên bằng cách chọn đáp án, kho từ, hệ thống nhiệm vụ và chương 1.
4. Lưu, tải, nạp JSON. Đưa lên GitHub Pages.
5. Nút "Nói" bằng mic, nếu bước 1 cho thấy dùng được.

**Sau khi bản đầu chơi ổn**

6. Giọng mp3 và nhạc nền.
7. Chương 2 đến 8, mở khu theo từng chương.
8. Mua sắm và trang trí phòng, cùng lúc với chương 5 và 6.

## 13. Một tính năng được coi là xong khi

- [ ] Chạy đúng với cả tiếng Bồ và tiếng Trung.
- [ ] Qua được khi không có mic và khi tắt tiếng.
- [ ] Tải lại trang vẫn giữ tiến độ.
- [ ] Dùng được bằng bàn phím, chuột và cảm ứng.
- [ ] Không có lỗi trong console.
- [ ] Đã thử trên bản build ở GitHub Pages, không chỉ `localhost`.

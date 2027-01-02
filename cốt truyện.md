# Con phố mất tên

Đọc kèm: `skill-ui.md` (phần nhìn), `skill-feature.md` (tính năng và dữ liệu).

## Tổng quan

Đây là web game chibi 3D nhẹ, camera sau lưng nhân vật: người chơi điều khiển một cô gái đi trong phố và gọi đúng tên đồ vật để trả lại màu cho chúng. Người chơi chọn tiếng đang học (Bồ của Brazil hoặc Trung) lúc mới vào game; giao diện là lựa chọn riêng, mặc định tiếng Việt.

**Mở đầu.** Một đêm gió lớn thổi bay hết bảng tên trong phố. Món nào mất tên thì phai thành màu xám. Sáng hôm sau cô ấy dọn đến, thấy một chú cún vàng ngồi trước cửa, thẻ cổ trống trơn, miệng ngậm một lá thư không ký tên.

### Luật chơi

1. Đi tới gần người: họ quay sang vẫy tay, bong bóng thoại hiện trên đầu.
2. Đi tới gần đồ vật màu xám: món đồ rung nhẹ, game đọc tên.
3. Người chơi nói lại, hoặc chọn đáp án nếu không dùng mic.
4. Đúng thì món đồ lên màu và cộng xu. Sai thì nhân vật hiểu nhầm một cách buồn cười, không bị trừ gì.
5. Dùng xu mua quần áo, son, trang sức, đồ trang trí phòng và đồ cho cún.

### Nhân vật

| Nhân vật | Ngoại hình | Tính cách và vai trò |
| --- | --- | --- |
| Cô ấy | Người chơi tự chọn tóc, quần áo và nhập tên | Người duy nhất còn gọi được tên đồ vật |
| Cún | Golden con lông vàng, mập ú, chân ngắn, tai cụp dài, hai vòng màu kem quanh mắt | Hiền, tham ăn, nhát sấm; biết đánh hơi dẫn đường |
| Mèo Đậu | Mèo mướp, đuôi cong | Chuyên tha giày của người khác |
| Dì Hoa | Tạp dề hoa, thước dây trên cổ | Chủ tiệm quần áo, nói nhiều, khen ai cũng đẹp |
| Chú Bo | To con, ria mép | Chủ quán ăn, mặt dữ nhưng hay cho thêm đồ ăn |
| Linh | Tóc bím, ôm sách | Bạn cùng lớp, nhút nhát, mê son và trang sức |
| Người gửi thư | Tóc đen dài ngang lưng, nơ đỏ nhỏ; chỉ thấy lưng và chiếc khăn len | Nữ, xưng chị và gọi cô ấy là em; lộ diện ở chương 8 |

Lông cún lúc đầu phai nhạt, mỗi chương vàng lên một chút, đến khi cún có tên thì vàng óng. Đây là thanh tiến độ của cả truyện.

### Các khu trong phố

| Khu | Nằm ở đâu | Mở từ chương |
| --- | --- | --- |
| Phòng của cô ấy | Phía nam quảng trường | 6 |
| Quảng trường, đài phun nước | Giữa bản đồ | 1 |
| Tiệm quần áo của dì Hoa | Phía tây quảng trường | 2 |
| Công viên | Phía bắc quảng trường | 2 |
| Quán chú Bo và chợ | Phía đông quảng trường | 3 |
| Trường học | Phía tây công viên | 4 |
| Tiệm son và trang sức | Phía nam tiệm dì Hoa | 5 |
| Sân khấu | Phía đông công viên | 5 |
| Tiệm đồ gia dụng | Cạnh phòng của cô ấy | 6 |

Cột "Mở từ chương" tính cho cảnh bên trong. Ở chương 1, dì Hoa và chú Bo đứng trước tiệm của mình nên vẫn gặp được.

Đổi tiếng đang học thì bản đồ và cốt truyện giữ nguyên, chỉ đổi cách trang trí: phố biển đầy nắng cho tiếng Bồ, ngõ nhỏ treo đèn lồng cho tiếng Trung.

## Kịch bản chương 1 đến 4

Mã câu dùng luôn làm tên file âm thanh, ví dụ `c1_01`. Câu ghi (nói) là câu người chơi phải tự nói. `{ten}` là tên cô ấy.

### Chương 1. Chú cún không tên

**Đường đi:** trước cửa phòng → quảng trường. Chưa vào bên trong phòng cho tới chương 6.

**Cảnh mở màn (khoảng 8 giây):** phố còn đủ màu, mỗi món có nhãn tên. Gió thổi bay hết nhãn và chữ trên bảng hiệu, rồi màu rút khỏi phố, chỉ còn xám.

1. Cô ấy đứng ngoài cửa phòng. Cún ngồi phịch trước thềm, nhả lá thư xuống chân cô. Game nói luôn: cún màu vàng, nhưng phải tới khi gặp được người đó thì nó mới hiện hết màu.
2. Cô ấy đi theo cún ra quảng trường xám xịt, ghé hỏi dì Hoa và chú Bo xem cún của ai.
3. Trên đường, cô ấy gọi tên cái cây, cái ghế, bông hoa. Từng món lên màu.
4. Cún ngồi ì giữa đường. Cô ấy phải gọi “Lại đây!” thì nó mới lạch bạch chạy tới.

**Khoảnh khắc chính:** gọi đúng món thứ ba thì đài phun nước lên màu, nước bắt đầu chảy.\
**Bóng người gửi thư:** một dáng người khuất sau góc phố, có tiếng huýt sáo làm cún vểnh đầu.

| Mã | Ai nói | Việt | Bồ (Brazil) | Trung |
| --- | --- | --- | --- | --- |
| c1_01 | Lá thư | Gọi đúng tên, màu sẽ về. | Diga o nome certo e a cor voltará. | 叫对名字,颜色就会回来。(Jiào duì míngzi, yánsè jiù huì huílái.) |
| c1_02 | Cô ấy | Chào cún! Bạn tên gì? | Oi, cachorrinho! Qual é o seu nome? | 你好,小狗!你叫什么名字?(Nǐ hǎo, xiǎo gǒu! Nǐ jiào shénme míngzi?) |
| c1_03 | Cô ấy (nói) | Đây là chó của dì ạ? | Este cachorro é da senhora? | 这是您的狗吗?(Zhè shì nín de gǒu ma?) |
| c1_04 | Dì Hoa | Không phải. Nhưng nó dễ thương quá! | Não é. Mas que fofo! | 不是。不过它好可爱!(Bú shì. Búguò tā hǎo kě’ài!) |
| c1_05 | Chú Bo | Nó đói rồi. Cho nó ăn bánh mì đi. | Ele está com fome. Dê um pão a ele. | 它饿了。给它吃点面包吧。(Tā è le. Gěi tā chī diǎn miànbāo ba.) |
| c1_06 | Cô ấy (nói) | Lại đây! | Vem cá! | 过来!(Guòlái!) |
| c1_07 | Cô ấy | Đi theo mình nhé. | Vem comigo. | 跟我走吧。(Gēn wǒ zǒu ba.) |

### Chương 2. Chiếc giày bên trái

**Đường đi:** tiệm dì Hoa → quảng trường → công viên → tiệm dì Hoa.

1. Đi ngang tiệm, cô ấy nghe tiếng la. Bước vào, chuông cửa kêu leng keng, dì Hoa đang chạy qua chạy lại sau quầy.
   Vừa vào tiệm, dì Hoa vẫy tay, mèo Đậu ló đầu sau quầy rồi thụp xuống.
2. Cô ấy đi tới bục nhỏ, gọi tên chiếc giày còn lại. Nó đỏ lên và dấu chân mèo hiện ra trên sàn.
3. Cún đánh hơi dẫn đường nhưng cứ rẽ vào hàng bánh. Cô ấy gọi nó lại hai lần.
4. Mèo Đậu ngậm giày chạy quanh đài phun nước rồi leo lên cây. Cô ấy nói đúng tên “con cá” để dụ xuống.
5. Mang giày về, dì tặng một chiếc áo. Cô ấy chọn size, màu và mặc luôn từ đó.

**Khoảnh khắc chính:** cuộc rượt đuổi quanh đài phun nước, cún chạy sau cùng, tai bay phấp phới.\
**Bóng người gửi thư:** lá thư nằm sẵn trong túi áo mới, thò ra một góc và sáng nhẹ. Mở ra thì thấy lời khen chiếc váy cô ấy đang mặc.

| Mã | Ai nói | Việt | Bồ (Brazil) | Trung |
| --- | --- | --- | --- | --- |
| c2_01 | Dì Hoa | Mất một chiếc giày rồi! | Sumiu um sapato! | 一只鞋不见了!(Yì zhī xié bú jiàn le!) |
| c2_02 | Cô ấy | Cháu sẽ đi tìm. | Eu vou procurar. | 我去找。(Wǒ qù zhǎo.) |
| c2_03 | Cô ấy (nói) | Đánh hơi đi! | Fareja! | 闻一闻!(Wén yi wén!) |
| c2_04 | Cô ấy (nói) | Có cá cho em này! | Tem peixe para você! | 有鱼给你吃!(Yǒu yú gěi nǐ chī!) |
| c2_05 | Dì Hoa | Cảm ơn cháu! Thử chiếc áo này đi. | Obrigada! Experimente esta camisa. | 谢谢你!试试这件衬衫吧。(Xièxie nǐ! Shìshi zhè jiàn chènshān ba.) |
| c2_06 | Cô ấy (nói) | Có size nhỏ hơn không ạ? | Tem um tamanho menor? | 有小一号的吗?(Yǒu xiǎo yí hào de ma?) |
| c2_07 | Lá thư | Chiếc váy này hợp với em lắm. | Esta saia combina muito com você. | 这条裙子很适合你。(Zhè tiáo qúnzi hěn shìhé nǐ.) |

### Chương 3. Nồi súp vô vị

**Đường đi:** quán chú Bo → ba sạp chợ → quán chú Bo.

1. Khách trong quán ngồi buồn thiu trước những tô súp màu xám. Chú Bo quên hết tên gia vị.
2. Cô ấy cầm giỏ ra chợ, mua đủ hành tây, cà rốt và muối ở ba sạp.
3. Sạp cuối tính giá cao. Cô ấy phải xin bớt, hoặc trả đủ và hết xu mua bánh cho cún.
4. Về quán, thả từng món vào nồi theo lời chú đọc. Cún nếm thử đầu tiên.

**Khoảnh khắc chính:** cún vẫy đuôi, cô ấy gọi tên món súp, tô súp lên màu, rồi cả quán lên màu theo.\
**Bóng người gửi thư:** một bàn trong góc còn tô súp đã ăn hết, lá thư kẹp dưới tô.

| Mã | Ai nói | Việt | Bồ (Brazil) | Trung |
| --- | --- | --- | --- | --- |
| c3_01 | Chú Bo | Súp này không có vị gì cả. | Esta sopa não tem gosto de nada. | 这个汤没有味道。(Zhège tāng méiyǒu wèidào.) |
| c3_02 | Cô ấy | Để cháu đi chợ giúp chú. | Eu vou à feira para o senhor. | 我帮您去买菜。(Wǒ bāng nín qù mǎi cài.) |
| c3_03 | Cô ấy (nói) | Cho cháu hai củ hành tây. | Quero duas cebolas, por favor. | 我要两个洋葱。(Wǒ yào liǎng gè yángcōng.) |
| c3_04 | Cô ấy (nói) | Bao nhiêu tiền ạ? | Quanto custa? | 多少钱?(Duōshao qián?) |
| c3_05 | Người bán | Mười xu. | São dez moedas. | 十块。(Shí kuài.) |
| c3_06 | Cô ấy (nói) | Bớt một chút được không ạ? | Pode fazer um desconto? | 可以便宜一点吗?(Kěyǐ piányi yìdiǎn ma?) |
| c3_07 | Chú Bo | Ngon quá! | Que delícia! | 真好吃!(Zhēn hǎochī!) |
| c3_08 | Lá thư | Nhớ ăn no trước khi đi học. | Coma bem antes de ir à escola. | 上学前要吃饱。(Shàngxué qián yào chī bǎo.) |
| c3_09 | Người bán | Của cháu đây! | Aqui está! | 给你!(Gěi nǐ!) |
| c3_10 | Người bán | Hai mươi xu. | São vinte moedas. | 二十块。(Èrshí kuài.) |
| c3_11 | Người bán | Thôi được, mười xu. | Tudo bem, dez moedas. | 好吧,十块。(Hǎo ba, shí kuài.) |
| c3_12 | Chú Bo | Cho hành tây vào trước. | Primeiro, a cebola. | 先放洋葱。(Xiān fàng yángcōng.) |
| c3_13 | Chú Bo | Rồi đến cà rốt. | Depois, a cenoura. | 再放胡萝卜。(Zài fàng húluóbo.) |
| c3_14 | Chú Bo | Cuối cùng là muối. | Por último, o sal. | 最后放盐。(Zuìhòu fàng yán.) |

### Chương 4. Chỗ ngồi cạnh cửa sổ

**Đường đi:** phòng → công viên → cổng trường → lớp học.

1. Đồng hồ báo sắp tám giờ. Cô ấy đi tới trường, dọc đường gọi tên đồng hồ rồi nhặt cặp và sách. Không có bút, nên vào lớp mới biết quên.
2. Cún không được vào lớp. Cô ấy bảo nó đợi ở cổng.
3. Cô ấy đọc biển tên để tìm đúng lớp, tự giới thiệu, rồi xin ngồi cạnh Linh.
4. Quên bút chì, cô ấy hỏi mượn. Linh đưa cả hộp bút, trong hộp có lá thư kẹp sẵn.
5. Đọc thư xong, cô ấy gọi tên cửa sổ rồi nhìn xuống sân.
6. Tan học, cún vẫn ngồi đúng chỗ cũ, trên đầu có một chiếc lá rơi.

**Khoảnh khắc chính:** cún thấy cô ấy thì chạy tới, trượt chân và lăn một vòng.\
**Bóng người gửi thư:** nhìn qua cửa sổ thấy ai đó đang cho cún uống nước dưới sân, rồi vẫy tay đi mất, chỉ thấy lưng.

| Mã | Ai nói | Việt | Bồ (Brazil) | Trung |
| --- | --- | --- | --- | --- |
| c4_01 | Cô ấy (nói) | Đợi ở đây nhé! | Espera aqui! | 在这儿等我!(Zài zhèr děng wǒ!) |
| c4_02 | Cô giáo | Tám giờ rồi, vào lớp thôi! | São oito horas. Vamos para a aula! | 八点了,上课吧!(Bā diǎn le, shàngkè ba!) |
| c4_03 | Cô ấy (nói) | Chào mọi người, mình là {ten}. | Oi, gente! Eu sou a {ten}. | 大家好,我叫{ten}。(Dàjiā hǎo, wǒ jiào {ten}.) |
| c4_04 | Cô ấy (nói) | Mình ngồi đây được không? | Posso sentar aqui? | 我可以坐这儿吗?(Wǒ kěyǐ zuò zhèr ma?) |
| c4_05 | Linh | Được chứ. Mình là Linh. | Claro. Eu sou a Linh. | 可以。我是小玲。(Kěyǐ. Wǒ shì Xiǎo Líng.) |
| c4_06 | Cô ấy (nói) | Cho mình mượn cây bút chì nhé? | Pode me emprestar um lápis? | 可以借我一支铅笔吗?(Kěyǐ jiè wǒ yì zhī qiānbǐ ma?) |
| c4_07 | Linh | Tan học rồi. Về cùng nhau nhé? | A aula acabou. Vamos juntas? | 放学了。一起回家吧?(Fàngxué le. Yìqǐ huí jiā ba?) |
| c4_08 | Lá thư | Nhìn ra cửa sổ, có người đang vẫy tay. | Olhe pela janela: alguém está acenando. | 看看窗外,有人在挥手。(Kànkan chuāng wài, yǒu rén zài huīshǒu.) |

## Kịch bản chương 5 đến 8

### Chương 5. Trước đêm hội

**Đường đi:** trường → tiệm son và trang sức → sân khấu.

1. Linh sắp hát ở đêm hội nhưng run quá, trốn sau gốc cây.
2. Hai người đi chọn son và bông tai. Người chơi thử từng màu ngay trên mặt Linh, màu nào cũng được khen. Gọi tên: thỏi son, bông tai.
3. Cún được thắt một chiếc nơ to. Gọi tên cái nơ, hỏi giá (c3_04, c3_05), trả 10 xu.
4. Trời tối. Gọi tên đèn dây ở công viên. Đến giờ diễn, Linh đứng cứng người. Cún lỡ chạy ra giữa sân khấu, ngồi phịch xuống và ngáp.
5. Linh bật cười, hết run và cất tiếng hát.

**Khoảnh khắc chính:** đèn sân khấu bật sáng, cả khu công viên lên màu.\
**Bóng người gửi thư:** lúc Linh hát, khán đài tối đi, chỉ còn quầng sáng dưới chân một người quàng khăn đỏ, đứng quay lưng, lắc lư theo điệu nhạc. Đèn chiếu chỉ có trên sân khấu. Hát xong, người ấy đã đi, để lại lá thư c5_08 ở mép sân khấu.

| Mã | Ai nói | Việt | Bồ (Brazil) | Trung |
| --- | --- | --- | --- | --- |
| c5_01 | Linh | Mình hồi hộp quá. | Estou muito nervosa. | 我好紧张。(Wǒ hǎo jǐnzhāng.) |
| c5_02 | Linh | Đôi nào đẹp hơn? | Qual par é mais bonito? | 哪一对更好看?(Nǎ yí duì gèng hǎokàn?) |
| c5_03 | Cô ấy (nói) | Đôi nhỏ đẹp hơn. | O par menor é mais bonito. | 小的那对更好看。(Xiǎo de nà duì gèng hǎokàn.) |
| c5_04 | Cô ấy (nói) | Thử thỏi son này đi. | Experimente este batom. | 试试这支口红吧。(Shìshi zhè zhī kǒuhóng ba.) |
| c5_05 | Cô ấy (nói) | Hợp với bạn lắm! | Combina muito com você! | 很适合你!(Hěn shìhé nǐ!) |
| c5_06 | Cô ấy (nói) | Quay lại đây! | Volta aqui! | 快回来!(Kuài huílái!) |
| c5_07 | Linh | Mình hết run rồi! | Não estou mais nervosa! | 我不紧张了!(Wǒ bù jǐnzhāng le!) |
| c5_08 | Lá thư | Sắp đến đoạn kết rồi em nhỉ? | Estamos quase no fim da história, não é? | 故事快到结局了吧?(Gùshi kuài dào jiéjú le ba?) |
| c5_09 | Linh | Đi chọn son với mình nhé? | Vamos escolher um batom? | 陪我去选口红,好吗?(Péi wǒ qù xuǎn kǒuhóng, hǎo ma?) |
| c5_10 | Cô ấy (nói) | Đôi lớn đẹp hơn. | O par maior é mais bonito. | 大的那对更好看。(Dà de nà duì gèng hǎokàn.) |

### Chương 6. Căn phòng có đèn

**Đường đi:** phòng → tiệm đồ gia dụng → phòng.

1. Cô ấy vào phòng, phòng trống và tối. Phải đi mua đèn.
2. Ở tiệm đồ gia dụng, cô ấy gọi tên rồi mua đèn (20 xu), thảm (10 xu), chăn (10 xu) và ổ cho cún (5 xu).
3. Về phòng, cô ấy tự kéo từng món vào chỗ mình thích rồi nói vị trí. Câu nói đổi theo chỗ vừa đặt: cạnh giường, cạnh bàn, cạnh tủ, dưới bàn hay giữa phòng. Đặt đèn xong thì bật đèn. Có ổ mới là cún chui vào nằm ngay.
4. Cún chui sau tủ lấy bánh rồi kẹt mông. Cô ấy đẩy tủ ba lần, cún mới thoát.
5. Một tấm ảnh cũ rơi ra: có người bế một cục bông vàng nhỏ xíu, mặt người đó bị phai.
6. Lật mặt sau, nét chữ giống hệt những lá thư. Tấm ảnh được treo ở đầu giường. Từ đó cô ấy dời, cất hoặc lấy đồ trong phòng lúc nào cũng được.

**Khoảnh khắc chính:** bật đèn, căn phòng lên màu lần đầu.\
**Bóng người gửi thư:** chính là người trong ảnh.

| Mã | Ai nói | Việt | Bồ (Brazil) | Trung |
| --- | --- | --- | --- | --- |
| c6_01 | Cô ấy (nói) | Cháu muốn mua một cái đèn. | Quero comprar uma luminária. | 我想买一盏灯。(Wǒ xiǎng mǎi yì zhǎn dēng.) |
| c6_02 | Cô ấy (nói) | Cái đèn ở cạnh giường. | A luminária fica ao lado da cama. | 灯在床旁边。(Dēng zài chuáng pángbiān.) |
| c6_03 | Cô ấy (nói) | Tấm thảm ở dưới bàn. | O tapete fica embaixo da mesa. | 地毯在桌子下面。(Dìtǎn zài zhuōzi xiàmiàn.) |
| c6_04 | Cô ấy | Cún bị kẹt rồi! | O cachorro ficou preso! | 小狗卡住了!(Xiǎo gǒu kǎ zhù le!) |
| c6_05 | Cô ấy | Sau tủ có một tấm ảnh. | Tem uma foto atrás do armário. | 柜子后面有一张照片。(Guìzi hòumiàn yǒu yì zhāng zhàopiàn.) |
| c6_06 | Cô ấy | Người này quen quá... | Esta pessoa me parece familiar... | 这个人好眼熟……(Zhège rén hǎo yǎnshú...) |
| c6_07 | Lá thư | Cảm ơn vì đã chăm nó. | Obrigada por cuidar dele. | 谢谢你照顾它。(Xièxie nǐ zhàogù tā.) |
| c6_08 | Cô ấy | Phòng tối quá. Phải mua đèn thôi. | O quarto está muito escuro. Preciso de uma luminária. | 房间太暗了,得买一盏灯。(Fángjiān tài àn le, děi mǎi yì zhǎn dēng.) |
| c6_09 | Người bán | Chào cháu! Cháu tìm gì nào? | Olá! O que você procura? | 你好!想买什么?(Nǐ hǎo! Xiǎng mǎi shénme?) |
| c6_10 | Cô ấy (nói) | Cái chăn này bao nhiêu tiền ạ? | Quanto custa este cobertor? | 这条被子多少钱?(Zhè tiáo bèizi duōshao qián?) |
| c6_11 | Cô ấy (nói) | Cái này là cho cún của cháu. | Isto é para o meu cachorro. | 这是给我的小狗的。(Zhè shì gěi wǒ de xiǎo gǒu de.) |
| c6_12 | Cô ấy (nói) | Cái đèn ở cạnh bàn. | A luminária fica ao lado da mesa. | 灯在桌子旁边。(Dēng zài zhuōzi pángbiān.) |
| c6_13 | Cô ấy (nói) | Cái đèn ở cạnh tủ. | A luminária fica ao lado do armário. | 灯在柜子旁边。(Dēng zài guìzi pángbiān.) |
| c6_14 | Cô ấy (nói) | Cái đèn ở giữa phòng. | A luminária fica no meio do quarto. | 灯在房间中间。(Dēng zài fángjiān zhōngjiān.) |
| c6_15 | Cô ấy (nói) | Tấm thảm ở cạnh giường. | O tapete fica ao lado da cama. | 地毯在床旁边。(Dìtǎn zài chuáng pángbiān.) |
| c6_16 | Cô ấy (nói) | Tấm thảm ở giữa phòng. | O tapete fica no meio do quarto. | 地毯在房间中间。(Dìtǎn zài fángjiān zhōngjiān.) |
| c6_17 | Cô ấy (nói) | Cái chăn ở trên giường. | O cobertor fica em cima da cama. | 被子在床上。(Bèizi zài chuáng shàng.) |
| c6_18 | Cô ấy (nói) | Đây là ổ của cún. | Esta é a caminha do cachorro. | 这是小狗的窝。(Zhè shì xiǎo gǒu de wō.) |
| c6_19 | Người bán | Dễ thương quá! Năm xu thôi. | Que fofo! São só cinco moedas. | 真可爱!只要五块。(Zhēn kě'ài! Zhǐ yào wǔ kuài.) |

### Chương 7. Đêm mưa

**Đường đi:** phòng → tất cả các khu.

1. Sấm nổ, cún hoảng sợ chạy mất. Trên sàn chỉ còn chiếc nơ.
2. Dì Hoa đợi trước cửa, đưa cho cô ấy chiếc ô. Gọi tên: cái ô.
3. Gió thổi tắt hết đèn, các món đồ mờ đi. Mười hai ngọn đèn đứng dọc quảng trường, chợ và công viên. Mỗi ngọn cần một từ đã học để sáng lại. Càng nhiều đèn sáng, phố càng có lại màu.
4. Dọc đường, cô ấy tả cún cho dì Hoa, chú Bo và Linh. Ai nghe xong cũng cầm đèn đi cùng. Đêm mưa nên các tiệm và chợ đều nghỉ.
5. Linh tìm thấy dấu chân nhỏ trước cổng trường, dẫn tới ghế đá trong công viên.

**Khoảnh khắc chính:** nhìn từ trên cao, cả phố là một chuỗi đèn nhỏ nối nhau.\
**Bóng người gửi thư:** lá thư buộc vào một chiếc ô đỏ để sẵn ở ghế đá.

Cún vắng mặt từ lúc bỏ chạy tới chương 8.

Chương này là bài ôn tổng: 12 từ, ưu tiên những từ người chơi hay sai, rồi tới từ của chương 4 đến 6. Càng về sau càng khó: 3 đáp án, 4 đáp án, rồi chỉ nghe tiếng.

| Mã | Ai nói | Việt | Bồ (Brazil) | Trung |
| --- | --- | --- | --- | --- |
| c7_01 | Cô ấy | Cún ơi, bạn ở đâu? | Cachorrinho, cadê você? | 小狗,你在哪儿?(Xiǎo gǒu, nǐ zài nǎr?) |
| c7_02 | Cô ấy (nói) | Mọi người có thấy cún của cháu không? | Vocês viram o meu cachorro? | 你们看见我的狗了吗?(Nǐmen kànjiàn wǒ de gǒu le ma?) |
| c7_03 | Cô ấy (nói) | Nó màu vàng, mập và tai dài. | Ele é caramelo, gordinho e tem orelhas compridas. | 它是黄色的,胖乎乎的,耳朵很长。(Tā shì huángsè de, pànghūhū de, ěrduo hěn cháng.) |
| c7_04 | Chú Bo | Chưa thấy. Cả phố sẽ cùng đi tìm! | Não. A rua toda vai procurar! | 没看见。整条街一起找!(Méi kànjiàn. Zhěng tiáo jiē yìqǐ zhǎo!) |
| c7_05 | Dì Hoa | Cầm ô đi, trời đang mưa. | Leve o guarda-chuva, está chovendo. | 带上雨伞,在下雨呢。(Dài shàng yǔsǎn, zài xià yǔ ne.) |
| c7_06 | Linh | Mình thấy dấu chân! | Vi umas pegadas! | 我看见脚印了!(Wǒ kànjiàn jiǎoyìn le!) |
| c7_07 | Lá thư | Đừng sợ. Cún đang an toàn. | Não tenha medo. Ele está seguro. | 别怕,它很安全。(Bié pà, tā hěn ānquán.) |
| c7_08 | Dì Hoa | Cún của cháu trông thế nào? | Como é o seu cachorro? | 你的狗长什么样?(Nǐ de gǒu zhǎng shénme yàng?) |
| c7_09 | Dì Hoa | Dì đi tìm cùng cháu! | Eu vou procurar com você! | 我跟你一起去找!(Wǒ gēn nǐ yìqǐ qù zhǎo!) |
| c7_10 | Cô ấy (nói) | Nó sợ sấm lắm. | Ele tem muito medo de trovão. | 它很怕打雷。(Tā hěn pà dǎléi.) |
| c7_11 | Linh | Mình cũng đi tìm! | Eu também vou procurar! | 我也去找!(Wǒ yě qù zhǎo!) |
| c7_12 | Chú Bo | Nó to cỡ nào? | De que tamanho ele é? | 它有多大?(Tā yǒu duō dà?) |
| c7_13 | Cô ấy (nói) | Nó nhỏ, nhưng rất mập. | Ele é pequeno, mas bem gordinho. | 它很小,但是很胖。(Tā hěn xiǎo, dànshì hěn pàng.) |

### Chương 8. Tên của cún

**Đường đi:** công viên → cả phố → cửa phòng.

1. Mưa tạnh, trời hửng sáng. Cô ấy theo dấu chân trên cỏ ướt, người quen hai bên giơ đèn soi.
2. Dưới gốc cây có người ngồi quay lưng, trong lòng là một cục bông vàng ướt nhẹp, quấn trong chiếc khăn len đỏ.
3. Cô ấy gọi “Lại đây!”, lần này không có gợi ý. Cún chạy tới, lăn một vòng.
4. Người đó đứng dậy, từ từ quay lại, giống hệt người trong ảnh, tay ôm chiếc khăn len. Đây là lần đầu thấy mặt chị.
5. Cô ấy gõ tên cún. Chữ hiện lên thẻ, lông cún vàng óng.
6. Màu lan từ cún ra bãi cỏ, quảng trường rồi cả phố.
7. Hai người và cún đi bộ về qua những nơi đã tô màu. Lá thư cuối nằm trước cửa.
8. Mọi người đứng quây trước cửa. Camera lùi dần cho tới khi thấy cả phố.

**Khoảnh khắc chính:** bản đồ thu nhỏ dần, cả phố đủ màu.

| Mã | Ai nói | Việt | Bồ (Brazil) | Trung |
| --- | --- | --- | --- | --- |
| c8_01 | Cô ấy (nói) | Lại đây! | Vem cá! | 过来!(Guòlái!) |
| c8_02 | Cô ấy | Thì ra là chị. | Então era você. | 原来是你。(Yuánlái shì nǐ.) |
| c8_03 | Người gửi thư | Chị nhờ nó đến ở với em trước. | Pedi que ele viesse ficar com você primeiro. | 我先让它来陪你。(Wǒ xiān ràng tā lái péi nǐ.) |
| c8_04 | Người gửi thư | Em đặt tên cho nó đi. | Dê um nome a ele. | 你给它起个名字吧。(Nǐ gěi tā qǐ ge míngzi ba.) |
| c8_05 | Cô ấy | Từ giờ tên của cún là {cun}. | A partir de agora, seu nome é {cun}. | 从现在起,你的名字叫{cun}。(Cóng xiànzài qǐ, nǐ de míngzi jiào {cun}.) |
| c8_06 | Cô ấy (nói) | Mình về nhà thôi. | Vamos para casa. | 我们回家吧。(Wǒmen huí jiā ba.) |
| c8_07 | Lá thư cuối | Nhà là nơi có người gọi tên mình. | Lar é onde alguém chama a gente pelo nome. | 家,就是有人叫你名字的地方。(Jiā, jiù shì yǒu rén jiào nǐ míngzi de dìfang.) |

**Sau khi hết truyện:** người gửi thư dọn vào phố. Cô ấy vẫn đi dạo, mua sắm, trang trí phòng, chơi với cún và ôn từ mỗi ngày.

## Từ vựng theo khu

Tiếng Bồ luôn học kèm mạo từ (o/a), tiếng Trung học kèm lượng từ, vì đó là phần người Việt hay quên. Đây là 40 từ cho bản đầu.

| Khu | Việt | Bồ (Brazil) | Trung | Lượng từ |
| --- | --- | --- | --- | --- |
| Dạo phố | cái cây | a árvore | 树 (shù) | 棵 (kē) |
| Dạo phố | bông hoa | a flor | 花 (huā) | 朵 (duǒ) |
| Dạo phố | cái ghế dài | o banco | 长椅 (chángyǐ) | 张 (zhāng) |
| Dạo phố | con đường | a rua | 街 (jiē) | 条 (tiáo) |
| Dạo phố | cái ô | o guarda-chuva | 雨伞 (yǔsǎn) | 把 (bǎ) |
| Chó mèo | con chó | o cachorro | 狗 (gǒu) | 只 (zhī) |
| Chó mèo | con mèo | o gato | 猫 (māo) | 只 (zhī) |
| Chó mèo | cái tai | a orelha | 耳朵 (ěrduo) | 只 (zhī) |
| Chó mèo | cái đuôi | o rabo | 尾巴 (wěiba) | 条 (tiáo) |
| Chó mèo | con cá | o peixe | 鱼 (yú) | 条 (tiáo) |
| Quần áo | áo sơ mi | a camisa | 衬衫 (chènshān) | 件 (jiàn) |
| Quần áo | chân váy | a saia | 裙子 (qúnzi) | 条 (tiáo) |
| Quần áo | cái quần | a calça | 裤子 (kùzi) | 条 (tiáo) |
| Quần áo | cái mũ | o chapéu | 帽子 (màozi) | 顶 (dǐng) |
| Giày dép | chiếc giày | o sapato | 鞋 (xié) | 只 (zhī), đôi: 双 (shuāng) |
| Giày dép | giày thể thao | o tênis | 运动鞋 (yùndòngxié) | 双 (shuāng) |
| Giày dép | dép lê | o chinelo | 拖鞋 (tuōxié) | 双 (shuāng) |
| Đồ ăn | món súp | a sopa | 汤 (tāng) | 碗 (wǎn) |
| Đồ ăn | bánh mì | o pão | 面包 (miànbāo) | 个 (gè) |
| Đồ ăn | quả táo | a maçã | 苹果 (píngguǒ) | 个 (gè) |
| Đồ ăn | hành tây | a cebola | 洋葱 (yángcōng) | 个 (gè) |
| Đồ ăn | cà rốt | a cenoura | 胡萝卜 (húluóbo) | 根 (gēn) |
| Đồ ăn | muối | o sal | 盐 (yán) | 勺 (sháo) |
| Trường học | quyển sách | o livro | 书 (shū) | 本 (běn) |
| Trường học | bút chì | o lápis | 铅笔 (qiānbǐ) | 支 (zhī) |
| Trường học | cái đồng hồ | o relógio | 钟 (zhōng) | 个 (gè) |
| Trường học | cặp sách | a mochila | 书包 (shūbāo) | 个 (gè) |
| Trường học | cái bàn | a mesa | 桌子 (zhuōzi) | 张 (zhāng) |
| Trường học | cửa sổ | a janela | 窗户 (chuānghu) | 扇 (shàn) |
| Mỹ phẩm | thỏi son | o batom | 口红 (kǒuhóng) | 支 (zhī) |
| Mỹ phẩm | nước hoa | o perfume | 香水 (xiāngshuǐ) | 瓶 (píng) |
| Mỹ phẩm | cái gương | o espelho | 镜子 (jìngzi) | 面 (miàn) |
| Trang sức | bông tai | o brinco | 耳环 (ěrhuán) | 对 (duì) |
| Trang sức | dây chuyền | o colar | 项链 (xiàngliàn) | 条 (tiáo) |
| Trang sức | nhẫn | o anel | 戒指 (jièzhi) | 枚 (méi) |
| Gia dụng | cái đèn | a luminária | 灯 (dēng) | 盏 (zhǎn) |
| Gia dụng | cái giường | a cama | 床 (chuáng) | 张 (zhāng) |
| Gia dụng | cái tủ | o armário | 柜子 (guìzi) | 个 (gè) |
| Gia dụng | tấm thảm | o tapete | 地毯 (dìtǎn) | 块 (kuài) |
| Gia dụng | cái gối | o travesseiro | 枕头 (zhěntou) | 个 (gè) |
| Gia dụng | cái chăn | o cobertor | 毯子 (tǎnzi) | 条 (tiáo) |

Nên nhờ người rành tiếng Bồ và tiếng Trung đọc lại toàn bộ thoại và từ vựng trước khi thu âm.

## Cần chốt

- [x] Món đồ quen của người gửi thư: chiếc khăn len.
- [x] Tên cún: cô ấy tự gõ, tên nào cũng được.
- [x] Máy chơi: chủ yếu iPhone 12, thỉnh thoảng laptop.
- [x] Chương 8 xưng chị – em: người gửi thư là chị, cô ấy là em.
- [x] Nội dung lá thư cuối: giữ câu c8_07 "Nhà là nơi có người gọi tên mình." (chốt 30/12/2026).

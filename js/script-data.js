/* ==========================================================================
   Toán 11 GDPT 2018 — Kịch Bản Lời Giảng Giáo Viên (36/36 Slide — Khớp 1-to-1)
   Áp dụng: Explicit Instruction (I Do / We Do / You Do) + Gentle Teaching
   + Presentation Design (Assertion-Evidence: Slide tinh gọn, Lời giảng sâu).
   ========================================================================== */

(function () {
  window.SPEAKER_SCRIPTS = [
    /* ===================== SLIDE 1 · MỞ ĐẦU ===================== */
    {
      id: 1,
      duration: '1,5 phút',
      phase: 'Mở đầu',
      goal: String.raw`Giúp học sinh mất gốc hoàn toàn thấy an tâm, bỏ nỗi sợ Toán 11 và nắm rõ nhịp học "1 ý nhỏ → làm ngay".`,
      say: [
        String.raw`Chào cả lớp! Nếu hôm nay bạn nào đang nghĩ "mình mất gốc Toán 11, sắp thi cuối kì rồi mà đầu rỗng tuếch" thì xin chúc mừng — bộ bài giảng này được viết <strong>dành riêng cho bạn</strong>. Chúng ta không ngồi nghe lý thuyết dài lê thê một mạch rồi quên sạch đâu!`,
        String.raw`Cách học của mình hôm nay siêu nhẹ đầu: cứ <strong>1 slide học đúng 1 ý nhỏ xíu</strong> bằng hình ảnh đời thường, ngay slide kế tiếp mình <strong>làm bài luôn và chấm điểm tại chỗ</strong>. Bạn có thể bấm thẳng 6 chặng ở màn hình để nhảy nhanh, hoặc đi tuần tự từ số 0 cùng thầy/cô nhé.`
      ],
      action: String.raw`Chiếu Slide 1 toàn màn hình. Chỉ tay vào 2 nút chính ("Bắt đầu từ số 0" và "Vào thẳng Thực hành") rồi bấm "Bắt đầu từ số 0" để sang Slide 2.`,
      cfu: String.raw`Trước khi vào bài, cả lớp thả biểu cảm hoặc giơ tay: hiện tại bạn đang tự tin Toán 11 ở mức mấy trên thang 10? (Không có câu trả lời sai — ghi nhận mức hiện tại để cuối buổi so lại!)`,
      answerKey: null
    },

    /* ===================== SLIDE 2 · BẢN ĐỒ ĐỀ THI ===================== */
    {
      id: 2,
      duration: '2 phút',
      phase: 'Mở đầu',
      goal: String.raw`Học sinh hiểu cấu trúc 4 phần của đề thi Cuối HK1 (90 phút) và quy ước nhịp học 3 bước I Do → We Do → You Do.`,
      say: [
        String.raw`Muốn đi thi không hoảng thì phải biết đề thi trông ra sao. Đề Cuối HK1 dài <strong>90 phút</strong> gồm 4 phần rất rõ ràng: Trắc nghiệm 4 đáp án (3 điểm), Đúng/Sai 4 ý ăn điểm lũy tiến (2–4 điểm), Trả lời ngắn điền số (2 điểm) và Tự luận (3 điểm). Tin vui là hơn 70% số điểm nằm ở mức <strong>nhận biết – thông hiểu</strong>!`,
        String.raw`Hôm nay mỗi mảnh kiến thức đều đi đúng 3 nhịp: <strong>I Do</strong> (thầy/cô giảng đúng 1 ý và chỉ sẵn bẫy hay sai), <strong>We Do</strong> (cả lớp bấm mở từng bước làm chung 1 ví dụ), rồi <strong>You Do</strong> (các bạn tự bấm đáp án ngay). Sai cũng chẳng sao — hệ thống giải thích tận tình "vì sao" để sửa ngay tại chỗ. Mình vào Chặng 1 Lượng giác nhé!`
      ],
      action: String.raw`Chỉ lần lượt 4 ô thời gian phân bổ 90 phút. Nhắc học sinh lưu ý phần Đúng/Sai không được đoán bừa vì 1 ý đúng chỉ được 0,1đ nhưng 4/4 ý được trọn 1,0đ.`,
      cfu: String.raw`Hỏi nhanh: Theo quy ước hôm nay, sau mỗi slide màu xanh "I Do · Học 1 ý" thì slide ngay tiếp theo sẽ là gì? (Đáp án kỳ vọng: 1 slide Thực hành "We Do → You Do · Làm ngay"!)`,
      answerKey: null
    },

    /* ===================== SLIDE 3 · BÀI 1.1 (I DO) ===================== */
    {
      id: 3,
      duration: '2,5 phút',
      phase: 'I Do · Giảng trực giác',
      goal: String.raw`Học sinh hết sợ chữ π, hiểu trực giác 180° = π rad, thuộc 1 công thức đổi và công thức độ dài cung l = Rα.`,
      say: [
        String.raw`Nhiều bạn nhìn thấy chữ $\pi$ trong lượng giác là toát mồ hôi! Khoan sợ nhé — radian thực chất chỉ là <strong>một cái thước đo góc khác</strong>, giống như chiều dài có cm và inch vậy. Bạn cứ tưởng tượng mặt đồng hồ: kim quay <strong>nửa vòng tròn ($180^\circ$)</strong> thì người ta đặt tên gọn là <strong>$\pi$ radian</strong>!`,
        String.raw`Từ đúng 1 mốc $180^\circ = \pi$ đó, mình suy ra mọi góc gốc bằng phép chia tiểu học: chia đôi ra $90^\circ = \frac{\pi}{2}$, chia ba ra $60^\circ = \frac{\pi}{3}$, chia bốn ra $45^\circ = \frac{\pi}{4}$, chia sáu ra $30^\circ = \frac{\pi}{6}$. Còn muốn tính độ dài cung tròn thì lấy bán kính nhân góc: $l = R\alpha$.`,
        String.raw`<strong>Tiêm vắc-xin lỗi sai:</strong> Khi ráp vào $l = R\alpha$, góc $\alpha$ <strong>bắt buộc phải là radian</strong>! Nếu đề cho độ mà bạn nhân thẳng vào $R$ là sai lệch hàng chục lần ngay. Giờ sang Slide 4 làm nóng tay luôn!`
      ],
      action: String.raw`Vẽ nhanh nửa vòng tròn trên bảng ghi 180° = π. Chỉ vào bảng quy đổi 5 góc gốc rồi nhấn mạnh khung vàng cảnh báo đơn vị rad của l = Rα.`,
      cfu: String.raw`Hỏi nhanh 15 giây: Nửa vòng là $\pi$, vậy một phần tư vòng ($90^\circ$) bằng mấy $\pi$? Còn $30^\circ$ là $180^\circ$ chia mấy? (Đáp án: $\frac{\pi}{2}$ và chia 6 nên là $\frac{\pi}{6}$.)`,
      answerKey: null
    },

    /* ===================== SLIDE 4 · THỰC HÀNH 1.1 ===================== */
    {
      id: 4,
      duration: '3–4 phút',
      phase: 'We Do → You Do · Thực hành',
      goal: String.raw`Học sinh tự đổi được góc độ sang radian và tính được độ dài cung tròn l = Rα không sai đơn vị.`,
      say: [
        String.raw`<strong>We Do (Làm chung):</strong> Mình cùng đổi $120^\circ$ sang radian nhé. Thầy/cô nghĩ thế này: muốn đổi độ sang rad, ta cứ lấy số độ nhân $\frac{\pi}{180}$. Viết ra $120\cdot\frac{\pi}{180}$, chia cả tử và mẫu cho $60$ là ra ngay $\frac{2\pi}{3}$ rad. Rất êm đúng không?`,
        String.raw`<strong>You Do (Các bạn tự làm):</strong> Bây giờ cả lớp có 60 giây tự bấm <strong>Câu 1</strong> (đổi $60^\circ$) và điền số <strong>Câu 2</strong> (tính độ dài cung $l$ với $R=10, \alpha=1{,}5$ rad). Để ý ở Câu 2 góc đã là rad sẵn rồi nên cứ mạnh dạn nhân thẳng nhé!`
      ],
      action: String.raw`Bấm lần lượt "Xem bước 1/2" rồi "Xem bước 2/2" ở hộp We Do. Cho lớp 60 giây tự làm trên điện thoại/vở, đi vòng xem 3–4 học sinh nhập câu điền số rồi bấm đáp án chốt trên màn chiếu.`,
      cfu: String.raw`Nếu Câu 2 đề sửa thành $\alpha = 60^\circ$ thay vì $1{,}5$ rad, ta có được lấy $10 \times 60 = 600$ không? (Đáp án: KHÔNG! Phải đổi $60^\circ = \frac{\pi}{3}$ rad trước rồi mới nhân $10$.)`,
      answerKey: [
        { label: 'Bước 0 · Khóa CT (rec-1-1)', answer: String.raw`<strong>B</strong> ($\dfrac{\pi}{180}$)`, watch: String.raw`HS hay đảo ngược thành $180/\pi$ (đó là đổi rad → độ!).` },
        { label: 'We Do (120° → rad)', answer: String.raw`$\dfrac{2\pi}{3}$ rad`, watch: String.raw`Rút gọn 120/180 bằng cách chia cả tử và mẫu cho 60.` },
        { label: 'You Do 1 (q-1-1)', answer: String.raw`<strong>A</strong> ($\dfrac{\pi}{3}$ rad)`, watch: String.raw`HS hay nhầm 60° với π/6 (nhìn số 6 ở 60°!). Nhắc: 180 ÷ 60 = 3 ⇒ mẫu là 3.` },
        { label: 'You Do 2 (sa-1-1)', answer: String.raw`<strong>15</strong> (cm)`, watch: String.raw`Góc đã cho sẵn 1,5 rad nên $l = 10 \times 1{,}5 = 15$; không nhân thêm π.` }
      ]
    },

    /* ===================== SLIDE 5 · BÀI 1.2 (I DO) ===================== */
    {
      id: 5,
      duration: '3,5 phút',
      phase: 'I Do · Giảng trực giác',
      goal: String.raw`Học sinh hiểu bản chất hình học VÌ SAO cos nằm ngang, sin thẳng đứng, tan ở tiếp tuyến x=1, cot ở tiếp tuyến y=1, và thuộc hệ thức sin²α + cos²α = 1.`,
      say: [
        String.raw`Thay vì ép cả lớp học vẹt "ngang là cos, đứng là sin", hôm nay mình xem tận mắt <strong>VÌ SAO lại thế</strong> trên mô phỏng ngay trên màn hình! Trên đường tròn bán kính <strong>$OM = 1$</strong>, xét tam giác vuông $OMH$ vuông tại $H$: theo tỉ số lượng giác lớp 9, $\cos\alpha = \dfrac{\text{Kề}}{\text{Huyền}} = \dfrac{OH}{1} = OH$ — đó là lí do <strong>$\cos$ chính là đoạn nằm NGANG</strong>! Tương tự, $\sin\alpha = \dfrac{\text{Đối}}{\text{Huyền}} = \dfrac{MH}{1} = MH$ — nên <strong>$\sin$ chính là chiều cao thẳng ĐỨNG</strong>!`,
        String.raw`Còn $\tan$ và $\cot$ ở đâu? Bấm nút <strong>tan (x=1)</strong> nhé: dựng tiếp tuyến đứng tại $A(1;0)$, xét tam giác vuông $OAT$ có cạnh kề $OA = 1 \Rightarrow \tan\alpha = \dfrac{AT}{1} = AT$! Bấm tiếp <strong>cot (y=1)</strong>: tiếp tuyến ngang tại $B(0;1)$ cho $\cot\alpha = \dfrac{BS}{1} = BS$!`,
        String.raw`<strong>Tiêm vắc-xin 2 điểm mù:</strong> Thử bấm góc <strong>90°</strong>: tia $OM$ dựng đứng <strong>song song với trục tan ($x=1$)</strong> không bao giờ cắt được → nên $\tan 90^\circ$ <strong>không xác định</strong>! Và bấm góc <strong>135°</strong> (góc phần tư II): điểm $M$ nằm bên trái nên $\cos < 0$, phía trên nên $\sin > 0$. Giờ sang Slide 6 thực hành ngay!`
      ],
      action: String.raw`Bấm lần lượt 4 nút Focus trên mô phỏng Slide 5: "cos (ngang)" → "sin (đứng)" → "tan (x=1)" → "cot (y=1)" để lớp thấy từng tam giác vuông sáng lên. Sau đó bấm nút góc "90°" cho lớp thấy dòng cảnh báo OM ∥ trục tan, rồi bấm "135°" và bấm "▶ Quay" 1 vòng nhẹ.`,
      cfu: String.raw`Hỏi nhanh cả lớp sau khi xem mô phỏng: Tại góc $0^\circ$ và $180^\circ$, tia $OM$ nằm ngang song song với tiếp tuyến nào — vì thế hàm nào bị "không xác định"? (Đáp án: Song song tiếp tuyến ngang $y = 1$ ⇒ $\cot 0^\circ$ và $\cot 180^\circ$ không xác định!)`,
      answerKey: null
    },

    /* ===================== SLIDE 6 · THỰC HÀNH 1.2 ===================== */
    {
      id: 6,
      duration: '3–4 phút',
      phase: 'We Do → You Do · Thực hành',
      goal: String.raw`Học sinh thành thạo quy trình 2 bước: tính bình phương từ sin² + cos² = 1 rồi chọn đúng dấu theo góc phần tư.`,
      say: [
        String.raw`<strong>We Do:</strong> Cho $\cos\alpha = \frac{3}{5}$ và góc $\alpha \in (0; \frac{\pi}{2})$. Bước 1, ta thay vào hệ thức gốc: $\sin^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$. Bước 2 — bước quyết định ăn điểm: góc từ $0$ đến $\frac{\pi}{2}$ là góc phần tư I, nằm phía trên nên $\sin\alpha > 0$, vậy chọn $+\frac{4}{5}$.`,
        String.raw`<strong>You Do:</strong> Đến lượt các bạn! Làm 2 câu trắc nghiệm ngay bên dưới trong 90 giây. Câu 2 có cài đúng bẫy góc phần tư II ($\frac{\pi}{2} < \alpha < \pi$) — đọc thật kĩ trước khi chọn dấu nhé!`
      ],
      action: String.raw`Mở từng bước We Do. Quan sát học sinh làm Câu 1 & Câu 2; khi chữa Câu 2 hỏi xem ai suýt chọn nhầm đáp án A (+4/5) để cả lớp cùng rút kinh nghiệm vui vẻ.`,
      cfu: String.raw`Nếu bài toán cho $\alpha \in (\pi; \frac{3\pi}{2})$ (góc phần tư III), thì $\sin\alpha$ và $\cos\alpha$ mang dấu gì? (Đáp án: Cả hai đều âm vì nằm bên trái và phía dưới!)`,
      answerKey: [
        { label: 'Bước 0 · Khóa CT (rec-1-2)', answer: String.raw`<strong>C</strong> ($\sin\alpha$)`, watch: String.raw`Nhớ nhanh: $\tan = \sin / \cos$, $\cot = \cos / \sin$.` },
        { label: 'We Do (cos α = 3/5)', answer: String.raw`$\sin\alpha = \dfrac{4}{5}$`, watch: String.raw`Góc phần tư I nên cả sin và cos đều dương.` },
        { label: 'You Do 1 (q-1-2a)', answer: String.raw`<strong>B</strong> ($\cos\alpha < 0$ và $\sin\alpha > 0$)`, watch: String.raw`Nhắc lại "Ngang cos, Đứng sin" cho bạn nào chọn nhầm D.` },
        { label: 'You Do 2 (q-1-2b)', answer: String.raw`<strong>C</strong> ($-\dfrac{4}{5}$)`, watch: String.raw`Bẫy phổ biến nhất: chọn A (+4/5) vì quên xét dấu góc phần tư II!` }
      ]
    },

    /* ===================== SLIDE 7 · BÀI 1.3 (I DO) ===================== */
    {
      id: 7,
      duration: '3 phút',
      phase: 'I Do · Giảng trực giác',
      goal: String.raw`Học sinh thuộc khẩu quyết 4 cung liên kết và 2 công thức nhân đôi hay thi nhất mà không bị choáng ngợp bởi bảng công thức dài.`,
      say: [
        String.raw`Thay vì ép các bạn học thuộc 30 công thức lượng giác một lúc rồi tẩu hỏa nhập ma, thầy/cô lọc đúng <strong>2 vũ khí chiếm 80% đề thi HK1</strong>. Vũ khí 1 là câu vè 8 chữ: <strong>"Cos đối – Sin bù – Phụ chéo – Khác $\pi$ tan, cot"</strong>. Quy tắc đọc câu vè cực dễ: gọi tên hàm nào thì <strong>chỉ mình hàm đó giữ nguyên dấu cộng</strong>, mấy hàm còn lại đổi sang dấu trừ!`,
        String.raw`Vũ khí 2 là công thức <strong>Nhân đôi</strong>: $\sin 2a = 2\sin a\cos a$, và đặc biệt "ngôi sao phòng thi" $\cos 2a = 1 - 2\sin^2 a = 2\cos^2 a - 1$. Đề cho $\sin a$ thì dùng bản có $\sin^2 a$; đề cho $\cos a$ thì dùng bản có $\cos^2 a$ — khỏi phải tính lòng vòng!`,
        String.raw`Còn các nhóm công thức Cộng, Hạ bậc, Tích sang Tổng thầy/cô cất gọn vào ngăn kéo "Tra nhanh khi cần" ở cuối slide để đầu óc mình thật nhẹ. Nhớ vắc-xin: đừng quên số $2$ trong $1 - \mathbf{2}\sin^2 a$ nhé!`
      ],
      action: String.raw`Đọc nhịp nhàng câu khẩu quyết cho cả lớp nhẩm lại 1 lần. Bấm mở thử thẻ "Tra nhanh công thức mở rộng" rồi đóng lại ngay để học sinh biết chỗ tra khi tự học ở nhà.`,
      cfu: String.raw`Hỏi nhanh theo khẩu quyết "Sin bù": vậy $\cos(\pi - \alpha)$ bằng $+\cos\alpha$ hay $-\cos\alpha$? (Đáp án: $-\cos\alpha$, vì "Sin bù" chỉ có mình $\sin$ giữ dấu cộng!)`,
      answerKey: null
    },

    /* ===================== SLIDE 8 · THỰC HÀNH 1.3 ===================== */
    {
      id: 8,
      duration: '3,5 phút',
      phase: 'We Do → You Do · Thực hành',
      goal: String.raw`Học sinh chọn đúng dạng công thức cos 2a theo giả thiết và phản xạ chuẩn 4/4 ý Đúng/Sai cung liên kết.`,
      say: [
        String.raw`<strong>We Do:</strong> Đề cho $\cos a = \frac{1}{2}$, bắt tính $\cos 2a$. Thầy/cô tự hỏi: "Đề cho $\cos$, vậy mình dùng công thức nào cho đỡ phải đi tìm $\sin$?" — chính là $\cos 2a = 2\cos^2 a - 1$! Thay $\frac{1}{2}$ vào bình phương lên thành $\frac{1}{4}$, nhân 2 được $\frac{1}{2}$, trừ 1 ra $-\frac{1}{2}$. Đúng 2 dòng là xong!`,
        String.raw`<strong>You Do:</strong> Bây giờ các bạn làm Câu 1 (đề cho $\sin a = \frac{1}{3}$) và hoàn thành 4 ý Đúng/Sai của Câu 2 rồi bấm "Chấm điểm 4 ý" trong 90 giây. Ai đạt trọn 1,00 điểm câu Đúng/Sai giơ tay thầy/cô khen nhé!`
      ],
      action: String.raw`Mở 2 bước We Do. Chờ lớp làm 90 giây rồi chữa Câu 1 và đọc từng ý a–d của Câu 2 theo đúng khẩu quyết.`,
      cfu: String.raw`Tại sao ở Câu 1 ta không lấy $1 - (\frac{1}{3})^2 = \frac{8}{9}$? (Đáp án: Vì thiếu nhân $2$ trước $\sin^2 a$; công thức đúng là $1 - 2\sin^2 a = 1 - \frac{2}{9} = \frac{7}{9}$!)`,
      answerKey: [
        { label: 'Bước 0 · Khóa CT (rec-1-3)', answer: String.raw`<strong>A</strong> ($2\sin^2 a$)`, watch: String.raw`Rất hay quên hệ số 2 trước $\sin^2 a$!` },
        { label: 'We Do (cos a = 1/2)', answer: String.raw`$\cos 2a = -\dfrac{1}{2}$`, watch: String.raw`Bình phương (1/2)² = 1/4 trước rồi mới nhân 2.` },
        { label: 'You Do 1 (q-1-3)', answer: String.raw`<strong>D</strong> ($\dfrac{7}{9}$)`, watch: String.raw`Bẫy đáp án A (8/9) do quên số 2; đáp án B (-7/9) do đảo ngược thứ tự $2\sin^2 a - 1$.` },
        { label: 'You Do 2 (tf-1-3)', answer: String.raw`<strong>Đ – S – Đ – S</strong>`, watch: String.raw`Ý b sai vì Sin bù giữ dấu +; ý d sai vì Khác π tan, cot giữ dấu +.` }
      ]
    },

    /* ===================== SLIDE 9 · BÀI 1.4 (I DO) ===================== */
    {
      id: 9,
      duration: '3 phút',
      phase: 'I Do · Giảng trực giác',
      goal: String.raw`Học sinh thấy trực tiếp đường tròn quay vẽ ra sóng sin/cos (chu kì 2π), tính được T = 2π/|a| và nắm 2 khuôn nghiệm phương trình cơ bản.`,
      say: [
        String.raw`Cả lớp nhìn lên mô phỏng bên trên: điểm $M$ đang quay đều trên vòng tròn bên trái, còn độ cao của $M$ gióng thẳng sang phải đang <strong>vẽ trực tiếp ra con sóng $y = \sin x$</strong>! Quay hết đúng 1 vòng $360^\circ = 2\pi$ thì sóng hoàn thành trọn 1 nhịp lặp — đó chính là <strong>chu kì $T = 2\pi$</strong>. Nếu trong ngoặc có $ax$, vòng tròn quay nhanh gấp $|a|$ lần nên chu kì rút gọn thành $T = \dfrac{2\pi}{|a|}$.`,
        String.raw`Khi giải phương trình $\sin u = \sin\alpha$, nhớ <strong>sin có 2 họ nghiệm</strong>: $u = \alpha + k2\pi$ và góc bù $u = \pi - \alpha + k2\pi$. Còn <strong>$\cos$ gọn hơn</strong>: $u = \pm\alpha + k2\pi$ (vì cos đối!).`,
        String.raw`<strong>Tiêm vắc-xin 2 bẫy mất sạch điểm:</strong> Thứ nhất, nhìn con sóng không bao giờ vọt khỏi khung $[-1; 1]$ ⇒ thấy $\sin x = 2$ là <strong>vô nghiệm</strong> ngay! Thứ hai, tuyệt đối không viết lẫn độ và radian như $30^\circ + k2\pi$!`
      ],
      action: String.raw`Để mô phỏng chạy vài giây ở chế độ "y = sin x", rồi bấm nút "Cả 2 sóng" để học sinh thấy sóng cos x chính là sóng sin x lệch pha 90°. Có thể bấm "⏸ Dừng" rồi kéo thanh trượt tới 90° (đỉnh +1) và 270° (đáy −1).`,
      cfu: String.raw`Nhìn biên độ trên/dưới của con sóng: nếu đề hỏi phương trình $\sin x = \sqrt{2}$ có bao nhiêu nghiệm, các bạn trả lời ngay trong 3 giây là bao nhiêu? (Đáp án: 0 nghiệm / Vô nghiệm, vì $\sqrt{2} \approx 1{,}41 > 1$!)`,
      answerKey: null
    },

    /* ===================== SLIDE 10 · THỰC HÀNH 1.4 ===================== */
    {
      id: 10,
      duration: '4 phút',
      phase: 'We Do → You Do · Thực hành',
      goal: String.raw`Học sinh giải đúng phương trình lượng giác bậc nhất theo x (biết chia cả k2π), tính đúng chu kì và đếm được nghiệm trên [0; 2π].`,
      say: [
        String.raw`<strong>We Do (3 bước chuẩn):</strong> Giải $\sin(2x - \frac{\pi}{6}) = \frac{1}{2}$. Bước 1: Đổi $\frac{1}{2} = \sin\frac{\pi}{6}$ (dùng radian cho khớp với $\frac{\pi}{6}$!). Bước 2: Viết 2 họ nghiệm $\alpha$ và $\pi - \alpha$. Bước 3 — chỗ hay mất điểm nhất: khi chia hai vế cho $2$ để tìm $x$, <strong>nhớ chia 2 cho cả đuôi $k2\pi$ thành $k\pi$</strong> nhé!`,
        String.raw`<strong>You Do:</strong> Cả lớp tự chốt 2 câu cuối của Chặng 1 trong 90 giây. Ở Câu 2 đếm nghiệm $\cos x = -\frac{1}{2}$ trên $[0; 2\pi]$, các bạn hãy tưởng tượng đường tròn lượng giác — vạch thẳng đứng ở vị trí $-\frac{1}{2}$ bên trái trục tung cắt vòng tròn mấy điểm là ra ngay!`
      ],
      action: String.raw`Bấm từng bước We Do (1 → 2 → 3), dừng ở Bước 3 hỏi lớp "k2π chia 2 ra gì?". Cho lớp làm 2 câu MCQ rồi chốt đáp án chúc mừng hoàn thành Chặng 1!`,
      cfu: String.raw`Ở Câu 1 ($y = \sin(3x - \frac{\pi}{4})$), số $-\frac{\pi}{4}$ có làm thay đổi chu kì $T$ không? (Đáp án: KHÔNG! Nó chỉ dịch sóng sang phải, chu kì chỉ phụ thuộc hệ số $a = 3$ trước $x$.)`,
      answerKey: [
        { label: 'Bước 0 · Khóa CT (rec-1-4)', answer: String.raw`<strong>D</strong> ($2\pi$)`, watch: String.raw`Chu kì $\sin, \cos$ là $2\pi/|a|$; dễ nhầm $\pi/|a|$ của $\tan$!` },
        { label: 'We Do (sin(2x−π/6)=1/2)', answer: String.raw`$x = \dfrac{\pi}{6}+k\pi$ hoặc $x = \dfrac{\pi}{2}+k\pi$`, watch: String.raw`HS hay quên chia đôi $k2\pi$ thành $k\pi$ ở bước cuối.` },
        { label: 'You Do 1 (q-1-4a)', answer: String.raw`<strong>A</strong> ($T = \dfrac{2\pi}{3}$)`, watch: String.raw`HS hay nhầm công thức chu kì của $\tan$ ($\pi/|a|$) nên chọn nhầm B ($\pi/3$).` },
        { label: 'You Do 2 (q-1-4b)', answer: String.raw`<strong>B</strong> ($2$ nghiệm)`, watch: String.raw`2 nghiệm là $x = \frac{2\pi}{3}$ và $x = \frac{4\pi}{3}$ trên một vòng $[0; 2\pi]$.` }
      ]
    },

    /* ===================== SLIDE 11 · BÀI 2.1 (I DO) ===================== */
    {
      id: 11,
      duration: '2 phút',
      phase: 'I Do · Giảng trực giác',
      goal: String.raw`Học sinh hiểu trực giác dãy tăng/giảm qua phép thử hiệu u_{n+1} − u_n và ý niệm dãy bị chặn (có cả sàn lẫn trần).`,
      say: [
        String.raw`Chào mừng sang <strong>Chặng 2: Dãy số, Cấp số cộng & Cấp số nhân</strong>! Chương này siêu gần gũi thực tế và rất dễ lấy điểm. Đầu tiên, dãy số đơn giản là một hàng số xếp thứ tự $u_1, u_2, u_3,\dots$ Muốn biết hàng số đang <strong>leo dốc (tăng)</strong> hay <strong>xuống dốc (giảm)</strong>, chỉ cần lấy số bước sau trừ số bước trước: $u_{n+1} - u_n$. Dương là tăng, âm là giảm!`,
        String.raw`Còn khái niệm <strong>"bị chặn"</strong> nghe có vẻ hàn lâm nhưng siêu dễ hình dung: mọi số hạng đều bị nhốt gọn giữa một cái sàn $m$ và một cái trần $M$ ($m \le u_n \le M$), không chạy lên $+\infty$ cũng không tụt xuống $-\infty$.`,
        String.raw`<strong>Vắc-xin lỗi sai:</strong> Đừng chỉ thay thử $n=1, n=2$ thấy tăng rồi vội kết luận nhé — dãy $u_n = (-1)^n$ nhảy $-1, 1, -1, 1$ lúc tăng lúc giảm đấy! Phải chứng minh đúng với mọi $n \ge 1$.`
      ],
      action: String.raw`Dùng tay minh họa động tác "leo dốc / xuống dốc" và "kẹp giữa sàn m – trần M". Chuyển mượt sang Slide 12.`,
      cfu: String.raw`Nếu một dãy số chỉ có $u_n \ge 1$ với mọi $n$ (có sàn) nhưng chạy mãi lên $+\infty$ (không có trần), ta có gọi nó là "dãy bị chặn" không? (Đáp án: KHÔNG! Chỉ là bị chặn dưới; muốn gọi là bị chặn phải có cả sàn lẫn trần.)`,
      answerKey: null
    },

    /* ===================== SLIDE 12 · THỰC HÀNH 2.1 ===================== */
    {
      id: 12,
      duration: '3 phút',
      phase: 'We Do → You Do · Thực hành',
      goal: String.raw`Học sinh xét được tính tăng/giảm của dãy phân thức và nhận diện đúng dãy giảm, dãy bị chặn.`,
      say: [
        String.raw`<strong>We Do:</strong> Xét dãy $u_n = \frac{2n+1}{n+1}$. Mẹo cực hay cho người mới là <strong>tách phần nguyên</strong>: $2n+1 = 2(n+1) - 1$, nên $u_n = 2 - \frac{1}{n+1}$. Nhìn bằng mắt thường cũng thấy $n$ càng lớn thì $\frac{1}{n+1}$ càng nhỏ, lấy $2$ trừ đi càng ít thì kết quả càng <strong>tăng</strong>! Bước 2 ta tính hiệu $u_{n+1} - u_n > 0$ là chặt chẽ 100%.`,
        String.raw`<strong>You Do:</strong> Cả lớp bấm nhanh 2 câu trắc nghiệm bên dưới trong 60 giây. Mẹo nhỏ cho Câu 1: cứ thử nhẩm vài số đầu $u_1, u_2, u_3$ để loại ngay 3 đáp án sai, rồi kiểm tra lại bằng quy tắc nhé!`
      ],
      action: String.raw`Bấm 2 bước We Do. Chờ lớp làm 60 giây, sau đó chữa nhấn mạnh cách đánh giá $0 < \frac{n}{n+1} < 1$ vì tử dương và nhỏ hơn mẫu.`,
      cfu: String.raw`Với $u_n = \frac{n}{n+1}$, liệu có số $n$ nào làm cho $u_n$ vượt quá $1$ được không? (Đáp án: KHÔNG, vì tử $n$ luôn bé hơn mẫu $n+1$ đúng 1 đơn vị!)`,
      answerKey: [
        { label: 'Bước 0 · Khóa CT (rec-2-1)', answer: String.raw`<strong>A</strong> ($>$ lớn hơn $0$)`, watch: String.raw`Số sau trừ số trước dương ($u_{n+1} - u_n > 0$) mới là dãy tăng.` },
        { label: 'We Do (uₙ=(2n+1)/(n+1))', answer: String.raw`Dãy số <strong>tăng</strong>`, watch: String.raw`Tách thành $2 - \frac{1}{n+1}$ giúp nhìn ra ngay không bị rối phép quy đồng.` },
        { label: 'You Do 1 (q-2-1a)', answer: String.raw`<strong>C</strong> ($u_n = \dfrac{1}{n+1}$)`, watch: String.raw`Mẫu càng to thì phân số càng nhỏ: $1/2 > 1/3 > 1/4 > \dots$` },
        { label: 'You Do 2 (q-2-1b)', answer: String.raw`<strong>D</strong> (Bị chặn, $0 < u_n < 1$)`, watch: String.raw`HS hay quên chặn dưới bởi 0 vì tưởng chỉ cần nhìn $< 1$.` }
      ]
    },

    /* ===================== SLIDE 13 · BÀI 2.2 (I DO) ===================== */
    {
      id: 13,
      duration: '2,5 phút',
      phase: 'I Do · Giảng trực giác',
      goal: String.raw`Học sinh hiểu Cấp số cộng như bậc cầu thang cộng đều +d và nhớ chính xác 2 công thức u_n và S_n.`,
      say: [
        String.raw`Cấp số cộng nghe tên tưởng phức tạp nhưng thực ra y hệt <strong>một chiếc cầu thang</strong>: cứ bước lên 1 bậc lại cộng thêm đúng một số không đổi $d$ (gọi là công sai). Ví dụ $2, 5, 8, 11$ là mỗi bậc cộng $+3$.`,
        String.raw`Hỏi nhỏ nhé: đứng ở bậc 1 muốn lên bậc 10, bạn phải bước thêm mấy bước? Đúng <strong>9 bước</strong> chứ không phải 10! Đó chính là lí do công thức có $(n-1)$: $u_n = u_1 + (n-1)d$. Còn tổng $n$ số hạng đầu $S_n$ là lấy số cặp $\frac{n}{2}$ nhân với tổng đầu cộng cuối: $S_n = \frac{n[2u_1 + (n-1)d]}{2}$.`,
        String.raw`<strong>Tiêm vắc-xin 2 lỗi kinh điển:</strong> Đừng bao giờ viết $u_{10} = u_1 + 10d$ (lố mất 1 bậc!), và đọc thật kĩ đề hỏi <strong>số hạng thứ $n$ ($u_n$)</strong> hay <strong>tổng $n$ số hạng ($S_n$)</strong> nhé!`
      ],
      action: String.raw`Chỉ rõ hệ số (n − 1) trong cả hai công thức trên màn hình và nhắc thêm tính chất cộng trung bình $u_{k-1}+u_{k+1}=2u_k$.`,
      cfu: String.raw`Một CSC có $u_1 = 4, d = 5$. Hỏi nhanh $u_6$ bằng $u_1$ cộng mấy lần $d$, và ra bao nhiêu? (Đáp án: Cộng $5d$ ⇒ $4 + 5\cdot 5 = 29$.)`,
      answerKey: null
    },

    /* ===================== SLIDE 14 · THỰC HÀNH 2.2 ===================== */
    {
      id: 14,
      duration: '4 phút',
      phase: 'We Do → You Do · Thực hành',
      goal: String.raw`Học sinh biết cách trừ nhanh u_m − u_k = (m−k)d và áp dụng S_n giải bài toán thực tế xếp ghế rạp hát.`,
      say: [
        String.raw`<strong>We Do:</strong> Cho CSC có $u_2 = 5$ và $u_5 = 14$, tìm $d$ và $u_1$. Thay vì lập hệ 2 phương trình dài dòng, thầy/cô dùng trực giác cầu thang: từ bậc 2 lên bậc 5 phải bước đúng $5 - 2 = 3$ bước, mà độ cao tăng $14 - 5 = 9$, suy ra mỗi bước $d = 9 : 3 = 3$! Từ bậc 2 lùi 1 bước về bậc 1 là $u_1 = 5 - 3 = 2$. Siêu gọn đúng không?`,
        String.raw`<strong>You Do:</strong> Các bạn có 2 phút xử gọn 2 bài bên dưới: Câu 1 tính $S_{20}$, và Câu 2 là bài toán thực tế xếp ghế rạp hát rất hay ra trong phần Trả lời ngắn. Nhớ đếm đúng $n - 1 = 11$ ở bài rạp hát nhé!`
      ],
      action: String.raw`Mở 2 bước We Do. Trong lúc học sinh làm Câu 2 (rạp hát), nhắc nhẹ: "Đề hỏi tổng số ghế cả rạp là hỏi $u_{12}$ hay $S_{12}$?" rồi chữa chi tiết.`,
      cfu: String.raw`Ở bài rạp hát Câu 2, nếu đề đổi câu hỏi thành "Hàng ghế cuối cùng (hàng thứ 12) có bao nhiêu ghế?" thì dùng công thức nào và ra mấy? (Đáp án: Dùng $u_{12} = 18 + 11\cdot 3 = 51$ ghế, không dùng $S_{12}$!)`,
      answerKey: [
        { label: 'Bước 0 · Khóa CT (rec-2-2)', answer: String.raw`<strong>B</strong> ($(n - 1)d$)`, watch: String.raw`Bẫy kinh điển: chọn nhầm $nd$ (lố mất 1 bậc cầu thang!).` },
        { label: 'We Do (u₂=5, u₅=14)', answer: String.raw`$d = 3,\ u_1 = 2$`, watch: String.raw`Mẹo $u_5 - u_2 = 3d$ nhanh gấp 3 lần giải hệ phương trình.` },
        { label: 'You Do 1 (q-2-2)', answer: String.raw`<strong>A</strong> ($610$)`, watch: String.raw`Thay nhầm $20d$ thay vì $19d$ sẽ ra 640 (đáp án D)!` },
        { label: 'You Do 2 (sa-2-2)', answer: String.raw`<strong>414</strong> (ghế)`, watch: String.raw`Lỗi hay gặp: tính $u_{12} = 51$ thay vì tổng $S_{12} = 6(36+33) = 414$.` }
      ]
    },

    /* ===================== SLIDE 15 · BÀI 2.3 (I DO) ===================== */
    {
      id: 15,
      duration: '3 phút',
      phase: 'I Do · Giảng trực giác',
      goal: String.raw`Học sinh phân biệt CSN (×q) với CSC (+d), tận mắt thấy quả bóng nảy vô hạn nhưng tổng quãng đường hội tụ về đúng 36 m, và nhớ điều kiện |q| < 1.`,
      say: [
        String.raw`Nếu Cấp số cộng là cộng đều $+d$, thì <strong>Cấp số nhân</strong> là <strong>nhân lặp lại cùng một số $q$</strong> (công bội). Đời thường gặp hoài: một video viral cứ sau mỗi giờ lại nhân đôi lượt xem ($\times 2$), hay gửi tiết kiệm lãi kép sau $n$ năm tiền thành $T_n = A(1+r)^n$.`,
        String.raw`Giờ cả lớp nhìn lên mô phỏng <strong>quả bóng thả từ 12 m</strong>: mỗi lần chạm đất nó nảy lên bằng một nửa độ cao trước ($6\text{ m} \to 3\text{ m} \to 1{,}5\text{ m}\dots$). Hãy liếc bộ đếm quãng đường: $12 \to 24 \to 30 \to 33 \to 34{,}5 \to \dots$ nó <strong>không hề chạy ra vô cực</strong> mà đứng khựng lại hội tụ về đúng <strong>$36\text{ m}$</strong> nhờ công thức $S = \dfrac{u_1}{1 - q}$!`,
        String.raw`<strong>Tiêm vắc-xin 2 bẫy lớn:</strong> Thứ nhất, chỉ được dùng $S = \frac{u_1}{1-q}$ khi $|q| < 1$. Thứ hai, nhìn các vòng cung trên hình: sau cú rơi đầu $12\text{ m}$, mỗi nhịp sau bóng đều <strong>nảy LÊN rồi lại rơi XUỐNG</strong> (có gắn chữ $\times 2$ ngay đỉnh cung)!`
      ],
      action: String.raw`Khi mở Slide 15, bóng tự rơi 1 lượt cho cả lớp xem. Bấm nút "↺ Thả lại" thêm 1 lần nữa và chỉ tay vào bộ đếm quãng đường tăng dần tới 36,0 m cùng nhãn "6m (×2)", "3m (×2)".`,
      cfu: String.raw`Với dãy $1,\ 2,\ 4,\ 8,\dots$ có công bội $q = 2$, ta có áp dụng được công thức $S = \frac{u_1}{1-q}$ không? Vì sao? (Đáp án: KHÔNG, vì $|q| = 2 > 1$, tổng tăng ra $+\infty$!)`,
      answerKey: null
    },

    /* ===================== SLIDE 16 · THỰC HÀNH 2.3 ===================== */
    {
      id: 16,
      duration: '4 phút',
      phase: 'We Do → You Do · Thực hành',
      goal: String.raw`Học sinh tính chuẩn tổng CSN lùi vô hạn, đổi được số thập phân tuần hoàn sang phân số và giải không thiếu ×2 bài toán bóng nảy.`,
      say: [
        String.raw`<strong>We Do:</strong> Đổi $0,(36) = 0{,}363636\dots$ sang phân số. Nhìn tách từng cụm 2 chữ số: $\frac{36}{100} + \frac{36}{100^2} + \dots$ — đây chính là CSN lùi vô hạn có $u_1 = \frac{36}{100}$ và $q = \frac{1}{100}$. Ráp $S = \frac{u_1}{1-q} = \frac{36}{99} = \frac{4}{11}$. Một phát ăn ngay!`,
        String.raw`<strong>You Do:</strong> Cả lớp có 2 phút làm Câu 1 (tổng $1 + \frac{1}{3} + \frac{1}{9} + \dots$) và Câu 2 (bài toán bóng nảy kinh điển). Ở Câu 2 thầy/cô nhắc nhỏ lần nữa: rơi lần đầu $12\text{ m}$ chỉ đi 1 lượt, còn từ cú nảy lên $6\text{ m}$ trở đi mỗi nhịp phải nhân 2 nhé!`
      ],
      action: String.raw`Mở 2 bước We Do. Chờ lớp làm 2 câu rồi hỏi bao nhiêu bạn ra 24 (quên ×2) và bao nhiêu bạn ra 36 — phân tích nhẹ nhàng để cả lớp nhớ đời bài bóng nảy.`,
      cfu: String.raw`Ở bài bóng nảy Câu 2, tại sao số $12$ đầu tiên KHÔNG nhân 2 mà các số $6,\ 3,\ 1{,}5,\dots$ phía sau lại phải nhân 2? (Đáp án: Vì lúc thả từ tay ở độ cao 12 m bóng chỉ rơi xuống 1 lần, còn sau khi chạm đất nó bật lên 6 m rồi lại rơi xuống 6 m!)`,
      answerKey: [
        { label: 'Bước 0 · Khóa CT (rec-2-3)', answer: String.raw`<strong>C</strong> ($1 - q$)`, watch: String.raw`Nhắc HS công thức $S = u_1/(1-q)$ CHỈ dùng khi $|q| < 1$.` },
        { label: 'We Do (đổi 0,(36))', answer: String.raw`$\dfrac{4}{11}$`, watch: String.raw`Rút gọn $\frac{36}{99}$ bằng cách chia tử và mẫu cho 9.` },
        { label: 'You Do 1 (q-2-3)', answer: String.raw`<strong>B</strong> ($\dfrac{3}{2}$)`, watch: String.raw`$u_1 = 1, q = \frac{1}{3} \Rightarrow S = \frac{1}{1 - 1/3} = \frac{3}{2}$; hay nhầm sang $\frac{4}{3}$ do chỉ cộng 2 số đầu.` },
        { label: 'You Do 2 (sa-2-3)', answer: String.raw`<strong>36</strong> (m)`, watch: String.raw`Bẫy lớn: ra 24 (quên nhân 2 các nhịp lên-xuống) hoặc ra 48 (nhân 2 luôn cả cú rơi đầu 12 m!).` }
      ]
    },

    /* ===================== SLIDE 17 · BÀI 3.1 (I DO) ===================== */
    {
      id: 17,
      duration: '2,5 phút',
      phase: 'I Do · Giảng trực giác',
      goal: String.raw`Học sinh hiểu cách tính số trung bình mẫu ghép nhóm qua điểm giữa x_i và biết hiệu chỉnh nhóm rời rạc để tránh sai độ dài h.`,
      say: [
        String.raw`Sang <strong>Chặng 3: Thống kê ghép nhóm</strong> — đây là chương "mỏ vàng điểm" của SGK mới GDPT 2018 vì công thức chỉ cần bấm máy tính cẩn thận là ăn trọn! Khi bảng chỉ ghi "có 15 bạn học từ 60 đến 70 phút", ta không biết từng bạn học bao nhiêu nên chọn ngay <strong>điểm giữa $x_i = 65$</strong> đại diện cho cả nhóm, rồi nhân với số người và chia tổng $n$.`,
        String.raw`<strong>Bẫy kinh điển cần tiêm vắc-xin ngay:</strong> Đôi khi đề cho nhóm rời rạc có khe hở như $[10; 19],\ [20; 29]$. Giữa $19$ và $20$ bị hở 1 đơn vị! Ta phải <strong>nới mỗi đầu thêm $0{,}5$</strong> (trái trừ $0{,}5$, phải cộng $0{,}5$) thành $[9{,}5;\ 19{,}5)$ và $[19{,}5;\ 29{,}5)$. Lúc này độ dài nhóm là $h = 19{,}5 - 9{,}5 = \mathbf{10}$, tuyệt đối không lấy $19 - 10 = 9$ nhé!`
      ],
      action: String.raw`Viết nhanh trên bảng: [10; 19] → [9,5; 19,5) và khoanh tròn hiệu 19,5 − 9,5 = 10.`,
      cfu: String.raw`Nếu đề cho nhóm rời rạc $[21; 30]$, sau khi hiệu chỉnh sẽ thành nửa khoảng nào và độ dài $h$ bằng bao nhiêu? (Đáp án: $[20{,}5;\ 30{,}5)$, độ dài $h = 10$.)`,
      answerKey: null
    },

    /* ===================== SLIDE 18 · THỰC HÀNH 3.1 ===================== */
    {
      id: 18,
      duration: '3,5 phút',
      phase: 'We Do → You Do · Thực hành',
      goal: String.raw`Học sinh bấm máy tính chính xác số trung bình cộng x̄ từ bảng ghép nhóm và xác định đúng độ dài nhóm sau hiệu chỉnh.`,
      say: [
        String.raw`Nhìn bảng thời gian tự học của 40 học sinh trên màn hình — thầy/cô đã điền sẵn hàng điểm giữa $x_i = 45, 55, 65, 75$ để lần đầu làm quen thật trơn tru.`,
        String.raw`<strong>You Do:</strong> Các bạn lấy máy tính bấm liền 1 mạch tử số $6\cdot 45 + 12\cdot 55 + 15\cdot 65 + 7\cdot 75$, chia cho $40$ để chọn Câu 1, rồi điền nhanh độ dài nhóm hiệu chỉnh ở Câu 2 trong 90 giây nhé!`
      ],
      action: String.raw`Đi một vòng kiểm tra học sinh bấm Casio (gợi ý có thể bấm 1 phân số dài hoặc dùng chế độ thống kê 1-Variable + Frequency ON). Chốt nhanh đáp án 2 câu.`,
      cfu: String.raw`Kiểm tra trực giác: kết quả $\bar{x} = 60{,}75$ có hợp lí với bảng số liệu không? Vì sao? (Đáp án: Rất hợp lí vì hai nhóm đông nhất nằm quanh 50–70 phút, trung bình nằm ngay giữa 60,75!)`,
      answerKey: [
        { label: 'Bước 0 · Khóa CT (rec-3-1)', answer: String.raw`<strong>D</strong> ($u_i + u_{i+1}$)`, watch: String.raw`Điểm giữa là trung bình cộng hai đầu mút (không phải hiệu $u_{i+1} - u_i$!).` },
        { label: 'You Do 1 (q-3-1)', answer: String.raw`<strong>C</strong> ($60{,}75$)`, watch: String.raw`Tổng tích $n_i x_i = 2430$; nhớ chia tổng số HS $n = 40$, không chia cho số nhóm $4$!` },
        { label: 'You Do 2 (sa-3-1)', answer: String.raw`<strong>10</strong>`, watch: String.raw`Bẫy phổ biến nhất: lấy $19 - 10 = 9$ vì quên hiệu chỉnh ±0,5.` }
      ]
    },

    /* ===================== SLIDE 19 · BÀI 3.2 (I DO) ===================== */
    {
      id: 19,
      duration: '2,5 phút',
      phase: 'I Do · Giảng trực giác',
      goal: String.raw`Học sinh theo dõi hoạt họa 4 bước dựng cột & đường chéo hiểu ngay vị trí Mốt nằm trong cột cao nhất và thuộc công thức Mo theo Δ₁, Δ₂.`,
      say: [
        String.raw`<strong>Mốt ($M_o$)</strong> trong tiếng Việt cứ hiểu nôm na là "mốt thời trang — nhóm nào <strong>đông người nhất</strong>"! Cả lớp nhìn hoạt họa 4 bước tự dựng trên màn hình: 5 cột tần số mọc lên → chọn ngay <strong>cột cao nhất $n_m$</strong> → nối 2 đường chéo tới 2 cột hàng xóm → gióng thẳng từ giao điểm xuống trục ngang ra đúng vị trí $M_o$!`,
        String.raw`Từ 2 tam giác đồng dạng của 2 đường chéo đó, ta có công thức siêu gọn: $M_o = u_m + \dfrac{\Delta_1}{\Delta_1 + \Delta_2}\cdot h$, trong đó $\Delta_1 = n_m - n_{m-1}$ (hơn cột trái) và $\Delta_2 = n_m - n_{m+1}$ (hơn cột phải).`,
        String.raw`<strong>Vắc-xin kiểm tra 2 giây:</strong> Tính xong luôn liếc xem $M_o$ có nằm lọt trong $[u_m; u_{m+1})$ không — nếu văng ra ngoài là bấm nhầm máy tính ngay! Còn nếu cột cao nhất đứng đầu tiên thì coi cột trái bằng $0$.`
      ],
      action: String.raw`Bấm nút "▶ Xem lại cách dựng Mₒ" 1 lần vừa chỉ vừa thuyết minh theo 4 nhịp: Dựng 5 cột → Chọn cột cao nhất nₘ → Vẽ 2 đường chéo → Thả đường gióng xuống Mₒ.`,
      cfu: String.raw`Nếu cột cao nhất có $n_m = 20$, cột trái là $12$ và cột phải là $15$, hỏi $\Delta_1$ và $\Delta_2$ bằng mấy? (Đáp án: $\Delta_1 = 20 - 12 = 8$, $\Delta_2 = 20 - 15 = 5$.)`,
      answerKey: null
    },

    /* ===================== SLIDE 20 · THỰC HÀNH 3.2 ===================== */
    {
      id: 20,
      duration: '3,5 phút',
      phase: 'We Do → You Do · Thực hành',
      goal: String.raw`Học sinh tự tính đúng Mốt Mo = 6,8 từ bảng điểm 40 học sinh và biết tự kiểm tra đáp số nằm trong nhóm.`,
      say: [
        String.raw`<strong>We Do:</strong> Nhìn bảng điểm 40 HS trên slide: các tần số là $2, 12, 16, 10$. Cột cao nhất là cột nào cả lớp? Chính là $[6; 8)$ với $16$ bạn! Vậy ta nhặt ngay $u_m = 6$, độ dài $h = 8 - 6 = 2$. Độ chênh với hàng xóm trái $\Delta_1 = 16 - 12 = 4$, với hàng xóm phải $\Delta_2 = 16 - 10 = 6$.`,
        String.raw`<strong>You Do:</strong> Toàn bộ nguyên liệu đã bày sẵn trên bàn rồi! Các bạn có 60 giây tự ráp vào công thức tính $M_o$ và nhập số thập phân vào ô kiểm tra bên dưới nhé!`
      ],
      action: String.raw`Bấm mở 2 bước We Do để cả lớp chốt chung $u_m, h, \Delta_1, \Delta_2$. Chờ 60 giây học sinh tự tính và nhập đáp án 6,8.`,
      cfu: String.raw`Trước khi bấm "Kiểm tra", nhìn đáp số bạn tính được: nó có nằm trong khoảng từ 6 đến 8 không, và lệch gần phía 6 hơn hay phía 8 hơn? (Đáp án: $6{,}8 \in [6; 8)$, lệch gần 6 hơn vì cột trái 12 cao hơn cột phải 10!)`,
      answerKey: [
        { label: 'Bước 0 · Khóa CT (rec-3-2)', answer: String.raw`<strong>A</strong> ($\Delta_1 + \Delta_2$)`, watch: String.raw`Mẫu là tổng 2 độ chênh lệch để tỉ số luôn nằm trong $[0; 1]$.` },
        { label: 'We Do (chọn cột & Δ)', answer: String.raw`Nhóm $[6; 8)$, $u_m=6, h=2, \Delta_1=4, \Delta_2=6$`, watch: String.raw`Cột trái = 12, cột phải = 10.` },
        { label: 'You Do (sa-3-2)', answer: String.raw`<strong>6,8</strong> (nhập <code>6,8</code> hoặc <code>6.8</code>)`, watch: String.raw`HS hay quên nhân $h = 2$ (nên ra nhầm 6,4) hoặc đổi ngược tử $\Delta_2$ thay vì $\Delta_1$ (ra 7,2).` }
      ]
    },

    /* ===================== SLIDE 21 · BÀI 3.3 (I DO) ===================== */
    {
      id: 21,
      duration: '2,5 phút',
      phase: 'I Do · Giảng trực giác',
      goal: String.raw`Học sinh hiểu bản chất chia 4 khúc của Q₁, Me = Q₂, Q₃ và thuộc 1 công thức chung duy nhất.`,
      say: [
        String.raw`Tứ phân vị nghe tên dài chứ ý nghĩa siêu dễ thương: xếp 40 bạn trong lớp từ điểm thấp nhất đến cao nhất rồi dùng <strong>3 nhát kéo cắt thành 4 khúc bằng nhau</strong>! Nhát 1 ở mốc 25% ($\frac{n}{4}$) là $Q_1$; nhát 2 ở đúng giữa 50% ($\frac{n}{2}$) là <strong>Trung vị $M_e = Q_2$</strong>; nhát 3 ở mốc 75% ($\frac{3n}{4}$) là $Q_3$.`,
        String.raw`Tin vui lớn nhất cho người mới: cả 3 đại lượng $Q_1, M_e, Q_3$ đều dùng <strong>chung đúng 1 công thức duy nhất</strong>: $Q = u_p + \dfrac{k - C}{n_p}\cdot h$. Chỉ cần nhớ cộng dồn tần số từ trái sang phải để tìm xem mốc $k$ rơi vào nhóm nào!`,
        String.raw`<strong>Tiêm vắc-xin lỗi sai số 1:</strong> Chữ $C$ là tổng tần số các nhóm <strong>đứng TRƯỚC</strong> nhóm chứa $Q$. Nếu lấy nhầm tích lũy của chính nhóm đó thì tử số $k - C$ bị âm ngay — thấy âm là biết mình lấy nhầm $C$ liền!`
      ],
      action: String.raw`Vẽ nhanh 1 đoạn thẳng chia 4 khúc trên bảng gắn nhãn Q₁ (n/4), Me=Q₂ (n/2), Q₃ (3n/4). Gạch chân chữ "TRƯỚC" khi giải thích ký hiệu C.`,
      cfu: String.raw`Với lớp có $n = 40$ học sinh, 3 mốc vị trí $k$ tương ứng với $Q_1, M_e, Q_3$ lần lượt là ba số nào? (Đáp án: $10,\ 20,\ 30$.)`,
      answerKey: null
    },

    /* ===================== SLIDE 22 · THỰC HÀNH 3.3 ===================== */
    {
      id: 22,
      duration: '4 phút',
      phase: 'We Do → You Do · Thực hành',
      goal: String.raw`Học sinh thành thạo cộng dồn tần số để chọn đúng nhóm, xác định đúng C và tính chính xác Me (7,375) và Q₃ (7,5).`,
      say: [
        String.raw`<strong>We Do (Tính $M_e$ lớp 11A):</strong> Tổng $n = 40 \Rightarrow$ mốc giữa $k = 20$. Thầy/cô cộng dồn từ trái qua phải: nhóm đầu mới có $9$ bạn (chưa tới 20), cộng thêm nhóm thứ hai $[6; 8)$ là $9 + 16 = 25 \ge 20$ — dừng ngay tại đây! Nhóm chứa $M_e$ là $[6; 8)$, tổng đứng trước $C = 9$, tần số nhóm $n_p = 16$, $h = 2$. Ráp số ra $6 + \frac{20-9}{16}\cdot 2 = 7{,}375$.`,
        String.raw`<strong>You Do (Tính $Q_3$ lớp 11B):</strong> Tới lượt các bạn! Với bảng lớp 11B gồm 40 HS, tính mốc $\frac{3n}{4} = 30$, cộng dồn từ trái sang phải rồi tính $Q_3$ và nhập vào ô chấm điểm trong 90 giây nhé!`
      ],
      action: String.raw`Mở 2 bước We Do. Khi học sinh làm You Do, viết gợi ý cộng dồn nhỏ lên góc bảng: "4 → 18 → 34" nếu thấy nhiều bạn lúng túng tìm C, rồi chốt đáp án 7,5.`,
      cfu: String.raw`Ở bài You Do lớp 11B, tại sao $C = 18$ chứ không phải $C = 14$ hay $C = 34$? (Đáp án: Vì đứng trước nhóm $[6; 8)$ có 2 nhóm với tổng tần số $4 + 14 = 18$!)`,
      answerKey: [
        { label: 'Bước 0 · Khóa CT (rec-3-3)', answer: String.raw`<strong>B</strong> ($C$ — tổng tần số các nhóm trước)`, watch: String.raw`Không lấy tích lũy của chính nhóm chứa $Q_r$!` },
        { label: 'We Do (Mₑ lớp 11A)', answer: String.raw`$M_e = 7{,}375$`, watch: String.raw`$k = 20$, cộng dồn $9 \to 25 \ge 20 \Rightarrow$ nhóm $[6; 8)$, $C = 9$.` },
        { label: 'You Do (sa-3-3 · Q₃ lớp 11B)', answer: String.raw`<strong>7,5</strong> (nhập <code>7,5</code> hoặc <code>7.5</code>)`, watch: String.raw`Lỗi hay gặp: chỉ lấy $C = 14$ (quên cộng thêm 4 ở nhóm đầu!) hoặc quên nhân $h = 2$.` }
      ]
    },

    /* ===================== SLIDE 23 · BÀI 4.1 (I DO) ===================== */
    {
      id: 23,
      duration: '3 phút',
      phase: 'I Do · Giảng trực giác',
      goal: String.raw`Học sinh hình dung trực quan giao tuyến 2 mặt phẳng, nắm 2 cách tìm giao tuyến và quy trình 3 bước tìm giao điểm đường – mặt.`,
      say: [
        String.raw`Bước vào <strong>Chặng 4: Hình học Không gian</strong> — chương hay khiến người mới lo lắng nhất, nhưng thật ra chỉ cần nhìn đồ vật quanh mình là hiểu ngay! Mở quyển vở ra: 2 trang vở là 2 mặt phẳng, chúng gặp nhau tại <strong>gáy vở</strong> — đó chính là <strong>giao tuyến</strong>!`,
        String.raw`Muốn tìm giao tuyến của 2 mặt phẳng có đúng 2 chiêu: Chiêu 1 tìm <strong>2 điểm chung</strong> rồi nối lại (VD: $S$ và $O$ ra giao tuyến $SO$). Chiêu 2: chỉ thấy <strong>1 điểm chung</strong> $S$, nhưng hai mặt lại chứa hai cạnh song song nhau (như 2 đáy hình thang) ⇒ giao tuyến đi qua $S$ và song song hai cạnh đó!`,
        String.raw`Còn tìm giao điểm $d \cap (P)$ chỉ cần thuộc 3 nhịp: <strong>nhốt $d$ vào mặt phụ $(Q)$ → tìm giao tuyến $\Delta$ của $(Q)$ với $(P)$ → cho $d$ cắt $\Delta$</strong>. Nhớ vắc-xin: 2 đường thẳng chỉ được cắt nhau khi chúng <strong>cùng nằm trong 1 mặt phẳng</strong> nhé!`
      ],
      action: String.raw`Cầm trực tiếp 1 quyển sách/vở mở ra chỉ vào gáy sách. Sau đó chỉ trên SVG chóp S.ABCD: nét đứt là nét bị che khuất, $AC$ và $BD$ cùng nằm ở đáy nên cắt nhau tại $O$.`,
      cfu: String.raw`Trong hình chóp $S.ABCD$, đường thẳng $SA$ và đường thẳng $BC$ nhìn trên bảng phẳng có vẻ vắt qua nhau — chúng có cắt nhau không? (Đáp án: KHÔNG! Chúng chéo nhau vì không cùng nằm trong một mặt phẳng.)`,
      answerKey: null
    },

    /* ===================== SLIDE 24 · THỰC HÀNH 4.1 ===================== */
    {
      id: 24,
      duration: '4 phút',
      phase: 'We Do → You Do · Thực hành',
      goal: String.raw`Học sinh áp dụng được cả 2 cách tìm giao tuyến (2 điểm chung & 1 điểm chung + song song) và phân biệt rõ đường song song vs chéo nhau.`,
      say: [
        String.raw`<strong>We Do:</strong> Tìm giao tuyến $(SAC) \cap (SBD)$. Thầy/cô bày mẹo siêu nhanh cho người mới: chưa cần nhìn hình, cứ liếc tên hai mặt phẳng thấy <strong>chữ $S$ lặp lại</strong> ⇒ $S$ là điểm chung thứ nhất! Còn lại chữ $AC$ và $BD$ cùng nằm trong mặt đáy $(ABCD)$ nên cắt nhau tại $O$ ⇒ giao tuyến là $SO$.`,
        String.raw`<strong>You Do:</strong> Bây giờ các bạn dùng Chiêu 2 để chọn Câu 1 (đáy hình thang $AB \parallel CD$), rồi làm 4 ý Đúng/Sai Câu 2 phân biệt "song song" và "chéo nhau" trong 2 phút. Ý (a) có bẫy cực ngọt — đọc chậm nhé!`
      ],
      action: String.raw`Mở 2 bước We Do. Chờ lớp làm 2 phút rồi chữa: cầm 2 cây bút đặt lệch tầng nhau trong không gian để minh họa cho ý (a) Câu 2 (không có điểm chung nhưng chéo nhau, không song song!).`,
      cfu: String.raw`Muốn kết luận 2 đường thẳng không có điểm chung là song song nhau, ta còn cần thêm điều kiện gì nữa? (Đáp án: Chúng phải <strong>cùng nằm trong một mặt phẳng</strong> / đồng phẳng!)`,
      answerKey: [
        { label: 'Bước 0 · Khóa CT (rec-4-1)', answer: String.raw`<strong>C</strong> (song song với $a$ và $b$)`, watch: String.raw`Áp dụng ngay cho Câu 1 đáy hình thang bên dưới!` },
        { label: 'We Do ((SAC)∩(SBD))', answer: String.raw`Đường thẳng $SO$ ($O = AC \cap BD$)`, watch: String.raw`Luôn ghi rõ "Trong mặt phẳng $(ABCD)$" trước khi cho $AC \cap BD = O$.` },
        { label: 'You Do 1 (q-4-1)', answer: String.raw`<strong>D</strong> ($Sx$ qua $S$ và song song $AB, CD$)`, watch: String.raw`Đáy hình thang có $AB \parallel CD$ nên dùng Cách 2 (1 điểm chung $S$ + 2 đường //).` },
        { label: 'You Do 2 (tf-4-1)', answer: String.raw`<strong>S – Đ – Đ – Đ</strong>`, watch: String.raw`Ý (a) là bẫy kinh điển: thiếu chữ "đồng phẳng" nên có thể chéo nhau!` }
      ]
    },

    /* ===================== SLIDE 25 · BÀI 4.2 (I DO) ===================== */
    {
      id: 25,
      duration: '2,5 phút',
      phase: 'I Do · Giảng trực giác',
      goal: String.raw`Học sinh thuộc lòng khuôn trình bày 3 dòng chuẩn cho d ∥ (P) và điều kiện bắt buộc "2 đường cắt nhau" cho (P) ∥ (Q).`,
      say: [
        String.raw`Đây là slide "ăn trọn điểm câu Tự luận Hình học không gian" trong đề thi! Bạn chỉ cần thuộc đúng <strong>2 khuôn viết</strong>. Khuôn 1 — chứng minh đường $d \parallel (P)$: <strong>bắt buộc viết ĐỦ 3 DÒNG</strong>: dòng 1 $d \not\subset (P)$, dòng 2 $d \parallel a$, dòng 3 $a \subset (P)$. Thiếu dòng đầu tiên là giáo viên chấm trừ ngay $0{,}25$ điểm dù làm đúng hết!`,
        String.raw`Khuôn 2 — chứng minh mặt $(P) \parallel (Q)$: cần tìm trong $(P)$ <strong>HAI ĐƯỜNG CẮT NHAU</strong> cùng song song với $(Q)$. Tại sao phải cắt nhau? Tưởng tượng 2 trang vở mở ra: trên trang 1 vẽ 10 đường song song với gáy vở thì cả 10 đường đều song song trang 2, nhưng 2 trang vở vẫn <strong>cắt nhau ở gáy</strong> chứ đâu có song song!`
      ],
      action: String.raw`Chỉ vào SVG minh họa $MN \parallel (SBC)$ rồi đếm to trên đầu ngón tay "1 – không nằm trong, 2 – song song, 3 – nằm trong". Dùng 2 trang vở minh họa phản ví dụ 2 đường song song không tạo ra 2 mặt song song.`,
      cfu: String.raw`Kiểm tra nhanh 10 giây: Nếu thầy/cô viết "$MN \parallel BC$ mà $BC \subset (SBC)$ suy ra $MN \parallel (SBC)$", thầy/cô vừa đánh rơi $0{,}25$ điểm ở dòng nào? (Đáp án: Thiếu dòng $MN \not\subset (SBC)$!)`,
      answerKey: null
    },

    /* ===================== SLIDE 26 · THỰC HÀNH 4.2 ===================== */
    {
      id: 26,
      duration: '4,5 phút',
      phase: 'We Do → You Do · Thực hành',
      goal: String.raw`Học sinh tránh sạch bẫy lý thuyết HHKG trong câu Đúng/Sai 4 ý và trình bày chuẩn 3 bước chứng minh (OMN) ∥ (SBC).`,
      say: [
        String.raw`<strong>You Do 1 (Trị bẫy):</strong> Cả lớp dành 60 giây bấm câu Đúng/Sai 4 ý chuẩn Bộ GD trước — toàn bộ các bẫy vừa tiêm vắc-xin ở Slide 25 đều có mặt trong 4 ý này đấy!`,
        String.raw`<strong>We Do → You Do 2 (Tự luận):</strong> Giờ mình cùng ghép 2 khuôn vàng để chứng minh $(OMN) \parallel (SBC)$. Nếu chưa nghĩ ra hướng đi, hãy bấm nút <strong>"Gợi ý nhanh"</strong> trước — trong tam giác thấy trung điểm $M, N, O$ là nghĩ ngay tới <strong>đường trung bình</strong>! Ta chứng minh $MN \parallel (SBC)$ (đủ 3 dòng), rồi $OM \parallel (SBC)$ (đủ 3 dòng), chốt $MN \cap OM = M$ là ăn trọn 1,5 điểm tự luận!`
      ],
      action: String.raw`Cho lớp làm Câu 1 Đúng/Sai rồi chữa ngay. Sang bài Tự luận: bấm "Gợi ý nhanh", cho học sinh 1 phút phác nháp trên vở, rồi bấm mở lần lượt Bước 1 → Bước 2 → Bước 3 để lớp tự dò lỗi thiếu dòng.`,
      cfu: String.raw`Trong bài tự luận vừa làm, ngoài cặp $(MN, OM)$, liệu mình có thể thay $OM$ bằng đường $ON$ được không? (Đáp án: ĐƯỢC! Vì $ON$ là đường trung bình $\triangle SBD \Rightarrow ON \parallel SB \subset (SBC)$ và $ON \cap MN = N$!)`,
      answerKey: [
        { label: 'Bước 0 · Khóa CT (rec-4-2)', answer: String.raw`<strong>D</strong> ($d \not\subset (P)$)`, watch: String.raw`Khóa ngay dòng hay bị trừ 0,25đ trước khi làm Đúng/Sai & Tự luận!` },
        { label: 'You Do 1 (tf-4-2)', answer: String.raw`<strong>S – Đ – S – Đ</strong>`, watch: String.raw`Ý (a) thiếu $d \not\subset (P)$; ý (c) sai vì 2 đường phải CẮT NHAU chứ không phải song song!` },
        { label: 'Tự luận (essay-4-2)', answer: String.raw`3 bước: $MN \parallel (SBC)$, $OM \parallel (SBC)$, $MN \cap OM = M \Rightarrow (OMN) \parallel (SBC)$`, watch: String.raw`Kiểm tra vở HS xem có đủ dòng $\not\subset (SBC)$ ở cả Bước 1 & Bước 2 không.` }
      ]
    },

    /* ===================== SLIDE 27 · BÀI 4.3 (I DO) ===================== */
    {
      id: 27,
      duration: '2,5 phút',
      phase: 'I Do · Giảng trực giác',
      goal: String.raw`Học sinh nhớ công thức Định lí Thales trong không gian, đặc điểm hình lăng trụ và bảng bảo toàn của phép chiếu song song.`,
      say: [
        String.raw`Khép lại Chặng 4 bằng 3 ý cực gọn và siêu hay ra trắc nghiệm. Ý 1 — <strong>Định lí Thales không gian</strong>: giống hệt Thales lớp 8 nhưng nâng lên 3 tầng mặt phẳng song song $(P) \parallel (Q) \parallel (R)$, cắt 2 đường thẳng thành các đoạn tỉ lệ $\dfrac{AB}{BC} = \dfrac{A'B'}{B'C'}$.`,
        String.raw`Ý 2 — <strong>Hình lăng trụ</strong>: tưởng tượng chiếc hộp đứng hoặc nghiêng có 2 đáy song song bằng hệt nhau, còn mọi mặt bên đều là <strong>hình bình hành</strong>.`,
        String.raw`Ý 3 — <strong>Phép chiếu song song</strong>: cứ nghĩ tới <strong>ánh nắng mặt trời chiếu bóng xuống sân trường</strong>! Bóng có thể dài ra hoặc ngắn đi (không bảo toàn độ dài), góc vuông thành góc nhọn/tù (không bảo toàn góc), hình tròn thành hình elip — nhưng cái bóng luôn <strong>bảo toàn thẳng hàng, song song, trung điểm và tỉ số hai đoạn cùng phương</strong>!`
      ],
      action: String.raw`Chỉ lần lượt SVG 3 mặt phẳng Thales, SVG Lăng trụ và bảng 2 dòng Bảo toàn ✓ vs KHÔNG ✗.`,
      cfu: String.raw`Một hình vuông được chiếu song song xuống mặt sân dưới nắng xiên: hình chiếu của nó có bắt buộc vẫn là hình vuông không? Có thể thành hình gì? (Đáp án: KHÔNG bắt buộc — góc vuông và độ dài bị đổi nên thường thành <strong>hình bình hành</strong>!)`,
      answerKey: null
    },

    /* ===================== SLIDE 28 · THỰC HÀNH 4.3 ===================== */
    {
      id: 28,
      duration: '3,5 phút',
      phase: 'We Do → You Do · Thực hành',
      goal: String.raw`Học sinh lập đúng tỉ số Thales không gian tính được đoạn B'C' = 9 và chọn đúng tính chất bảo toàn của phép chiếu song song.`,
      say: [
        String.raw`<strong>We Do:</strong> Với 3 mặt phẳng song song, biết $\frac{AB}{BC} = \frac{1}{2}$ và $A'B' = 5$. Chỉ việc ghép đúng thứ tự tầng trên chia tầng dưới: $\frac{1}{2} = \frac{5}{B'C'}$, nhân chéo ra ngay $B'C' = 10$. Dễ như toán tiểu học đúng không nào!`,
        String.raw`<strong>You Do:</strong> Cả lớp làm nhanh 2 câu chốt Chặng 4 trong 90 giây: Câu 1 điền số độ dài $B'C'$, Câu 2 chọn tính chất bảo toàn của phép chiếu song song. Xong slide này là mình đã đi được 4/5 chặng đường rồi đấy!`
      ],
      action: String.raw`Mở bước We Do. Chờ 90 giây lớp làm 2 câu rồi chấm nhanh, khen ngợi lớp đã vượt qua chương Hình học Không gian.`,
      cfu: String.raw`Tại sao trung điểm $M$ của đoạn $AB$ qua phép chiếu song song luôn chiếu thành trung điểm $M'$ của $A'B'$? (Đáp án: Vì phép chiếu song song bảo toàn tỉ số hai đoạn thẳng cùng phương: $\frac{AM}{MB} = 1 \Rightarrow \frac{A'M'}{M'B'} = 1$!)`,
      answerKey: [
        { label: 'Bước 0 · Khóa CT (rec-4-3)', answer: String.raw`<strong>A</strong> ($\dfrac{A'B'}{B'C'}$)`, watch: String.raw`Giữ đúng thứ tự tầng mặt phẳng trên/dưới ở cả hai vế.` },
        { label: 'We Do (Thales KG)', answer: String.raw`$B'C' = 10$`, watch: String.raw`Đặt đúng tương ứng tầng $(P)-(Q)$ chia tầng $(Q)-(R)$.` },
        { label: 'You Do 1 (sa-4-3)', answer: String.raw`<strong>9</strong>`, watch: String.raw`$\frac{4}{6} = \frac{6}{B'C'} \Rightarrow B'C' = \frac{36}{4} = 9$; nhắc HS không cộng nhầm $6 + 2 = 8$.` },
        { label: 'You Do 2 (q-4-3)', answer: String.raw`<strong>C</strong> (Tỉ số độ dài hai đoạn thẳng cùng phương)`, watch: String.raw`Nhớ trực giác "bóng nắng": độ dài, góc vuông và hình tròn đều bị biến dạng!` }
      ]
    },

    /* ===================== SLIDE 29 · BÀI 5.1 (I DO) ===================== */
    {
      id: 29,
      duration: '2,5 phút',
      phase: 'I Do · Giảng trực giác',
      goal: String.raw`Học sinh hiểu trực giác chia cho vô cực tiến về 0 và phân loại được 3 chiêu tính giới hạn dãy số.`,
      say: [
        String.raw`Chào mừng đến <strong>Chặng cuối cùng — Chặng 5: Giới hạn & Liên tục</strong>! Nghe chữ $\lim$ tưởng cao siêu, nhưng trực giác chỉ có đúng 1 câu: <strong>lấy 1 cái bánh chia cho 1 tỷ người, mỗi người nhận được gần như bằng $0$</strong>! Vì vậy khi $n$ lớn vô tận, $\frac{1}{n} \to 0$ và $q^n \to 0$ (khi $|q| < 1$).`,
        String.raw`Cả chương giới hạn dãy số chỉ xoay quanh đúng <strong>3 chiêu</strong>: (1) Phân thức đa thức → chia cho $n$ bậc cao nhất (cùng bậc thì nhẩm ngay tỉ số 2 hệ số đầu!); (2) Có lũy thừa $a^n$ → chia cho <strong>cơ số lớn nhất</strong>; (3) Có căn dạng $\infty - \infty$ → nhân lượng liên hợp $(A-B)(A+B) = A^2 - B^2$.`,
        String.raw`<strong>Vắc-xin hay mất điểm:</strong> Thấy $3^{n+1}$ thì tách liền thành $\mathbf{3}\cdot 3^n$ trước khi chia cho $3^n$, đừng làm rơi số $3$ nhé!`
      ],
      action: String.raw`Chỉ rõ 3 bước số 1–2–3 trên màn hình và viết nhanh lên bảng $3^{n+1} = 3\cdot 3^n$ để học sinh quen mắt.`,
      cfu: String.raw`Nhẩm siêu tốc 5 giây không cần bút: $\lim \dfrac{4n^3 + 7n}{5n^3 - 2}$ bằng bao nhiêu? (Đáp án: $\dfrac{4}{5}$, vì bậc tử = bậc mẫu = 3!)`,
      answerKey: null
    },

    /* ===================== SLIDE 30 · THỰC HÀNH 5.1 ===================== */
    {
      id: 30,
      duration: '4 phút',
      phase: 'We Do → You Do · Thực hành',
      goal: String.raw`Học sinh giải đúng giới hạn lũy thừa (tách mũ chuẩn) và giới hạn chứa căn bằng nhân liên hợp.`,
      say: [
        String.raw`<strong>We Do:</strong> Tính $\lim\frac{3n^2 - 1}{2n^2 + 5n}$. Chia cả tử và mẫu cho $n^2$, hai phần đuôi $-\frac{1}{n^2}$ và $\frac{5}{n}$ tự biến về $0$, còn lại gọn gàng $\frac{3}{2}$.`,
        String.raw`<strong>You Do:</strong> Bây giờ các bạn thử sức với Chiêu 2 (Câu 1 — lũy thừa, nhớ tách $3^{n+1} = 3\cdot 3^n$!) và Chiêu 3 (Câu 2 — nhân liên hợp $\sqrt{n^2+6n} - n$) trong 2 phút. Mẹo nhẩm Câu 2: tử sau khi bình phương còn $6n$, dưới mẫu có $\sqrt{n^2} + n = 2n$, lấy $6 : 2$ là ra ngay!`
      ],
      action: String.raw`Mở 2 bước We Do. Khi chữa Câu 2 (sa-5-1), viết nhanh tử số $(n^2+6n) - n^2 = 6n$ và mẫu $\sqrt{n^2+6n}+n$ lên bảng để các bạn mất gốc nhìn rõ từng bước chia cho $n$.`,
      cfu: String.raw`Ở Câu 1 ($\frac{2\cdot 3^n + 1}{3^{n+1} - 2^n}$), tại sao ta chia cho $3^n$ mà không chia cho $2^n$? (Đáp án: Chia cho cơ số lớn nhất $3^n$ để $(\frac{2}{3})^n \to 0$; nếu chia cho $2^n$ thì $(\frac{3}{2})^n \to +\infty$ không tính được!)`,
      answerKey: [
        { label: 'Bước 0 · Khóa CT (rec-5-1)', answer: String.raw`<strong>B</strong> ($|q| < 1$)`, watch: String.raw`Cẩn thận chọn nhầm $q < 1$ vì $q = -2 < 1$ vẫn phân kì!` },
        { label: 'We Do (phân thức bậc 2)', answer: String.raw`$\dfrac{3}{2}$`, watch: String.raw`Cả tử và mẫu cùng bậc 2 ⇒ lấy tỉ số 2 hệ số đầu.` },
        { label: 'You Do 1 (q-5-1)', answer: String.raw`<strong>A</strong> ($\dfrac{2}{3}$)`, watch: String.raw`HS quên tách $3^{n+1} = 3\cdot 3^n$ sẽ chọn nhầm B ($2$)!` },
        { label: 'You Do 2 (sa-5-1)', answer: String.raw`<strong>3</strong>`, watch: String.raw`HS hay quên mẫu sau khi liên hợp có $+n$ nên chia 1 thành ra 6 thay vì $6/2 = 3$.` }
      ]
    },

    /* ===================== SLIDE 31 · BÀI 5.2 (I DO) ===================== */
    {
      id: 31,
      duration: '3 phút',
      phase: 'I Do · Giảng trực giác',
      goal: String.raw`Học sinh hiểu cách khử dạng vô định 0/0, tránh tuyệt đối bẫy √(x²) = −x khi x → −∞ và biết bấm Casio CALC kiểm chứng.`,
      say: [
        String.raw`Chuyển từ dãy số sang <strong>giới hạn hàm số</strong>, các bạn chỉ cần để ý 2 chuyện. Chuyện 1: thay $x_0$ vào mà thấy $\frac{0}{0}$ thì giống như con đường bị thủng 1 lỗ — ta <strong>phân tích nhân tử</strong> hoặc <strong>nhân liên hợp</strong> để rút gọn nhân tử $(x - x_0)$ ("vá lỗ xong"), rồi thay $x_0$ vào là ra kết quả!`,
        String.raw`Chuyện 2 là <strong>bẫy chết người khiến hàng nghìn học sinh mất điểm mỗi năm</strong>: nhìn hai thẻ Đỏ ❌ và Xanh ✅ trên màn hình! Khi $x \to -\infty$ thì $x$ đang là <strong>số âm</strong>, mà căn bậc hai không bao giờ âm, nên $\sqrt{x^2} = |x| = \mathbf{-x}$ (có dấu trừ phía trước!).`,
        String.raw`Và đây là "bảo bối phòng thi": làm xong bất kì bài giới hạn nào, nhập biểu thức vào Casio bấm <code>CALC</code>: nếu $x \to 2$ thì thử <code>2.0001</code>, nếu $x \to -\infty$ thì thử <code>-10^6</code> — biết ngay mình đúng hay sai dấu trong 5 giây!`
      ],
      action: String.raw`Chỉ rõ 2 thẻ Đỏ/Xanh so sánh trực diện. Hướng dẫn cả lớp gõ thử phím CALC trên máy tính cầm tay (nếu đang có máy trên bàn).`,
      cfu: String.raw`Hỏi nhanh 10 giây: Khi $x = -5$, giá trị $\sqrt{x^2}$ bằng $+5$ hay $-5$? Vậy viết theo chữ $x$ thì $+5$ chính là $x$ hay $-x$? (Đáp án: Bằng $+5$, mà $x = -5$ nên $+5 = -(-5) = -x$! Cả lớp "à!" lên ngay!)`,
      answerKey: null
    },

    /* ===================== SLIDE 32 · THỰC HÀNH 5.2 ===================== */
    {
      id: 32,
      duration: '4 phút',
      phase: 'We Do → You Do · Thực hành',
      goal: String.raw`Học sinh thực hành trọn 3 bước khử 0/0 có căn và không sập bẫy dấu ở giới hạn x → −∞.`,
      say: [
        String.raw`<strong>We Do (3 bước khử căn):</strong> Tính $\lim_{x\to 2}\frac{\sqrt{x+2}-2}{x-2}$. Bước 1: Thử thay $x=2$ thấy $\frac{0}{0}$ nên nhân liên hợp tử với $(\sqrt{x+2}+2)$ để tử thành $(x+2)-4 = x-2$. Bước 2: Gạch bỏ nhân tử $(x-2)$ ở cả tử và mẫu. Bước 3: Giờ mới thay $x=2$ vào, ra ngay $\frac{1}{\sqrt{4}+2} = \frac{1}{4}$.`,
        String.raw`<strong>You Do:</strong> Các bạn bấm 2 câu trắc nghiệm bên dưới trong 90 giây. Câu 1 dùng hằng đẳng thức $a^2 - b^2$ siêu nhanh; còn Câu 2 có $x \to -\infty$ kèm $\sqrt{4x^2 + 1}$ — nhớ kiểm tra lại dấu trừ trước khi bấm nhé!`
      ],
      action: String.raw`Bấm mở 3 bước We Do. Sau khi lớp làm Câu 2, hỏi: "Có bạn nào bấm Casio CALC -10^6 để thử lại dấu trừ chưa?" rồi chốt đáp án.`,
      cfu: String.raw`Ở Câu 2, nếu đề đổi $x \to -\infty$ thành $x \to +\infty$ thì đáp án đổi thành số nào? (Đáp án: $+2$, vì khi $x > 0$ thì $\sqrt{4x^2+1} = +x\sqrt{4+\frac{1}{x^2}}$!)`,
      answerKey: [
        { label: 'Bước 0 · Khóa CT (rec-5-2)', answer: String.raw`<strong>C</strong> ($-x$)`, watch: String.raw`Tiêm nhắc lại dấu trừ khi $x \to -\infty$ ngay trước khi bấm Câu 2!` },
        { label: 'We Do (khử căn x→2)', answer: String.raw`$\dfrac{1}{4}$`, watch: String.raw`Rút gọn $(x-2)$ xong nhớ còn số $1$ trên tử (không phải $0$!).` },
        { label: 'You Do 1 (q-5-2a)', answer: String.raw`<strong>B</strong> ($6$)`, watch: String.raw`$x^2 - 9 = (x-3)(x+3) \Rightarrow \lim_{x\to 3}(x+3) = 6$.` },
        { label: 'You Do 2 (q-5-2b)', answer: String.raw`<strong>D</strong> ($-2$)`, watch: String.raw`Bẫy đáp án A (+2) khi quên đặt dấu trừ cho $\sqrt{x^2} = -x$ lúc $x \to -\infty$!` }
      ]
    },

    /* ===================== SLIDE 33 · BÀI 5.3 (I DO) ===================== */
    {
      id: 33,
      duration: '3 phút',
      phase: 'I Do · Giảng trực giác',
      goal: String.raw`Học sinh trực tiếp kéo điểm trên đồ thị phân biệt Hàm liên tục (lấp khít lỗ) vs Gián đoạn (lệch điểm) và nắm 2 điều kiện Định lí GTTG.`,
      say: [
        String.raw`Đây là mảnh lý thuyết <strong>cuối cùng</strong> của cả Học kỳ 1 rồi đấy cả lớp! Nhìn lên mô phỏng đồ thị $y = x + 2$ tại $x_0 = 2$: khi ta bấm <strong>"▶ Chạy x → 2"</strong>, điểm chấm chạy từ cả bên trái lẫn bên phải đều tiến sát về độ cao $\lim_{x\to 2} f(x) = 4$. Ở chế độ <strong>"Lấp lỗ: f(2) = 4"</strong>, chấm xanh bịt khít lỗ tròn — ta vẽ 1 nét <strong>không nhấc bút</strong> nên hàm <strong>liên tục</strong>!`,
        String.raw`Bây giờ thầy/cô bấm sang nút <strong>"Lệch điểm: f(2) = 2"</strong>: hai bên vẫn tiến về $4$, nhưng điểm thật $f(2)$ lại tụt xuống tận $2$ để lại một lỗ thủng đỏ → phải nhấc bút lên nên hàm <strong>gián đoạn</strong>! Nhìn phát hiểu ngay vì sao điều kiện liên tục là $\lim_{x\to x_0} f(x) = f(x_0)$ đúng không nào?`,
        String.raw`Từ tính liền nét đó sinh ra <strong>Định lí Giá trị trung gian</strong>: đi liền mạch từ bờ âm ($f(a) < 0$) sang bờ dương ($f(b) > 0$) bắt buộc phải cắt cầu $y = 0$ ít nhất 1 lần! Nhớ vắc-xin tự luận: luôn viết đủ 2 ý <strong>(1) liên tục trên $[a; b]$</strong> và <strong>(2) $f(a)\cdot f(b) < 0$</strong> nhé!`
      ],
      action: String.raw`Ở chế độ mặc định "Lấp lỗ: f(2) = 4", bấm "▶ Chạy x → 2" để lớp thấy chấm vàng tiến từ trái và phải vào khớp điểm xanh (2; 4). Sau đó bấm tab "Lệch điểm: f(2) = 2" và kéo nhẹ thanh trượt qua mốc x = 2 để lớp thấy điểm nhảy tụt xuống y = 2!`,
      cfu: String.raw`Nếu $f(0) = 2$ và $f(1) = 5$ (cùng dương), Định lí Giá trị trung gian có đủ kết luận phương trình $f(x) = 0$ có nghiệm trong $(0; 1)$ không? (Đáp án: KHÔNG! Phải trái dấu tức $f(a)\cdot f(b) < 0$ mới chắc chắn cắt trục hoành!)`,
      answerKey: null
    },

    /* ===================== SLIDE 34 · THỰC HÀNH 5.3 ===================== */
    {
      id: 34,
      duration: '4 phút',
      phase: 'We Do → You Do · Thực hành',
      goal: String.raw`Học sinh tự giải được bài toán tìm tham số m để hàm liên tục (m = 3), nắm khuôn tự luận 3 bước và kiểm tra đúng 2 điều kiện Định lí GTTG.`,
      say: [
        String.raw`<strong>You Do 1 (Tìm $m$ liên tục — dạng tủ tự luận!):</strong> Cho các bạn 90 giây tính nhánh dưới $f(1) = 2m - 4$ và giới hạn nhánh trên khi $x \to 1$, cho hai số bằng nhau rồi điền $m$ vào ô chấm điểm nhé!`,
        String.raw`Sau khi chấm xong, thầy/cô sẽ mở hộp <strong>"3 bước Tự luận chuẩn biểu điểm"</strong> ngay bên dưới để cả lớp chép đúng khuôn trình bày ăn trọn điểm. Cuối cùng bấm nhanh Câu 2 chọn đủ 2 điều kiện của Định lí Giá trị trung gian là mình chính thức hoàn thành toàn bộ 16 bài học từ số 0!`
      ],
      action: String.raw`Chờ 90 giây học sinh điền số m = 3, sau đó bấm mở lần lượt 3 bước hộp Tự luận chuẩn biểu điểm. Tiếp tục cho lớp bấm Câu 2 (30 giây) và chốt đáp án.`,
      cfu: String.raw`Trong bài tự luận tìm $m$, nếu đề cho $f(x) = \frac{x^2-1}{x-1}$ khi $x \ne 1$, tại sao không được thay thẳng $x = 1$ ngay dòng đầu mà phải tách $(x-1)(x+1)$? (Đáp án: Vì thay thẳng ra dạng vô định $\frac{0}{0}$ — phải khử $(x-1)$ trước!)`,
      answerKey: [
        { label: 'Bước 0 · Khóa CT (rec-5-3)', answer: String.raw`<strong>D</strong> ($f(x_0)$)`, watch: String.raw`Áp dụng thẳng công thức này cho bài tìm $m$ ở You Do 1!` },
        { label: 'You Do 1 (sa-5-3 · Tìm m)', answer: String.raw`<strong>3</strong> ($m = 3$)`, watch: String.raw`$\lim_{x\to 1} f(x) = 2$, giải $2m - 4 = 2 \Rightarrow m = 3$; hay nhầm dấu chuyển vế thành $2m = -2 \Rightarrow m = -1$.` },
        { label: 'Tự luận (essay-5-3)', answer: String.raw`B1: $f(1)=2m-4$ · B2: $\lim_{x\to 1} f(x)=2$ · B3: $2m-4=2 \Rightarrow m=3$`, watch: String.raw`Nhắc HS luôn viết câu kết luận "Vậy m = 3 thỏa yêu cầu bài toán".` },
        { label: 'You Do 2 (q-5-3 · GTTG)', answer: String.raw`<strong>A</strong> (liên tục trên $[0;1]$ và $f(0)\cdot f(1) = -1 < 0$)`, watch: String.raw`$f(0) = 1,\ f(1) = -1 \Rightarrow$ tích bằng $-1 < 0$; đáp án C, D thiếu liên tục & trái dấu.` }
      ]
    },

    /* ===================== SLIDE 35 · MINI-TEST PHẦN 1 ===================== */
    {
      id: 35,
      duration: '5 phút',
      phase: 'Mini-Test · Tổng kết',
      goal: String.raw`Học sinh rèn phản xạ nhận diện phương pháp khi trộn lẫn cả 5 chuyên đề (Interleaving) giống phòng thi thật.`,
      say: [
        String.raw`Chúc mừng cả lớp đã đi trọn 16 mảnh kiến thức! Nhưng đi thi thật đề không dán nhãn "đây là bài 2.3" đâu — các câu sẽ <strong>trộn lẫn cả 5 chương</strong>. Vì vậy Slide 35 là <strong>Mini-Test Phần 1</strong> để luyện phản xạ nhận dạng đề!`,
        String.raw`Cả lớp có <strong>3 phút tự lực hoàn toàn</strong> cho 3 câu Trắc nghiệm trộn và 1 câu Đúng/Sai 4 ý tổng hợp. Thầy/cô sẽ không gợi ý trước — cứ bình tĩnh đọc đề, gọi tên chương trong đầu rồi chọn đáp án nhé!`
      ],
      action: String.raw`Bấm nút "Bắt đầu" trên đồng hồ đếm giờ ở thanh trên cùng (cho lớp đúng 3 phút). Hết giờ chữa lần lượt từng câu, gọi học sinh giải thích ngắn gọn "vì sao em chọn phương án này".`,
      cfu: String.raw`Ở Câu 3 ($\lim_{x\to 1^+} \frac{2x+1}{x-1}$), nếu đề sửa thành $x \to 1^-$ (tiến từ bên trái) thì kết quả đổi thành gì? (Đáp án: $-\infty$, vì tử vẫn dương $3 > 0$ nhưng mẫu $x - 1 < 0$!)`,
      answerKey: [
        { label: 'Mini-Test Câu 1 (q-mt-1)', answer: String.raw`<strong>D</strong> ($-\dfrac{1}{9}$)`, watch: String.raw`$\cos 2a = 2\cos^2 a - 1 = 2\cdot\frac{4}{9} - 1 = -\frac{1}{9}$ (cẩn thận dấu trừ!).` },
        { label: 'Mini-Test Câu 2 (q-mt-2)', answer: String.raw`<strong>C</strong> ($6$)`, watch: String.raw`CSN: $x^2 = 2\cdot 18 = 36$, vì $x > 0 \Rightarrow x = 6$. Hay nhầm CSC lấy $(2+18)/2 = 10$ (đáp án A)!` },
        { label: 'Mini-Test Câu 3 (q-mt-3)', answer: String.raw`<strong>B</strong> ($+\infty$)`, watch: String.raw`Tử $\to 3 > 0$, mẫu $x - 1 \to 0^+$ nên ra $+\infty$.` },
        { label: 'Mini-Test Đúng/Sai (tf-mt-1)', answer: String.raw`<strong>Đ – Đ – S – Đ</strong>`, watch: String.raw`Ý (c) là bẫy hiệu chỉnh nhóm rời rạc: $h = 10$ chứ không phải $9$!` }
      ]
    },

    /* ===================== SLIDE 36 · MINI-TEST P2 & TỔNG KẾT ===================== */
    {
      id: 36,
      duration: '4 phút',
      phase: 'Mini-Test · Tổng kết',
      goal: String.raw`Học sinh hoàn thành 2 câu điền số cuối, tự đánh giá điểm tổng trên 35 câu và tick đủ Checklist 6 việc soát bài trước khi thi.`,
      say: [
        String.raw`Hai câu điền số cuối cùng trước khi về đích! Các bạn dành 2 phút tự tính Trung vị $M_e$ và giới hạn dãy số $B$, bấm "Kiểm tra" để xem <strong>Bảng Tổng Kết Điểm Thực Hành trên 35 câu</strong> của chính mình nhảy lên bao nhiêu nhé!`,
        String.raw`Nhìn lại hành trình hôm nay: từ lúc đầu buổi có bạn còn ngần ngại "mất gốc từ số 0", giờ cả lớp đã tự tay giải qua đủ 5 chuyên đề Toán 11 Cuối HK1. Trước khi đóng bài, hãy cùng nhau tick đủ <strong>6 ô Checklist soát bài</strong> — đó là 6 bước kiểm tra trong 5 phút cuối phòng thi giúp giữ chắc từng 0,25 điểm. Chúc cả lớp tự tin bứt phá điểm cao kì thi Cuối HK1!`
      ],
      action: String.raw`Chờ 2 phút học sinh nhập 2 câu điền số. Đọc to 6 mục Checklist cho cả lớp cùng tick trên màn hình đến khi hiện banner xanh chúc mừng. Nhắc học sinh lưu link web vào màn hình chính iPhone để tối trước hôm thi mở ra làm lại một lượt!`,
      cfu: String.raw`Câu hỏi khép buổi học: So với mức tự tin bạn chấm lúc đầu giờ (Slide 1), bây giờ độ tự tin Toán 11 của bạn đã tăng lên mấy điểm trên thang 10? (Ghi nhận sự tiến bộ & vỗ tay khích lệ cả lớp!)`,
      answerKey: [
        { label: 'Mini-Test Điền số 1 (sa-mt-1)', answer: String.raw`<strong>3,2</strong> (nhập <code>3,2</code> hoặc <code>3.2</code>)`, watch: String.raw`$n/2 = 20 \in [2; 4)$ có $C = 8,\ n_p = 20,\ h = 2 \Rightarrow M_e = 2 + \frac{12}{20}\cdot 2 = 3{,}2$.` },
        { label: 'Mini-Test Điền số 2 (sa-mt-2)', answer: String.raw`<strong>5/2</strong> (hoặc <code>2,5</code>)`, watch: String.raw`Cùng bậc 2 ⇒ tỉ số hệ số đầu $\frac{5}{2} = 2{,}5$.` },
        { label: 'Tổng kết & Checklist', answer: String.raw`Tối đa <strong>51 / 51 câu</strong> + <strong>6 / 6 ô Checklist</strong>`, watch: String.raw`Khuyến khích HS bấm "Làm lại tất cả" ở nhà nếu tỉ lệ đúng dưới 80%.` }
      ]
    }
  ];
})();

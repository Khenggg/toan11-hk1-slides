/* ==========================================================================
   Toán 11 GDPT 2018 — 30 Công Thức Trọng Tâm Cuối HK1 (Active Retrieval Data)
   Sử dụng String.raw cho mọi chuỗi LaTeX; mọi công thức gọn trong <= 320px.
   ========================================================================== */

(function () {
  window.FORMULAS_CHAPTERS = [
    { ch: 0, short: 'Tất cả', name: 'Tất cả 5 chuyên đề' },
    { ch: 1, short: 'CĐ 1 · LG', name: 'Chặng 1 · Lượng giác' },
    { ch: 2, short: 'CĐ 2 · Dãy/CS', name: 'Chặng 2 · Dãy số, CSC & CSN' },
    { ch: 3, short: 'CĐ 3 · Thống kê', name: 'Chặng 3 · Thống kê ghép nhóm' },
    { ch: 4, short: 'CĐ 4 · HHKG', name: 'Chặng 4 · Quan hệ song song KG' },
    { ch: 5, short: 'CĐ 5 · Giới hạn', name: 'Chặng 5 · Giới hạn & Liên tục' }
  ];

  window.FORMULAS_DATA = [
    /* ===================== CHẶNG 1 · LƯỢNG GIÁC (8 THẺ) ===================== */
    {
      id: 1,
      ch: 1,
      chName: 'Chặng 1 · Lượng giác',
      slideRef: 3,
      title: 'Đổi Độ ↔ Radian & mốc 180° = π',
      prompt: String.raw`Nửa vòng tròn $180^\circ$ bằng bao nhiêu radian? Viết công thức đổi từ độ sang rad.`,
      formula: String.raw`$$180^\circ = \pi\text{ rad}$$ $$\text{rad} = \text{độ}\cdot\frac{\pi}{180} \quad\Big|\quad \text{độ} = \text{rad}\cdot\frac{180}{\pi}$$`,
      memoryTip: String.raw`Nhớ 4 góc gốc: $30^\circ=\frac{\pi}{6},\ 45^\circ=\frac{\pi}{4},\ 60^\circ=\frac{\pi}{3},\ 90^\circ=\frac{\pi}{2}$.`,
      clozeQuestion: String.raw`Đổi số đo góc từ độ sang radian: $$\alpha_{\text{rad}} = \alpha_{\text{độ}} \cdot \boxed{?}$$`,
      clozeOptions: [
        String.raw`$\dfrac{\pi}{180}$`,
        String.raw`$\dfrac{180}{\pi}$`,
        String.raw`$\dfrac{\pi}{360}$`,
        String.raw`$\dfrac{2\pi}{180}$`
      ],
      clozeCorrect: 0,
      clozeExplain: String.raw`Vì $180^\circ = \pi$ rad nên cứ $1^\circ$ ứng với $\dfrac{\pi}{180}$ rad.`
    },
    {
      id: 2,
      ch: 1,
      chName: 'Chặng 1 · Lượng giác',
      slideRef: 3,
      title: 'Độ dài cung tròn l = Rα',
      prompt: String.raw`Viết công thức tính độ dài cung tròn $l$ có bán kính $R$ và số đo góc ở tâm $\alpha$.`,
      formula: String.raw`$$l = R \cdot \alpha \quad (\alpha \text{ tính bằng radian})$$`,
      memoryTip: String.raw`Bẫy số 1: Góc $\alpha$ BẮT BUỘC phải đổi sang radian trước khi nhân với bán kính $R$!`,
      clozeQuestion: String.raw`Độ dài cung tròn bán kính $R$, số đo góc $\alpha$ (rad): $$l = \boxed{?}$$`,
      clozeOptions: [
        String.raw`$2\pi R\alpha$`,
        String.raw`$R\cdot\alpha$`,
        String.raw`$\dfrac{R}{\alpha}$`,
        String.raw`$\dfrac{1}{2}R^2\alpha$`
      ],
      clozeCorrect: 1,
      clozeExplain: String.raw`Công thức độ dài cung là $l = R\cdot\alpha$ (với $\alpha$ đo bằng radian; chú ý $\frac{1}{2}R^2\alpha$ là diện tích hình quạt!).`
    },
    {
      id: 3,
      ch: 1,
      chName: 'Chặng 1 · Lượng giác',
      slideRef: 5,
      title: 'Hệ thức lượng giác cơ bản',
      prompt: String.raw`Viết hệ thức gốc giữa $\sin\alpha, \cos\alpha$ và hệ thức liên hệ giữa $\tan\alpha$ với $\cos\alpha$.`,
      formula: String.raw`$$\sin^2\alpha + \cos^2\alpha = 1$$ $$1 + \tan^2\alpha = \frac{1}{\cos^2\alpha} \quad (\cos\alpha \ne 0)$$`,
      memoryTip: String.raw`Khai căn tìm $\sin/\cos$ luôn phải xét dấu theo góc phần tư: Ngang là $\cos$, Đứng là $\sin$!`,
      clozeQuestion: String.raw`Với $\cos\alpha \ne 0$, hệ thức lượng giác cơ bản là: $$1 + \tan^2\alpha = \boxed{?}$$`,
      clozeOptions: [
        String.raw`$\dfrac{1}{\sin^2\alpha}$`,
        String.raw`$\cos^2\alpha$`,
        String.raw`$\dfrac{1}{\cos^2\alpha}$`,
        String.raw`$\sin^2\alpha$`
      ],
      clozeCorrect: 2,
      clozeExplain: String.raw`Chia 2 vế $\sin^2\alpha + \cos^2\alpha = 1$ cho $\cos^2\alpha$ ta được $\tan^2\alpha + 1 = \dfrac{1}{\cos^2\alpha}$.`
    },
    {
      id: 4,
      ch: 1,
      chName: 'Chặng 1 · Lượng giác',
      slideRef: 7,
      title: 'Khẩu quyết 4 cung liên kết',
      prompt: String.raw`Đọc khẩu quyết 4 cung liên kết và nêu kết quả của $\cos(-\alpha),\ \sin(\pi-\alpha),\ \sin(\frac{\pi}{2}-\alpha),\ \tan(\pi+\alpha)$.`,
      formula: String.raw`$$\cos(-\alpha)=\cos\alpha \quad|\quad \sin(\pi-\alpha)=\sin\alpha$$ $$\sin\!\left(\tfrac{\pi}{2}-\alpha\right)=\cos\alpha \quad|\quad \tan(\pi+\alpha)=\tan\alpha$$`,
      memoryTip: String.raw`"Cos đối – Sin bù – Phụ chéo – Khác $\pi$ tan, cot": gọi tên hàm nào chỉ mình hàm đó giữ dấu $+$!`,
      clozeQuestion: String.raw`Theo khẩu quyết cung liên kết, đẳng thức ĐÚNG là: $$\cos(\pi - \alpha) = \boxed{?}$$`,
      clozeOptions: [
        String.raw`$\cos\alpha$`,
        String.raw`$\sin\alpha$`,
        String.raw`$-\sin\alpha$`,
        String.raw`$-\cos\alpha$`
      ],
      clozeCorrect: 3,
      clozeExplain: String.raw`Theo "Sin bù", hai góc bù nhau chỉ có $\sin$ bằng nhau, còn $\cos(\pi-\alpha) = -\cos\alpha$.`
    },
    {
      id: 5,
      ch: 1,
      chName: 'Chặng 1 · Lượng giác',
      slideRef: 7,
      title: 'Công thức cộng cos(a±b) & sin(a±b)',
      prompt: String.raw`Viết công thức khai triển $\cos(a+b)$ và $\sin(a+b)$. Lưu ý dấu ở công thức $\cos$!`,
      formula: String.raw`$$\cos(a\pm b) = \cos a\cos b \mp \sin a\sin b$$ $$\sin(a\pm b) = \sin a\cos b \pm \cos a\sin b$$`,
      memoryTip: String.raw`Khẩu quyết: "Sin thì sin cos cos sin (cùng dấu); Cos thì cos cos sin sin dấu trừ (ĐẢO dấu)!"`,
      clozeQuestion: String.raw`Điền dấu đúng cho công thức cộng của $\cos$: $$\cos(a + b) = \cos a\cos b \ \boxed{?}\ \sin a\sin b$$`,
      clozeOptions: [
        String.raw`Dấu trừ ($-$)`,
        String.raw`Dấu cộng ($+$)`,
        String.raw`Nhân đôi ($+2$)`,
        String.raw`Trừ đôi ($-2$)`
      ],
      clozeCorrect: 0,
      clozeExplain: String.raw`Công thức cộng của $\cos$ luôn ĐẢO dấu: $\cos(a+b) = \cos a\cos b - \sin a\sin b$.`
    },
    {
      id: 6,
      ch: 1,
      chName: 'Chặng 1 · Lượng giác',
      slideRef: 7,
      title: 'Công thức nhân đôi sin 2a & cos 2a',
      prompt: String.raw`Viết công thức $\sin 2a$ và đủ 3 dạng hay dùng của $\cos 2a$.`,
      formula: String.raw`$$\sin 2a = 2\sin a\cos a$$ $$\begin{aligned}\cos 2a &= \cos^2 a - \sin^2 a \\ &= 2\cos^2 a - 1 = 1 - 2\sin^2 a\end{aligned}$$`,
      memoryTip: String.raw`Đề cho $\sin a$ dùng $1 - 2\sin^2 a$; đề cho $\cos a$ dùng $2\cos^2 a - 1$ — đừng bao giờ quên số $2$!`,
      clozeQuestion: String.raw`Biểu diễn $\cos 2a$ chỉ theo $\sin a$: $$\cos 2a = \boxed{?}$$`,
      clozeOptions: [
        String.raw`$1 - \sin^2 a$`,
        String.raw`$1 - 2\sin^2 a$`,
        String.raw`$2\sin^2 a - 1$`,
        String.raw`$1 + 2\sin^2 a$`
      ],
      clozeCorrect: 1,
      clozeExplain: String.raw`Công thức nhân đôi chuẩn là $\cos 2a = 1 - 2\sin^2 a$ (rất hay nhầm quên số 2 hoặc đảo thành $2\sin^2 a - 1$).`
    },
    {
      id: 7,
      ch: 1,
      chName: 'Chặng 1 · Lượng giác',
      slideRef: 7,
      title: 'Công thức hạ bậc cos²a & sin²a',
      prompt: String.raw`Viết công thức hạ bậc cho $\cos^2 a$ và $\sin^2 a$ theo $\cos 2a$.`,
      formula: String.raw`$$\cos^2 a = \frac{1 + \cos 2a}{2}$$ $$\sin^2 a = \frac{1 - \cos 2a}{2}$$`,
      memoryTip: String.raw`Mẹo nhớ dấu: hạ bậc $\cos^2$ dùng dấu CỘNG ($+$), hạ bậc $\sin^2$ dùng dấu TRỪ ($-$), cả hai đều chứa $\cos 2a$!`,
      clozeQuestion: String.raw`Điền công thức hạ bậc cho $\sin^2 a$: $$\sin^2 a = \boxed{?}$$`,
      clozeOptions: [
        String.raw`$\dfrac{1 + \cos 2a}{2}$`,
        String.raw`$\dfrac{1 - \sin 2a}{2}$`,
        String.raw`$\dfrac{1 - \cos 2a}{2}$`,
        String.raw`$\dfrac{\cos 2a - 1}{2}$`
      ],
      clozeCorrect: 2,
      clozeExplain: String.raw`Từ $\cos 2a = 1 - 2\sin^2 a$ chuyển vế chia 2 được ngay $\sin^2 a = \dfrac{1 - \cos 2a}{2}$.`
    },
    {
      id: 8,
      ch: 1,
      chName: 'Chặng 1 · Lượng giác',
      slideRef: 9,
      title: 'Chu kì hàm hợp & PT sin x, cos x',
      prompt: String.raw`Chu kì $T$ của $y = \sin(ax+b)$ là gì? Viết công thức nghiệm $\sin u = \sin\alpha$ và $\cos u = \cos\alpha$.`,
      formula: String.raw`$$T = \frac{2\pi}{|a|}$$ $$\sin u = \sin\alpha \iff \begin{cases} u = \alpha + k2\pi \\ u = \pi - \alpha + k2\pi \end{cases}$$ $$\cos u = \cos\alpha \iff u = \pm\alpha + k2\pi$$`,
      memoryTip: String.raw`Kiểm tra $|m| \le 1$ trước; tuyệt đối không viết lẫn độ và radian!`,
      clozeQuestion: String.raw`Hàm số $y = \sin(ax + b)$ ($a \ne 0$) có chu kì tuần hoàn là: $$T = \boxed{?}$$`,
      clozeOptions: [
        String.raw`$\dfrac{\pi}{|a|}$`,
        String.raw`$2\pi|a|$`,
        String.raw`$\dfrac{2\pi}{|b|}$`,
        String.raw`$\dfrac{2\pi}{|a|}$`
      ],
      clozeCorrect: 3,
      clozeExplain: String.raw`Chu kì gốc của $\sin, \cos$ là $2\pi$, chia cho $|a|$ được $T = \dfrac{2\pi}{|a|}$ (số $b$ không ảnh hưởng chu kì).`
    },

    /* ===================== CHẶNG 2 · DÃY SỐ, CSC & CSN (6 THẺ) ===================== */
    {
      id: 9,
      ch: 2,
      chName: 'Chặng 2 · Dãy số, CSC & CSN',
      slideRef: 11,
      title: 'Xét dãy tăng / giảm & Bị chặn',
      prompt: String.raw`Nêu phép thử xét tính tăng/giảm của dãy $(u_n)$ và điều kiện để dãy số bị chặn.`,
      formula: String.raw`$$u_{n+1} - u_n > 0\ (\forall n\ge 1) \implies \text{Dãy tăng}$$ $$u_{n+1} - u_n < 0\ (\forall n\ge 1) \implies \text{Dãy giảm}$$ $$m \le u_n \le M\ (\forall n\ge 1) \implies \text{Dãy bị chặn}$$`,
      memoryTip: String.raw`Bị chặn = vừa có sàn $m$ (chặn dưới) VỪA có trần $M$ (chặn trên). Phải đúng với mọi $n \ge 1$!`,
      clozeQuestion: String.raw`Dãy số $(u_n)$ là dãy số <strong>giảm</strong> khi với mọi $n \ge 1$ ta có: $$\boxed{?}$$`,
      clozeOptions: [
        String.raw`$u_{n+1} - u_n < 0$`,
        String.raw`$u_{n+1} - u_n > 0$`,
        String.raw`$u_{n+1} + u_n < 0$`,
        String.raw`$u_2 - u_1 < 0$`
      ],
      clozeCorrect: 0,
      clozeExplain: String.raw`Số hạng sau nhỏ hơn số hạng trước với mọi $n \ge 1$ nghĩa là $u_{n+1} - u_n < 0$ (chỉ $u_2 < u_1$ là chưa đủ!).`
    },
    {
      id: 10,
      ch: 2,
      chName: 'Chặng 2 · Dãy số, CSC & CSN',
      slideRef: 13,
      title: 'Số hạng tổng quát Cấp số cộng',
      prompt: String.raw`Viết công thức tính số hạng thứ $n$ ($u_n$) của cấp số cộng theo $u_1$ và công sai $d$.`,
      formula: String.raw`$$u_n = u_1 + (n - 1)d \quad (n \ge 1)$$`,
      memoryTip: String.raw`Trực giác cầu thang: từ bậc 1 lên bậc $n$ đi đúng $(n-1)$ bước! (VD: $u_{10} = u_1 + 9d$, không phải $+10d$!).`,
      clozeQuestion: String.raw`Số hạng tổng quát của cấp số cộng có số hạng đầu $u_1$, công sai $d$: $$u_n = u_1 + \boxed{?}\cdot d$$`,
      clozeOptions: [
        String.raw`$n$`,
        String.raw`$(n - 1)$`,
        String.raw`$(n + 1)$`,
        String.raw`$(n - 2)$`
      ],
      clozeCorrect: 1,
      clozeExplain: String.raw`Xuất phát từ $u_1$, để tới $u_n$ ta cộng thêm đúng $(n-1)$ lần công sai $d$.`
    },
    {
      id: 11,
      ch: 2,
      chName: 'Chặng 2 · Dãy số, CSC & CSN',
      slideRef: 13,
      title: 'Tính chất 3 số & Tổng Sₙ của CSC',
      prompt: String.raw`Viết tính chất 3 số hạng liên tiếp và công thức tổng $n$ số hạng đầu $S_n$ của cấp số cộng.`,
      formula: String.raw`$$u_{k-1} + u_{k+1} = 2u_k$$ $$S_n = \frac{n\,[2u_1 + (n - 1)d]}{2} = \frac{n(u_1 + u_n)}{2}$$`,
      memoryTip: String.raw`Mẹo nhớ $S_n$: lấy số cặp $\frac{n}{2}$ nhân với tổng đầu cộng cuối $(u_1 + u_n)$!`,
      clozeQuestion: String.raw`Tổng $n$ số hạng đầu của cấp số cộng $(u_n)$ là: $$S_n = \frac{n\,\big[\,\boxed{?} + (n - 1)d\,\big]}{2}$$`,
      clozeOptions: [
        String.raw`$u_1$`,
        String.raw`$u_1^2$`,
        String.raw`$2u_1$`,
        String.raw`$nu_1$`
      ],
      clozeCorrect: 2,
      clozeExplain: String.raw`Vì $u_1 + u_n = u_1 + [u_1 + (n-1)d] = 2u_1 + (n-1)d$ (rất hay quên hệ số $2$ trước $u_1$!).`
    },
    {
      id: 12,
      ch: 2,
      chName: 'Chặng 2 · Dãy số, CSC & CSN',
      slideRef: 15,
      title: 'Số hạng tổng quát & Tính chất 3 số CSN',
      prompt: String.raw`Viết công thức $u_n$ theo $u_1, q$ và tính chất 3 số hạng liên tiếp của cấp số nhân.`,
      formula: String.raw`$$u_n = u_1 \cdot q^{n - 1} \qquad\Big|\qquad u_{k-1}\cdot u_{k+1} = u_k^2$$`,
      memoryTip: String.raw`Chú ý số mũ là $n - 1$ (không phải $n$). Số ở giữa bình phương bằng tích hai số kề!`,
      clozeQuestion: String.raw`Ba số $a,\ b,\ c$ theo thứ tự lập thành một cấp số nhân khi và chỉ khi: $$\boxed{?}$$`,
      clozeOptions: [
        String.raw`$a + c = 2b$`,
        String.raw`$a\cdot c = 2b$`,
        String.raw`$a + c = b^2$`,
        String.raw`$a\cdot c = b^2$`
      ],
      clozeCorrect: 3,
      clozeExplain: String.raw`Trong CSN, tỉ số $\frac{b}{a} = \frac{c}{b} \iff b^2 = a\cdot c$ (cẩn thận kẻo nhầm $a+c=2b$ của CSC!).`
    },
    {
      id: 13,
      ch: 2,
      chName: 'Chặng 2 · Dãy số, CSC & CSN',
      slideRef: 15,
      title: 'Tổng n số hạng đầu của CSN',
      prompt: String.raw`Viết công thức tổng $n$ số hạng đầu $S_n$ của cấp số nhân với công bội $q \ne 1$.`,
      formula: String.raw`$$S_n = u_1 \cdot \frac{1 - q^n}{1 - q} \quad (q \ne 1)$$`,
      memoryTip: String.raw`Nếu $q = 1$ thì mọi số hạng đều bằng $u_1$ nên $S_n = n\cdot u_1$. Trong $S_n$, số mũ của $q$ là $n$ (đủ $n$ số hạng!).`,
      clozeQuestion: String.raw`Tổng $n$ số hạng đầu của cấp số nhân ($q \ne 1$): $$S_n = u_1 \cdot \frac{\boxed{?}}{1 - q}$$`,
      clozeOptions: [
        String.raw`$1 - q^n$`,
        String.raw`$1 - q^{n-1}$`,
        String.raw`$1 + q^n$`,
        String.raw`$q^n - 1$`
      ],
      clozeCorrect: 0,
      clozeExplain: String.raw`Cùng thứ tự $1$ trước $q$ ở cả tử và mẫu: $S_n = u_1\cdot\dfrac{1 - q^n}{1 - q}$ (chú ý mũ $n$, không phải $n-1$!).`
    },
    {
      id: 14,
      ch: 2,
      chName: 'Chặng 2 · Dãy số, CSC & CSN',
      slideRef: 15,
      title: 'Tổng CSN lùi vô hạn & Lãi kép',
      prompt: String.raw`Viết công thức tổng CSN lùi vô hạn ($|q| < 1$) và công thức lãi kép gửi $A$ đồng lãi suất $r$/kì.`,
      formula: String.raw`$$S = \frac{u_1}{1 - q} \ (|q|<1) \quad\Big|\quad T_n = A(1 + r)^n$$`,
      memoryTip: String.raw`Chỉ dùng $S = \frac{u_1}{1-q}$ khi $|q| < 1$. Bài toán bóng nảy nhớ nhân đôi các nhịp lên-xuống sau cú rơi đầu!`,
      clozeQuestion: String.raw`Tổng của cấp số nhân lùi vô hạn ($|q| < 1$) bằng: $$S = \frac{u_1}{\boxed{?}}$$`,
      clozeOptions: [
        String.raw`$1 + q$`,
        String.raw`$1 - q$`,
        String.raw`$q - 1$`,
        String.raw`$1 - q^2$`
      ],
      clozeCorrect: 1,
      clozeExplain: String.raw`Khi $|q| < 1$ thì $q^n \to 0$, nên từ $S_n = u_1\frac{1-q^n}{1-q}$ ta thu được $S = \dfrac{u_1}{1 - q}$.`
    },

    /* ===================== CHẶNG 3 · THỐNG KÊ GHÉP NHÓM (5 THẺ) ===================== */
    {
      id: 15,
      ch: 3,
      chName: 'Chặng 3 · Thống kê ghép nhóm',
      slideRef: 17,
      title: 'Giá trị đại diện & Số trung bình x̄',
      prompt: String.raw`Viết công thức tính giá trị đại diện $x_i$ của nhóm $[u_i; u_{i+1})$ và số trung bình cộng $\bar{x}$.`,
      formula: String.raw`$$x_i = \frac{u_i + u_{i+1}}{2}$$ $$\bar{x} = \frac{n_1 x_1 + \dots + n_k x_k}{n}$$`,
      memoryTip: String.raw`Chia cho tổng cỡ mẫu $n = n_1 + n_2 + \dots + n_k$ (tổng số HS), tuyệt đối không chia cho số nhóm $k$!`,
      clozeQuestion: String.raw`Giá trị đại diện $x_i$ của nhóm $[u_i; u_{i+1})$ được tính bằng: $$x_i = \boxed{?}$$`,
      clozeOptions: [
        String.raw`$u_{i+1} - u_i$`,
        String.raw`$\dfrac{u_{i+1} - u_i}{2}$`,
        String.raw`$\dfrac{u_i + u_{i+1}}{2}$`,
        String.raw`$\dfrac{u_i \cdot u_{i+1}}{2}$`
      ],
      clozeCorrect: 2,
      clozeExplain: String.raw`Giá trị đại diện là điểm chính giữa của nhóm: trung bình cộng hai đầu mút $\dfrac{u_i + u_{i+1}}{2}$.`
    },
    {
      id: 16,
      ch: 3,
      chName: 'Chặng 3 · Thống kê ghép nhóm',
      slideRef: 17,
      title: 'Quy tắc hiệu chỉnh nhóm rời rạc',
      prompt: String.raw`Khi đề cho các nhóm nguyên rời rạc $[10; 19],\ [20; 29]$, ta hiệu chỉnh thành nửa khoảng nào và độ dài $h$ bằng mấy?`,
      formula: String.raw`$$[a; b] \longrightarrow [a - 0{,}5;\ b + 0{,}5)$$ $$[10; 19] \to [9{,}5;\ 19{,}5) \implies h = 10$$`,
      memoryTip: String.raw`Bẫy mất điểm kinh điển: trái trừ $0{,}5$, phải cộng $0{,}5$ để khép khe hở! Độ dài là $10$, KHÔNG phải $9$!`,
      clozeQuestion: String.raw`Hiệu chỉnh nhóm rời rạc $[10; 19]$ thành nửa khoảng liên tiếp ta được: $$\boxed{?}$$`,
      clozeOptions: [
        String.raw`$[10;\ 19{,}5)$`,
        String.raw`$[9{,}5;\ 19)$`,
        String.raw`$[10{,}5;\ 19{,}5)$`,
        String.raw`$[9{,}5;\ 19{,}5)$`
      ],
      clozeCorrect: 3,
      clozeExplain: String.raw`Trừ $0{,}5$ ở đầu trái ($10 - 0{,}5 = 9{,}5$) và cộng $0{,}5$ ở đầu phải ($19 + 0{,}5 = 19{,}5$), độ dài $h = 10$.`
    },
    {
      id: 17,
      ch: 3,
      chName: 'Chặng 3 · Thống kê ghép nhóm',
      slideRef: 19,
      title: 'Công thức tính Mốt Mo',
      prompt: String.raw`Viết công thức tính Mốt $M_o$ theo đầu mút trái $u_m$, độ dài $h$ và hai hiệu $\Delta_1, \Delta_2$.`,
      formula: String.raw`$$M_o = u_m + \frac{\Delta_1}{\Delta_1 + \Delta_2}\cdot h$$ $$\Delta_1 = n_m - n_{m-1} \quad|\quad \Delta_2 = n_m - n_{m+1}$$`,
      memoryTip: String.raw`Chọn cột cao nhất $n_m$; tính xong luôn soát $M_o \in [u_m; u_{m+1})$. Đầu/cuối dãy quy ước hàng xóm bằng $0$.`,
      clozeQuestion: String.raw`Trong công thức Mốt $M_o = u_m + \dfrac{\boxed{?}}{\Delta_1 + \Delta_2}\cdot h$, tử số là:`,
      clozeOptions: [
        String.raw`$\Delta_1 = n_m - n_{m-1}$`,
        String.raw`$\Delta_2 = n_m - n_{m+1}$`,
        String.raw`$n_m$ (tần số cao nhất)`,
        String.raw`$n_{m-1} + n_{m+1}$`
      ],
      clozeCorrect: 0,
      clozeExplain: String.raw`Tử số luôn là $\Delta_1 = n_m - n_{m-1}$ (độ chênh với cột bên trái); nếu dùng $\Delta_2$ là bị đảo ngược vị trí Mốt!`
    },
    {
      id: 18,
      ch: 3,
      chName: 'Chặng 3 · Thống kê ghép nhóm',
      slideRef: 21,
      title: '3 mốc vị trí Tứ phân vị Q₁, Q₂, Q₃',
      prompt: String.raw`Với cỡ mẫu $n$, 3 mốc vị trí $k$ tương ứng với $Q_1$, Trung vị $M_e = Q_2$ và $Q_3$ là gì?`,
      formula: String.raw`$$Q_1 \to \frac{n}{4}\ (25\%) \quad|\quad M_e = Q_2 \to \frac{n}{2}\ (50\%)$$ $$Q_3 \to \frac{3n}{4}\ (75\%)$$`,
      memoryTip: String.raw`Cắt hàng $n$ người thành 4 khúc đều nhau: $n=40$ thì 3 mốc lần lượt là $10,\ 20,\ 30$!`,
      clozeQuestion: String.raw`Để tìm nhóm chứa tứ phân vị thứ ba $Q_3$ (cỡ mẫu $n$), ta chọn nhóm đầu tiên có tần số tích lũy lớn hơn hoặc bằng: $$\boxed{?}$$`,
      clozeOptions: [
        String.raw`$\dfrac{n}{4}$`,
        String.raw`$\dfrac{3n}{4}$`,
        String.raw`$\dfrac{n}{2}$`,
        String.raw`$\dfrac{2n}{3}$`
      ],
      clozeCorrect: 1,
      clozeExplain: String.raw`$Q_3$ ứng với mốc 75% cỡ mẫu nên ta dò mốc $\dfrac{3n}{4}$.`
    },
    {
      id: 19,
      ch: 3,
      chName: 'Chặng 3 · Thống kê ghép nhóm',
      slideRef: 21,
      title: 'Công thức vàng chung cho Me, Q₁, Q₂, Q₃',
      prompt: String.raw`Viết công thức chung tính $Q_r$ ($r \in \{1, 2, 3\}$) và nêu rõ ý nghĩa chữ $C$.`,
      formula: String.raw`$$Q_r = u_m + \frac{\frac{rn}{4} - C}{n_m}\cdot h$$`,
      memoryTip: String.raw`Chữ $C$ là tổng tần số các nhóm đứng TRƯỚC nhóm chứa $Q_r$ (nên tử $\frac{rn}{4} - C \ge 0$). Không lấy tích lũy của chính nhóm đó!`,
      clozeQuestion: String.raw`Trong công thức $Q_r = u_m + \dfrac{\frac{rn}{4} - C}{n_m}\cdot h$, đại lượng $C$ là: $$\boxed{?}$$`,
      clozeOptions: [
        String.raw`Tần số của chính nhóm chứa $Q_r$`,
        String.raw`Tần số tích lũy tính đến nhóm chứa $Q_r$`,
        String.raw`Tổng tần số các nhóm đứng trước nhóm chứa $Q_r$`,
        String.raw`Tổng tần số các nhóm đứng sau nhóm chứa $Q_r$`
      ],
      clozeCorrect: 2,
      clozeExplain: String.raw`$C$ luôn là tổng tần số tích lũy của tất cả các nhóm đứng TRƯỚC nhóm $[u_m; u_{m+1})$ chứa $Q_r$.`
    },

    /* ===================== CHẶNG 4 · QUAN HỆ SONG SONG KG (5 THẺ) ===================== */
    {
      id: 20,
      ch: 4,
      chName: 'Chặng 4 · Quan hệ song song KG',
      slideRef: 23,
      title: 'Giao tuyến 2 mặt & Giao điểm d ∩ (P)',
      prompt: String.raw`Nêu 2 cách tìm giao tuyến $(P)\cap(Q)$ và 3 bước tìm giao điểm $M = d \cap (P)$.`,
      formula: String.raw`$$\text{Giao tuyến: 2 điểm chung hoặc } a \parallel b$$ $$\text{Giao điểm: } (Q)\supset d \to \Delta=(Q)\cap(P) \to d\cap\Delta$$`,
      memoryTip: String.raw`Hai đường thẳng chỉ được cắt nhau khi chúng CÙNG NẰM TRONG MỘT MẶT PHẲNG!`,
      clozeQuestion: String.raw`Muốn tìm giao điểm $M = d \cap (P)$, sau khi chọn mặt phụ $(Q) \supset d$, bước kế tiếp là tìm: $$\boxed{?}$$`,
      clozeOptions: [
        String.raw`Đường thẳng đi qua $d$ và song song $(P)$`,
        String.raw`Hình chiếu vuông góc của $d$ lên $(P)$`,
        String.raw`Trung điểm của đoạn thẳng nằm trên $d$`,
        String.raw`Giao tuyến $\Delta = (Q) \cap (P)$ rồi lấy $d \cap \Delta$`
      ],
      clozeCorrect: 3,
      clozeExplain: String.raw`Quy trình 3 bước vàng: Chọn $(Q)\supset d \to$ tìm giao tuyến $\Delta = (Q)\cap(P) \to$ cho $d \cap \Delta = M$.`
    },
    {
      id: 21,
      ch: 4,
      chName: 'Chặng 4 · Quan hệ song song KG',
      slideRef: 23,
      title: 'Định lí 3 đường giao tuyến',
      prompt: String.raw`Ba mặt phẳng phân biệt đôi một cắt nhau theo 3 giao tuyến phân biệt $a, b, c$ thì 3 đường đó có quan hệ gì?`,
      formula: String.raw`$$(P)\cap(Q)=a,\ (Q)\cap(R)=b,\ (R)\cap(P)=c$$ $$\implies a, b, c \text{ đồng quy hoặc } a \parallel b \parallel c$$`,
      memoryTip: String.raw`Ứng dụng vàng: chỉ cần biết $a \parallel b$ là suy ngay giao tuyến thứ ba $c \parallel a \parallel b$!`,
      clozeQuestion: String.raw`Ba mặt phẳng phân biệt cắt nhau theo 3 giao tuyến phân biệt $a, b, c$. Nếu $a \parallel b$ thì: $$\boxed{?}$$`,
      clozeOptions: [
        String.raw`$c \parallel a$ và $c \parallel b$`,
        String.raw`$c$ cắt cả $a$ và $b$`,
        String.raw`$c$ chéo nhau với $a, b$`,
        String.raw`$c$ vuông góc với $a, b$`
      ],
      clozeCorrect: 0,
      clozeExplain: String.raw`Theo Định lí 3 đường giao tuyến: 3 giao tuyến hoặc đồng quy hoặc đôi một song song; đã có $a \parallel b$ thì cả 3 cùng song song.`
    },
    {
      id: 22,
      ch: 4,
      chName: 'Chặng 4 · Quan hệ song song KG',
      slideRef: 25,
      title: 'Quy tắc 3 dòng chứng minh d ∥ (P)',
      prompt: String.raw`Viết đầy đủ 3 dòng điều kiện bắt buộc để chứng minh đường thẳng $d \parallel (P)$.`,
      formula: String.raw`$$\left.\begin{aligned}d &\not\subset (P) \\ d &\parallel a \\ a &\subset (P)\end{aligned}\right\} \implies d \parallel (P)$$`,
      memoryTip: String.raw`Bẫy trừ 0,25đ tự luận: KHÔNG BAO GIỜ quên dòng đầu tiên $d \not\subset (P)$!`,
      clozeQuestion: String.raw`Để kết luận $d \parallel (P)$ từ $d \parallel a$ và $a \subset (P)$, điều kiện BẮT BUỘC phải ghi thêm là: $$\boxed{?}$$`,
      clozeOptions: [
        String.raw`$d$ và $a$ chéo nhau`,
        String.raw`$d \not\subset (P)$`,
        String.raw`$d \cap (P) = \emptyset$`,
        String.raw`$a \not\subset (P)$`
      ],
      clozeCorrect: 1,
      clozeExplain: String.raw`Nếu thiếu $d \not\subset (P)$ thì $d$ có thể nằm ngay trong $(P)$ thay vì song song với $(P)$.`
    },
    {
      id: 23,
      ch: 4,
      chName: 'Chặng 4 · Quan hệ song song KG',
      slideRef: 25,
      title: 'Điều kiện chứng minh (P) ∥ (Q)',
      prompt: String.raw`Nêu đủ điều kiện để chứng minh hai mặt phẳng $(P)$ và $(Q)$ song song với nhau.`,
      formula: String.raw`$$\left.\begin{aligned}a,\ b &\subset (P),\quad a \cap b = I \\ a &\parallel (Q),\quad b \parallel (Q)\end{aligned}\right\} \implies (P) \parallel (Q)$$`,
      memoryTip: String.raw`Bẫy chết người: $a$ và $b$ bắt buộc phải CẮT NHAU! Nếu $a \parallel b$ thì $(P)$ vẫn có thể cắt $(Q)$!`,
      clozeQuestion: String.raw`Trong $(P)$ có hai đường thẳng $a, b$ cùng song song với $(Q)$. Để suy ra $(P) \parallel (Q)$, ta CẦN thêm điều kiện: $$\boxed{?}$$`,
      clozeOptions: [
        String.raw`$a$ và $b$ song song nhau`,
        String.raw`$a$ và $b$ chéo nhau`,
        String.raw`$a$ và $b$ cắt nhau`,
        String.raw`$a$ vuông góc với $b$`
      ],
      clozeCorrect: 2,
      clozeExplain: String.raw`Bắt buộc hai đường thẳng $a, b \subset (P)$ phải CẮT NHAU ($a \cap b = I$) mới xác định duy nhất một phương mặt phẳng song song $(Q)$.`
    },
    {
      id: 24,
      ch: 4,
      chName: 'Chặng 4 · Quan hệ song song KG',
      slideRef: 27,
      title: 'Thales Không gian & Phép chiếu song song',
      prompt: String.raw`Viết tỉ số Định lí Thales cho 3 mặt phẳng song song và nêu các tính chất được bảo toàn qua phép chiếu song song.`,
      formula: String.raw`$$(P)\parallel(Q)\parallel(R) \implies \frac{AB}{BC} = \frac{A'B'}{B'C'}$$ $$\text{Bảo toàn: thẳng hàng, song song, tỉ số}$$`,
      memoryTip: String.raw`Nhớ bóng nắng trên sân: phép chiếu song song KHÔNG bảo toàn độ dài, góc vuông hay hình tròn!`,
      clozeQuestion: String.raw`Tính chất nào sau đây <strong>KHÔNG</strong> được bảo toàn qua phép chiếu song song? $$\boxed{?}$$`,
      clozeOptions: [
        String.raw`Thứ tự 3 điểm thẳng hàng`,
        String.raw`Quan hệ hai đường song song`,
        String.raw`Tỉ số hai đoạn cùng phương`,
        String.raw`Số đo góc vuông $90^\circ$`
      ],
      clozeCorrect: 3,
      clozeExplain: String.raw`Phép chiếu song song bảo toàn thẳng hàng, song song, trung điểm và tỉ số đoạn cùng phương — nhưng làm biến dạng góc vuông & độ dài!`
    },

    /* ===================== CHẶNG 5 · GIỚI HẠN & LIÊN TỤC (6 THẺ) ===================== */
    {
      id: 25,
      ch: 5,
      chName: 'Chặng 5 · Giới hạn & Liên tục',
      slideRef: 29,
      title: 'Giới hạn gốc của dãy số về 0',
      prompt: String.raw`Viết hai giới hạn dãy số cơ bản nhất tiến về $0$ (dạng phân số và dạng lũy thừa $q^n$).`,
      formula: String.raw`$$\lim \frac{c}{n^k} = 0\ (k \in \mathbb{N}^*)$$ $$\lim q^n = 0\ (|q| < 1)$$`,
      memoryTip: String.raw`Trực giác: chia 1 cái bánh cho vô cực người $\to 0$; nhân lặp số nhỏ hơn $1$ (như $0{,}5^n$) cũng tụt về $0$!`,
      clozeQuestion: String.raw`Giới hạn $\lim q^n = 0$ đúng khi công bội $q$ thỏa điều kiện: $$\boxed{?}$$`,
      clozeOptions: [
        String.raw`$|q| < 1$`,
        String.raw`$|q| > 1$`,
        String.raw`$q > 0$`,
        String.raw`$q < 1$`
      ],
      clozeCorrect: 0,
      clozeExplain: String.raw`Chỉ khi $-1 < q < 1$ (tức $|q| < 1$) thì $q^n$ mới tiến về $0$; chú ý nếu $q = -2 < 1$ thì $(-2)^n$ không về $0$!`
    },
    {
      id: 26,
      ch: 5,
      chName: 'Chặng 5 · Giới hạn & Liên tục',
      slideRef: 29,
      title: 'So bậc phân thức & Chia cơ số lớn nhất',
      prompt: String.raw`Nêu mẹo nhẩm $\lim\frac{P(n)}{Q(n)}$ khi so bậc tử và mẫu, cùng chiêu tính giới hạn chứa lũy thừa $a^n$.`,
      formula: String.raw`$$\text{Bậc tử } < \text{ mẫu} \to 0 \quad|\quad \text{Bằng bậc} \to \frac{a_{\text{đầu}}}{b_{\text{đầu}}}$$ $$\text{Lũy thừa } a^n:\text{ chia cho cơ số lớn nhất}$$`,
      memoryTip: String.raw`Gặp $3^{n+1}$ nhớ tách thành $3\cdot 3^n$ trước khi chia cho $3^n$ kẻo đánh rơi hệ số $3$!`,
      clozeQuestion: String.raw`Khi tính $\lim\dfrac{2\cdot 3^n + 1}{3^{n+1} - 2^n}$, ta chia cả tử và mẫu cho: $$\boxed{?}$$`,
      clozeOptions: [
        String.raw`$2^n$`,
        String.raw`$3^n$`,
        String.raw`$n^3$`,
        String.raw`$6^n$`
      ],
      clozeCorrect: 1,
      clozeExplain: String.raw`Chia cho lũy thừa có cơ số lớn nhất là $3^n$ để mọi phân số $(\frac{2}{3})^n, (\frac{1}{3})^n \to 0$, ra kết quả $\frac{2}{3}$.`
    },
    {
      id: 27,
      ch: 5,
      chName: 'Chặng 5 · Giới hạn & Liên tục',
      slideRef: 29,
      title: 'Nhân lượng liên hợp khử căn',
      prompt: String.raw`Viết công thức nhân lượng liên hợp cho biểu thức $\sqrt{A} - B$ để khử dạng vô định $\infty - \infty$ hoặc $\frac{0}{0}$.`,
      formula: String.raw`$$\sqrt{A} - B = \frac{A - B^2}{\sqrt{A} + B}$$`,
      memoryTip: String.raw`Nhớ nhân CẢ tử lẫn mẫu với $(\sqrt{A} + B)$ — lỗi hay gặp nhất là quên cộng thêm $+B$ ở dưới mẫu!`,
      clozeQuestion: String.raw`Khử căn bằng lượng liên hợp: $$\sqrt{A} - B = \frac{\boxed{?}}{\sqrt{A} + B}$$`,
      clozeOptions: [
        String.raw`$A + B^2$`,
        String.raw`$A - B$`,
        String.raw`$A - B^2$`,
        String.raw`$A^2 - B^2$`
      ],
      clozeCorrect: 2,
      clozeExplain: String.raw`Áp dụng hằng đẳng thức $(\sqrt{A}-B)(\sqrt{A}+B) = (\sqrt{A})^2 - B^2 = A - B^2$.`
    },
    {
      id: 28,
      ch: 5,
      chName: 'Chặng 5 · Giới hạn & Liên tục',
      slideRef: 31,
      title: 'Bẫy số 1: √(x²) = −x khi x → −∞',
      prompt: String.raw`Khi $x \to -\infty$, đưa $x^2$ ra khỏi căn bậc hai $\sqrt{x^2}$ bằng biểu thức nào?`,
      formula: String.raw`$$\sqrt{x^2} = |x| = \begin{cases} x & \text{khi } x \to +\infty \\ \mathbf{-x} & \text{khi } x \to -\infty \end{cases}$$`,
      memoryTip: String.raw`Vì $x < 0$ mà căn không âm nên phải có dấu TRỪ phía trước ($-x > 0$)! Bấm Casio CALC <code>-10^6</code> kiểm tra 5 giây!`,
      clozeQuestion: String.raw`Khi $x \to -\infty$ ($x < 0$), khai căn $\sqrt{4x^2 + 1}$ ta rút được: $$\sqrt{4x^2 + 1} = \boxed{?}\cdot\sqrt{4 + \frac{1}{x^2}}$$`,
      clozeOptions: [
        String.raw`$x$`,
        String.raw`$2x$`,
        String.raw`$-2x$`,
        String.raw`$-x$`
      ],
      clozeCorrect: 3,
      clozeExplain: String.raw`Rút $x^2$ ra ngoài căn khi $x < 0$ ta được $\sqrt{x^2} = |x| = -x$, còn bên trong căn vẫn giữ nguyên $4 + \frac{1}{x^2}$.`
    },
    {
      id: 29,
      ch: 5,
      chName: 'Chặng 5 · Giới hạn & Liên tục',
      slideRef: 33,
      title: 'Điều kiện hàm số liên tục tại x₀',
      prompt: String.raw`Viết điều kiện để hàm số $f(x)$ liên tục tại điểm $x_0$ (cả trường hợp 2 nhánh trái/phải).`,
      formula: String.raw`$$\lim_{x \to x_0} f(x) = f(x_0)$$ $$\text{2 nhánh: }\lim_{x\to x_0^+} f(x) = \lim_{x\to x_0^-} f(x) = f(x_0)$$`,
      memoryTip: String.raw`Trực giác "vẽ không nhấc bút": giới hạn tiến lại gần $x_0$ phải lấp khít đúng điểm $f(x_0)$!`,
      clozeQuestion: String.raw`Hàm số $f(x)$ liên tục tại điểm $x_0$ thuộc tập xác định khi và chỉ khi: $$\lim_{x \to x_0} f(x) = \boxed{?}$$`,
      clozeOptions: [
        String.raw`$f(x_0)$`,
        String.raw`$x_0$`,
        String.raw`$0$`,
        String.raw`$f'(x_0)$`
      ],
      clozeCorrect: 0,
      clozeExplain: String.raw`Điều kiện liên tục tại $x_0$ là giới hạn hai bên tồn tại hữu hạn và bằng đúng giá trị $f(x_0)$.`
    },
    {
      id: 30,
      ch: 5,
      chName: 'Chặng 5 · Giới hạn & Liên tục',
      slideRef: 33,
      title: 'Định lí Giá trị trung gian (GTTG)',
      prompt: String.raw`Ghi đủ 2 điều kiện bắt buộc để kết luận PT $f(x) = 0$ có ít nhất $1$ nghiệm thuộc khoảng $(a; b)$.`,
      formula: String.raw`$$\begin{cases} f(x) \text{ liên tục trên } [a; b] \\ f(a) \cdot f(b) < 0 \end{cases}$$ $$\implies \exists c \in (a; b):\ f(c)=0$$`,
      memoryTip: String.raw`Đi từ bờ âm sang bờ dương trên đường liền nét bắt buộc cắt cầu $y=0$! Thiếu ý "liên tục" bị trừ nửa điểm!`,
      clozeQuestion: String.raw`Nếu $f(x)$ liên tục trên $[a; b]$ và $\boxed{?}$ thì PT $f(x)=0$ có ít nhất $1$ nghiệm thuộc $(a; b)$.`,
      clozeOptions: [
        String.raw`$f(a)\cdot f(b) > 0$`,
        String.raw`$f(a)\cdot f(b) < 0$`,
        String.raw`$f(a) + f(b) = 0$`,
        String.raw`$f(a) - f(b) < 0$`
      ],
      clozeCorrect: 1,
      clozeExplain: String.raw`Hai đầu mút phải trái dấu nhau, viết gọn là $f(a)\cdot f(b) < 0$ (cùng với điều kiện liên tục trên $[a; b]$).`
    }
  ];
})();

/* ==========================================================================
   Toán 11 GDPT 2018 — Kho Lưu Trữ Đề Kiểm Tra Theo Chặng (window.EXAMS_ARCHIVE)
   Chặng 2 · Cấp số cộng: 3 Đề × 10 câu (Đúng 10,00đ · 45 phút · 100% thuần CSC)
   Sử dụng String.raw cho mọi chuỗi LaTeX; công thức gọn <= 320px cho iPhone 14.
   ========================================================================== */

(function () {
  window.EXAMS_ARCHIVE = [
    {
      ch: 1,
      short: 'CĐ 1 · LG',
      name: 'Chặng 1 · Hàm số & Phương trình Lượng giác',
      status: 'coming_soon',
      slideStart: 3,
      formulaCh: 1,
      description: 'Bộ 3 đề kiểm tra 45 phút (Radian, Giá trị LG, Cung liên kết, Nhân đôi, PTLG cơ bản) đang được biên soạn theo cùng ma trận 4 mức độ.'
    },
    {
      ch: 2,
      short: 'CĐ 2 · CSC',
      name: 'Chặng 2 · Cấp số cộng (3 Đề chuẩn 10 điểm)',
      status: 'ready',
      slideStart: 13,
      formulaCh: 2,
      description: '3 đề kiểm tra 45 phút thuần Cấp số cộng (không vượt phạm vi sang CSN hay Giới hạn), tăng dần độ khó theo 4 mức độ chuẩn Bộ GDPT 2018.',
      exams: [
        /* ==================== ĐỀ SỐ 1 ==================== */
        {
          id: 'csc-de-1',
          code: 'Đề số 1',
          title: 'Đề 1 · Cấp số cộng (Nền tảng & Củng cố)',
          durationMin: 45,
          totalPoints: 10,
          matrixNote: 'Mức 1: 4 câu (3,0đ) · Mức 2: 3 câu (3,0đ) · Mức 3: 2 câu (2,5đ) · Mức 4: 1 câu (1,5đ)',
          questions: [
            {
              num: 1,
              level: 1,
              levelName: 'Mức 1 · Nhận biết',
              points: 0.75,
              topicTag: 'Nhận diện CSC',
              question: String.raw`Trong hai dãy số sau, dãy nào là cấp số cộng? Nếu là cấp số cộng, hãy chỉ rõ số hạng đầu $u_1$ và công sai $d$:
              <br>a) $u_n = 4n - 3$ ($n \ge 1$); &nbsp;&nbsp; b) $v_n = n^2 + 1$ ($n \ge 1$).`,
              hint: String.raw`Xét hiệu $u_{n+1} - u_n$: nếu ra hằng số không phụ thuộc $n$ thì là CSC; nếu đổi theo $n$ thì không phải.`,
              answer: String.raw`a) Là CSC ($u_1 = 1,\ d = 4$); b) Không phải CSC.`,
              solution: String.raw`
                <p><strong>a) (0,50đ):</strong> Với mọi $n \ge 1$, ta có:</p>
                $$u_{n+1} - u_n = [4(n+1) - 3] - (4n - 3) = 4$$
                <p>Hiệu không đổi nên $(u_n)$ là cấp số cộng có $u_1 = 4\cdot 1 - 3 = 1$ và $d = 4$.</p>
                <p><strong>b) (0,25đ):</strong> Ta có $v_1 = 2,\ v_2 = 5,\ v_3 = 10$. Vì $v_2 - v_1 = 3 \ne v_3 - v_2 = 5$ nên $(v_n)$ không phải cấp số cộng.</p>`
            },
            {
              num: 2,
              level: 1,
              levelName: 'Mức 1 · Nhận biết',
              points: 0.75,
              topicTag: 'Tính số hạng uₙ',
              question: String.raw`Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = -5$ và công sai $d = 3$. Tính $u_6$ và $u_{15}$.`,
              hint: String.raw`Áp dụng công thức $u_n = u_1 + (n - 1)d$ (nhớ lấy hệ số $n - 1$!).`,
              answer: String.raw`$u_6 = 10;\ u_{15} = 37$.`,
              solution: String.raw`
                <p>Áp dụng $u_n = u_1 + (n - 1)d$:</p>
                <p>• <strong>(0,35đ):</strong> $u_6 = u_1 + 5d = -5 + 5\cdot 3 = 10$.</p>
                <p>• <strong>(0,40đ):</strong> $u_{15} = u_1 + 14d = -5 + 14\cdot 3 = 37$.</p>`
            },
            {
              num: 3,
              level: 1,
              levelName: 'Mức 1 · Nhận biết',
              points: 0.75,
              topicTag: 'Tính tổng Sₙ',
              question: String.raw`Cho cấp số cộng $(u_n)$ có $u_1 = 4$ và công sai $d = 2$. Tính tổng $20$ số hạng đầu tiên $S_{20}$.`,
              hint: String.raw`Dùng công thức $S_n = \dfrac{n\,[2u_1 + (n - 1)d]}{2}$ với $n = 20$.`,
              answer: String.raw`$S_{20} = 460$.`,
              solution: String.raw`
                <p><strong>(0,25đ):</strong> Nêu đúng công thức $S_n = \dfrac{n\,[2u_1 + (n - 1)d]}{2}$.</p>
                <p><strong>(0,50đ):</strong> Thay $n = 20,\ u_1 = 4,\ d = 2$:</p>
                $$S_{20} = \frac{20\,[2\cdot 4 + 19\cdot 2]}{2} = 10\cdot(8 + 38) = 460$$`
            },
            {
              num: 4,
              level: 1,
              levelName: 'Mức 1 · Nhận biết',
              points: 0.75,
              topicTag: 'Tính chất 3 số',
              question: String.raw`Tìm số thực $x$ để ba số $7;\ x;\ 23$ theo thứ tự lập thành một cấp số cộng.`,
              hint: String.raw`Dùng tính chất 3 số hạng liên tiếp của CSC: $2u_2 = u_1 + u_3$.`,
              answer: String.raw`$x = 15$.`,
              solution: String.raw`
                <p><strong>(0,25đ):</strong> Ba số $7;\ x;\ 23$ lập thành cấp số cộng khi và chỉ khi $2x = 7 + 23$.</p>
                <p><strong>(0,50đ):</strong> Giải phương trình: $2x = 30 \iff x = 15$.</p>`
            },
            {
              num: 5,
              level: 2,
              levelName: 'Mức 2 · Thông hiểu',
              points: 1.0,
              topicTag: 'Tìm thứ tự số hạng',
              question: String.raw`Cho cấp số cộng $(u_n)$ có $u_1 = 3$ và công sai $d = 4$.
              <br>a) Số $67$ là số hạng thứ bao nhiêu của cấp số cộng?
              <br>b) Số $100$ có phải là một số hạng của cấp số cộng này không? Vì sao?`,
              hint: String.raw`Đặt $u_n = A$ rồi giải tìm $n$; số $A$ thuộc dãy khi và chỉ khi $n \in \mathbb{N}^*$.`,
              answer: String.raw`a) Thứ $17$; b) Không (vì $n = 25{,}25 \notin \mathbb{N}^*$).`,
              solution: String.raw`
                <p><strong>a) (0,50đ):</strong> Giải $u_n = 67 \iff 3 + (n - 1)\cdot 4 = 67 \iff 4(n - 1) = 64 \iff n = 17$. Vậy $67$ là số hạng thứ $17$.</p>
                <p><strong>b) (0,50đ):</strong> Xét $3 + (n - 1)\cdot 4 = 100 \iff 4(n - 1) = 97 \iff n = 25{,}25 \notin \mathbb{N}^*$. Vậy $100$ không phải số hạng của CSC.</p>`
            },
            {
              num: 6,
              level: 2,
              levelName: 'Mức 2 · Thông hiểu',
              points: 1.0,
              topicTag: 'Tìm u₁, d từ 2 số hạng',
              question: String.raw`Cho cấp số cộng $(u_n)$ biết $u_3 = 11$ và $u_8 = 26$. Tìm số hạng đầu $u_1$, công sai $d$ và tính $u_{20}$.`,
              hint: String.raw`Lấy $u_8 - u_3 = 5d$ để tìm nhanh $d$, rồi suy ra $u_1 = u_3 - 2d$.`,
              answer: String.raw`$u_1 = 5,\ d = 3,\ u_{20} = 62$.`,
              solution: String.raw`
                <p><strong>(0,50đ):</strong> Ta có hệ $\begin{cases} u_1 + 2d = 11 \\ u_1 + 7d = 26 \end{cases}$. Trừ hai vế: $5d = 15 \iff d = 3$.</p>
                <p><strong>(0,25đ):</strong> Thay $d = 3$ tìm được $u_1 = 11 - 2\cdot 3 = 5$.</p>
                <p><strong>(0,25đ):</strong> Tính $u_{20} = u_1 + 19d = 5 + 19\cdot 3 = 62$.</p>`
            },
            {
              num: 7,
              level: 2,
              levelName: 'Mức 2 · Thông hiểu',
              points: 1.0,
              topicTag: 'Tìm x (biểu thức)',
              question: String.raw`Tìm tất cả các giá trị thực của $x$ để ba số $2x - 1;\ x + 3;\ 3x + 1$ theo thứ tự lập thành một cấp số cộng.`,
              hint: String.raw`Lập phương trình $2(x + 3) = (2x - 1) + (3x + 1)$.`,
              answer: String.raw`$x = 2$.`,
              solution: String.raw`
                <p><strong>(0,50đ):</strong> Ba số theo thứ tự lập thành CSC khi và chỉ khi:</p>
                $$2(x + 3) = (2x - 1) + (3x + 1)$$
                <p><strong>(0,50đ):</strong> Thu gọn: $2x + 6 = 5x \iff 3x = 6 \iff x = 2$. (Khi đó ba số là $3;\ 5;\ 7$).</p>`
            },
            {
              num: 8,
              level: 3,
              levelName: 'Mức 3 · Vận dụng',
              points: 1.25,
              topicTag: 'Hệ PT tìm u₁, d & Sₙ',
              question: String.raw`Cho cấp số cộng $(u_n)$ thỏa mãn $\begin{cases} u_2 + u_5 = 24 \\ u_3 + u_7 = 36 \end{cases}$. Tìm số hạng đầu $u_1$, công sai $d$ và tính tổng $S_{15}$.`,
              hint: String.raw`Đưa toàn bộ $u_2, u_5, u_3, u_7$ về theo $u_1$ và $d$ để lập hệ bậc nhất 2 ẩn.`,
              answer: String.raw`$u_1 = 2,\ d = 4,\ S_{15} = 450$.`,
              solution: String.raw`
                <p><strong>(0,50đ):</strong> Biểu diễn theo $u_1, d$: $\begin{cases} (u_1+d)+(u_1+4d) = 24 \\ (u_1+2d)+(u_1+6d) = 36 \end{cases} \iff \begin{cases} 2u_1 + 5d = 24 \\ 2u_1 + 8d = 36 \end{cases}$.</p>
                <p><strong>(0,25đ):</strong> Trừ hai PT được $3d = 12 \iff d = 4$, suy ra $2u_1 = 4 \iff u_1 = 2$.</p>
                <p><strong>(0,50đ):</strong> Tính tổng $15$ số hạng đầu:</p>
                $$S_{15} = \frac{15\,[2\cdot 2 + 14\cdot 4]}{2} = \frac{15\cdot 60}{2} = 450$$`
            },
            {
              num: 9,
              level: 3,
              levelName: 'Mức 3 · Vận dụng',
              points: 1.25,
              topicTag: 'Bài toán thực tế',
              question: String.raw`Một hội trường thiết kế gồm $16$ hàng ghế. Hàng đầu tiên có $14$ ghế, kể từ hàng thứ hai trở đi mỗi hàng nhiều hơn hàng liền trước $2$ ghế.
              <br>a) Hỏi hàng ghế cuối cùng (hàng thứ $16$) có bao nhiêu ghế?
              <br>b) Tính tổng số ghế của hội trường.`,
              hint: String.raw`Mô hình hóa số ghế mỗi hàng là CSC với $u_1 = 14,\ d = 2,\ n = 16$.`,
              answer: String.raw`a) $44$ ghế; b) $464$ ghế.`,
              solution: String.raw`
                <p><strong>(0,25đ):</strong> Số ghế ở mỗi hàng lập thành CSC có $u_1 = 14$, công sai $d = 2$ và $n = 16$.</p>
                <p><strong>a) (0,50đ):</strong> Hàng thứ $16$ có: $u_{16} = u_1 + 15d = 14 + 15\cdot 2 = 44$ (ghế).</p>
                <p><strong>b) (0,50đ):</strong> Tổng số ghế cả hội trường là:</p>
                $$S_{16} = \frac{16(u_1 + u_{16})}{2} = 8\cdot(14 + 44) = 464\text{ (ghế)}$$`
            },
            {
              num: 10,
              level: 4,
              levelName: 'Mức 4 · Vận dụng cao (Thuần CSC)',
              points: 1.5,
              topicTag: 'CSC + Pitago THCS',
              question: String.raw`Độ dài ba cạnh của một tam giác vuông lập thành một cấp số cộng, biết chu vi của tam giác đó bằng $48\text{ cm}$. Tính độ dài ba cạnh và diện tích của tam giác vuông ấy.`,
              hint: String.raw`Đặt đối xứng 3 cạnh là $a - d,\ a,\ a + d$ ($0 < d < a$, cạnh huyền $a + d$), dùng chu vi tìm $a$ rồi áp dụng Pitago.`,
              answer: String.raw`Ba cạnh: $12,\ 16,\ 20\text{ cm}$; Diện tích $S = 96\text{ cm}^2$.`,
              solution: String.raw`
                <p><strong>(0,25đ):</strong> Đặt độ dài 3 cạnh lập thành CSC là $a - d,\ a,\ a + d$ (cm) với $0 < d < a$; cạnh huyền là $a + d$.</p>
                <p><strong>(0,25đ):</strong> Chu vi bằng $48$: $(a - d) + a + (a + d) = 48 \iff 3a = 48 \iff a = 16$ (cm).</p>
                <p><strong>(0,50đ):</strong> Áp dụng định lí Pitago: $(16 - d)^2 + 16^2 = (16 + d)^2 \iff 256 = 64d \iff d = 4$ (thỏa $0 < 4 < 16$).</p>
                <p><strong>(0,50đ):</strong> Độ dài 3 cạnh là $12\text{ cm},\ 16\text{ cm},\ 20\text{ cm}$. Diện tích tam giác vuông: $S = \dfrac{1}{2}\cdot 12\cdot 16 = 96\text{ cm}^2$.</p>`
            }
          ]
        },

        /* ==================== ĐỀ SỐ 2 ==================== */
        {
          id: 'csc-de-2',
          code: 'Đề số 2',
          title: 'Đề 2 · Cấp số cộng (Tăng tốc & Kỹ thuật)',
          durationMin: 45,
          totalPoints: 10,
          matrixNote: 'Mức 1: 4 câu (3,0đ) · Mức 2: 3 câu (3,0đ) · Mức 3: 2 câu (2,5đ) · Mức 4: 1 câu (1,5đ)',
          questions: [
            {
              num: 1,
              level: 1,
              levelName: 'Mức 1 · Nhận biết',
              points: 0.75,
              topicTag: 'Chứng minh CSC',
              question: String.raw`Chứng minh dãy số $(u_n)$ cho bởi công thức $u_n = 7 - 5n$ ($n \ge 1$) là một cấp số cộng. Chỉ rõ số hạng đầu $u_1$ và công sai $d$.`,
              hint: String.raw`Tính hiệu $u_{n+1} - u_n$ với mọi $n \ge 1$.`,
              answer: String.raw`Là CSC với $u_1 = 2,\ d = -5$.`,
              solution: String.raw`
                <p><strong>(0,50đ):</strong> Với mọi $n \ge 1$, xét hiệu:</p>
                $$u_{n+1} - u_n = [7 - 5(n + 1)] - (7 - 5n) = -5$$
                <p><strong>(0,25đ):</strong> Hiệu không đổi nên $(u_n)$ là cấp số cộng có $u_1 = 7 - 5\cdot 1 = 2$ và công sai $d = -5$.</p>`
            },
            {
              num: 2,
              level: 1,
              levelName: 'Mức 1 · Nhận biết',
              points: 0.75,
              topicTag: 'CSC công sai âm',
              question: String.raw`Cho cấp số cộng $(u_n)$ có $u_1 = 18$ và công sai $d = -3$. Tính $u_7$ và $u_{12}$.`,
              hint: String.raw`Chú ý dấu âm của $d = -3$ khi thay vào $u_n = u_1 + (n - 1)d$.`,
              answer: String.raw`$u_7 = 0;\ u_{12} = -15$.`,
              solution: String.raw`
                <p>• <strong>(0,35đ):</strong> $u_7 = u_1 + 6d = 18 + 6\cdot(-3) = 0$.</p>
                <p>• <strong>(0,40đ):</strong> $u_{12} = u_1 + 11d = 18 + 11\cdot(-3) = -15$.</p>`
            },
            {
              num: 3,
              level: 1,
              levelName: 'Mức 1 · Nhận biết',
              points: 0.75,
              topicTag: 'Tổng theo u₁ & uₙ',
              question: String.raw`Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = -6$ và số hạng thứ $25$ là $u_{25} = 66$. Tính tổng $25$ số hạng đầu $S_{25}$.`,
              hint: String.raw`Dùng ngay công thức gọn $S_n = \dfrac{n(u_1 + u_n)}{2}$ khỏi cần đi tìm $d$!`,
              answer: String.raw`$S_{25} = 750$.`,
              solution: String.raw`
                <p><strong>(0,25đ):</strong> Áp dụng công thức $S_n = \dfrac{n(u_1 + u_n)}{2}$ với $n = 25$.</p>
                <p><strong>(0,50đ):</strong> Thay số:</p>
                $$S_{25} = \frac{25(-6 + 66)}{2} = 25\cdot 30 = 750$$`
            },
            {
              num: 4,
              level: 1,
              levelName: 'Mức 1 · Nhận biết',
              points: 0.75,
              topicTag: 'Tính chất 3 số',
              question: String.raw`Tìm số thực $x$ để ba số $-4;\ 2x;\ 20$ theo thứ tự lập thành một cấp số cộng.`,
              hint: String.raw`Số ở giữa nhân đôi bằng tổng hai số hai bên: $2\cdot(2x) = -4 + 20$.`,
              answer: String.raw`$x = 4$.`,
              solution: String.raw`
                <p><strong>(0,25đ):</strong> Ba số lập thành CSC $\iff 2\cdot(2x) = -4 + 20$.</p>
                <p><strong>(0,50đ):</strong> Giải ra $4x = 16 \iff x = 4$. (Ba số là $-4;\ 8;\ 20$).</p>`
            },
            {
              num: 5,
              level: 2,
              levelName: 'Mức 2 · Thông hiểu',
              points: 1.0,
              topicTag: 'Xen số hạng vào CSC',
              question: String.raw`Viết xen giữa hai số $5$ và $35$ đúng $4$ số để cả $6$ số theo thứ tự lập thành một cấp số cộng. Liệt kê đầy đủ $6$ số đó.`,
              hint: String.raw`Cả dãy có $6$ số với $u_1 = 5$ và $u_6 = 35 \Rightarrow$ tìm công sai $d$.`,
              answer: String.raw`$5;\ 11;\ 17;\ 23;\ 29;\ 35$ ($d = 6$).`,
              solution: String.raw`
                <p><strong>(0,50đ):</strong> Dãy gồm $6$ số hạng có $u_1 = 5$ và $u_6 = 35$. Ta có $u_6 = u_1 + 5d \iff 5 + 5d = 35 \iff d = 6$.</p>
                <p><strong>(0,50đ):</strong> Cộng liên tiếp $d = 6$, sáu số cần tìm là: $5;\ 11;\ 17;\ 23;\ 29;\ 35$.</p>`
            },
            {
              num: 6,
              level: 2,
              levelName: 'Mức 2 · Thông hiểu',
              points: 1.0,
              topicTag: 'Tìm công thức uₙ',
              question: String.raw`Cho cấp số cộng $(u_n)$ biết $u_4 = -2$ và $u_{10} = -20$. Tìm $u_1,\ d$ và viết công thức số hạng tổng quát $u_n$.`,
              hint: String.raw`Tính $u_{10} - u_4 = 6d \Rightarrow d$, sau đó thay lại tìm $u_1$ rồi rút gọn $u_n = u_1 + (n-1)d$.`,
              answer: String.raw`$u_1 = 7,\ d = -3,\ u_n = 10 - 3n$.`,
              solution: String.raw`
                <p><strong>(0,50đ):</strong> Từ $u_{10} - u_4 = 6d = -20 - (-2) = -18 \iff d = -3$.</p>
                <p><strong>(0,25đ):</strong> Thay vào $u_4 = u_1 + 3d$: $u_1 = -2 - 3(-3) = 7$.</p>
                <p><strong>(0,25đ):</strong> Số hạng tổng quát: $u_n = 7 + (n - 1)(-3) = 10 - 3n$.</p>`
            },
            {
              num: 7,
              level: 2,
              levelName: 'Mức 2 · Thông hiểu',
              points: 1.0,
              topicTag: 'Bài toán ngược tìm n',
              question: String.raw`Cho cấp số cộng $(u_n)$ có $u_1 = 2$ và công sai $d = 3$. Biết tổng $n$ số hạng đầu là $S_n = 222$, hãy tìm số nguyên dương $n$.`,
              hint: String.raw`Thay vào công thức $S_n$ để lập phương trình bậc hai theo $n$ và chọn nghiệm $n \in \mathbb{N}^*$.`,
              answer: String.raw`$n = 12$.`,
              solution: String.raw`
                <p><strong>(0,50đ):</strong> Ta có $S_n = \dfrac{n\,[2\cdot 2 + (n - 1)\cdot 3]}{2} = 222 \iff n(3n + 1) = 444 \iff 3n^2 + n - 444 = 0$.</p>
                <p><strong>(0,50đ):</strong> Giải PT bậc hai ($\Delta = 1 + 5328 = 5329 = 73^2$): được $n = 12$ (nhận) hoặc $n = -\dfrac{37}{3}$ (loại). Vậy $n = 12$.</p>`
            },
            {
              num: 8,
              level: 3,
              levelName: 'Mức 3 · Vận dụng',
              points: 1.25,
              topicTag: 'Tổng đoạn giữa',
              question: String.raw`Cho cấp số cộng $(u_n)$ có $u_1 = 5$ và công sai $d = 4$. Tính tổng các số hạng từ $u_{11}$ đến $u_{30}$: $$T = u_{11} + u_{12} + \dots + u_{30}$$`,
              hint: String.raw`Tính $u_{11}, u_{30}$ rồi lấy số số hạng $(30 - 11 + 1 = 20)$ nhân trung bình cộng hai đầu mút (hoặc tính $S_{30} - S_{10}$).`,
              answer: String.raw`$T = 1660$.`,
              solution: String.raw`
                <p><strong>(0,25đ):</strong> Số số hạng của tổng $T$ là $30 - 11 + 1 = 20$ số hạng.</p>
                <p><strong>(0,50đ):</strong> Tính hai đầu mút: $u_{11} = 5 + 10\cdot 4 = 45$ và $u_{30} = 5 + 29\cdot 4 = 121$.</p>
                <p><strong>(0,50đ):</strong> Tổng $20$ số hạng liên tiếp của CSC là:</p>
                $$T = \frac{20(u_{11} + u_{30})}{2} = 10\cdot(45 + 121) = 1660$$`
            },
            {
              num: 9,
              level: 3,
              levelName: 'Mức 3 · Vận dụng',
              points: 1.25,
              topicTag: 'Thực tế tiết kiệm',
              question: String.raw`Bạn Minh tiết kiệm tiền mua máy tính học tập: tháng thứ nhất bỏ ống $400$ nghìn đồng, và cứ mỗi tháng tiếp theo bỏ nhiều hơn tháng liền trước $50$ nghìn đồng.
              <br>a) Hỏi riêng tháng thứ $12$ bạn Minh bỏ ống bao nhiêu nghìn đồng?
              <br>b) Sau tròn $12$ tháng, tổng số tiền bạn Minh tiết kiệm được là bao nhiêu triệu đồng?`,
              hint: String.raw`Số tiền bỏ ống mỗi tháng là CSC với $u_1 = 400,\ d = 50$ (nghìn đồng), $n = 12$.`,
              answer: String.raw`a) $950$ nghìn đồng; b) $8{,}1$ triệu đồng.`,
              solution: String.raw`
                <p><strong>(0,25đ):</strong> Số tiền bỏ ống mỗi tháng (đơn vị: nghìn đồng) lập thành CSC với $u_1 = 400,\ d = 50$.</p>
                <p><strong>a) (0,50đ):</strong> Tháng thứ $12$ bỏ ống: $u_{12} = 400 + 11\cdot 50 = 950$ (nghìn đồng).</p>
                <p><strong>b) (0,50đ):</strong> Tổng sau $12$ tháng: $S_{12} = \dfrac{12(400 + 950)}{2} = 8100$ nghìn đồng $= 8{,}1$ triệu đồng.</p>`
            },
            {
              num: 10,
              level: 4,
              levelName: 'Mức 4 · Vận dụng cao (Thuần CSC)',
              points: 1.5,
              topicTag: 'CSC + 4 góc tứ giác',
              question: String.raw`Số đo bốn góc của một tứ giác lồi lập thành một cấp số cộng, biết góc lớn nhất gấp $3$ lần góc nhỏ nhất. Tìm số đo của cả bốn góc đó.`,
              hint: String.raw`Gọi 4 góc là $u_1, u_1+d, u_1+2d, u_1+3d$ ($d>0$), lập 2 PT từ tổng 4 góc $= 360^\circ$ và $u_4 = 3u_1$.`,
              answer: String.raw`$45^\circ;\ 75^\circ;\ 105^\circ;\ 135^\circ$.`,
              solution: String.raw`
                <p><strong>(0,25đ):</strong> Gọi số đo 4 góc theo thứ tự tăng dần là $u_1,\ u_1 + d,\ u_1 + 2d,\ u_1 + 3d$ ($u_1 > 0,\ d > 0$).</p>
                <p><strong>(0,50đ):</strong> Tổng 4 góc tứ giác bằng $360^\circ \Rightarrow 4u_1 + 6d = 360^\circ \iff 2u_1 + 3d = 180^\circ$ (1).</p>
                <p><strong>(0,25đ):</strong> Góc lớn nhất gấp $3$ lần góc nhỏ nhất $\Rightarrow u_1 + 3d = 3u_1 \iff 3d = 2u_1$ (2).</p>
                <p><strong>(0,50đ):</strong> Thay (2) vào (1): $4u_1 = 180^\circ \iff u_1 = 45^\circ \Rightarrow d = 30^\circ$. Vậy bốn góc là $45^\circ;\ 75^\circ;\ 105^\circ;\ 135^\circ$ (đều $< 180^\circ$, thỏa tứ giác lồi).</p>`
            }
          ]
        },

        /* ==================== ĐỀ SỐ 3 ==================== */
        {
          id: 'csc-de-3',
          code: 'Đề số 3',
          title: 'Đề 3 · Cấp số cộng (Tổng hợp & Tư duy)',
          durationMin: 45,
          totalPoints: 10,
          matrixNote: 'Mức 1: 4 câu (3,0đ) · Mức 2: 3 câu (3,0đ) · Mức 3: 2 câu (2,5đ) · Mức 4: 1 câu (1,5đ)',
          questions: [
            {
              num: 1,
              level: 1,
              levelName: 'Mức 1 · Nhận biết',
              points: 0.75,
              topicTag: 'Nhận diện CSC',
              question: String.raw`Trong hai dãy số sau, dãy nào là cấp số cộng? Nếu là cấp số cộng, hãy tìm $u_1$ và công sai $d$:
              <br>a) $u_n = \dfrac{3n - 1}{2}$ ($n \ge 1$); &nbsp;&nbsp; b) $v_n = 2^n + 1$ ($n \ge 1$).`,
              hint: String.raw`Tính hiệu $u_{n+1} - u_n$ ở câu a; thử 3 số hạng đầu ở câu b.`,
              answer: String.raw`a) Là CSC ($u_1 = 1,\ d = \dfrac{3}{2}$); b) Không phải CSC.`,
              solution: String.raw`
                <p><strong>a) (0,50đ):</strong> Với mọi $n \ge 1$, ta có $u_{n+1} - u_n = \dfrac{3(n+1) - 1}{2} - \dfrac{3n - 1}{2} = \dfrac{3}{2}$ (không đổi) $\Rightarrow$ là CSC có $u_1 = 1,\ d = \dfrac{3}{2}$.</p>
                <p><strong>b) (0,25đ):</strong> $v_1 = 3,\ v_2 = 5,\ v_3 = 9$. Vì $v_2 - v_1 = 2 \ne v_3 - v_2 = 4$ nên không phải CSC.</p>`
            },
            {
              num: 2,
              level: 1,
              levelName: 'Mức 1 · Nhận biết',
              points: 0.75,
              topicTag: 'CSC phân số',
              question: String.raw`Cho cấp số cộng $(u_n)$ có $u_1 = \dfrac{1}{2}$ và công sai $d = \dfrac{3}{2}$. Tính $u_9$ và $u_{17}$.`,
              hint: String.raw`Thay vào $u_n = u_1 + (n - 1)d$ và rút gọn phân số.`,
              answer: String.raw`$u_9 = \dfrac{25}{2} = 12{,}5;\ u_{17} = \dfrac{49}{2} = 24{,}5$.`,
              solution: String.raw`
                <p>• <strong>(0,35đ):</strong> $u_9 = \dfrac{1}{2} + 8\cdot\dfrac{3}{2} = \dfrac{1}{2} + 12 = \dfrac{25}{2} = 12{,}5$.</p>
                <p>• <strong>(0,40đ):</strong> $u_{17} = \dfrac{1}{2} + 16\cdot\dfrac{3}{2} = \dfrac{1}{2} + 24 = \dfrac{49}{2} = 24{,}5$.</p>`
            },
            {
              num: 3,
              level: 1,
              levelName: 'Mức 1 · Nhận biết',
              points: 0.75,
              topicTag: 'Tổng CSC giảm',
              question: String.raw`Cho cấp số cộng $(u_n)$ có $u_1 = 50$ và công sai $d = -4$. Tính tổng $15$ số hạng đầu tiên $S_{15}$.`,
              hint: String.raw`Thay $n = 15,\ u_1 = 50,\ d = -4$ vào công thức $S_n$.`,
              answer: String.raw`$S_{15} = 330$.`,
              solution: String.raw`
                <p><strong>(0,25đ):</strong> Dùng $S_{15} = \dfrac{15\,[2u_1 + 14d]}{2}$.</p>
                <p><strong>(0,50đ):</strong> Tính ra:</p>
                $$S_{15} = \frac{15\,[100 + 14\cdot(-4)]}{2} = \frac{15\cdot 44}{2} = 330$$`
            },
            {
              num: 4,
              level: 1,
              levelName: 'Mức 1 · Nhận biết',
              points: 0.75,
              topicTag: 'Tính chất 3 số',
              question: String.raw`Tìm số thực $x$ để ba số $x - 3;\ 12;\ 2x + 3$ theo thứ tự lập thành một cấp số cộng.`,
              hint: String.raw`Tổng hai số ngoài bằng 2 lần số ở giữa: $(x - 3) + (2x + 3) = 2\cdot 12$.`,
              answer: String.raw`$x = 8$.`,
              solution: String.raw`
                <p><strong>(0,25đ):</strong> Điều kiện CSC: $(x - 3) + (2x + 3) = 2\cdot 12$.</p>
                <p><strong>(0,50đ):</strong> Thu gọn: $3x = 24 \iff x = 8$. (Ba số là $5;\ 12;\ 19$).</p>`
            },
            {
              num: 5,
              level: 2,
              levelName: 'Mức 2 · Thông hiểu',
              points: 1.0,
              topicTag: 'Đếm số hạng dương',
              question: String.raw`Cho cấp số cộng $(u_n)$ có $u_1 = 42$ và công sai $d = -3$.
              <br>a) Số $0$ là số hạng thứ bao nhiêu của cấp số cộng?
              <br>b) Có bao nhiêu số hạng dương trong cấp số cộng này?`,
              hint: String.raw`Viết $u_n = 45 - 3n$, rồi giải $u_n = 0$ và bất phương trình $u_n > 0$.`,
              answer: String.raw`a) Thứ $15$; b) Có $14$ số hạng dương.`,
              solution: String.raw`
                <p><strong>(0,25đ):</strong> Số hạng tổng quát $u_n = 42 + (n - 1)(-3) = 45 - 3n$.</p>
                <p><strong>a) (0,35đ):</strong> Giải $u_n = 0 \iff 45 - 3n = 0 \iff n = 15$. Vậy $0$ là số hạng thứ $15$.</p>
                <p><strong>b) (0,40đ):</strong> $u_n > 0 \iff 45 - 3n > 0 \iff n < 15$. Vì $n \in \mathbb{N}^*$ nên $n \in \{1; 2; \dots; 14\}$: có đúng $14$ số hạng dương.</p>`
            },
            {
              num: 6,
              level: 2,
              levelName: 'Mức 2 · Thông hiểu',
              points: 1.0,
              topicTag: 'Hệ uₖ và Sₘ',
              question: String.raw`Cho cấp số cộng $(u_n)$ biết $u_5 = 19$ và tổng $6$ số hạng đầu $S_6 = 78$. Tìm số hạng đầu $u_1$ và công sai $d$.`,
              hint: String.raw`Chuyển $u_5 = u_1 + 4d = 19$ và $S_6 = 3(2u_1 + 5d) = 78$ thành hệ 2 phương trình.`,
              answer: String.raw`$u_1 = 3,\ d = 4$.`,
              solution: String.raw`
                <p><strong>(0,50đ):</strong> Ta có hệ $\begin{cases} u_1 + 4d = 19 \\ 3(2u_1 + 5d) = 78 \end{cases} \iff \begin{cases} u_1 + 4d = 19 \\ 2u_1 + 5d = 26 \end{cases}$.</p>
                <p><strong>(0,50đ):</strong> Nhân PT đầu với $2$ rồi trừ PT sau: $3d = 12 \iff d = 4$, suy ra $u_1 = 19 - 16 = 3$.</p>`
            },
            {
              num: 7,
              level: 2,
              levelName: 'Mức 2 · Thông hiểu',
              points: 1.0,
              topicTag: 'Tìm x (PT bậc 2)',
              question: String.raw`Tìm tất cả các giá trị thực của $x$ để ba số $x^2 + 1;\ 2x + 2;\ 2x$ theo thứ tự lập thành một cấp số cộng.`,
              hint: String.raw`Lập PT bậc 2 từ $(x^2 + 1) + 2x = 2(2x + 2)$.`,
              answer: String.raw`$x = -1$ hoặc $x = 3$.`,
              solution: String.raw`
                <p><strong>(0,50đ):</strong> Điều kiện CSC: $(x^2 + 1) + 2x = 2(2x + 2) \iff x^2 - 2x - 3 = 0$.</p>
                <p><strong>(0,50đ):</strong> Giải PT bậc 2: $(x + 1)(x - 3) = 0 \iff x = -1$ hoặc $x = 3$. (Cả hai đều cho CSC hợp lệ có $d = -2$).</p>`
            },
            {
              num: 8,
              level: 3,
              levelName: 'Mức 3 · Vận dụng',
              points: 1.25,
              topicTag: 'Hệ đối xứng uₖ & S₂₀',
              question: String.raw`Cho cấp số cộng $(u_n)$ thỏa mãn $\begin{cases} u_1 + u_3 + u_5 = 27 \\ u_2 + u_6 = 22 \end{cases}$. Tìm $u_1,\ d$ và tính tổng $20$ số hạng đầu $S_{20}$.`,
              hint: String.raw`Mẹo nhanh: $u_1 + u_5 = 2u_3 \Rightarrow 3u_3 = 27$, và $u_2 + u_6 = 2u_4 = 22$!`,
              answer: String.raw`$u_1 = 5,\ d = 2,\ S_{20} = 480$.`,
              solution: String.raw`
                <p><strong>(0,50đ):</strong> Dùng tính chất đối xứng: $u_1 + u_3 + u_5 = 3u_3 = 27 \Rightarrow u_3 = 9$; và $u_2 + u_6 = 2u_4 = 22 \Rightarrow u_4 = 11$.</p>
                <p><strong>(0,25đ):</strong> Suy ngay $d = u_4 - u_3 = 2$ và $u_1 = u_3 - 2d = 5$.</p>
                <p><strong>(0,50đ):</strong> Tính tổng $20$ số hạng đầu:</p>
                $$S_{20} = \frac{20\,[2\cdot 5 + 19\cdot 2]}{2} = 10\cdot 48 = 480$$`
            },
            {
              num: 9,
              level: 3,
              levelName: 'Mức 3 · Vận dụng',
              points: 1.25,
              topicTag: 'Thực tế so sánh lương',
              question: String.raw`Một công ty đề xuất hai phương án trả lương thực tập trong $12$ tháng:
              <br>• <strong>Phương án A:</strong> Trả cố định $7{,}5$ triệu đồng/tháng.
              <br>• <strong>Phương án B:</strong> Tháng đầu trả $5$ triệu đồng, từ tháng thứ hai trở đi mỗi tháng tăng thêm $0{,}5$ triệu đồng.
              <br>Tính tổng thu nhập sau $12$ tháng của mỗi phương án và cho biết phương án nào lợi hơn (nhiều hơn bao nhiêu triệu)?`,
              hint: String.raw`Phương án A nhân đều $12$; Phương án B dùng $S_{12}$ của CSC có $u_1 = 5,\ d = 0{,}5$.`,
              answer: String.raw`A: $90$ triệu · B: $93$ triệu → Phương án B lợi hơn $3$ triệu.`,
              solution: String.raw`
                <p><strong>(0,35đ):</strong> Tổng thu nhập Phương án A: $12 \times 7{,}5 = 90$ (triệu đồng).</p>
                <p><strong>(0,55đ):</strong> Lương Phương án B lập thành CSC có $u_1 = 5,\ d = 0{,}5,\ n = 12$:</p>
                $$S_{12} = \frac{12\,[2\cdot 5 + 11\cdot 0{,}5]}{2} = 6\cdot 15{,}5 = 93\text{ (triệu đồng)}$$
                <p><strong>(0,35đ):</strong> Vì $93 > 90$ nên Phương án B lợi hơn Phương án A đúng $3$ triệu đồng.</p>`
            },
            {
              num: 10,
              level: 4,
              levelName: 'Mức 4 · Vận dụng cao (Thuần CSC)',
              points: 1.5,
              topicTag: 'Đặt đối xứng 4 số',
              question: String.raw`Tìm bốn số hạng liên tiếp của một cấp số cộng biết tổng của chúng bằng $24$ và tổng các bình phương của chúng bằng $164$.`,
              hint: String.raw`Đặt đối xứng 4 số là $a - 3k,\ a - k,\ a + k,\ a + 3k$ (công sai $d = 2k$) để triệt tiêu ngay ẩn $k$ trong tổng!`,
              answer: String.raw`$3;\ 5;\ 7;\ 9$ (hoặc $9;\ 7;\ 5;\ 3$).`,
              solution: String.raw`
                <p><strong>(0,25đ):</strong> Đặt 4 số hạng liên tiếp của CSC là $a - 3k,\ a - k,\ a + k,\ a + 3k$ (công sai $d = 2k$).</p>
                <p><strong>(0,25đ):</strong> Tổng bằng $24$: $(a - 3k) + (a - k) + (a + k) + (a + 3k) = 24 \iff 4a = 24 \iff a = 6$.</p>
                <p><strong>(0,50đ):</strong> Tổng bình phương bằng $164$:</p>
                $$(6-3k)^2 + (6-k)^2 + (6+k)^2 + (6+3k)^2 = 164$$
                $$\iff 4\cdot 36 + 20k^2 = 164 \iff 20k^2 = 20 \iff k = \pm 1$$
                <p><strong>(0,50đ):</strong> Với $k = 1$ ta được $3;\ 5;\ 7;\ 9$; với $k = -1$ ta được $9;\ 7;\ 5;\ 3$.</p>`
            }
          ]
        }
      ]
    },
    {
      ch: 3,
      short: 'CĐ 3 · Thống kê',
      name: 'Chặng 3 · Mẫu số liệu ghép nhóm',
      status: 'coming_soon',
      slideStart: 17,
      formulaCh: 3,
      description: 'Bộ 3 đề kiểm tra 45 phút (Số trung bình, Hiệu chỉnh nhóm rời rạc, Mốt, Trung vị & Tứ phân vị) sẽ được cập nhật tiếp theo.'
    },
    {
      ch: 4,
      short: 'CĐ 4 · HHKG',
      name: 'Chặng 4 · Quan hệ song song Không gian',
      status: 'coming_soon',
      slideStart: 23,
      formulaCh: 4,
      description: 'Bộ 3 đề kiểm tra 45 phút (Giao tuyến, Giao điểm, Đường // Mặt, Mặt // Mặt, Thales KG & Phép chiếu song song) sẽ được bổ sung tại đây.'
    },
    {
      ch: 5,
      short: 'CĐ 5 · Giới hạn',
      name: 'Chặng 5 · Giới hạn & Hàm số liên tục',
      status: 'coming_soon',
      slideStart: 29,
      formulaCh: 5,
      description: 'Bộ 3 đề kiểm tra 45 phút (Giới hạn dãy số, Giới hạn hàm số, Bẫy x → −∞, Liên tục & Định lí GTTG) sẽ được cập nhật tại đây.'
    }
  ];
})();

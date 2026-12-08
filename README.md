# Slide Ôn Thi & Luyện Bài Tập Toán 11 — Cuối Học Kỳ 1 (GDPT 2018)

Bộ **36 slide tương tác** gồm **24 slide Lý thuyết cô đọng** và **12 slide Bài tập thực hành chấm điểm tự động** bao quát toàn diện 5 chuyên đề Toán 11 Học kỳ 1 (áp dụng thống nhất cho cả 3 bộ sách **Kết nối tri thức**, **Chân trời sáng tạo**, **Cánh diều**), tối ưu tuyệt đối cho màn hình **iPhone 14 (390×844px)** và sẵn sàng triển khai lên **GitHub Pages**.

## Tính năng nổi bật

- **24 slide Lý thuyết + Ví dụ giải từng bước:** Công thức KaTeX sắc nét, 7 hình vẽ SVG thích ứng Sáng/Tối, hộp cảnh báo bẫy mất điểm.
- **12 slide Bài tập tương tác (27 câu chấm tự động + 3 bài tự luận tự luyện):**
  - **15 câu Trắc nghiệm 4 lựa chọn:** Chấm ngay khi chạm, tô màu đáp án đúng/sai và hiện lời giải chi tiết.
  - **3 câu Đúng / Sai 4 ý chuẩn Bộ GD (12 mệnh đề):** Chấm điểm đúng thang `0,1 · 0,25 · 0,5 · 1,0đ` kèm giải thích từng ý.
  - **9 câu Trả lời ngắn điền số:** Tối ưu bàn phím số iPhone (font `16px` không bị Safari auto-zoom), tự hiểu cả dấu phẩy `,`, dấu chấm `.` và phân số `a/b`.
  - **Bài Tự luận tự luyện:** Có nút **Gợi ý nhanh** và **Xem bài giải từng bước** chuẩn biểu điểm.
- **Mục lục thông minh:** Lọc nhanh 3 tab **Tất cả (36) · Lý thuyết (24) · Bài tập (12)**, lưu tự động điểm thực hành & checklist vào `localStorage`.

## Cấu trúc thư mục

```text
toan11-hk1-slides/
├── index.html               # Trang chính (Be Vietnam Pro + KaTeX 0.16.11 + PWA manifest)
├── manifest.json            # Cấu hình Web App (Add to Home Screen trên iPhone)
├── .nojekyll                # Bảo đảm GitHub Pages phục vụ file tĩnh nguyên vẹn
├── css/styles.css           # Giao diện iPhone 14 chuẩn, Sáng/Tối, 0% cắt góc
├── js/slides-data.js        # Dữ liệu 36 slide (24 lý thuyết + 12 bài tập tương tác)
├── js/app.js                # Engine điều hướng, chấm điểm tự động, lưu tiến độ
├── docs/research-toan11-hk1.md
└── README.md
```

## Cách đưa lên GitHub Pages & mở trên iPhone 14

1. **Tạo Repository mới trên GitHub:**
   - Truy cập [github.com/new](https://github.com/new), đặt tên (VD: `toan11-hk1-slides`), chọn chế độ **Public** rồi bấm **Create repository**.
2. **Đẩy toàn bộ code lên nhánh `main`:**
   ```powershell
   cd C:\Users\Ken\.gemini\antigravity\scratch\toan11-hk1-slides
   git init
   git add .
   git commit -m "Bo 36 slide on thi va bai tap tuong tac Toan 11 HK1"
   git branch -M main
   git remote add origin https://github.com/<ten-github-cua-ban>/toan11-hk1-slides.git
   git push -u origin main
   ```
3. **Bật GitHub Pages:**
   - Trên GitHub, vào **Settings** → **Pages**.
   - Tại mục **Build and deployment** → **Source**, chọn **Deploy from a branch**.
   - Chọn nhánh **`main`** và thư mục **`/ (root)`** → bấm **Save**.
   - Chờ khoảng 1–2 phút, trang web sẽ sẵn sàng tại:
     `https://<ten-github-cua-ban>.github.io/toan11-hk1-slides/`
4. **Mở trên iPhone 14 như ứng dụng thật:**
   - Mở link GitHub Pages bằng **Safari** trên iPhone 14.
   - Chạm nút **Chia sẻ (Share)** ở cạnh dưới → chọn **Thêm vào MH chính (Add to Home Screen)** → bấm **Thêm**.
   - Từ giờ bạn có biểu tượng **Toán 11 HK1** ngay trên màn hình chính, mở toàn màn hình chuẩn safe-area iOS!

## Cách xem nhanh trên máy tính

- Nhấp đúp mở thẳng file `index.html`, hoặc chạy server cục bộ:
  ```powershell
  cd C:\Users\Ken\.gemini\antigravity\scratch\toan11-hk1-slides
  python -m http.server 8080
  ```
  Sau đó mở `http://localhost:8080`. Dùng phím mũi tên `← / →` để chuyển slide và thanh điều khiển phía trên khung máy để chuyển đổi **Khung iPhone 14 (390×844)** ↔ **Toàn màn hình** hoặc **Sáng / Tối**.

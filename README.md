# Học Toán 11 HK1 Từ Số 0 — 36 Slide Tương Tác & Kịch Bản Giáo Viên (GDPT 2018)

Bộ học liệu **36 slide tương tác** thiết kế chuyên biệt cho **người mới bắt đầu hoàn toàn từ số 0** ôn thi Toán 11 Cuối Học kỳ 1 (thống nhất cho cả 3 bộ sách **Kết nối tri thức**, **Chân trời sáng tạo**, **Cánh diều**), tối ưu tuyệt đối cho màn hình **iPhone 14 (390×844px)** và triển khai trực tiếp trên **GitHub Pages**.

## 2 Đường dẫn GitHub Pages song song

- **Bản chiếu & tự học cho Học sinh:** [`https://khenggg.github.io/toan11-hk1-slides/`](https://khenggg.github.io/toan11-hk1-slides/)
- **Bản Kịch bản lời giảng cầm tay cho Giáo viên (khớp 1-to-1):** [`https://khenggg.github.io/toan11-hk1-slides/script.html`](https://khenggg.github.io/toan11-hk1-slides/script.html)

## Triết lý sư phạm: 16 Micro-Module xen kẽ 1-1 (`I Do → We Do → You Do`)

Thay vì nhồi nhét hàng chục slide lý thuyết liền mạch khiến người mới quá tải, bộ bài giảng chia nhỏ toàn bộ 5 chuyên đề thành **16 bài siêu nhỏ** xen kẽ 1-1 (**18 slide Giảng bài `I Do`** + **18 slide Thực hành `We Do → You Do`**):

1. **Slide lẻ (`I Do · Học 1 ý`):** Trực giác đời thường (bánh xe đồng hồ, bậc cầu thang, video viral, 2 trang vở, chia bánh cho 1 tỷ người, vẽ không nhấc bút) + đúng 1 công thức cốt lõi + hình vẽ SVG rõ nét + hộp *Vắc-xin tránh lỗi sai hay gặp*.
2. **Slide chẵn (`We Do → You Do · Làm ngay`):** 1 ví dụ dẫn dắt bấm mở từng bước (có giải thích *"Vì sao làm vậy?"*) + bài tập tương tác chấm điểm ngay tại chỗ với lời giải ấm áp, dễ hiểu.

## Hệ thống Thực hành Tự động (35 câu chấm điểm + 2 bài Tự luận chuẩn biểu điểm)

- **20 câu Trắc nghiệm 4 lựa chọn:** Đảo đều đáp án đúng **A / B / C / D (5 / 5 / 5 / 5)**, độ dài 4 phương án cân bằng, chấm ngay khi chạm kèm giải thích rõ ràng.
- **4 câu Đúng / Sai 4 ý chuẩn Bộ GD (16 mệnh đề):** Chấm điểm chuẩn thang `0,10 · 0,25 · 0,50 · 1,00đ` kèm giải thích từng ý.
- **11 câu Trả lời ngắn điền số:** Input `16px` chống auto-zoom trên iOS Safari, tự nhận cả dấu phẩy `,`, dấu chấm `.` và phân số `a/b`.
- **Tự luận chuẩn biểu điểm & Checklist 6 việc:** Nút *Gợi ý nhanh* + mở từng bước + Bảng Tổng Kết Điểm tự động lưu qua `localStorage`.

## Chế độ Kịch bản cầm tay cho Giáo viên (`script.html`)

- **Đồng bộ 1-to-1** với toàn bộ 36 slide chiếu (`#slide-N` deep-link + nút `Xem slide chiếu ↗` mở đúng trang đang dạy).
- **Chỉnh cỡ chữ nhanh `A-` / `A+`** (4 nấc `14px → 18,5px`) để cầm iPhone 14 liếc qua là đọc rõ ngay trên bục giảng.
- **Đồng hồ bấm giờ tích hợp** (`00:00 · Bắt đầu / Dừng / ↺`) giữ nhịp bài giảng chuẩn 90 phút.
- **5 khối quét mắt trong 1 giây:** 🎯 Mục tiêu · 🎙️ Lời giảng mẫu (văn nói tự nhiên) · 👉 Thao tác bảng/slide · 💬 Hỏi lớp (CFU 30 giây) · ✅ Chốt đáp án nhanh + lỗi học sinh hay chọn nhầm.
- **Bản in / đọc Markdown:** Toàn bộ kịch bản 36 slide cũng có sẵn tại [`docs/speaker-script-36-slides.md`](docs/speaker-script-36-slides.md).

## Cấu trúc thư mục

```text
toan11-hk1-slides/
├── index.html                        # Bản chiếu & tự học cho Học sinh (36 slide)
├── script.html                       # Bản Kịch bản lời giảng cầm tay cho Giáo viên (36 slide)
├── manifest.json                     # Cấu hình PWA (Add to Home Screen trên iPhone 14)
├── .nojekyll                         # Giữ nguyên file tĩnh trên GitHub Pages
├── css/
│   ├── styles.css                    # Hệ thống UI chuẩn iPhone 14 (390×844, Sáng/Tối, 0% cắt góc)
│   └── script.css                    # Style bổ trợ cho chế độ Kịch bản Giáo viên (A-/A+, Timer, 5 thẻ)
├── js/
│   ├── slides-data.js                # Dữ liệu 36 slide (18 I Do + 18 Thực hành · 35 câu chấm tự động)
│   ├── app.js                        # Engine bản chiếu Học sinh, chấm điểm tự động & lưu tiến độ
│   ├── script-data.js                # Dữ liệu kịch bản lời giảng 36/36 slide đồng bộ 1-to-1
│   └── script-app.js                 # Engine Kịch bản Giáo viên (A-/A+, Stopwatch, đồng bộ #slide-N)
├── docs/
│   ├── research-toan11-hk1.md        # Tài liệu nghiên cứu chương trình Toán 11 HK1 (GDPT 2018)
│   └── speaker-script-36-slides.md   # Bản kịch bản lời giảng đầy đủ dạng Markdown (đọc GitHub / in A4)
└── README.md
```

## Cách chạy nhanh trên máy tính & iPhone 14

- **Trên máy tính:** Mở trực tiếp `index.html` (Học sinh) hoặc `script.html` (Giáo viên), hoặc chạy local server:
  ```powershell
  cd C:\Users\Ken\.gemini\antigravity\scratch\toan11-hk1-slides
  python -m http.server 8080
  ```
  Dùng phím mũi tên `← / →` để chuyển slide và thanh trên cùng để chuyển **Khung iPhone 14 (390×844)** ↔ **Toàn màn hình** hoặc **Sáng / Tối**.
- **Trên iPhone 14:** Mở link GitHub Pages bằng **Safari** → chạm **Chia sẻ (Share)** → **Thêm vào MH chính (Add to Home Screen)** để dùng toàn màn hình chuẩn `safe-area-inset` như ứng dụng thật.

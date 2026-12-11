# An Cư Management — Tài liệu Training & Ôn thi Vấn đáp (.NET 10 WinForms)

Cẩm nang học tập & trình diễn trực quan cho phần mềm **Quản lý Chung cư An Cư** (chuẩn Mobile-First, sẵn sàng deploy lên **Vercel** từ GitHub).

## Cấu trúc thư mục

```text
Training/
├── index.html                  # Giao diện web ôn tập tương tác (desktop + mobile)
├── vercel.json                 # Cấu hình deploy tĩnh cho Vercel
├── css/styles.css              # Giao diện responsive chuẩn mobile + lightbox
├── js/app.js                   # Lọc theo vai trò, checklist tiến độ, phóng to ảnh
├── docs/                       # Tài liệu Markdown lưu trữ đọc trực tiếp trên GitHub
│   ├── 01-tong-quan-app.md
│   ├── 02-thao-tac-theo-chu-the.md
│   └── 03-chuyen-sau-nguyen-thanh-nam.md
└── assets/screenshots/         # 19 ảnh chụp thật đã chú thích từng nút bấm
```

## Cách mở xem nhanh

1. **Trên máy tính**: Mở trực tiếp `index.html` bằng trình duyệt hoặc chạy `python -m http.server 8080` trong thư mục `Training/`.
2. **Deploy lên Vercel để xem trên điện thoại**:
   - Đăng nhập [vercel.com](https://vercel.com) → **Add New → Project** → chọn repo GitHub này.
   - **Framework Preset**: `Other` (Static HTML).
   - **Root Directory**: `./` → bấm **Deploy**.

# ISTQB CTFL v4.0 — Web Luyện Thi & Ôn Tập Lý Thuyết

Nền tảng luyện thi chứng chỉ **ISTQB CTFL v4.0** full-stack sử dụng **Next.js 15 (App Router + Tailwind CSS)**, **Node.js + Express + TypeScript**, và **MongoDB Atlas**.

## Tính năng chính
- **Luyện tập tức thì (`/practice`):** Chọn đáp án → hiện kết quả đúng/sai ngay, giải thích song ngữ (Tiếng Việt + Official English), mở nhanh thẻ lý thuyết theo mã `FL-x.y.z`, phím tắt `A-E` và `←/→`.
- **Thi thử tính giờ (`/exam`):** Đề 40 câu ngẫu nhiên chuẩn tỷ trọng 6 chương (60 phút hoặc 75 phút), thi theo chương, hoặc thi theo 16 bộ đề gốc; có bảng điều hướng câu hỏi, cắm cờ xem lại, tự lưu tiến độ và phân tích điểm yếu theo 6 chương sau khi nộp.
- **Kho câu sai thông minh (`/mistakes`):** Tự động lưu mọi câu chọn sai; trả lời đúng 2 lần liên tiếp tự chuyển sang *Đã thuộc (Mastered)*; hỗ trợ Bookmark và Ghi chú cá nhân.
- **Ôn tập lý thuyết (`/theory`):** Tóm tắt 6 chương CTFL v4.0 tiếng Việt (phủ 77/77 mã LO), bảng công thức & bẫy thi, bấm 1 chạm để luyện câu hỏi của từng mục.

## Chạy cục bộ (Local Development)

### 1. Backend (Node.js + MongoDB Atlas)
```bash
cd backend
npm install
# Kiểm tra backend/.env đã có MONGODB_URI, JWT_SECRET, PORT, FRONTEND_URL
npm run seed   # Nạp 604 câu hỏi & 6 chương lý thuyết lên MongoDB Atlas
npm run dev    # Chạy tại http://localhost:5000
```

### 2. Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev    # Chạy tại http://localhost:3000
```

## Hướng dẫn Deploy lên Production

### A. Deploy Backend lên Render (hoặc Railway)
1. Push thư mục `istqb-web/` lên GitHub (file `.env` đã nằm trong `.gitignore` nên không bị lộ mật khẩu).
2. Trên **Render**, chọn **New → Blueprint** (tự đọc `render.yaml`) hoặc **New Web Service** với `Root Directory = backend`, `Build Command = npm install && npm run build`, `Start Command = npm start`.
3. Thêm biến môi trường:
   - `MONGODB_URI`: chuỗi kết nối MongoDB Atlas (nhớ bật Network Access `0.0.0.0/0` trên MongoDB Atlas để Render kết nối được).
   - `JWT_SECRET`: chuỗi bí mật ngẫu nhiên.
   - `FRONTEND_URL`: domain Vercel của bạn (ví dụ `https://istqb-prep.vercel.app`).

### B. Deploy Frontend lên Vercel
1. Trên **Vercel**, chọn **Add New Project** → trỏ vào repo GitHub và đặt **Root Directory = `frontend`**.
2. Thêm biến môi trường:
   - `NEXT_PUBLIC_API_URL`: URL backend Render của bạn (ví dụ `https://istqb-web-backend.onrender.com`).
3. Bấm **Deploy** — xong!

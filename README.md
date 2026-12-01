# 🎓 ISTQB CTFL v4.0 / v4.0.1 — Full-Stack Exam Prep & Bilingual Study Platform

[![Next.js](https://img.shields.io/badge/Next.js-15.5-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express.js-4.x-000000?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed-Vercel-000000?logo=vercel)](https://istqb-ctfl-frontend.vercel.app)

Nền tảng ôn luyện chứng chỉ **ISTQB Certified Tester Foundation Level (CTFL v4.0 / v4.0.1)** full-stack, kết hợp **604 câu hỏi đã lọc trùng từ 16 bộ đề**, **tài liệu lý thuyết song ngữ Anh–Việt (77 Learning Objectives)**, **Sơ đồ tư duy 6 chương có zoom to/nhỏ**, **đối chiếu & bôi vàng đoạn lý thuyết trọng tâm theo từng câu**, **dịch câu hỏi + đáp án + giải thích sang Tiếng Việt**, và **kho ôn câu sai lặp lại ngắt quãng**.

🌐 **Live Demo:** https://istqb-ctfl-frontend.vercel.app  
⚙️ **Backend API:** https://istqb-ctfl-backend.vercel.app/api/health

---

## Mục lục

1. [Điểm nổi bật dành cho Nhà tuyển dụng (Engineering Highlights)](#-điểm-nổi-bật-dành-cho-nhà-tuyển-dụng-engineering-highlights)
2. [Kiến trúc hệ thống (System Architecture)](#-kiến-trúc-hệ-thống-system-architecture)
3. [Hướng dẫn sử dụng chi tiết cho người mới (kèm ảnh màn hình)](#-hướng-dẫn-sử-dụng-chi-tiết-cho-người-mới)
4. [Cấu trúc thư mục](#-cấu-trúc-thư-mục)
5. [Hướng dẫn cài đặt & chạy Local](#-hướng-dẫn-cài-đặt--chạy-local)
6. [Deploy lên Vercel Production](#-deploy-lên-vercel-production)

---

## 🚀 Điểm nổi bật dành cho Nhà tuyển dụng (Engineering Highlights)

| Khía cạnh | Giải pháp kỹ thuật đã triển khai |
| :--- | :--- |
| **Data Extraction & Deduplication Pipeline** | Xử lý 16 bộ đề gốc (ISTQB Sample A–D, ASTQB Sample #3–#4, Bộ đề 01–10), trích xuất bảng biểu, hình ảnh và khử trùng lặp thành **604 câu hỏi chuẩn hóa** gắn ánh xạ `learning_objective`, `k_level`, `chapter`, `also_in_exams`. |
| **Post-Reveal Theory Highlighting Engine** | Engine ánh xạ ngữ nghĩa phía client ([`theoryMatch.ts`](istqb-web/frontend/src/lib/theoryMatch.ts)) tự đối chiếu từng câu hỏi với 77 mục Syllabus (kể cả 49 câu không có sẵn mã LO bằng section/keyword fallback), chỉ kích hoạt sau khi người dùng **Xem đáp án** (`revealResult === true`) để không lộ gợi ý sớm, đồng thời **bôi vàng (`<mark>`)** chính xác đoạn & từ khóa liên quan cả trên thẻ câu hỏi lẫn trong ngăn kéo lý thuyết. |
| **Interactive Zoom/Pan Tree Mind Map** | Tự xây dựng engine bố cục cây phân nhánh ngang trái → phải + kết nối SVG orthogonal ([`MindMapViewer.tsx`](istqb-web/frontend/src/components/MindMapViewer.tsx)) hỗ trợ zoom theo con trỏ chuột (`25%–250%`), kéo di chuyển (drag pan), vừa khung (`Fit`), đóng/mở nhánh, tìm kiếm bôi vàng song ngữ và chuyển đổi **Song ngữ / Tiếng Việt / English** cho cả 6 chương. |
| **On-Demand Translation + MongoDB Caching** | API `POST /api/practice/translate` dịch toàn bộ đề bài, từng đáp án A–E và giải thích sang Tiếng Việt, sau đó cache trực tiếp vào MongoDB (`question_vi`, `options_vi`, `explanation_vi`) để các lần truy cập sau phản hồi tức thì mà vẫn bảo toàn bản giải thích biên soạn sẵn. |
| **Hybrid Session Persistence** | Tiến độ luyện tập (`/practice`), vị trí câu thi thử (`/exam/[sessionId]`) và bộ lọc ôn câu sai (`/mistakes`) được lưu tức thì ở `localStorage` và đồng bộ bất đồng bộ lên MongoDB (`User.practiceState`), giữ nguyên đúng câu đang làm, thứ tự trộn câu và đáp án đã chọn khi F5 hoặc đổi thiết bị. |
| **Weighted Mock Exam & Mastery Bank** | Sinh đề thi thử 40 câu theo đúng tỷ trọng chuẩn CTFL v4.0 (Ch.1: 8, Ch.2: 6, Ch.3: 5, Ch.4: 11, Ch.5: 8, Ch.6: 2); tự động phân tích điểm yếu theo từng chương; **Kho câu sai** yêu cầu trả lời đúng **2 lần liên tiếp** mới chuyển sang *Đã thuộc (Mastered)*. |

---

## 🏗️ Kiến trúc hệ thống (System Architecture)

```mermaid
flowchart LR
  User["Browser (Next.js 15 App Router)"] -->|"JWT Auth + REST JSON"| API["Express.js API (Vercel Serverless)"]
  API -->|"Mongoose ODM"| DB["MongoDB Atlas (Users, Questions, Theory, ExamSessions, Mistakes)"]
  API -->|"On-demand EN -> VI (Cached in DB)"| TR["Translation Service"]
  User -->|"Local Instant Restore"| LS["localStorage (Practice/Exam/MindMap State)"]
```

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Lucide Icons.
- **Backend**: Node.js, Express, TypeScript, Mongoose, JWT (`bcryptjs` password hashing, `helmet`, CORS).
- **Database**: MongoDB Atlas (5 collections: `users`, `questions`, `theories`, `examsessions`, `mistakes`, `examsets`).
- **Hosting**: Tách 2 project độc lập trên **Vercel** (`istqb-ctfl-frontend` & `istqb-ctfl-backend`).

---

## 📖 Hướng dẫn sử dụng chi tiết cho người mới

### Bước 1: Trang Tổng quan & Đăng nhập tài khoản (`/`)
- Bạn có thể xem **Lý thuyết** và **Sơ đồ tư duy** ngay ở chế độ khách.
- Để mở khóa **604 câu hỏi trắc nghiệm**, **Thi thử tính giờ**, **Dịch Tiếng Việt** và **Kho câu sai**, bấm **Đăng nhập** hoặc **Tạo tài khoản** ở góc phải trên cùng (chỉ cần Tên, Email, Mật khẩu; mọi dữ liệu đang làm ở chế độ khách sẽ tự đồng bộ theo tài khoản).

![Trang Tổng quan hệ thống](docs/screenshots/01-overview.png)

---

### Bước 2: Ôn tập Lý thuyết Chuẩn Song Ngữ Anh – Việt (`/theory`)
- Vào mục **Lý thuyết** trên thanh điều hướng để học toàn bộ **6 chương Syllabus CTFL v4.0.1**.
- Hỗ trợ 3 chế độ hiển thị: **Song ngữ Anh–Việt**, **Chỉ Tiếng Việt**, **Chỉ English**, kèm ô **Tìm kiếm** thuật ngữ/mã `FL-x.y.z` và bảng **Công thức & Quy tắc nhớ nhanh** (Three-Point, 2-value/3-value BVA, Branch vs Statement...).
- Mỗi mục đều có nút **Đánh dấu đã học** để theo dõi `%` tiến độ và nút **Luyện câu hỏi mục này** hoặc **Sơ đồ tư duy** để nhảy thẳng sang thực hành.

![Trang Lý thuyết song ngữ Anh - Việt](docs/screenshots/02-theory-bilingual.png)

---

### Bước 3: Học hệ thống bằng Sơ đồ tư duy 6 Chương có Zoom (`/mindmap`)
- Vào mục **Sơ đồ tư duy** (hoặc bấm nút **Sơ đồ tư duy** từ trang Lý thuyết) để xem bản đồ kiến thức tổng hợp từ **604 câu hỏi thực tế + Syllabus v4.0.1**.
- **Thao tác trên Sơ đồ tư duy**:
  - **Phóng to / Thu nhỏ**: Bấm nút **`+` / `−`**, cuộn con lăn chuột vào vùng muốn xem, hoặc bấm **Vừa khung** / **100%** / **Toàn màn hình**.
  - **Di chuyển**: Nhấn giữ chuột và kéo trên nền chấm lưới (`pan`).
  - **Đổi ngôn ngữ**: Chuyển linh hoạt giữa **Song ngữ**, **Tiếng Việt** và **English**.
  - **Xem chi tiết & Bẫy thi**: Bấm vào bất kỳ ô nào để mở bảng bên phải xem *Kiến thức trọng tâm*, *Bẫy đề thi hay gặp*, *Mã câu hỏi mẫu* và bấm **Luyện câu hỏi →** cho đúng mục đó.

![Sơ đồ tư duy 6 chương có zoom và bảng bẫy đề thi](docs/screenshots/03-mindmap.png)

---

### Bước 4: Luyện tập câu hỏi, Dịch Tiếng Việt & Bôi vàng Lý thuyết (`/practice`)
1. Vào **Luyện tập**, lọc câu hỏi theo **Chương**, **Mục LO (`FL-x.y.z`)**, **Bộ đề**, **K-Level**, **Tìm từ khóa** hoặc bật **Xáo trộn câu**.
2. Chọn đáp án (hoặc dùng phím tắt `A–E`, `Enter` để kiểm tra, `←/→` chuyển câu).
3. Sau khi bấm **Xem đáp án**:
   - Hệ thống chấm đúng/sai tức thì, hiện giải thích và tự động đối chiếu **Kiến thức tương ứng trong Tập lý thuyết** với các từ khóa & ý chính được **bôi vàng**.
   - Bấm **Dịch câu hỏi & đáp án VI** nếu muốn chuyển toàn bộ đề bài, các phương án A–E và giải thích sang **Tiếng Việt** hoặc **Song ngữ**.
   - Tiến độ câu đang làm được **tự động lưu**: F5 tải lại trang vẫn giữ nguyên đúng câu và lựa chọn của bạn; làm xong một mục có nút **Hoàn thành & Sang mục tiếp theo →** ngay trên màn hình câu hỏi.

![Chế độ Luyện tập với Dịch Tiếng Việt và Bôi vàng trích đoạn lý thuyết](docs/screenshots/04-practice-translate-highlight.png)

- Bấm **Xem & bôi vàng lý thuyết** (hoặc **Mở đoạn bôi vàng trong Lý thuyết →**) để mở ngăn kéo **Lý thuyết nhanh** bên phải — đoạn kiến thức ứng với câu hỏi đang làm sẽ tự động tô vàng và cuộn tới đúng vị trí:

![Ngăn kéo Lý thuyết nhanh bôi vàng trọng tâm](docs/screenshots/06-theory-drawer-highlight.png)

---

### Bước 5: Phòng Thi thử Tính giờ (`/exam` & `/exam/[sessionId]`)
- Chọn một trong 3 hình thức thi tại **Thi thử**:
  1. **Đề thi thử ngẫu nhiên 40 câu (60 phút)** theo chuẩn tỷ trọng 6 chương ISTQB CTFL v4.0.
  2. **Kiểm tra theo từng Chương**.
  3. **Thi thử nguyên vẹn 16 bộ đề gốc** (ISTQB Sample A–D, ASTQB #3–#4, Đề 01–10).

![Trang chọn chế độ Thi thử](docs/screenshots/05-exam-setup.png)

- Trong khi làm bài: Đồng hồ đếm ngược tự động, **Bảng điều hướng câu hỏi (1–40)** hiển thị trạng thái *Đã chọn / Chưa làm / Cắm cờ*, và tự lưu vị trí câu + đáp án khi tải lại trang. Sau khi **Nộp bài**, hệ thống chấm điểm ngay (ngưỡng đạt **65%**), vẽ biểu đồ điểm theo 6 chương và cho phép lọc xem lại các câu sai kèm bôi vàng lý thuyết & dịch Tiếng Việt.

![Màn hình đang làm bài thi 40 câu](docs/screenshots/07-exam-runner.png)

---

### Bước 6: Kho Câu Sai Thông Minh & Lịch sử Thi (`/mistakes` & `/history`)
- Mọi câu làm sai trong **Luyện tập** hoặc **Thi thử** tự động được lưu vào **Kho câu sai**.
- Bấm **Ôn lại ngay** để luyện lại tập trung: khi bạn làm đúng **2 lần liên tiếp**, câu hỏi tự động chuyển sang mục **Đã thuộc (Mastered)**; ngoài ra có thể xem lại các câu đã **Bookmark** và ghi chú cá nhân.

![Kho câu sai thông minh](docs/screenshots/08-mistakes-bank.png)

---

## 📁 Cấu trúc thư mục

```text
FINAL-EXAM/
├── docs/
│   └── screenshots/          # Ảnh chụp màn hình phục vụ README
├── istqb_data/               # Dữ liệu câu hỏi, lý thuyết song ngữ & script trích xuất
│   ├── questions_deduped.json
│   ├── theory_vi.json
│   ├── exams/
│   ├── assets/
│   └── scripts/
└── istqb-web/
    ├── backend/              # Express + TypeScript + Mongoose REST API
    │   ├── src/models/       # User, Question, Theory, ExamSession, Mistake, ExamSet
    │   ├── src/routes/       # auth, questions, exams, mistakes/practice, theory, admin
    │   ├── src/scripts/      # seed.ts (nạp dữ liệu lên MongoDB Atlas)
    │   └── vercel.json
    └── frontend/             # Next.js 15 App Router + Tailwind CSS
        └── src/
            ├── app/          # /, /practice, /exam, /exam/[sessionId], /mistakes, /theory, /mindmap, /history, /admin
            ├── components/   # QuestionCard, TheoryDrawer, MindMapViewer, Navbar, AuthGate
            ├── data/         # mindmaps.ts (Sơ đồ tư duy song ngữ 6 chương)
            └── lib/          # api.ts, highlight.tsx, theoryMatch.ts
```

---

## 💻 Hướng dẫn cài đặt & chạy Local

### Yêu cầu môi trường
- **Node.js** `>= 18`
- **MongoDB Atlas** (hoặc MongoDB local)

### 1. Clone dự án
```bash
git clone https://github.com/betapcode17/istqb-ctfl-platform.git
cd istqb-ctfl-platform
```

### 2. Chạy Backend (`istqb-web/backend`)
```bash
cd istqb-web/backend
npm install
cp .env.example .env
```
Mở `istqb-web/backend/.env` và điền thông tin:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/istqb_prep?retryWrites=true&w=majority
JWT_SECRET=chuoi-bi-mat-ngau-nhien-dai
FRONTEND_URL=http://localhost:3000
```
Nạp dữ liệu 604 câu hỏi & 6 chương lý thuyết lên MongoDB, sau đó khởi chạy server:
```bash
npm run seed
npm run dev
```
Backend chạy tại `http://localhost:5000` (kiểm tra `GET http://localhost:5000/api/health`).

### 3. Chạy Frontend (`istqb-web/frontend`)
```bash
cd ../frontend
npm install
cp .env.example .env.local
```
Kiểm tra `istqb-web/frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```
Chạy ứng dụng:
```bash
npm run dev
```
Mở trình duyệt tại `http://localhost:3000`.

---

## ☁️ Deploy lên Vercel Production

1. **Backend (`istqb-ctfl-backend`)**:
   - Tạo project trên Vercel trỏ tới repository GitHub, đặt **Root Directory = `istqb-web/backend`**.
   - Thêm Environment Variables: `MONGODB_URI`, `JWT_SECRET`, `FRONTEND_URL`.
   - Deploy (`vercel --prod`).
2. **Frontend (`istqb-ctfl-frontend`)**:
   - Tạo project thứ 2 trên Vercel, đặt **Root Directory = `istqb-web/frontend`**.
   - Thêm Environment Variable: `NEXT_PUBLIC_API_URL` trỏ tới domain Vercel của Backend.
   - Deploy (`vercel --prod`).

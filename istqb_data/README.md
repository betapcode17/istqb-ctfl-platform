# ISTQB CTFL Extracted Question Bank (`istqb_data`)

Thư mục này chứa toàn bộ câu hỏi, đáp án, giải thích, bảng biểu và hình ảnh được trích xuất từ 22 file PDF ISTQB CTFL trong workspace, đã kiểm tra và loại bỏ trùng lặp để sẵn sàng tích hợp vào web luyện thi.

## Cấu trúc thư mục

- `questions_deduped.json`: Ngân hàng câu hỏi tổng hợp **đã loại bỏ trùng lặp** (`604` câu hỏi duy nhất từ `610` câu hỏi gốc).
- `theory_vi.md` & `theory_vi.json`: Tài liệu tóm tắt lý thuyết **6 chương ISTQB CTFL v4.0 bằng tiếng Việt**, ánh xạ trực tiếp theo mã `learning_objective` (`FL-x.y.z`) để làm trang "Ôn tập lý thuyết" trên web.
- `all_questions_raw.json`: Toàn bộ `610` câu hỏi gốc trước khi lọc trùng.
- `duplicates_report.json`: Báo cáo chi tiết các câu hỏi trùng lặp đã phát hiện và loại bỏ (kèm `kept_id`, `removed_id`, điểm tương đồng và kiểm tra xung đột đáp án).
- `exams/`: Thư mục chứa `16` file JSON riêng lẻ theo từng bộ đề (`istqb_sample_exam_a..d.json`, `ctfl_4_0_1_sample_3..4.json`, `de_01..10.json`).
- `assets/`: Toàn bộ hình ảnh/biểu đồ (state transition diagram, decision table dạng ảnh, bảng ước lượng...) được trích xuất từ PDF, tham chiếu bằng đường dẫn tương đối (`assets/...`).
- `scripts/`: Bộ script Python tái lập quy trình trích xuất, lọc trùng và kiểm tra dữ liệu (`run_extract.py`, `deduplicate.py`, `validate.py`).

## Schema JSON mỗi câu hỏi

```json
{
  "id": "istqb-a-1",
  "source_exam": "istqb_sample_exam_a",
  "source_label": "ISTQB CTFL v4.0 Sample Exam A (v1.7)",
  "source_files": ["ISTQB_CTFL_v4.0_Sample-Exam-A-Questions_v1.7.pdf", "ISTQB_CTFL_v4.0_Sample-Exam-A-Answers_v1.7.pdf"],
  "question_number": "1",
  "is_appendix": false,
  "language": "en",
  "question": "...",
  "tables": [],
  "images": ["assets/..."],
  "options": [
    {"key": "a", "text": "...", "image": null}
  ],
  "select_count": 1,
  "correct_answers": ["c"],
  "explanation": "Official English explanation (if available)",
  "explanation_vi": "Giải thích tiếng Việt (nếu có từ bộ 10 đề)",
  "explanation_images": [],
  "learning_objective": "FL-1.1.1",
  "k_level": "K1",
  "chapter": "Chapter 1",
  "knowledge": "Mục kiến thức tiếng Việt (nếu có)",
  "points": 1,
  "also_in_exams": []
}
```

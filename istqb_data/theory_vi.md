# Tài Liệu Ôn Tập Lý Thuyết ISTQB CTFL v4.0 (Tiếng Việt)

> Tài liệu hệ thống hóa toàn bộ kiến thức trọng tâm **6 chương ISTQB Certified Tester Foundation Level (CTFL) v4.0 / v4.0.1**, bám sát các Learning Objectives (`FL-1.x.x` → `FL-6.x.x`) để làm trọn bộ 604 câu hỏi trong ngân hàng đề.

---

## Chương 1: Cơ sở của Kiểm thử (Fundamentals of Testing)

### 1.1 Kiểm thử là gì? (`FL-1.1.1`, `FL-1.1.2`)
- **Định nghĩa:** Software testing là tập hợp các hoạt động nhằm phát hiện lỗi (defects) và đánh giá chất lượng của các sản phẩm phần mềm (*work products* — gồm cả tài liệu yêu cầu, thiết kế, code, testware).
- **Hiểu lầm phổ biến:** Kiểm thử **không chỉ** là chạy test (*test execution*), mà còn bao gồm lập kế hoạch, phân tích, thiết kế, cài đặt, báo cáo và kết thúc kiểm thử. Kiểm thử gồm cả **kiểm thử động (dynamic testing)** (chạy code) và **kiểm thử tĩnh (static testing)** (review, phân tích tĩnh không chạy code).
- **Các mục tiêu kiểm thử hợp lệ (`FL-1.1.1`):**
  - Đánh giá sản phẩm công việc (requirements, user stories, design, code).
  - Xác minh các yêu cầu đã chỉ định được đáp ứng (**Verification**).
  - Xác nhận đối tượng kiểm thử hoàn chỉnh và hoạt động đúng kỳ vọng người dùng/nghiệp vụ (**Validation**).
  - Tạo ra niềm tin (*build confidence*) vào mức chất lượng của đối tượng kiểm thử.
  - Phát hiện lỗi (defects) và ngăn ngừa lỗi (prevent defects).
  - Giảm mức rủi ro (*reduce risk*) về chất lượng phần mềm chưa đạt.
  - Cung cấp thông tin đủ cho các bên liên quan ra quyết định (ví dụ quyết định release).
  - Tuân thủ các yêu cầu hợp đồng, pháp lý hoặc tiêu chuẩn.
  > **Bẫy thi:** Mục tiêu kiểm thử **KHÔNG BAO GIỜ** là "chứng minh phần mềm không còn lỗi" hay "chứng minh không có failure sau khi lên production".

- **Phân biệt Testing vs. Debugging (`FL-1.1.2`):**

| Tiêu chí | Testing (Kiểm thử) | Debugging (Gỡ lỗi) |
|---|---|---|
| **Mục đích** | Phát hiện failures (kiểm thử động) hoặc phát hiện defects trực tiếp (kiểm thử tĩnh) | Tìm nguyên nhân gốc của failure trong code/hệ thống, phân tích và **sửa lỗi (fix)** |
| **Người thực hiện thường xuyên** | Tester (hoặc developer ở mức component) | Developer |
| **Sau đó làm gì?** | Báo cáo defect nếu phát hiện sai lệch | Sau khi fix xong, tester thực hiện **Confirmation testing** để xác nhận lỗi đã hết |

### 1.2 Tại sao Kiểm thử lại cần thiết? (`FL-1.2.1`, `FL-1.2.2`, `FL-1.2.3`)
- **Đóng góp vào thành công (`FL-1.2.1`):** Kiểm thử phát hiện lỗi sớm với chi phí sửa thấp; tester tham gia vào các hoạt động SDLC giúp làm rõ yêu cầu và thiết kế; đại diện cho góc nhìn người dùng cuối.
- **Testing vs. Quality Assurance (QA) vs. Quality Control (QC) (`FL-1.2.2`):**
  - **Quality Assurance (QA):** Hướng **quy trình (process-oriented)**, mang tính **phòng ngừa (preventive)** — thiết lập, giám sát và cải tiến quy trình phát triển/kiểm thử để đảm bảo chất lượng.
  - **Quality Control (QC):** Hướng **sản phẩm (product-oriented)**, mang tính **phát hiện/khắc phục (corrective)** — kiểm tra chính sản phẩm/work product để tìm lỗi. **Testing là một dạng của QC** (cùng với review).
- **Chuỗi nhân quả: Error → Defect → Failure & Root Cause (`FL-1.2.3`):**
  - **Root cause (Nguyên nhân gốc):** Lý do nền tảng gây ra sai sót (ví dụ thiếu đào tạo, áp lực tiến độ, yêu cầu mơ hồ).
  - **Error / Mistake (Sai sót của con người):** Hành động sai của con người (lập trình viên gõ nhầm `<` thành `<=`, phân tích sai yêu cầu).
  - **Defect / Fault / Bug (Khuyết tật trong sản phẩm):** Lỗi nằm trong tài liệu, code hoặc dữ liệu (kết quả của error).
  - **Failure (Sự cố/Lỗi biểu hiện khi chạy):** Sai lệch giữa kết quả thực tế và kết quả mong đợi khi thực thi hệ thống. *(Lưu ý: Một defect có thể không bao giờ gây failure nếu đoạn code đó không được chạy, và một failure cũng có thể do điều kiện môi trường như bức xạ, phần cứng hỏng chứ không chỉ do defect phần mềm).*

### 1.3 Bảy nguyên lý Kiểm thử (`FL-1.3.1`)
1. **Testing shows the presence, not the absence of defects:** Kiểm thử chứng minh có lỗi, không thể chứng minh không còn lỗi.
2. **Exhaustive testing is impossible:** Không thể test mọi tổ hợp đầu vào và tiền điều kiện (trừ trường hợp cực kỳ đơn giản). Thay vào đó dùng **kỹ thuật kiểm thử**, **ưu tiên test case** và **kiểm thử dựa trên rủi ro**.
3. **Early testing saves time and money:** Đưa kiểm thử (tĩnh và động) vào càng sớm trong SDLC, chi phí phát hiện và sửa lỗi càng rẻ (**Shift-left**).
4. **Defects cluster together:** Một số ít module thường chứa phần lớn số lỗi (**nguyên lý Pareto 80/20**). Cần phân bổ công sức tập trung vào các vùng dễ lỗi này.
5. **Tests wear out (Pesticide paradox):** Chạy đi chạy lại cùng một bộ test cũ sẽ không tìm ra lỗi mới. Cần định kỳ rà soát, cập nhật, bổ sung test case và test data mới *(ngoại lệ: regression test tự động vẫn hữu ích để phát hiện lỗi hồi quy)*.
6. **Testing is context dependent:** Không có cách test chung cho mọi dự án (hệ thống y tế/hàng không cần kiểm thử nghiêm ngặt khác hoàn toàn web thương mại điện tử hoặc app Agile).
7. **Absence-of-defects fallacy:** Hệ thống không còn lỗi nhưng không đáp ứng nhu cầu người dùng, không khả dụng hoặc không đạt mục tiêu kinh doanh thì vẫn là thất bại. Cần **Validation** song song **Verification**.

### 1.4 Hoạt động kiểm thử, Testware & Truy vết (`FL-1.4.1` → `FL-1.4.5`)
- **Quy trình kiểm thử cơ bản (`FL-1.4.1`):**
  1. **Test Planning:** Xác định mục tiêu kiểm thử, phạm vi, cách tiếp cận (*test approach*), ước lượng, lịch trình, tiêu chí vào/ra (*entry/exit criteria*).
  2. **Test Monitoring & Control:** *Monitoring* là theo dõi liên tục tiến độ thực tế so với kế hoạch (thu thập metrics); *Control* là hành động điều chỉnh (tái phân bổ nguồn lực, đổi ưu tiên, điều chỉnh lịch) để đưa dự án về đúng hướng. *(Diễn ra xuyên suốt mọi giai đoạn!).*
  3. **Test Analysis ("What to test?"):** Phân tích **test basis** (yêu cầu, design, code) để xác định **test conditions** (điều kiện cần kiểm thử) có thể đo lường được; phát hiện khiếm khuyết trong test basis ngay từ đầu.
  4. **Test Design ("How to test?"):** Chuyển *test conditions* thành **high-level test cases**, bộ test charters, xác định vùng phủ (*coverage items*), yêu cầu dữ liệu test (*test data*) và môi trường test.
  5. **Test Implementation:** Tạo/hoàn thiện **low-level test cases**, **test procedures** (thủ tục chạy test), **test suites**, chuẩn bị **test data** cụ thể, dựng môi trường và các script tự động hóa.
  6. **Test Execution:** Chạy test (thủ công hoặc tự động) theo lịch, so sánh kết quả thực tế với **expected result**, ghi nhận **test logs** và báo cáo sai lệch (**anomalies/defects**).
  7. **Test Completion:** Khi đạt mốc dự án (release, hết iteration): thu thập dữ liệu, tạo **Test Completion Report**, lưu trữ testware tái sử dụng, bàn giao lỗi còn tồn đọng (*open defects*), giải phóng môi trường test và tổ chức rút kinh nghiệm (*retrospective*).
- **Các yếu tố ảnh hưởng đến Test Approach (`FL-1.4.2`):** SDLC đang dùng, rủi ro sản phẩm (*product risks*), ràng buộc ngân sách/thời gian, kỹ năng đội ngũ, yêu cầu pháp lý/tuân thủ (*regulatory*), độ phức tạp sản phẩm.
- **Testware (`FL-1.4.3`):** Mọi sản phẩm đầu ra của hoạt động kiểm thử:
  - *Planning:* Test plan, test schedule, risk register, entry/exit criteria.
  - *Monitoring & Control:* Test progress reports, test completion reports, risk information.
  - *Analysis:* Test conditions (ưu tiên hóa), defect reports (tìm được trong test basis).
  - *Design:* Test cases (high-level), test charters, coverage items, test data requirements, test environment requirements.
  - *Implementation:* Test procedures, automated test scripts, test suites, test data, test execution schedule, stub/driver/simulator.
  - *Execution:* Test logs, defect reports.
  - *Completion:* Test completion report, action items cải tiến, archived testware.
- **Traceability (`FL-1.4.4`):** Truy vết hai chiều giữa **test basis ↔ test conditions ↔ test cases ↔ test results ↔ defects**. Giá trị: đánh giá **mức độ bao phủ yêu cầu** (xác định test case mới có tăng coverage không), phân tích tác động khi yêu cầu thay đổi (*impact analysis*), hỗ trợ kiểm toán (*audits*) và truyền đạt trạng thái chất lượng cho stakeholder.
- **Vai trò trong kiểm thử (`FL-1.4.5`):**
  - **Test Management role:** Quản lý kế hoạch, giám sát, kiểm soát, kết thúc kiểm thử; phân bổ nguồn lực, quản lý rủi ro, báo cáo. (Trong Agile có thể do Test Manager hoặc cả team/Scrum Master đảm nhiệm).
  - **Testing role:** Phân tích, thiết kế, cài đặt và thực thi test; tập trung vào khía cạnh kỹ thuật kiểm thử.

### 1.5 Kỹ năng thiết yếu & Tổ chức kiểm thử (`FL-1.5.1` → `FL-1.5.3`)
- **Kỹ năng của Tester (`FL-1.5.1`):** Kiến thức kiểm thử, sự tỉ mỉ/cẩn trọng, kỹ năng giao tiếp (báo cáo lỗi khách quan, không công kích cá nhân), **tư duy phản biện (critical thinking)**, làm việc nhóm tốt, kiến thức nghiệp vụ (**domain knowledge**). *(Tạo tầm nhìn sản phẩm hay quản lý lịch toàn đội không phải kỹ năng cốt lõi của tester).*
- **Whole Team Approach (`FL-1.5.2`):** Bắt nguồn từ XP/Agile — mọi thành viên có năng lực đều cùng chịu trách nhiệm về chất lượng và có thể hỗ trợ lẫn nhau (tester giúp business viết acceptance tests, dev giúp tester tự động hóa...). *Lưu ý: không phải lúc nào cũng tối ưu nếu dự án đòi hỏi mức độ độc lập cao như hệ thống an toàn tính mạng (safety-critical).*
- **Độ độc lập của kiểm thử (`FL-1.5.3`):**
  - Thang tăng dần: (1) Tự tác giả kiểm thử → (2) Đồng nghiệp cùng nhóm (*peer/cross-testing*) → (3) Tester chuyên trách trong cùng tổ chức → (4) Tester thuộc tổ chức/công ty ngoài (*outsourced*).
  - **Lợi ích:** Giảm thiên kiến nhận thức (*confirmation bias*), nhìn ra các giả định sai mà developer bỏ sót.
  - **Nhược điểm:** Có thể tạo khoảng cách giao tiếp giữa dev và tester, làm chậm phản hồi, hoặc dev ỷ lại trách nhiệm chất lượng cho tester.

---

## Chương 2: Kiểm thử trong Vòng đời Phát triển Phần mềm (SDLC)

### 2.1 Kiểm thử trong ngữ cảnh SDLC (`FL-2.1.1` → `FL-2.1.6`)
- **Quy tắc chung (`FL-2.1.1`):** Trong mọi mô hình SDLC (Tuần tự / Waterfall / V-model, Lặp & Tăng trưởng, Agile), **mỗi hoạt động phát triển đều có hoạt động kiểm thử tương ứng**; phạm vi và thời điểm kiểm thử phụ thuộc vào SDLC.
- **Thực hành kiểm thử tốt trong mọi SDLC (`FL-2.1.2`):**
  - Mọi test level có mục tiêu rõ ràng riêng biệt.
  - Thiết kế test cho từng level bắt đầu càng sớm càng tốt.
  - Tester tham gia **review tài liệu** ngay khi có bản nháp đọc được.
- **Test-First Approaches (`FL-2.1.3`):**
  - **TDD (Test-Driven Development):** Viết **unit/component test** trước → viết code vừa đủ để pass → refactor. Hướng thiết kế code sạch.
  - **ATDD (Acceptance Test-Driven Development):** Viết **acceptance test** ở cấp độ user story/nghiệp vụ trước khi code, có sự tham gia của khách hàng/PO, dev và tester.
  - **BDD (Behavior-Driven Development):** Mô tả hành vi kỳ vọng bằng ngôn ngữ tự nhiên có cấu trúc (ví dụ **Gherkin: Given – When – Then**) để mọi vai trò (business, dev, tester) cùng hiểu và tự động hóa được.
- **DevOps & Testing (`FL-2.1.4`):**
  - **Lợi ích:** CI/CD phản hồi nhanh về chất lượng sau mỗi commit; thúc đẩy **shift-left** (chạy static analysis, unit test tự động liên tục); môi trường chuẩn hóa ổn định qua container/IaC; giảm công lặp lại khi regression thủ công.
  - **Rủi ro/Thách thức:** Tốn công sức thiết lập và **bảo trì** hạ tầng CI/CD và bộ test tự động; nguy cơ quá phụ thuộc vào test tự động mà lơ là kiểm thử thủ công/khám phá.
- **Shift-Left (`FL-2.1.5`):** Đưa kiểm thử lên sớm hơn trong vòng đời:
  - Review yêu cầu/user story từ góc độ tester trước khi code.
  - Viết test case trước khi code (TDD/ATDD).
  - Chạy CI và phân tích tĩnh liên tục trên từng commit.
  - Thực hiện kiểm thử phi chức năng sớm ngay ở mức component nếu được.
- **Retrospectives & Cải tiến quy trình (`FL-2.1.6`):** Cuộc họp cuối mỗi iteration/giai đoạn để rà soát: cái gì làm tốt, cái gì chưa tốt, nguyên nhân gốc của các vấn đề kiểm thử và hành động cải tiến cho vòng sau.

### 2.2 Các cấp độ & Loại hình kiểm thử (`FL-2.2.1` → `FL-2.2.4`)
- **5 Cấp độ kiểm thử (Test Levels - `FL-2.2.1`):**
  1. **Component Testing (Unit Testing):** Kiểm thử từng đơn vị/module độc lập (thường dùng **stubs/drivers**, do developer thực hiện).
  2. **Component Integration Testing:** Kiểm thử giao diện và tương tác giữa các component với nhau.
  3. **System Testing:** Kiểm thử toàn bộ hệ thống tích hợp hoàn chỉnh cả chức năng lẫn phi chức năng (hiệu năng, bảo mật...) trên môi trường giống production.
  4. **System Integration Testing:** Kiểm thử giao tiếp giữa hệ thống với các hệ thống bên ngoài / dịch vụ thứ ba.
  5. **Acceptance Testing:** Kiểm thử xác nhận mức độ sẵn sàng nghiệp vụ và tạo niềm tin cho người dùng/khách hàng:
     - **UAT (User Acceptance Testing):** Người dùng cuối kiểm thử theo kịch bản thực tế.
     - **OAT (Operational Acceptance Testing):** Đội vận hành kiểm tra backup/restore, cài đặt, bảo mật, chịu tải.
     - **Contractual & Regulatory Acceptance Testing:** Theo hợp đồng hoặc tiêu chuẩn pháp lý.
     - **Alpha & Beta Testing:** *Alpha* thực hiện tại nội bộ nhà phát triển; *Beta* phát hành thử cho người dùng thật bên ngoài tự trải nghiệm.

- **4 Loại hình kiểm thử (Test Types - `FL-2.2.2`):**
  1. **Functional Testing:** Hệ thống làm **CÁI GÌ (WHAT)** — các chức năng nghiệp vụ đúng yêu cầu.
  2. **Non-functional Testing:** Hệ thống làm **TỐT NHƯ THẾ NÀO (HOW WELL)** — hiệu năng, tải, khả năng dùng (usability), bảo mật, tương thích, tin cậy, bảo trì (chuẩn ISO 25010). *Lưu ý: có thể thực hiện ở MỌI cấp độ kiểm thử (kể cả unit test, không chỉ system test!).*
  3. **Black-box Testing:** Thiết kế test dựa trên tài liệu đặc tả bên ngoài, không nhìn cấu trúc bên trong.
  4. **White-box Testing:** Thiết kế test dựa trên cấu trúc nội tại (code, kiến trúc, luồng dữ liệu).

- **Confirmation Testing vs. Regression Testing (`FL-2.2.3`):**
  - **Confirmation Testing (Retesting):** Chạy lại test case đã từng fail **sau khi fix defect** để xác nhận lỗi đó thực sự đã được sửa đúng.
  - **Regression Testing:** Chạy lại các test case của những phần **không thay đổi** để đảm bảo việc sửa lỗi hoặc thêm tính năng mới không gây ra lỗi phụ (*side-effects*) ở chỗ khác.
  > **Mẹo thi:** Lỗi phát sinh ở phần không liên quan sau khi sửa code → dùng **Regression testing** (dựa trên *impact analysis*), KHÔNG phải Confirmation testing!

### 2.3 Kiểm thử Bảo trì (Maintenance Testing - `FL-2.3.1` / `2.4.1`, `2.4.2`)
- **Khi nào kích hoạt Maintenance Testing?**
  1. **Modification:** Nâng cấp, sửa lỗi nóng (*hotfix*), thay đổi cấu hình/môi trường trên hệ thống đang chạy production.
  2. **Migration:** Chuyển đổi nền tảng/hệ điều hành/dữ liệu sang hệ thống mới (**conversion/data migration testing**).
  3. **Retirement:** Ngừng hoạt động hệ thống cũ (kiểm tra lưu trữ dữ liệu **archiving**, khôi phục dữ liệu cũ **restore** khi cần).
- **Impact Analysis (Phân tích tác động):** Đánh giá vùng hệ thống bị ảnh hưởng bởi một thay đổi để: (a) quyết định việc sửa/thay đổi đó có **đáng làm (worthwhile)** hay không trước khi code, và (b) xác định phạm vi **regression testing** cần chạy.

---

## Chương 3: Kiểm thử Tĩnh (Static Testing)

### 3.1 Cơ bản về Kiểm thử Tĩnh (`FL-3.1.1` → `FL-3.1.3`)
- **Khái niệm (`FL-3.1.1`):** Kiểm tra trực tiếp các work products (yêu cầu, user story, kiến trúc, mã nguồn, test case, hợp đồng...) **KHÔNG thực thi mã nguồn**. Gồm **Reviews** (con người đọc và đánh giá) và **Static Analysis** (công cụ phân tích code/cấu trúc như linter, SonarQube).
- **Giá trị (`FL-3.1.2`):** Phát hiện lỗi sớm trước khi test động (tiết kiệm rất nhiều chi phí); tìm được các lỗi mà test động khó hoặc không tìm thấy (code chết/unreachable code, biến chưa khởi tạo, lỗ hổng chuẩn coding, yêu cầu mâu thuẫn/thiếu sót); tăng sự thấu hiểu chung trong nhóm.
- **Static vs. Dynamic Testing (`FL-3.1.3`):**
  - *Static:* Tìm **defects trực tiếp** (không cần chạy phần mềm); không đo được hành vi runtime (như memory leak lúc chạy thật hay hiệu năng).
  - *Dynamic:* Tìm **failures** khi chạy phần mềm, từ đó suy ra defects; cần môi trường chạy và test data.

### 3.2 Quy trình Review & Vai trò (`FL-3.2.1` → `FL-3.2.5`)
- **5 bước của Quy trình Review chính thức (`FL-3.2.2`):**
  1. **Planning:** Xác định phạm vi, mục tiêu, tiêu chí vào/ra, chọn người tham gia và loại review.
  2. **Review Initiation:** Phân phát tài liệu và thông tin mục tiêu review cho người tham gia.
  3. **Individual Review:** Từng reviewer tự đọc độc lập và ghi nhận các sai sót/câu hỏi (*anomalies*).
  4. **Communication and Analysis:** Họp trao đổi, phân tích các anomalies đã ghi nhận, quyết định trạng thái lỗi (là defect thật hay không) và ai chịu trách nhiệm sửa.
  5. **Fixing and Reporting:** Tác giả sửa các defect được xác nhận, cập nhật trạng thái và báo cáo kết quả review (đo lường metrics).

- **Các vai trò trong Review (`FL-3.2.3`):**
  - **Manager:** Quyết định cái gì cần review, cấp nguồn lực/thời gian trong lịch trình.
  - **Author:** Tác giả tạo work product và chịu trách nhiệm **sửa lỗi** sau review.
  - **Moderator / Facilitator:** Điều phối cuộc họp review, giữ không khí xây dựng, quản lý thời gian, đảm bảo quy trình.
  - **Review Leader:** Chịu trách nhiệm chung cho quá trình review (ai tham gia, khi nào, ở đâu).
  - **Reviewer:** Kiểm tra và tìm kiếm các anomalies trong work product.
  - **Scribe / Recorder:** Ghi chép toàn bộ lỗi, quyết định và action items trong buổi review.

- **4 Loại hình Review (`FL-3.2.4`):**

| Loại Review | Mục đích chính | Mức độ trang trọng | Ai dẫn dắt |
|---|---|---|---|
| **Informal Review** | Tìm lỗi nhanh, rẻ, không theo quy trình cứng (ví dụ pair programming, đồng nghiệp đọc lướt) | Thấp nhất, không bắt buộc họp/tài liệu | Thường là đồng nghiệp / Author |
| **Walkthrough** | Tác giả giới thiệu tài liệu để chia sẻ hiểu biết, lấy góp ý, đánh giá phương án | Trung bình (có hoặc không có biên bản) | **Author** dẫn dắt |
| **Technical Review** | Đạt đồng thuận kỹ thuật, tìm lỗi kỹ thuật, đánh giá giải pháp kiến trúc/thiết kế | Khá cao (có peer chuyên môn tham gia) | **Moderator** (không phải Author) |
| **Inspection** | Tìm tối đa lỗi dựa trên checklist/luật chuẩn và thu thập metrics cải tiến quy trình | **Trang trọng nhất**, quy trình chặt chẽ 5 bước | **Moderator đã qua đào tạo** (tác giả không được làm moderator/scribe) |

- **Yếu tố thành công của Review (`FL-3.2.5`):** Chia tài liệu thành các phần nhỏ (*chunks*) vừa sức đọc; chọn đúng người đúng vai; dùng checklist phù hợp; tạo môi trường tích cực (phê bình sản phẩm chứ không công kích tác giả); có đủ thời gian chuẩn bị trước khi họp.

---

## Chương 4: Phân tích và Thiết kế Kiểm thử (Test Analysis and Design)

> Đây là chương **quan trọng nhất** của kỳ thi (**161/604 câu**), đặc biệt là các bài toán tính toán mức **K3**.

### 4.1 Tổng quan kỹ thuật kiểm thử (`FL-4.1.1`)
- **Black-box (Specification-based):** Dựa trên đặc tả hành vi bên ngoài (EP, BVA, Decision Table, State Transition).
- **White-box (Structure-based):** Dựa trên cấu trúc code/nội tại (Statement, Branch).
- **Experience-based:** Dựa trên kinh nghiệm và trực giác của người kiểm thử (Error Guessing, Exploratory, Checklist-based).
- **Độ phủ (Coverage) tổng quát:**
  $$\text{Coverage (\%)} = \frac{\text{Số coverage items đã được thực thi}}{\text{Tổng số coverage items xác định được}} \times 100\%$$

### 4.2 Kỹ thuật Black-box (`FL-4.2.1` → `FL-4.2.5`)

1. **Equivalence Partitioning (EP - Phân vùng tương đương, `FL-4.2.1`):**
   - Chia miền dữ liệu (input hoặc output) thành các **phân vùng hợp lệ (valid)** và **không hợp lệ (invalid)** mà hệ thống xử lý giống nhau.
   - **Coverage item:** Mỗi phân vùng (valid và invalid) là 1 coverage item. Để đạt **100% EP coverage**, cần ít nhất 1 test value từ mỗi phân vùng.
   - *Mẹo:* Khi test nhiều biến độc lập, **Each Choice** chỉ cần số test bằng số phân vùng lớn nhất của một biến (chỉ kết hợp mỗi phân vùng ít nhất 1 lần). Khi test một giá trị **invalid**, chỉ test riêng giá trị invalid đó với các tham số còn lại hợp lệ để tránh che khuất lỗi (*error masking*).

2. **Boundary Value Analysis (BVA - Phân tích giá trị biên, `FL-4.2.2`):**
   - Chỉ áp dụng cho phân vùng **có thứ tự (ordered)** (số, ngày tháng...).
   - **2-value BVA:** Với mỗi biên của phân vùng có giá trị rời rạc (ví dụ `[10..20]`), lấy **2 giá trị**: chính giá trị biên và giá trị lân cận gần nhất bên ngoài/bên kia biên:
     - Biên dưới `10` → `{9, 10}`
     - Biên trên `20` → `{20, 21}`
     - Tổng cộng cho `[10..20]`: `9, 10, 20, 21` (4 điểm biên).
   - **3-value BVA:** Với mỗi biên, lấy **3 giá trị**: biên, giá trị ngay trước biên và giá trị ngay sau biên:
     - Biên dưới `10` → `{9, 10, 11}`
     - Biên trên `20` → `{19, 20, 21}`
     - Tổng cộng: `9, 10, 11, 19, 20, 21` (6 điểm biên).
   > **Cẩn thận bẫy thi:** Đề CTFL v4.0 luôn ghi rõ yêu cầu **2-value BVA** hay **3-value BVA**, và kiểm tra xem input là số nguyên (*integer*) hay số thập phân (ví dụ bước `0.01` thì lân cận của `10.00` là `9.99` và `10.01`)!

3. **Decision Table Testing (Kiểm thử bảng quyết định, `FL-4.2.3`):**
   - Dùng cho nghiệp vụ có **nhiều điều kiện kết hợp** dẫn đến các hành động khác nhau.
   - Số cột đầy đủ cho $N$ điều kiện nhị phân (True/False) là $2^N$.
   - Có thể **rút gọn (minimize/collapse)** các cột nếu điều kiện là **don't care (`-`)** (không ảnh hưởng tới kết quả) hoặc **impossible / infeasible** (tổ hợp điều kiện mâu thuẫn không thể xảy ra trong thực tế).
   - **Coverage item:** Mỗi cột khả thi (*feasible column / rule*) là 1 coverage item.

4. **State Transition Testing (Kiểm thử chuyển đổi trạng thái, `FL-4.2.4`):**
   - Mô hình hóa hệ thống bằng **State Transition Diagram** (trạng thái, chuyển trạng thái `event [guard] / action`) hoặc **State Table** (hàng = trạng thái, cột = sự kiện; cho thấy cả chuyển hợp lệ và **chuyển không hợp lệ**).
   - **3 mức độ phủ theo chuẩn CTFL v4.0:**
     - **All-states coverage:** Mỗi **trạng thái** được ghé ít nhất 1 lần (mức yếu nhất).
     - **Valid transitions coverage (0-switch coverage):** Mỗi **chuyển trạng thái hợp lệ** được thực thi ít nhất 1 lần. *(100% valid transitions → tự động đạt 100% all-states; chiều ngược lại không đúng).*
     - **All transitions coverage:** Thực thi cả mọi chuyển **hợp lệ** lẫn mọi chuyển **không hợp lệ** trong bảng trạng thái (mạnh nhất).
   - **Mẹo đếm số test case tối thiểu:** Tìm đường đi dài nhất từ trạng thái bắt đầu (`START/INIT`) đến trạng thái kết thúc (`OFF/END`) sao cho đi qua càng nhiều chuyển hợp lệ càng tốt; mỗi nhánh rẽ không thể gộp chung vào 1 lượt chạy từ đầu đến cuối sẽ cần thêm 1 test case mới!

5. *(Tham khảo thêm cho một số câu ôn tập)* **Use Case Testing (`FL-4.2.5`):** Tạo test case theo luồng chính (*main/basic flow*) và các luồng thay thế/ngoại lệ (*alternative/exception flows*) của một Use Case.

### 4.3 Kỹ thuật White-box (`FL-4.3.1` → `FL-4.3.3`)
- **Statement Testing & Coverage (`FL-4.3.1`):**
  $$\text{Statement Coverage} = \frac{\text{Số câu lệnh thực thi được đã chạy}}{\text{Tổng số câu lệnh thực thi được}} \times 100\%$$
  - Chỉ đạt 100% statement coverage **KHÔNG** đảm bảo test hết mọi nhánh (ví dụ câu lệnh `if (x > 0) { y = 1; }` không có `else`: chỉ cần `x = 1` là chạy 100% câu lệnh, nhưng nhánh `False` khi `x <= 0` chưa hề được test!).
- **Branch Testing & Coverage (`FL-4.3.2`):**
  - **Branch** là cạnh chuyển điều khiển giữa 2 nút trong Control Flow Graph (gồm cả nhánh có điều kiện lẫn nhánh không điều kiện; một câu lệnh `if` đơn luôn có **2 nhánh**: True và False, kể cả khi không có khối `else`; một vòng `while` hoặc `for` cũng có 2 nhánh: vào vòng lặp và thoát vòng lặp).
  $$\text{Branch Coverage} = \frac{\text{Số nhánh đã đi qua}}{\text{Tổng số nhánh}} \times 100\%$$
  - **Quy tắc vàng:** **100% Branch Coverage đảm bảo 100% Statement Coverage** (với điều kiện không có unreachable code), nhưng **100% Statement Coverage KHÔNG đảm bảo 100% Branch Coverage**.
- **Giá trị của White-box testing (`FL-4.3.3`):** Đo độ phủ thực tế của test suite dựa trên code, phát hiện dead code hoặc nhánh thiếu trong đặc tả. Nhược điểm: không phát hiện được chức năng bị *thiếu hoàn toàn* (missing requirements) nếu code chưa viết chức năng đó.

### 4.4 Kỹ thuật dựa trên Kinh nghiệm (`FL-4.4.1` → `FL-4.4.3`)
- **Error Guessing (`FL-4.4.1`):** Dự đoán lỗi dựa vào kinh nghiệm lỗi hay gặp (chia cho 0, chuỗi rỗng, ký tự đặc biệt, quá tải bộ nhớ...) — thường dùng **fault attack** (danh sách lỗi phổ biến).
- **Exploratory Testing (`FL-4.4.2`):** Thiết kế test, thực thi và học hỏi về hệ thống **diễn ra đồng thời** (không viết test case chi tiết từ trước). Thường tổ chức thành **Session-based testing** với **Test Charter** (mục tiêu phiên test, thời lượng time-box, phạm vi khám phá). *Rất hữu ích khi đặc tả thiếu/kém hoặc thời gian gấp.*
- **Checklist-based Testing (`FL-4.4.3`):** Dùng danh sách các **điều kiện cần kiểm tra** (viết ngắn gọn dạng câu hỏi/mục kiểm tra ở mức vừa phải, không quá chung chung và không chi tiết cứng như test step). Giúp tăng tính nhất quán nhưng cần cập nhật định kỳ để tránh mòn test.

### 4.5 Tiếp cận dựa trên Cộng tác (`FL-4.5.1` → `FL-4.5.3`)
- **Collaborative User Story Writing (`FL-4.5.1`):**
  - **3 C's:** **Card** (thẻ mô tả ngắn), **Conversation** (trao đổi làm rõ chi tiết giữa các vai trò), **Confirmation** (tiêu chí chấp nhận để xác nhận hoàn thành).
  - **INVEST:** **I**ndependent, **N**egotiable, **V**aluable, **E**stimable, **S**mall, **T**estable.
- **Acceptance Criteria (`FL-4.5.2`):** Điều kiện mà user story phải thỏa mãn để được chấp nhận. Hai dạng viết phổ biến: **Scenario-oriented** (*Given / When / Then* kiểu Gherkin) và **Rule-oriented** (danh sách gạch đầu dòng quy tắc hoặc bảng).
- **ATDD (`FL-4.5.3`):** Cùng viết acceptance test (cả **positive** và **negative** tests) dựa trên acceptance criteria trước khi code để đảm bảo cả đội hiểu giống nhau.

---

## Chương 5: Quản lý Hoạt động Kiểm thử (Managing the Test Activities)

### 5.1 Lập kế hoạch & Ước lượng kiểm thử (`FL-5.1.1` → `FL-5.1.7`)
- **Mục đích & Nội dung Test Plan (`FL-5.1.1`):** Xác định bối cảnh, giả định/ràng buộc, stakeholder, rủi ro, **test approach**, ngân sách/lịch trình, entry/exit criteria.
- **Đóng góp của Tester vào Iteration & Release Planning (`FL-5.1.2`):**
  - *Release planning:* Tham gia viết user story có thể test được, phân tích rủi ro mức release, ước lượng công sức test tổng thể.
  - *Iteration planning:* Chia nhỏ user story thành các **test tasks**, ước lượng công sức test cho từng story, xác định phụ thuộc kỹ thuật.
- **Entry Criteria vs. Exit Criteria (`FL-5.1.3`):**
  - **Entry Criteria (Trong Agile thường là Definition of Ready - DoR):** Điều kiện tiên quyết để **BẮT ĐẦU** một hoạt động (ví dụ: môi trường test đã sẵn sàng, tài liệu thiết kế đã review, component đã qua unit test).
  - **Exit Criteria (Trong Agile thường là Definition of Done - DoD):** Điều kiện để **KẾT THÚC** hoạt động hoặc release (ví dụ: đạt 100% statement coverage, không còn lỗi Critical, hoặc **hết ngân sách/hết thời gian** được phê duyệt).

- **4 Kỹ thuật Ước lượng (Estimation Techniques - `FL-5.1.4`):**
  1. **Estimation based on ratios (Dựa trên tỷ lệ):** Dùng tỷ lệ lịch sử giữa nỗ lực dev và nỗ lực test từ các dự án trước (ví dụ Test = 25% Dev).
  2. **Extrapolation (Ngoại suy):** Lấy số liệu thực tế từ những iteration đầu tiên của chính dự án hiện tại để suy ra phần còn lại.
  3. **Wideband Delphi & Planning Poker:** Dựa vào ý kiến chuyên gia lặp nhiều vòng; giá trị cốt lõi của Planning Poker là **mời người ước lượng cao nhất và thấp nhất giải thích lý do** để phát hiện độ phức tạp ẩn rồi mới ước lượng lại đến khi đồng thuận *(không bao giờ lấy trung bình máy móc ngay lập tức!)*.
  4. **Three-Point Estimation (Ước lượng 3 điểm):** Cho 3 giá trị: Lạc quan ($a$ / Optimistic), Khả dĩ nhất ($m$ / Most Likely), Bi quan ($b$ / Pessimistic):
     $$\text{Estimate } E = \frac{a + 4m + b}{6}, \qquad \text{Standard Deviation } SD = \frac{b - a}{6}$$

- **Ưu tiên Test Case (`FL-5.1.5`):**
  - **Risk-based:** Chạy test cho vùng rủi ro cao trước.
  - **Coverage-based:** Chạy test tăng độ phủ nhanh nhất trước.
  - **Requirements-based:** Chạy test cho tính năng ưu tiên nghiệp vụ cao nhất trước.
  > **Bẫy thi K3 cực hay gặp:** Luôn kiểm tra **Dependency (sự phụ thuộc)** trước! Một test case ưu tiên cao nhất vẫn **KHÔNG THỂ** chạy trước nếu nó phụ thuộc vào một test case điều kiện tiên quyết khác chưa chạy!

- **Test Pyramid (`FL-5.1.6`):** Đáy tháp rộng là rất nhiều **Unit/Component tests** (nhanh, rẻ, cô lập tốt) → tầng giữa ít hơn là **Integration/API tests** → đỉnh tháp ít nhất là **UI/End-to-End tests** (chậm, dễ vỡ, chi phí bảo trì cao).
- **Testing Quadrants (4 góc phần tư kiểm thử - `FL-5.1.7`):**

| Góc phần tư | Hỗ trợ đội phát triển (Supporting the team) | Đánh giá sản phẩm (Critique the product) |
|---|---|---|
| **Hướng nghiệp vụ (Business-facing)** | **Q2:** Functional tests, Examples, Story tests, BDD/ATDD, Prototypes *(Tự động & Thủ công)* | **Q3:** Exploratory testing, Scenarios, Usability testing, UAT, Alpha/Beta *(Thường Thủ công)* |
| **Hướng công nghệ (Technology-facing)** | **Q1:** Unit/Component tests, Component Integration tests *(Tự động)* | **Q4:** Performance, Load, Stress, Security, Maintainability *(Thường dùng Công cụ)* |

### 5.2 Quản lý Rủi ro (`FL-5.2.1` → `FL-5.2.4`)
- **Định nghĩa Risk Level (`FL-5.2.1`):**
  $$\text{Risk Level} = f(\text{Risk Likelihood (Khả năng xảy ra)}, \; \text{Risk Impact (Mức độ tác động)})$$
- **Product Risk vs. Project Risk (`FL-5.2.2`):**
  - **Project Risk:** Ảnh hưởng đến **tiến độ, ngân sách, nhân lực, công cụ, nhà cung cấp, quy trình** của dự án (ví dụ: nhân sự nghỉ việc, giao hàng chậm, môi trường test chưa mua kịp, quản lý bác bỏ defect).
  - **Product Risk:** Ảnh hưởng đến **chất lượng của sản phẩm phần mềm** (ví dụ: tính toán sai, hệ thống crash khi tải cao, giao diện khó dùng, lỗ hổng bảo mật).
- **Risk Analysis & Risk Control (`FL-5.2.3`, `FL-5.2.4`):**
  - *Risk Analysis* = Risk Identification + Risk Assessment (Likelihood & Impact).
  - *Risk Control* = **Risk Mitigation** (giảm thiểu rủi ro — chọn kỹ thuật test sâu hơn, review kỹ hơn, tăng cường kiểm thử cho vùng rủi ro cao) + **Risk Monitoring** (theo dõi lại rủi ro xem mức độ có giảm hay xuất hiện rủi ro mới).

### 5.3 Giám sát, Báo cáo, Cấu hình & Quản lý Lỗi (`FL-5.3` → `FL-5.5`)
- **Test Metrics (`FL-5.3.1`):** Đo tiến độ thực hiện test case, độ phủ đạt được, mật độ lỗi (*defect density*), tỷ lệ lỗi tìm thấy vs sửa xong, tỷ lệ lỗi lọt ra ngoài (*defect escape*), chi phí kiểm thử.
- **Test Progress Report vs. Test Completion Report (`FL-5.3.2`):**
  - *Progress Report:* Báo cáo định kỳ (hằng ngày/tuần/sprint) về tiến độ so với kế hoạch, các trở ngại (*impediments*), rủi ro mới.
  - *Completion Report:* Tổng kết khi kết thúc giai đoạn/release: đánh giá chất lượng sản phẩm, **sai lệch so với kế hoạch (variances)**, các defect còn mở, bài học kinh nghiệm.
- **Configuration Management (`FL-5.4.1`):** Đảm bảo mọi testware và đối tượng cần test được định danh duy nhất (*uniquely identified*), kiểm soát phiên bản (*version controlled*), theo dõi thay đổi và liên kết được với phiên bản sản phẩm tương ứng (tái lập được kết quả test khi cần).
- **Defect Management (`FL-5.5.1`, `FL-5.5.2`):**
  - Thông tin bắt buộc trong một **Defect Report** chuẩn: ID, Tiêu đề tóm tắt, Ngày/người báo cáo, Môi trường/phiên bản gặp lỗi, Các bước tái lập (*Steps to reproduce*), **Expected result vs. Actual result**, **Severity** (mức nghiêm trọng kỹ thuật đối với hệ thống) vs. **Priority** (mức khẩn cấp cần sửa theo nghiệp vụ), Trạng thái.
  - *Phân biệt Severity vs Priority:* Lỗi làm crash hệ thống nhưng chỉ xảy ra khi làm thao tác cực hiếm → **Severity High, Priority Low**. Lỗi sai chính tả tên công ty ngay màn hình trang chủ → **Severity Low, Priority High**.

---

## Chương 6: Công cụ Hỗ trợ Kiểm thử (Tool Support for Testing)

### 6.1 Phân loại Công cụ (`FL-6.1.1`)
Nhóm theo hoạt động kiểm thử mà công cụ hỗ trợ:
1. **Test management tools:** Quản lý test plan, test case, truy vết, báo cáo, quản lý defect (Jira, TestRail...).
2. **Static testing tools:** Phân tích tĩnh mã nguồn, kiểm tra chuẩn code, tính độ phức tạp (SonarQube, ESLint...).
3. **Test design and implementation tools:** Sinh test case, tạo **test data** (data preparation tools), quản lý test model.
4. **Test execution and coverage tools:** Chạy test tự động (Selenium, Playwright, JUnit...) và đo độ phủ code (JaCoCo, Istanbul...).
5. **Non-functional testing tools:** Kiểm thử hiệu năng, tải (JMeter, k6...), bảo mật.
6. **DevOps tools:** CI/CD pipelines (Jenkins, GitHub Actions...), quản lý build.
7. **Tools supporting scalability & deployment standardization:** Máy ảo, container (Docker, Kubernetes) giúp tạo môi trường test đồng nhất, tái lập được và mở rộng nhanh.

### 6.2 Lợi ích & Rủi ro của Test Automation (`FL-6.2.1`)
- **Lợi ích:** Tiết kiệm thời gian chạy lặp lại (regression), giảm lỗi thao tác tay của con người, đo lường khách quan hơn, kiểm tra được những việc thủ công khó làm (hàng nghìn user đồng thời, phản hồi mili-giây).
- **Rủi ro lớn nhất (rất hay thi):**
  - Kỳ vọng thiếu thực tế về công cụ (tự động hóa không thay thế hoàn toàn tester thủ công).
  - **Đánh giá thấp công sức, thời gian và chi phí bảo trì testware/script tự động** khi UI hoặc yêu cầu thay đổi.
  - Quá phụ thuộc vào công cụ mà bỏ qua tư duy thiết kế test tốt; công cụ hoặc script tự động có thể không đáng tin cậy (*false positives/negatives*).
  - Nhà cung cấp ngừng hỗ trợ công cụ hoặc vấn đề tương thích nền tảng.

---

## Checklist Công Thức & Bẫy Thi Hay Gặp

1. **Three-Point Estimation:** $E = \frac{a + 4m + b}{6}$, $SD = \frac{b - a}{6}$.
2. **2-value BVA vs 3-value BVA:**
   - 2-value tại biên `[min, max]` (số nguyên): `{min-1, min}` và `{max, max+1}`.
   - 3-value tại biên `[min, max]` (số nguyên): `{min-1, min, min+1}` và `{max-1, max, max+1}`.
3. **Statement vs Branch Coverage:** `100% Branch ⇒ 100% Statement` (ngược lại không đúng). Mỗi `if` không có `else` vẫn tính **2 nhánh** (True và False).
4. **State Transition Coverage:** `All transitions > Valid transitions (0-switch) > All-states`.
5. **Confirmation vs Regression:** Xác nhận lỗi đã fix = *Confirmation*; kiểm tra tác dụng phụ ở vùng khác = *Regression*.
6. **QA vs QC:** QA = quy trình/phòng ngừa; QC = sản phẩm/phát hiện (gồm cả **Review** và **Testing**!).
7. **Non-functional testing:** Có thể chạy ở **tất cả các test levels**, không riêng gì System testing.
8. **Test Case Prioritization:** Luôn kiểm tra cột **Dependency** trước khi chọn thứ tự chạy.

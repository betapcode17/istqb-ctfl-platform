export interface MindMapNode {
  id: string;
  code: string;
  title: string;
  title_vi: string;
  subtitle?: string;
  subtitle_vi?: string;
  loCode?: string;
  keyPoints: string[];
  keyPoints_vi: string[];
  traps?: string[];
  traps_vi?: string[];
  examples?: string[];
  children?: MindMapNode[];
}

export interface ChapterMindMapMeta {
  chapter: string;
  shortLabel: string;
  shortLabel_vi: string;
  questionCount: number;
  root: MindMapNode;
}

export const CHAPTER_MINDMAPS: ChapterMindMapMeta[] = [
  {
    chapter: "Chapter 1",
    shortLabel: "Ch.1 Fundamentals (113 Qs)",
    shortLabel_vi: "Ch.1 Cơ sở Kiểm thử (113 câu)",
    questionCount: 113,
    root: {
      id: "ch1-root",
      code: "Chapter 1",
      title: "Fundamentals of Testing (113 Qs)",
      title_vi: "Chương 1: Cơ sở của Kiểm thử (113 câu)",
      subtitle: "FL-1.1.1 → FL-1.5.3",
      subtitle_vi: "Mục tiêu · Quy trình · Nguyên lý · Vai trò",
      keyPoints: [
        "Software testing discovers defects and evaluates the quality of work products (test objects); it is NOT just test execution.",
        "Includes verification (meets specified specs) and validation (meets user/stakeholder needs in operational context), via dynamic and static testing."
      ],
      keyPoints_vi: [
        "Kiểm thử phần mềm là tập hợp các hoạt động nhằm phát hiện khuyết tật và đánh giá chất lượng sản phẩm làm việc (test objects); KHÔNG chỉ là chạy test.",
        "Bao gồm cả Verification (kiểm tra đúng đặc tả) và Validation (kiểm tra đáp ứng nhu cầu người dùng trong ngữ cảnh vận hành), thông qua kiểm thử động và kiểm thử tĩnh."
      ],
      traps: [
        "Testing is largely an intellectual activity (ISO/IEC/IEEE 29119-1) requiring analytical, critical, and systems thinking — not merely mechanical execution."
      ],
      traps_vi: [
        "Kiểm thử chủ yếu là hoạt động trí tuệ (ISO/IEC/IEEE 29119-1) đòi hỏi tư duy phân tích, phản biện và hệ thống — không chỉ là thao tác cơ học."
      ],
      children: [
        {
          id: "ch1-1.1",
          code: "1.1 (12 Qs)",
          title: "What is Testing?",
          title_vi: "1.1. Kiểm thử là gì?",
          subtitle: "Objectives & Debugging",
          subtitle_vi: "Mục tiêu & Gỡ lỗi (Debugging)",
          keyPoints: [
            "Testing encompasses planning, managing, estimating, monitoring, controlling, and execution aligned with the SDLC.",
            "Dynamic testing executes software; static testing (reviews, static analysis) examines work products without execution."
          ],
          keyPoints_vi: [
            "Kiểm thử bao gồm lập kế hoạch, quản lý, ước lượng, giám sát, kiểm soát và thực thi gắn với SDLC.",
            "Kiểm thử động thực thi phần mềm; kiểm thử tĩnh (review, phân tích tĩnh) kiểm tra tài liệu/mã mà không cần chạy phần mềm."
          ],
          children: [
            {
              id: "ch1-1.1.1",
              code: "FL-1.1.1",
              loCode: "FL-1.1.1",
              title: "Typical Test Objectives (6 Qs)",
              title_vi: "Các mục tiêu kiểm thử điển hình (6 câu)",
              keyPoints: [
                "Evaluate work products (requirements, user stories, designs, code); cause failures & find defects.",
                "Ensure required coverage; reduce risk level of inadequate quality.",
                "Verify specified & contractual/legal/regulatory compliance; inform stakeholders; build confidence; validate fitness for stakeholder use."
              ],
              keyPoints_vi: [
                "Đánh giá sản phẩm làm việc (yêu cầu, user stories, thiết kế, mã nguồn); gây ra sự cố & tìm khuyết tật.",
                "Đảm bảo mức độ bao phủ yêu cầu; giảm mức độ rủi ro về chất lượng không đạt.",
                "Xác minh tuân thủ đặc tả, hợp đồng/pháp lý/quy định; cung cấp thông tin cho các bên liên quan; xây dựng niềm tin; xác thực sự phù hợp với nhu cầu sử dụng."
              ],
              traps: [
                "Debugging (fixing defects) is NOT a test objective; proving zero defects is impossible."
              ],
              traps_vi: [
                "Debugging (sửa lỗi) KHÔNG phải mục tiêu của kiểm thử; không thể chứng minh phần mềm sạch 100% lỗi."
              ],
              examples: ["istqb-a-1"],
              children: [
                {
                  id: "ch1-1.1.1-leaf",
                  code: "Objectives",
                  loCode: "FL-1.1.1",
                  title: "Find defects, reduce risk, verify specs, validate needs, build confidence, inform decisions",
                  title_vi: "Tìm lỗi, giảm rủi ro, xác minh đặc tả, xác thực nhu cầu, tạo niềm tin, hỗ trợ ra quyết định",
                  keyPoints: [
                    "Different test levels and contexts emphasize different combinations of these 9 objectives."
                  ],
                  keyPoints_vi: [
                    "Mỗi cấp độ kiểm thử và ngữ cảnh dự án sẽ nhấn mạnh các mục tiêu khác nhau trong 9 mục tiêu trên."
                  ]
                }
              ]
            },
            {
              id: "ch1-1.1.2",
              code: "FL-1.1.2",
              loCode: "FL-1.1.2",
              title: "Testing vs. Debugging (6 Qs)",
              title_vi: "Phân biệt Kiểm thử và Gỡ lỗi (6 câu)",
              keyPoints: [
                "Separate activities: Dynamic testing triggers failures; static testing finds defects directly.",
                "Dynamic failure debugging: (1) Reproduce failure -> (2) Diagnose (locate defect) -> (3) Fix defect.",
                "Static defect debugging: Only concerned with removing the defect (no reproduction or diagnosis needed).",
                "Confirmation testing (preferably by same tester) checks the fix; regression testing checks for side effects."
              ],
              keyPoints_vi: [
                "Là hai hoạt động tách biệt: Kiểm thử động kích hoạt sự cố (failures); kiểm thử tĩnh tìm trực tiếp khuyết tật (defects).",
                "Gỡ lỗi sự cố kiểm thử động: (1) Tái hiện sự cố -> (2) Chẩn đoán tìm nguyên nhân/khuyết tật -> (3) Sửa khuyết tật.",
                "Gỡ lỗi khuyết tật từ kiểm thử tĩnh: Chỉ cần loại bỏ khuyết tật (không cần tái hiện hay chẩn đoán).",
                "Kiểm thử xác nhận (ưu tiên người test cũ) kiểm tra bản sửa; kiểm thử hồi quy kiểm tra tác dụng phụ."
              ],
              traps: [
                "Debugging is a development activity (removing defects), NOT part of testing; static testing cannot cause failures."
              ],
              traps_vi: [
                "Debugging là hoạt động phát triển (loại bỏ lỗi), KHÔNG thuộc kiểm thử; kiểm thử tĩnh không thể gây ra failure."
              ],
              examples: ["istqb-b-1", "de01-12"],
              children: [
                {
                  id: "ch1-1.1.2-leaf",
                  code: "Distinction",
                  loCode: "FL-1.1.2",
                  title: "Testing triggers failures/finds defects; Debugging reproduces, diagnoses & fixes (static needs no diagnosis)",
                  title_vi: "Testing kích hoạt failure/tìm defect; Debugging tái hiện, chẩn đoán & sửa (static không cần chẩn đoán)",
                  keyPoints: [
                    "After fixing, confirmation testing verifies the defect is resolved."
                  ],
                  keyPoints_vi: [
                    "Sau khi sửa xong, confirmation testing xác nhận lỗi đã được khắc phục."
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "ch1-1.2",
          code: "1.2 (19 Qs)",
          title: "Why is Testing Necessary?",
          title_vi: "1.2. Tại sao Kiểm thử lại cần thiết?",
          subtitle: "Success · QA · Root Cause Chain",
          subtitle_vi: "Đóng góp · QA vs QC · Chuỗi nguyên nhân",
          keyPoints: [
            "Provides cost-effective defect detection, supports management release decisions, gives indirect user representation, and ensures legal/regulatory compliance."
          ],
          keyPoints_vi: [
            "Phát hiện lỗi tiết kiệm chi phí, hỗ trợ quyết định phát hành, đại diện gián tiếp cho người dùng và đáp ứng yêu cầu pháp lý/hợp đồng."
          ],
          children: [
            {
              id: "ch1-1.2.1",
              code: "FL-1.2.1",
              loCode: "FL-1.2.1",
              title: "Testing Contributions to Success (3 Qs)",
              title_vi: "Đóng góp của Kiểm thử vào thành công (3 câu)",
              keyPoints: [
                "Cost-effective defect detection; objective quality evaluation for release decisions.",
                "Indirect representation of end users without full-time user unavailability costs; compliance verification."
              ],
              keyPoints_vi: [
                "Phát hiện khuyết tật hiệu quả chi phí; đánh giá chất lượng trực tiếp phục vụ quyết định release.",
                "Đại diện gián tiếp cho người dùng cuối khi không thể huy động họ toàn thời gian; kiểm tra tuân thủ quy định."
              ],
              examples: ["istqb-a-2"],
              children: [
                {
                  id: "ch1-1.2.1-leaf",
                  code: "Value",
                  loCode: "FL-1.2.1",
                  title: "Cost-effective defect detection, release decisions, indirect user representation, legal compliance",
                  title_vi: "Phát hiện lỗi tiết kiệm chi phí, quyết định phát hành, đại diện người dùng, tuân thủ pháp lý",
                  keyPoints: ["Testing evaluates quality across SDLC phases."],
                  keyPoints_vi: ["Kiểm thử đánh giá chất lượng qua từng pha của SDLC."]
                }
              ]
            },
            {
              id: "ch1-1.2.2",
              code: "FL-1.2.2",
              loCode: "FL-1.2.2",
              title: "Testing vs. Quality Assurance (8 Qs)",
              title_vi: "Kiểm thử (QC) và Đảm bảo chất lượng QA (8 câu)",
              keyPoints: [
                "Testing = Product-oriented, corrective Quality Control (QC) approach focusing on finding/fixing defects in products.",
                "QA = Process-oriented, preventive approach implementing & improving dev/test processes (good process -> good product); everyone's responsibility.",
                "Test results feed back into QA to evaluate how well processes work."
              ],
              keyPoints_vi: [
                "Testing = Hướng sản phẩm, mang tính khắc phục thuộc Kiểm soát chất lượng (QC), tập trung đạt chất lượng sản phẩm.",
                "QA = Hướng quy trình, mang tính phòng ngừa nhằm xây dựng & cải tiến quy trình dev/test (quy trình tốt -> sản phẩm tốt); trách nhiệm của mọi người.",
                "Kết quả kiểm thử phản hồi ngược lại cho QA để đánh giá hiệu quả quy trình."
              ],
              traps: [
                "Testing is NOT QA! Testing is a form of Quality Control (alongside formal methods, simulation, prototyping)."
              ],
              traps_vi: [
                "Testing KHÔNG phải là QA! Testing là một dạng Quality Control (bên cạnh formal methods, mô phỏng, prototyping)."
              ],
              examples: ["de02-1", "istqb-c-2"],
              children: [
                {
                  id: "ch1-1.2.2-leaf",
                  code: "QC vs QA",
                  loCode: "FL-1.2.2",
                  title: "Testing (QC) = product-oriented, corrective; QA = process-oriented, preventive (everyone owns)",
                  title_vi: "Testing (QC) = hướng sản phẩm, khắc phục; QA = hướng quy trình, phòng ngừa (mọi người cùng chịu trách nhiệm)",
                  keyPoints: ["QA improves processes; testing assesses the product."],
                  keyPoints_vi: ["QA cải tiến quy trình; testing đánh giá chất lượng sản phẩm."]
                }
              ]
            },
            {
              id: "ch1-1.2.3",
              code: "FL-1.2.3",
              loCode: "FL-1.2.3",
              title: "Root Cause -> Error -> Defect -> Failure (11 Qs)",
              title_vi: "Chuỗi Root Cause -> Error -> Defect -> Failure (11 câu)",
              keyPoints: [
                "Error (mistake): Human action producing an incorrect result (due to time pressure, fatigue, complexity, lack of training).",
                "Defect (fault/bug): Flaw in work product (code, docs, build files). Some defects always fail, some under specific conditions, some never.",
                "Failure: Event where component/system deviates from expected delivery/service (can also be triggered by environmental factors like radiation).",
                "Root cause: Fundamental reason behind errors; analyzed via Root Cause Analysis (RCA) to prevent future similar defects."
              ],
              keyPoints_vi: [
                "Error (sai sót con người): Hành động của con người tạo ra kết quả sai (do áp lực thời gian, mệt mỏi, phức tạp, thiếu đào tạo).",
                "Defect (khuyết tật/bug): Lỗi nằm trong sản phẩm làm việc (mã, tài liệu, file build). Có defect luôn fail, có defect chỉ fail theo điều kiện, có defect không bao giờ fail.",
                "Failure (sự cố): Hệ thống vận hành sai khác so với kỳ vọng (cũng có thể do môi trường như bức xạ, từ trường).",
                "Root cause (nguyên nhân gốc): Lý do cốt lõi gây ra error; được phân tích (RCA) để phòng ngừa lỗi tương tự."
              ],
              traps: [
                "Not every defect causes a failure; environmental conditions (radiation, EM fields) can cause failures without human error."
              ],
              traps_vi: [
                "Không phải defect nào cũng gây failure; yếu tố môi trường (bức xạ, điện từ) có thể gây failure mà không do error con người."
              ],
              examples: ["de01-32", "istqb-d-3"],
              children: [
                {
                  id: "ch1-1.2.3-leaf",
                  code: "Causal Chain",
                  loCode: "FL-1.2.3",
                  title: "Root cause -> Human Error -> Defect (in artifact) -> Failure (when executed or via environment)",
                  title_vi: "Nguyên nhân gốc -> Sai sót con người -> Khuyết tật (trong tài liệu/code) -> Sự cố (khi chạy hoặc do môi trường)",
                  keyPoints: ["RCA reduces future occurrences of similar defects."],
                  keyPoints_vi: ["Phân tích nguyên nhân gốc giúp giảm lặp lại khuyết tật tương tự."]
                }
              ]
            }
          ]
        },
        {
          id: "ch1-1.3",
          code: "1.3 (8 Qs)",
          title: "Seven Testing Principles",
          title_vi: "1.3. Bảy nguyên lý Kiểm thử",
          subtitle: "FL-1.3.1",
          subtitle_vi: "7 nguyên lý nền tảng",
          keyPoints: [
            "Fundamental rules proven over decades of testing practice."
          ],
          keyPoints_vi: [
            "7 quy tắc cốt lõi được đúc kết qua hàng thập kỷ thực hành kiểm thử."
          ],
          children: [
            {
              id: "ch1-1.3.1",
              code: "FL-1.3.1",
              loCode: "FL-1.3.1",
              title: "7 Principles (6 Qs + NO_LO)",
              title_vi: "7 Nguyên lý kiểm thử (6 câu + NO_LO)",
              keyPoints: [
                "1. Testing shows presence, NOT absence of defects (cannot prove 100% defect-free).",
                "2. Exhaustive testing is impossible (except trivial cases) -> use test techniques, prioritization & risk-based testing.",
                "3. Early testing saves time & money (start static & dynamic early).",
                "4. Defects cluster together (Pareto principle: few modules contain most defects).",
                "5. Tests wear out (repeating same tests stops finding new defects -> vary tests/data; exception: automated regression).",
                "6. Testing is context dependent (no single universal test approach).",
                "7. Absence-of-defects fallacy (fixing all bugs ≠ useful system if user/business needs are unmet -> validation matters)."
              ],
              keyPoints_vi: [
                "1. Kiểm thử chỉ chứng minh có lỗi, KHÔNG chứng minh hết lỗi (không thể chứng minh đúng tuyệt đối 100%).",
                "2. Kiểm thử vét cạn là bất khả thi (trừ trường hợp cực đơn giản) -> dùng kỹ thuật test, ưu tiên & kiểm thử theo rủi ro.",
                "3. Kiểm thử sớm tiết kiệm thời gian & tiền bạc (làm sớm cả static và dynamic).",
                "4. Lỗi thường tụ thành cụm (nguyên lý Pareto: số ít module chứa đa số lỗi).",
                "5. Hiệu ứng nhờn test / Tests wear out (chạy lặp lại test cũ khó tìm lỗi mới -> phải sửa/viết test mới; ngoại lệ: hồi quy tự động).",
                "6. Kiểm thử phụ thuộc ngữ cảnh (không có một cách test chung cho mọi dự án).",
                "7. Ngộ nhận vắng bóng lỗi / Absence-of-defects fallacy (sửa hết lỗi nhưng sai nhu cầu người dùng vẫn thất bại -> cần Validation)."
              ],
              traps: [
                "CTFL v4.0 renamed 'Pesticide paradox' to 'Tests wear out' (de04-bs1) and 'Absence-of-errors' to 'Absence-of-defects fallacy' (de05-1).",
                "Automated regression testing IS a valid exception where repeating identical tests stays effective."
              ],
              traps_vi: [
                "CTFL v4.0 đổi tên 'Pesticide paradox' thành 'Tests wear out' (de04-bs1) và 'Absence-of-errors' thành 'Absence-of-defects fallacy' (de05-1).",
                "Automated regression testing là ngoại lệ hợp lệ mà việc chạy lặp lại test y hệt vẫn rất hiệu quả."
              ],
              examples: ["istqb-a-3", "de04-bs1", "de05-1"],
              children: [
                {
                  id: "ch1-1.3.1-a",
                  code: "Principles 1–4",
                  loCode: "FL-1.3.1",
                  title: "Presence not absence | Exhaustive impossible | Early testing saves time/money | Defects cluster (Pareto)",
                  title_vi: "Chỉ ra có lỗi (không hết lỗi) | Vét cạn bất khả thi | Test sớm tiết kiệm | Lỗi tụ cụm (Pareto)",
                  keyPoints: ["Use risk-based testing and test techniques instead of exhaustive inputs."],
                  keyPoints_vi: ["Thay kiểm thử vét cạn bằng kỹ thuật thiết kế test và kiểm thử dựa trên rủi ro."]
                },
                {
                  id: "ch1-1.3.1-b",
                  code: "Principles 5–7",
                  loCode: "FL-1.3.1",
                  title: "Tests wear out (regression exception) | Context dependent | Absence-of-defects fallacy (need validation)",
                  title_vi: "Test bị mòn (trừ hồi quy tự động) | Tùy ngữ cảnh | Sai lầm tưởng hết lỗi là đạt (cần validation)",
                  keyPoints: ["Verification without validation leads to unusable software even with 0 bugs."],
                  keyPoints_vi: ["Chỉ verify đúng đặc tả mà thiếu validation nhu cầu người dùng vẫn thất bại dù 0 bug."]
                }
              ]
            }
          ]
        },
        {
          id: "ch1-1.4",
          code: "1.4 (39 Qs)",
          title: "Test Activities, Testware & Roles",
          title_vi: "1.4. Hoạt động, Testware, Truy vết & Vai trò",
          subtitle: "ISO 29119-2 Process · Context · Traceability",
          subtitle_vi: "Quy trình 7 bước · Ngữ cảnh · Truy vết",
          keyPoints: [
            "7 test activity groups, 8 context factors, mapped testware, bidirectional traceability, and 2 principal roles."
          ],
          keyPoints_vi: [
            "7 nhóm hoạt động kiểm thử, 8 yếu tố ngữ cảnh, sản phẩm testware từng bước, truy vết hai chiều và 2 vai trò chính."
          ],
          children: [
            {
              id: "ch1-1.4.1",
              code: "FL-1.4.1",
              loCode: "FL-1.4.1",
              title: "Test Activities & Tasks (8 Qs)",
              title_vi: "Các hoạt động & nhiệm vụ kiểm thử (8 câu)",
              keyPoints: [
                "Planning: define objectives & select approach within context.",
                "Monitoring & Control: compare actual vs plan; take corrective actions.",
                "Analysis ('What to test?'): analyze test basis, define/prioritize test conditions, assess testability & coverage criteria.",
                "Design ('How to test?'): elaborate conditions into test cases & charters, coverage items, test data & environment requirements.",
                "Implementation: create test suites/procedures, manual/automated scripts, test data, execution schedule, verify env.",
                "Execution: run tests, compare actual vs expected, log results, analyze anomalies & report defects.",
                "Completion: handle unresolved defects (CRs/backlog), archive testware, shut down env, lessons learned, completion report."
              ],
              keyPoints_vi: [
                "Planning (Lập kế hoạch): xác định mục tiêu & cách tiếp cận phù hợp ngữ cảnh.",
                "Monitoring & Control (Giám sát & Kiểm soát): so tiến độ thực tế với kế hoạch; đưa hành động điều chỉnh.",
                "Analysis ('Kiểm thử cái gì?'): phân tích test basis, định nghĩa/ưu tiên test conditions, đánh giá tính khả kiểm & tiêu chí phủ.",
                "Design ('Kiểm thử như thế nào?'): cụ thể hóa thành test cases & charters, coverage items, yêu cầu test data & môi trường.",
                "Implementation (Hiện thực hóa): tạo suites/procedures, scripts thủ công/tự động, dữ liệu test, lịch chạy, kiểm tra môi trường.",
                "Execution (Thực thi): chạy test, so thực tế với kỳ vọng, ghi log, phân tích bất thường & báo lỗi.",
                "Completion (Kết thúc): xử lý bug tồn đọng (CR/backlog), lưu trữ testware, đóng môi trường, bài học kinh nghiệm, báo cáo kết thúc."
              ],
              traps: [
                "Test conditions = Analysis ('What to test'); Test cases & charters = Design ('How to test'); Test scripts & suites = Implementation."
              ],
              traps_vi: [
                "Test conditions = Analysis ('What to test'); Test cases & charters = Design ('How to test'); Test scripts & suites = Implementation."
              ],
              examples: ["istqb-a-4", "istqb-c-4"],
              children: [
                {
                  id: "ch1-1.4.1-leaf",
                  code: "7 Activities",
                  loCode: "FL-1.4.1",
                  title: "Plan -> Monitor/Control -> Analyze (What) -> Design (How) -> Implement (Scripts/Suites) -> Execute -> Complete",
                  title_vi: "Kế hoạch -> Giám sát -> Phân tích (What) -> Thiết kế (How) -> Hiện thực (Scripts/Suites) -> Thực thi -> Kết thúc",
                  keyPoints: ["Activities are often iterative and concurrent rather than strictly waterfall."],
                  keyPoints_vi: ["Các hoạt động thường lặp lại và song song chứ không tách cứng theo tuần tự."]
                }
              ]
            },
            {
              id: "ch1-1.4.2",
              code: "FL-1.4.2",
              loCode: "FL-1.4.2",
              title: "Test Process in Context (12 Qs)",
              title_vi: "Quy trình kiểm thử theo Ngữ cảnh (12 câu)",
              keyPoints: [
                "8 contextual factors: Stakeholders, Team members, Business domain, Technical factors, Project constraints (time/budget/scope/resources), Organizational factors, SDLC, Tools."
              ],
              keyPoints_vi: [
                "8 yếu tố ngữ cảnh: Các bên liên quan, Thành viên nhóm, Lĩnh vực nghiệp vụ, Yếu tố kỹ thuật, Ràng buộc dự án (thời gian/ngân sách/phạm vi/nguồn lực), Tổ chức, SDLC, Công cụ."
              ],
              traps: [
                "Time/budget pressure favors exploratory & checklist testing over heavy upfront scripted docs; safety-critical favors formal rigor."
              ],
              traps_vi: [
                "Áp lực thời gian/ngân sách ưu tiên kiểm thử thăm dò (exploratory) & checklist thay vì viết đặc tả kịch bản chi tiết tốn giờ; hệ thống an toàn cao đòi hỏi quy trình chặt chẽ."
              ],
              examples: ["istqb-a-5", "ctfl4-s3-7"],
              children: [
                {
                  id: "ch1-1.4.2-leaf",
                  code: "8 Context Factors",
                  loCode: "FL-1.4.2",
                  title: "Stakeholders, Team skills, Domain/Risk, Tech, Constraints (time/budget), Org policies, SDLC, Tools",
                  title_vi: "Stakeholders, Kỹ năng nhóm, Nghiệp vụ/Rủi ro, Công nghệ, Ràng buộc (thời gian/tiền), Chính sách, SDLC, Tools",
                  keyPoints: ["Every test process must adapt to these constraints."],
                  keyPoints_vi: ["Mọi quy trình kiểm thử đều phải điều chỉnh linh hoạt theo các ràng buộc này."]
                }
              ]
            },
            {
              id: "ch1-1.4.3",
              code: "FL-1.4.3",
              loCode: "FL-1.4.3",
              title: "Testware Mapping (9 Qs)",
              title_vi: "Phân biệt Testware theo hoạt động (9 câu)",
              keyPoints: [
                "Planning -> test plan, schedule, risk register, entry/exit criteria.",
                "Monitoring & Control -> progress reports, control directives, risk info.",
                "Analysis -> prioritized test conditions, test basis defect reports.",
                "Design -> test cases, test charters, coverage items, data/env requirements.",
                "Implementation -> test procedures, scripts, suites, test data, execution schedule, stubs/drivers/simulators.",
                "Execution -> test logs, defect reports. Completion -> completion report, action items, lessons learned, CRs."
              ],
              keyPoints_vi: [
                "Planning -> kế hoạch test, lịch trình, risk register, tiêu chí vào/ra.",
                "Monitoring & Control -> báo cáo tiến độ, chỉ thị điều chỉnh, thông tin rủi ro.",
                "Analysis -> test conditions (ưu tiên), báo cáo lỗi trong test basis.",
                "Design -> test cases, test charters, coverage items, yêu cầu dữ liệu & môi trường.",
                "Implementation -> thủ tục test, scripts, suites, dữ liệu test thực tế, lịch chạy, stubs/drivers/simulators.",
                "Execution -> test logs, defect reports. Completion -> báo cáo kết thúc, mục cải tiến, bài học kinh nghiệm, CRs."
              ],
              traps: [
                "Test charters & data requirements belong to DESIGN; test data, scripts & suites belong to IMPLEMENTATION."
              ],
              traps_vi: [
                "Test charters & yêu cầu dữ liệu thuộc DESIGN; dữ liệu test thực tế, scripts & suites thuộc IMPLEMENTATION."
              ],
              examples: ["istqb-a-a4", "istqb-d-5"],
              children: [
                {
                  id: "ch1-1.4.3-leaf",
                  code: "Artifacts",
                  loCode: "FL-1.4.3",
                  title: "Analysis=Conditions | Design=Cases/Charters/DataReqs | Impl=Scripts/Suites/TestData | Exec=Logs/Defects",
                  title_vi: "Phân tích=Conditions | Thiết kế=Cases/Charters/Yêu cầu data | Hiện thực=Scripts/Suites/Data | Thực thi=Logs/Defects",
                  keyPoints: ["Know exact activity-to-testware mapping."],
                  keyPoints_vi: ["Cần nhớ chính xác testware nào được sinh ra ở hoạt động nào."]
                }
              ]
            },
            {
              id: "ch1-1.4.4",
              code: "FL-1.4.4 & 1.4.5",
              loCode: "FL-1.4.4",
              title: "Traceability (5 Qs) & Roles (5 Qs)",
              title_vi: "Truy vết (5 câu) & Vai trò kiểm thử (5 câu)",
              keyPoints: [
                "Traceability links test basis <-> testware <-> test results <-> defects: enables coverage evaluation (KPIs), impact analysis, audits, IT governance, clearer reporting.",
                "2 Principal Roles: Test Management (planning, monitoring, control, completion) and Testing (analysis, design, implementation, execution).",
                "Depending on context (e.g., Agile), one person may hold both roles or share management tasks."
              ],
              keyPoints_vi: [
                "Truy vết nối test basis <-> testware <-> kết quả test <-> defect: giúp đo độ phủ (KPI), phân tích tác động thay đổi, audit, quản trị IT, báo cáo rõ ràng.",
                "2 Vai trò chính: Test Management (lập kế hoạch, giám sát, kiểm soát, kết thúc) và Testing (phân tích, thiết kế, hiện thực, thực thi).",
                "Tùy ngữ cảnh (như Agile), một người có thể kiêm cả 2 vai trò hoặc cả nhóm cùng chia sẻ việc quản lý."
              ],
              examples: ["istqb-a-6", "de07-18"],
              children: [
                {
                  id: "ch1-1.4.4-leaf",
                  code: "Value & Roles",
                  loCode: "FL-1.4.4",
                  title: "Traceability -> coverage KPIs, impact analysis, audits; Roles = Test Management vs Testing (can overlap)",
                  title_vi: "Truy vết -> đo KPI độ phủ, phân tích tác động, audit; Vai trò = Quản lý test vs Thực hành test (có thể kiêm)",
                  keyPoints: ["Traceability supports release decisions and change impact assessment."],
                  keyPoints_vi: ["Truy vết hỗ trợ ra quyết định phát hành và đánh giá tác động thay đổi."]
                }
              ]
            }
          ]
        },
        {
          id: "ch1-1.5",
          code: "1.5 (26 Qs)",
          title: "Essential Skills & Good Practices",
          title_vi: "1.5. Kỹ năng thiết yếu & Thực hành tốt",
          subtitle: "Skills · Whole Team · Independence",
          subtitle_vi: "Kỹ năng · Toàn nhóm · Độc lập kiểm thử",
          keyPoints: [
            "Generic testing skills, Whole Team Approach, and Degrees of Independence."
          ],
          keyPoints_vi: [
            "Kỹ năng kiểm thử tổng quát, Cách tiếp cận Toàn nhóm (Whole Team) và các Mức độ Độc lập kiểm thử."
          ],
          children: [
            {
              id: "ch1-1.5.1",
              code: "FL-1.5.1",
              loCode: "FL-1.5.1",
              title: "Generic Testing Skills (7 Qs)",
              title_vi: "Kỹ năng chung cần có của Tester (7 câu)",
              keyPoints: [
                "Testing knowledge (effectiveness), Technical knowledge (efficiency/tools), Domain knowledge (business communication).",
                "Thoroughness, curiosity, attention to details, methodical work, analytical & critical thinking, creativity.",
                "Communication & active listening: deliver defect reports constructively to overcome confirmation bias."
              ],
              keyPoints_vi: [
                "Kiến thức kiểm thử (tăng hiệu quả), Kiến thức kỹ thuật (tăng hiệu suất/tools), Kiến thức nghiệp vụ (giao tiếp với người dùng).",
                "Sự kỹ lưỡng, tò mò, chú ý tiểu tiết, làm việc có phương pháp, tư duy phân tích, phản biện & sáng tạo.",
                "Kỹ năng giao tiếp & lắng nghe tích cực: báo lỗi mang tính xây dựng để vượt qua thiên kiến xác nhận."
              ],
              examples: ["de01-34", "istqb-a-7"],
              children: [
                {
                  id: "ch1-1.5.1-leaf",
                  code: "Skillset",
                  loCode: "FL-1.5.1",
                  title: "Test/Tech/Domain knowledge + Curiosity + Critical thinking + Constructive communication",
                  title_vi: "Kiến thức Test/Kỹ thuật/Nghiệp vụ + Tò mò + Tư duy phản biện + Giao tiếp xây dựng",
                  keyPoints: ["Good communication prevents friction when reporting defects."],
                  keyPoints_vi: ["Giao tiếp khéo léo tránh xung đột khi thông báo khuyết tật."]
                }
              ]
            },
            {
              id: "ch1-1.5.2",
              code: "FL-1.5.2",
              loCode: "FL-1.5.2",
              title: "Whole Team Approach (12 Qs)",
              title_vi: "Cách tiếp cận Toàn nhóm - Whole Team (12 câu)",
              keyPoints: [
                "Originated in XP: any team member with needed skills can do any task; everyone shares responsibility for quality.",
                "Testers work closely with business reps (acceptance tests) and developers (test strategy, automation).",
                "Co-located / daily collaboration enhances communication, synergy, and skill sharing."
              ],
              keyPoints_vi: [
                "Bắt nguồn từ XP: bất kỳ thành viên nào đủ kỹ năng đều có thể làm mọi việc; cả nhóm cùng chịu trách nhiệm chất lượng.",
                "Tester phối hợp chặt với đại diện nghiệp vụ (acceptance tests) và developer (chiến lược test, tự động hóa).",
                "Làm việc chung không gian/hằng ngày giúp tăng giao tiếp, sức mạnh tập thể và chia sẻ kỹ năng."
              ],
              traps: [
                "Whole team approach is NOT always appropriate for safety-critical systems requiring high independence (de03-21)."
              ],
              traps_vi: [
                "Whole team KHÔNG phải lúc nào cũng phù hợp với hệ thống an toàn cao đòi hỏi tính độc lập kiểm thử nghiêm ngặt (de03-21)."
              ],
              examples: ["istqb-a-8", "de03-21"],
              children: [
                {
                  id: "ch1-1.5.2-leaf",
                  code: "Whole Team",
                  loCode: "FL-1.5.2",
                  title: "Shared quality ownership, dev-tester-PO collaboration, knowledge transfer (less suited if high independence needed)",
                  title_vi: "Cùng chịu trách nhiệm chất lượng, phối hợp Dev-Tester-PO, chia sẻ kỹ năng (kém hợp khi cần độc lập cao)",
                  keyPoints: ["Promotes team synergy and flexible task ownership."],
                  keyPoints_vi: ["Thúc đẩy hợp tác đồng đội và linh hoạt phân công công việc."]
                }
              ]
            },
            {
              id: "ch1-1.5.3",
              code: "FL-1.5.3",
              loCode: "FL-1.5.3",
              title: "Independence of Testing (7 Qs)",
              title_vi: "Tính độc lập trong Kiểm thử (7 câu)",
              keyPoints: [
                "Levels: None (author) -> Some (peers in team) -> High (external team in org) -> Very high (outside org). Combine multiple levels.",
                "Benefits: Different cognitive biases find different defects; challenges author assumptions; verifies specs objectively.",
                "Drawbacks: Isolation from dev team, communication problems, adversarial attitude, devs lose quality ownership, testers become bottleneck."
              ],
              keyPoints_vi: [
                "Các mức độ: Không (tác giả tự test) -> Có một phần (đồng nghiệp cùng nhóm) -> Cao (nhóm khác trong công ty) -> Rất cao (tổ chức ngoài). Nên kết hợp nhiều mức.",
                "Lợi ích: Thiên kiến nhận thức khác giúp tìm lỗi khác; đặt câu hỏi cho giả định của tác giả; đánh giá khách quan.",
                "Nhược điểm: Cô lập khỏi nhóm dev, khó giao tiếp, thái độ đối đầu, dev mất trách nhiệm chất lượng, tester thành nút thắt cổ chai."
              ],
              traps: [
                "Independent testers complement — NEVER replace — developers' own component testing."
              ],
              traps_vi: [
                "Tester độc lập bổ sung chứ KHÔNG BAO GIỜ thay thế việc developer tự kiểm thử component."
              ],
              examples: ["de02-29", "istqb-d-8"],
              children: [
                {
                  id: "ch1-1.5.3-leaf",
                  code: "Pros vs Cons",
                  loCode: "FL-1.5.3",
                  title: "Pros: different cognitive bias, challenges assumptions; Cons: isolation, bottleneck, devs drop quality responsibility",
                  title_vi: "Ưu: góc nhìn nhận thức khác, phản biện giả định; Nhược: cô lập, nút cổ chai, dev ỷ lại chất lượng",
                  keyPoints: ["Most projects combine author tests with peer/independent testing."],
                  keyPoints_vi: ["Đa số dự án kết hợp developer tự test với peer/independent testing."]
                }
              ]
            }
          ]
        }
      ]
    }
  },
  {
    chapter: "Chapter 2",
    shortLabel: "Ch.2 SDLC & Levels (91 Qs)",
    shortLabel_vi: "Ch.2 SDLC & Cấp độ (91 câu)",
    questionCount: 91,
    root: {
      id: "ch2-root",
      code: "Chapter 2",
      title: "Testing Throughout the SDLC (91 Qs)",
      title_vi: "Chương 2: Kiểm thử xuyên suốt vòng đời SDLC (91 câu)",
      subtitle: "FL-2.1.1 → FL-2.3.1",
      subtitle_vi: "SDLC · 5 Cấp độ · 4 Loại hình · Bảo trì",
      keyPoints: [
        "Quality control applies to all development activities across the Software Development Lifecycle (SDLC).",
        "Covers SDLC impacts (2.1), 5 test levels & 4 test types + confirmation/regression (2.2), and maintenance testing (2.3)."
      ],
      keyPoints_vi: [
        "Kiểm soát chất lượng áp dụng cho mọi hoạt động phát triển xuyên suốt vòng đời phần mềm (SDLC).",
        "Gồm: Tác động SDLC (2.1), 5 cấp độ & 4 loại hình + xác nhận/hồi quy (2.2), và kiểm thử bảo trì (2.3)."
      ],
      traps: [
        "Distinguish Test Levels from Test Types and Test Technique groups.",
        "Distinguish Maintainability Testing (non-functional type) from Maintenance Testing (operational change testing)."
      ],
      traps_vi: [
        "Phân biệt rạch ròi Test Levels (cấp độ) với Test Types (loại hình) và Nhóm kỹ thuật thiết kế test.",
        "Phân biệt Maintainability Testing (phi chức năng - độ dễ sửa) với Maintenance Testing (kiểm thử khi hệ thống vận hành thay đổi)."
      ],
      children: [
        {
          id: "ch2-2.1",
          code: "2.1 (43 Qs)",
          title: "Testing in SDLC Context",
          title_vi: "2.1. Kiểm thử trong ngữ cảnh SDLC",
          subtitle: "Models · Test-First · DevOps · Shift-Left · Retros",
          subtitle_vi: "Mô hình · Test-First · DevOps · Shift-Left · Retrospective",
          keyPoints: [
            "SDLC shapes scope, timing, documentation detail, techniques, automation, and tester roles."
          ],
          keyPoints_vi: [
            "Mô hình SDLC quyết định phạm vi, thời điểm, mức độ tài liệu, kỹ thuật, tự động hóa và vai trò tester."
          ],
          children: [
            {
              id: "ch2-2.1.1",
              code: "FL-2.1.1",
              loCode: "FL-2.1.1",
              title: "Impact of SDLC (10 Qs)",
              title_vi: "Tác động của mô hình SDLC đến kiểm thử (10 câu)",
              keyPoints: [
                "5 SDLC impacts: scope & timing, doc detail, technique choice, automation extent, tester roles/responsibilities.",
                "Sequential (Waterfall, V-model): early = static reviews + planning/analysis/design; late = dynamic execution. Original Waterfall puts test at end (no early testing). V-model pairs each dev phase with a test level.",
                "Iterative & Incremental (Agile): short cycles/increments; static & dynamic testing at all levels per increment; regression grows critical from iteration 2 (automate)."
              ],
              keyPoints_vi: [
                "5 khía cạnh bị SDLC chi phối: phạm vi & thời điểm, mức chi tiết tài liệu, kỹ thuật chọn, mức độ tự động hóa, vai trò tester.",
                "Tuần tự (Waterfall, V-model): đầu dự án làm review tĩnh + planning/analysis/design; kiểm thử động chạy ở pha sau. Waterfall thuần đưa test ra cuối (không hỗ trợ early testing). V-model gắn từng pha dev với 1 test level.",
                "Lặp & Tăng trưởng (Agile): mỗi chu kỳ ngắn làm cả static lẫn dynamic ở nhiều cấp độ; regression testing cực kỳ quan trọng từ vòng 2 trở đi (nên tự động hóa)."
              ],
              traps: [
                "V-model is sequential (NOT iterative); Agile streamlines docs (does NOT eliminate them); white-box/black-box are techniques (NOT V-model levels)."
              ],
              traps_vi: [
                "V-model là mô hình TUẦN TỰ (không phải lặp); Agile tinh gọn tài liệu (không xóa bỏ); white-box/black-box là kỹ thuật (không phải test level của V-model)."
              ],
              examples: ["istqb-a-a7", "de04-28", "de06-23", "de06-36", "de10-23"],
              children: [
                {
                  id: "ch2-2.1.1-seq",
                  code: "Sequential",
                  loCode: "FL-2.1.1",
                  title: "Waterfall & V-Model: early static & planning, late dynamic; Waterfall lacks early testing",
                  title_vi: "Tuần tự (Waterfall & V-Model): đầu làm tĩnh & lập kế hoạch, cuối chạy động; Waterfall thiếu test sớm",
                  keyPoints: ["V-model starts test planning/analysis/design early alongside dev phases."],
                  keyPoints_vi: ["V-model khởi động planning/analysis/design song song từ sớm với pha phát triển."]
                },
                {
                  id: "ch2-2.1.1-iter",
                  code: "Iterative / Agile",
                  loCode: "FL-2.1.1",
                  title: "Test each increment at all levels; automate regression from iteration 2; lightweight docs",
                  title_vi: "Lặp/Agile: test mỗi phần tăng trưởng ở đủ cấp độ; tự động hồi quy từ vòng 2; tài liệu gọn",
                  keyPoints: ["Frequent deliveries require strong automated component/regression suites."],
                  keyPoints_vi: ["Bàn giao liên tục đòi hỏi bộ kiểm thử tự động component/regression vững chắc."]
                }
              ]
            },
            {
              id: "ch2-2.1.2",
              code: "FL-2.1.2",
              loCode: "FL-2.1.2",
              title: "Good Practices for All SDLCs (7 Qs)",
              title_vi: "Thực hành tốt cho MỌI mô hình SDLC (7 câu)",
              keyPoints: [
                "Every dev activity has a corresponding test activity.",
                "Each test level has specific and distinct objectives.",
                "Test analysis & design start during corresponding dev phase (implementation waits; design needs agreed test basis).",
                "Testers review work products as soon as readable drafts are available."
              ],
              keyPoints_vi: [
                "Mỗi hoạt động phát triển đều có một hoạt động kiểm thử tương ứng.",
                "Mỗi test level có mục tiêu riêng, cụ thể (tránh trùng lặp).",
                "Phân tích & thiết kế test bắt đầu ngay trong pha phát triển tương ứng (hiện thực hóa làm sau; thiết kế test cần test basis đã thống nhất).",
                "Tester review sản phẩm làm việc ngay khi có bản nháp đọc được (readable draft)."
              ],
              traps: [
                "No symmetry with user activities or between every static activity and dynamic test."
              ],
              traps_vi: [
                "Không có sự đối xứng tương tự với hoạt động người dùng hay giữa mọi static test với dynamic test."
              ],
              examples: ["istqb-a-9", "istqb-b-10", "de02-19", "de06-bs3"],
              children: [
                {
                  id: "ch2-2.1.2-leaf",
                  code: "4 Rules",
                  loCode: "FL-2.1.2",
                  title: "1:1 dev-test activity | Distinct level goals | Early analysis & design | Review readable drafts ASAP",
                  title_vi: "1:1 hoạt động dev-test | Mục tiêu riêng từng cấp | Phân tích & thiết kế sớm | Review ngay từ bản nháp",
                  keyPoints: ["Applies to sequential, incremental, and iterative SDLCs."],
                  keyPoints_vi: ["Đúng với mọi mô hình tuần tự, tăng trưởng và lặp."]
                }
              ]
            },
            {
              id: "ch2-2.1.3",
              code: "FL-2.1.3",
              loCode: "FL-2.1.3",
              title: "Test-First Approaches (9 Qs)",
              title_vi: "Các cách tiếp cận Test-First (9 câu)",
              keyPoints: [
                "TDD: Automated component tests written first -> code -> refactor (Red-Green-Refactor).",
                "ATDD: Tests derived collaboratively from acceptance criteria as part of design before coding.",
                "BDD: Structured natural language (GIVEN / WHEN / THEN) shared specs converted to automated tests."
              ],
              keyPoints_vi: [
                "TDD: Viết automated component (unit) test trước -> viết code cho qua -> tái cấu trúc (Red-Green-Refactor).",
                "ATDD: Nhóm cùng suy dẫn acceptance test từ tiêu chí chấp nhận (acceptance criteria) như một phần thiết kế trước khi code.",
                "BDD: Dùng ngôn ngữ tự nhiên có cấu trúc (GIVEN / WHEN / THEN) để mọi người hiểu chung rồi chuyển thành test tự động."
              ],
              traps: [
                "Feature-Driven Development (FDD), Coverage/Quality/System/Function-Driven Development are NOT test-first approaches."
              ],
              traps_vi: [
                "Feature-Driven Development (FDD), Coverage-Driven, Quality-Driven, System/Function-Driven đều KHÔNG phải test-first."
              ],
              examples: ["istqb-a-10", "de08-bs1", "de09-bs1"],
              children: [
                {
                  id: "ch2-2.1.3-leaf",
                  code: "TDD / ATDD / BDD",
                  loCode: "FL-2.1.3",
                  title: "TDD (unit tests) | ATDD (acceptance criteria) | BDD (Given-When-Then) — NOT FDD!",
                  title_vi: "TDD (unit test) | ATDD (tiêu chí chấp nhận) | BDD (Given-When-Then) — KHÔNG phải FDD!",
                  keyPoints: ["All three write behavioral expectations before implementation."],
                  keyPoints_vi: ["Cả ba đều viết kỳ vọng/kiểm thử trước khi lập trình."]
                }
              ]
            },
            {
              id: "ch2-2.1.4",
              code: "FL-2.1.4",
              loCode: "FL-2.1.4",
              title: "DevOps & CI/CD (6 Qs)",
              title_vi: "Tác động của DevOps & CI/CD (6 câu)",
              keyPoints: [
                "Benefits: Fast feedback per commit, faster time to market, constant executable software, pipeline performance testing, stable environments.",
                "Risks: High cost/effort to build & maintain pipeline/automation, MORE automated regression tests needed, risk of neglecting manual/exploratory UX tests."
              ],
              keyPoints_vi: [
                "Lợi ích: Phản hồi nhanh sau mỗi commit, phát hành nhanh ra thị trường, luôn có phần mềm chạy được, chạy performance test xuyên suốt pipeline, môi trường ổn định.",
                "Rủi ro: Tốn kém thiết lập & bảo trì pipeline/automation, CẦN NHIỀU automated regression tests hơn, dễ bỏ quên manual/exploratory test góc nhìn người dùng."
              ],
              traps: [
                "DevOps NEVER reduces the need for regression testing; it requires MORE automated regression tests."
              ],
              traps_vi: [
                "DevOps KHÔNG làm giảm nhu cầu regression test mà ngược lại đòi hỏi NHIỀU automated regression tests hơn."
              ],
              examples: ["istqb-a-a8", "istqb-b-12", "de09-bs2"],
              children: [
                {
                  id: "ch2-2.1.4-leaf",
                  code: "Pros & Risks",
                  loCode: "FL-2.1.4",
                  title: "Fast commit feedback + pipeline perf tests | Costly automation maintenance + MORE regression tests needed",
                  title_vi: "Phản hồi nhanh + test hiệu năng trong pipeline | Tốn bảo trì automation + cần NHIỀU hồi quy hơn",
                  keyPoints: ["CI/CD does not eliminate manual exploratory testing or system/acceptance levels."],
                  keyPoints_vi: ["CI/CD không xóa bỏ kiểm thử thăm dò thủ công hay cấp độ system/acceptance."]
                }
              ]
            },
            {
              id: "ch2-2.1.5",
              code: "FL-2.1.5",
              loCode: "FL-2.1.5",
              title: "Shift-Left Approach (5 Qs)",
              title_vi: "Cách tiếp cận Shift-Left (5 câu)",
              keyPoints: [
                "Move testing/QA earlier in SDLC where cost-effective to cut late defect costs.",
                "Examples: Early spec reviews, test-first, CI static analysis + component tests, early non-functional testing (using test harnesses)."
              ],
              keyPoints_vi: [
                "Đưa hoạt động kiểm thử & QA về SỚM hơn trong SDLC (nơi hiệu quả chi phí) để giảm lỗi phát hiện muộn.",
                "Ví dụ: Review đặc tả sớm, viết test trước code, CI chạy phân tích tĩnh + component test, làm phi chức năng sớm ở mức component (dùng test harness)."
              ],
              traps: [
                "Writing test scripts BEFORE configuration management is set up is NOT shift-left (istqb-a-11)."
              ],
              traps_vi: [
                "Viết test script TRƯỚC khi thiết lập quy trình quản lý cấu hình (CM) KHÔNG phải shift-left (istqb-a-11)."
              ],
              examples: ["istqb-a-11", "de10-1"],
              children: [
                {
                  id: "ch2-2.1.5-leaf",
                  code: "Early QA",
                  loCode: "FL-2.1.5",
                  title: "Review specs early, test-first, CI static & unit tests, early non-functional (NOT scripts before CM)",
                  title_vi: "Review sớm, test-first, CI static & unit test, phi chức năng sớm (KHÔNG viết script trước khi có CM)",
                  keyPoints: ["Higher early training/effort yields greater downstream savings."],
                  keyPoints_vi: ["Có thể tốn thêm công đào tạo lúc đầu nhưng tiết kiệm lớn ở giai đoạn sau."]
                }
              ]
            },
            {
              id: "ch2-2.1.6",
              code: "FL-2.1.6",
              loCode: "FL-2.1.6",
              title: "Retrospectives (6 Qs)",
              title_vi: "Họp nhìn lại - Retrospectives (6 câu)",
              keyPoints: [
                "Held at end of iteration/release/project: what worked (retain), what didn't (improve), how & WHEN accepted changes are made; recorded in Test Completion Report.",
                "Benefits: Continuous process improvement, better test effectiveness/efficiency, higher testware quality/reuse, Dev–Test bonding."
              ],
              keyPoints_vi: [
                "Tổ chức cuối mỗi iteration/release/dự án: điều gì tốt cần giữ, điều gì chưa ổn cần sửa, cách áp dụng & KHI NÀO thực hiện thay đổi; ghi nhận trong Test Completion Report.",
                "Lợi ích: Cải tiến quy trình liên tục, tăng hiệu lực/hiệu suất test, nâng chất lượng & tái sử dụng testware, gắn kết Dev–Test."
              ],
              traps: [
                "End users RARELY attend; NOT for blaming individuals, planning next sprint, or bypassing exit criteria."
              ],
              traps_vi: [
                "End users HIẾM KHI tham dự; KHÔNG phải chỗ đổ lỗi cá nhân, lập kế hoạch sprint mới hay bỏ qua exit criteria."
              ],
              examples: ["istqb-a-12", "istqb-c-12", "de10-2"],
              children: [
                {
                  id: "ch2-2.1.6-leaf",
                  code: "Improvement",
                  loCode: "FL-2.1.6",
                  title: "End of sprint/release: keep, improve, WHEN changes apply; internal team only (NO end users)",
                  title_vi: "Cuối chặng: giữ điểm tốt, cải thiện, chốt KHI NÀO đổi; chỉ nội bộ team (KHÔNG có end user)",
                  keyPoints: ["Follow-up actions drive continuous process improvement."],
                  keyPoints_vi: ["Các hành động theo sau tạo nên cải tiến quy trình liên tục."]
                }
              ]
            }
          ]
        },
        {
          id: "ch2-2.2",
          code: "2.2 (35 Qs)",
          title: "Test Levels & Test Types",
          title_vi: "2.2. Cấp độ & Loại hình Kiểm thử",
          subtitle: "5 Levels · 4 Types · Confirmation vs Regression",
          subtitle_vi: "5 Cấp độ · 4 Loại hình · Xác nhận & Hồi quy",
          keyPoints: [
            "5 attributes distinguish levels: test object, objectives, test basis, defects/failures, approach & responsibilities."
          ],
          keyPoints_vi: [
            "5 tiêu chí phân biệt các test levels: đối tượng test, mục tiêu, test basis, loại lỗi đặc thù, cách tiếp cận & trách nhiệm."
          ],
          children: [
            {
              id: "ch2-2.2.1",
              code: "FL-2.2.1 & 2.2.4",
              loCode: "FL-2.2.1",
              title: "Five Test Levels & Acceptance Forms (12 Qs)",
              title_vi: "5 Cấp độ kiểm thử & các dạng Acceptance (12 câu)",
              keyPoints: [
                "1. Component: isolated module logic; test harnesses; usually devs.",
                "2. Component Integration: interfaces/communication between components (bottom-up, top-down, big-bang).",
                "3. System: E2E behavior, business rules, functional + non-functional; SRS/use cases/risks; builds confidence.",
                "4. System Integration: interfaces with external systems/services.",
                "5. Acceptance: validation vs business needs (UAT, OAT [backup/DR/user mgmt], Contractual & Regulatory AT, Alpha at dev site, Beta at customer site)."
              ],
              keyPoints_vi: [
                "1. Component: logic từng module tách biệt; dùng test harness; thường do developer thực hiện.",
                "2. Component Integration: giao diện/giao tiếp giữa các component (bottom-up, top-down, big-bang).",
                "3. System: hành vi end-to-end toàn hệ thống, quy tắc nghiệp vụ, chức năng + phi chức năng; xây dựng niềm tin.",
                "4. System Integration: giao tiếp với hệ thống/dịch vụ bên ngoài.",
                "5. Acceptance: xác thực theo nhu cầu nghiệp vụ (UAT, OAT [backup/khôi phục/quản lý user], Hợp đồng & Pháp lý, Alpha tại chỗ dev, Beta tại chỗ khách hàng)."
              ],
              traps: [
                "Alpha, Beta, Maintenance are NOT test levels; testing after release to users is Maintenance (NOT multi-level acceptance)."
              ],
              traps_vi: [
                "Alpha, Beta, Maintenance KHÔNG phải test level; kiểm thử sau khi đã phát hành ra người dùng là Maintenance (không phải acceptance đa cấp)."
              ],
              examples: ["de03-bs1", "de04-6", "de05-16", "de06-34"],
              children: [
                {
                  id: "ch2-2.2.1-a",
                  code: "Levels 1–4",
                  loCode: "FL-2.2.1",
                  title: "Component (logic) -> Comp Integration (interfaces) -> System (E2E/rules/confidence) -> Sys Integration (external)",
                  title_vi: "Component (logic) -> Comp Integration (giao diện) -> System (E2E/nghiệp vụ/niềm tin) -> Sys Integration (hệ thống ngoài)",
                  keyPoints: ["Reasons for multiple levels: target specific defects, detect earlier, reduce load on later levels."],
                  keyPoints_vi: ["Chia nhiều cấp độ để nhắm đúng loại lỗi, phát hiện sớm và giảm tải bug cho cấp sau."]
                },
                {
                  id: "ch2-2.2.1-b",
                  code: "Level 5 (AT)",
                  loCode: "FL-2.2.4",
                  title: "Acceptance: validation (UAT, OAT, Regulatory, Alpha at dev site, Beta at customer site; NOT post-release)",
                  title_vi: "Acceptance: xác thực nhu cầu (UAT, OAT, Pháp lý, Alpha tại dev, Beta tại khách hàng; KHÔNG sau release)",
                  keyPoints: ["Can occur at COTS install, component usability, or pre-system enhancement."],
                  keyPoints_vi: ["Có thể diễn ra lúc cài COTS, kiểm usability ở component, hoặc trước system test cho tính năng mới."]
                }
              ]
            },
            {
              id: "ch2-2.2.2",
              code: "FL-2.2.2 & 2.3.5",
              loCode: "FL-2.2.2",
              title: "Four Test Types & Cross-Level Rule (11 Qs)",
              title_vi: "4 Loại hình kiểm thử & Quy tắc mọi cấp độ (11 câu)",
              keyPoints: [
                "Functional ('WHAT'): completeness, correctness, appropriateness (e.g., sorting, overtime calculation).",
                "Non-Functional ('HOW well' — ISO 25010): Performance (Load = target load e.g. 100 users <= 5s vs Stress = beyond limits), Compatibility, Usability, Reliability, Security, Maintainability, Portability (32->64 bit, x86 PCs), Safety.",
                "Black-box (external specs) vs White-box (internal structure: code, architecture, work/data flows).",
                "Golden rule: ANY test type can be executed at ANY test level."
              ],
              keyPoints_vi: [
                "Functional ('WHAT' - làm gì): tính đầy đủ, chính xác, phù hợp (vd: sắp xếp mảng, tính lương OT).",
                "Non-Functional ('HOW well' - tốt ra sao theo ISO 25010): Hiệu năng (Load = đúng tải kỳ vọng vd 100 user <= 5s vs Stress = vượt giới hạn), Tương thích, Khả dụng, Tin cậy, Bảo mật, Bảo trì được (Maintainability), Khả chuyển (Portability: 32->64 bit, nhiều máy x86), An toàn.",
                "Black-box (đặc tả ngoài) vs White-box (cấu trúc trong: code, kiến trúc, luồng công việc/dữ liệu).",
                "Nguyên tắc vàng: MỌI test type đều có thể chạy ở MỌI test level."
              ],
              traps: [
                "High-priority performance requirement is still NON-FUNCTIONAL; de08-6 (100 users <= 5s) is LOAD testing (exam key typo said stress)."
              ],
              traps_vi: [
                "Yêu cầu hiệu năng dù khách hàng ưu tiên cao vẫn là NON-FUNCTIONAL; câu de08-6 (100 users <= 5s) là LOAD testing (đề gốc in nhầm stress)."
              ],
              examples: ["istqb-a-a9", "de02-28", "de08-6", "de10-14"],
              children: [
                {
                  id: "ch2-2.2.2-leaf",
                  code: "4 Types",
                  loCode: "FL-2.2.2",
                  title: "Functional (WHAT) | Non-Functional (ISO 25010: Load vs Stress, Portability, Maintainability) | Black-box | White-box (ANY level)",
                  title_vi: "Functional (làm gì) | Non-Functional (ISO 25010: Load vs Stress, Portability, Maintainability) | Black-box | White-box (MỌI cấp)",
                  keyPoints: ["Every test type applies across all 5 test levels."],
                  keyPoints_vi: ["Không có loại hình nào bị giới hạn chỉ ở một cấp độ."]
                }
              ]
            },
            {
              id: "ch2-2.2.3",
              code: "FL-2.2.3 & 2.3.4",
              loCode: "FL-2.2.3",
              title: "Confirmation vs. Regression Testing (12 Qs)",
              title_vi: "Kiểm thử Xác nhận vs Hồi quy (12 câu)",
              keyPoints: [
                "Confirmation (re-testing): re-run FAILED tests (+ fix tests) on CHANGED code to confirm fix works (tight budget -> re-execute failure steps). Runs FIRST.",
                "Regression: re-run PASSED tests on UNCHANGED code (same/other components or environment) for unintended side effects. Runs SECOND, repeatedly, automated & maintained."
              ],
              keyPoints_vi: [
                "Confirmation (re-testing): chạy lại các test ĐÃ FAIL (+ test cho phần sửa) trên mã ĐÃ ĐỔI để xác nhận defect gốc đã hết (thiếu thời gian -> chạy lại bước tái hiện lỗi). Chạy TRƯỚC.",
                "Regression: chạy lại các test ĐÃ PASS trên phần KHÔNG ĐỔI (cùng/khác component hoặc môi trường) để tìm tác dụng phụ ngoài ý muốn. Chạy SAU, lặp đi lặp lại, tự động hóa & phải bảo trì."
              ],
              traps: [
                "History matrix rule (istqb-a-14): Prior run Failed -> Confirmation; Prior run Passed -> Regression."
              ],
              traps_vi: [
                "Mẹo giải bài bảng lịch sử (istqb-a-14): Lần trước Failed -> lần này Confirmation; Lần trước Passed -> lần này Regression."
              ],
              examples: ["istqb-a-14", "istqb-b-14", "istqb-c-14", "de07-19"],
              children: [
                {
                  id: "ch2-2.2.3-leaf",
                  code: "Order & Focus",
                  loCode: "FL-2.2.3",
                  title: "1st Confirmation (changed code / prior Fail) -> 2nd Regression (unchanged code / prior Pass, automated & maintained)",
                  title_vi: "1. Confirmation (code đổi / trước đó Fail) -> 2. Regression (code không đổi / trước đó Pass, tự động & bảo trì)",
                  keyPoints: ["Regression suites grow over time and must be maintained."],
                  keyPoints_vi: ["Bộ hồi quy ngày càng phình to và bắt buộc phải cập nhật, bảo trì."]
                }
              ]
            }
          ]
        },
        {
          id: "ch2-2.3",
          code: "2.3 (13 Qs)",
          title: "Maintenance Testing",
          title_vi: "2.3. Kiểm thử Bảo trì",
          subtitle: "Triggers · Scope · Impact Analysis",
          subtitle_vi: "Tác nhân · Phạm vi · Phân tích tác động",
          keyPoints: [
            "Tests changes to an already operational/deployed system plus regression on unchanged parts."
          ],
          keyPoints_vi: [
            "Kiểm thử hệ thống đã đưa vào vận hành khi có thay đổi, gồm kiểm phần thay đổi và hồi quy phần không đổi."
          ],
          children: [
            {
              id: "ch2-2.3.1",
              code: "FL-2.3.1 & 2.4.1",
              loCode: "FL-2.3.1",
              title: "Triggers & Scope (10 Qs)",
              title_vi: "Tác nhân kích hoạt & Phạm vi (10 câu)",
              keyPoints: [
                "Scope depends on: (1) Risk of change, (2) Size of existing system, (3) Size of change.",
                "Triggers: (1) Modifications (planned upgrades, hotfixes, OS/DBMS/security patches), (2) Migration (new platform + data conversion), (3) Retirement (data migration, archiving & restore/retrieve)."
              ],
              keyPoints_vi: [
                "Phạm vi phụ thuộc 3 yếu tố: (1) Mức rủi ro thay đổi, (2) Kích thước hệ thống hiện tại, (3) Kích thước thay đổi.",
                "3 Trigger: (1) Sửa đổi (nâng cấp, hotfix, vá OS/DBMS/bảo mật), (2) Di trú nền tảng (chuyển môi trường + chuyển đổi dữ liệu), (3) Ngừng dùng/khai tử (chuyển dữ liệu, lưu trữ & khôi phục/truy xuất)."
              ],
              traps: [
                "NOT triggers: Maintainability testing (de01-24), audit prep (de08-5 exam key error), brand-new system, routine config."
              ],
              traps_vi: [
                "KHÔNG phải trigger: Kiểm thử Maintainability (de01-24), chuẩn bị Audit (de08-5 đề gốc in sai), làm hệ thống mới tinh, cấu hình thông thường."
              ],
              examples: ["de01-24", "de06-19", "de06-bs4", "de08-5"],
              children: [
                {
                  id: "ch2-2.3.1-leaf",
                  code: "3 Triggers",
                  loCode: "FL-2.3.1",
                  title: "Modifications (fixes/env) | Migration (platform/data) | Retirement (archive/restore) — NOT maintainability or audit!",
                  title_vi: "Sửa đổi (fix/môi trường) | Di trú (nền tảng/data) | Khai tử (lưu trữ/khôi phục) — KHÔNG phải maintainability hay audit!",
                  keyPoints: ["Decommissioning requires testing data archiving and restore procedures."],
                  keyPoints_vi: ["Khi khai tử hệ thống phải kiểm thử cả việc lưu trữ và thủ tục khôi phục dữ liệu."]
                }
              ]
            },
            {
              id: "ch2-2.3.2",
              code: "FL-2.4.2",
              loCode: "FL-2.4.2",
              title: "Impact Analysis (3 Qs)",
              title_vi: "Phân tích tác động - Impact Analysis (3 câu)",
              keyPoints: [
                "Role 1: Done BEFORE change to decide whether a fix/change is worthwhile.",
                "Role 2: Identifies impacted areas to scope REGRESSION testing.",
                "Hard when: Outdated/missing specs, unmaintained testware, broken traceability, poor tools, legacy knowledge loss."
              ],
              keyPoints_vi: [
                "Vai trò 1: Làm TRƯỚC khi sửa để quyết định việc sửa đổi có đáng thực hiện không.",
                "Vai trò 2: Khoanh vùng khu vực bị ảnh hưởng để xác định phạm vi REGRESSION testing.",
                "Khó khăn khi: Đặc tả lỗi thời/thất lạc, testware không được bảo trì, đứt gãy truy vết (traceability), thiếu công cụ hoặc thiếu người hiểu hệ thống cũ."
              ],
              traps: [
                "Impact analysis scopes REGRESSION testing, NOT confirmation testing."
              ],
              traps_vi: [
                "Impact analysis phục vụ khoanh vùng REGRESSION testing, KHÔNG dùng cho confirmation testing."
              ],
              examples: ["de02-7", "de03-3", "de10-4"],
              children: [
                {
                  id: "ch2-2.3.2-leaf",
                  code: "Impact Analysis",
                  loCode: "FL-2.4.2",
                  title: "Decide if fix is worthwhile + scope regression; hard if stale specs, unmaintained testware, no traceability",
                  title_vi: "Quyết định sửa có đáng không + khoanh phạm vi hồi quy; khó khi tài liệu cũ, testware bỏ bê, mất truy vết",
                  keyPoints: ["Crucial for maintaining large legacy systems."],
                  keyPoints_vi: ["Rất quan trọng khi bảo trì các hệ thống lâu năm (legacy)."]
                }
              ]
            }
          ]
        }
      ]
    }
  },
  {
    chapter: "Chapter 3",
    shortLabel: "Ch.3 Static Testing (66 Qs)",
    shortLabel_vi: "Ch.3 Kiểm thử Tĩnh (66 câu)",
    questionCount: 66,
    root: {
      id: "ch3-root",
      code: "Chapter 3",
      title: "Static Testing (66 Qs)",
      title_vi: "Chương 3: Kiểm thử Tĩnh (66 câu)",
      subtitle: "FL-3.1.1 → FL-3.2.5",
      subtitle_vi: "Cơ bản · Review ISO 20246 · Vai trò & Loại hình",
      keyPoints: [
        "Examines software work products WITHOUT executing code, via manual Reviews or tool-driven Static Analysis.",
        "Finds defects directly (no failure triggered) in the earliest SDLC phases."
      ],
      keyPoints_vi: [
        "Kiểm tra các sản phẩm phần mềm MÀ KHÔNG cần thực thi mã, qua Review thủ công hoặc Phân tích tĩnh (Static Analysis) bằng công cụ.",
        "Phát hiện trực tiếp khuyết tật (không cần gây failure) ngay từ những giai đoạn sớm nhất của SDLC."
      ],
      children: [
        {
          id: "ch3-3.1",
          code: "3.1 (24 Qs)",
          title: "Static Testing Basics",
          title_vi: "3.1. Cơ bản về Kiểm thử Tĩnh",
          subtitle: "Work Products · Value · Static vs Dynamic",
          subtitle_vi: "Sản phẩm áp dụng · Giá trị · So sánh Tĩnh & Động",
          keyPoints: [
            "Reviews apply to any readable work product; static analysis applies to formal-structure artifacts (code, models)."
          ],
          keyPoints_vi: [
            "Review áp dụng cho mọi tài liệu đọc được; phân tích tĩnh áp dụng cho sản phẩm có cấu trúc hình thức (code, mô hình)."
          ],
          children: [
            {
              id: "ch3-3.1.1",
              code: "FL-3.1.1",
              loCode: "FL-3.1.1",
              title: "Examinable Work Products (6 Qs)",
              title_vi: "Các sản phẩm có thể kiểm tra tĩnh (6 câu)",
              keyPoints: [
                "Reviews: Requirements, user stories, designs, code, test plans/cases, test charters, contracts, models, user guides.",
                "Static analysis: Work products with formal structure (source code, architecture/DB models, HTML/XML).",
                "NOT appropriate: Artifacts too hard for humans to interpret or legally barred from tool analysis (e.g., 3rd-party compiled executables)."
              ],
              keyPoints_vi: [
                "Review: Tài liệu yêu cầu, user story, thiết kế, code, test plan/case, charter, hợp đồng, mô hình, hướng dẫn.",
                "Static analysis: Sản phẩm có cấu trúc chuẩn (mã nguồn, mô hình kiến trúc/CSDL, HTML/XML).",
                "KHÔNG phù hợp: Tài liệu con người khó đọc hiểu hoặc không được phép phân tích hợp pháp (vd: file nhị phân thực thi của bên thứ 3)."
              ],
              traps: [
                "Compiled third-party binary executables without source/legal permission are NOT suitable for static testing (istqb-a-a11)."
              ],
              traps_vi: [
                "File thực thi đã biên dịch của bên thứ 3 (không có mã nguồn/quyền pháp lý) KHÔNG phù hợp cho kiểm thử tĩnh (istqb-a-a11)."
              ],
              examples: ["istqb-a-a11"],
              children: [
                {
                  id: "ch3-3.1.1-leaf",
                  code: "Artifacts",
                  loCode: "FL-3.1.1",
                  title: "Readable docs (specs, testware, contracts) + formal code/models; NOT 3rd-party compiled executables",
                  title_vi: "Tài liệu đọc được (đặc tả, testware, hợp đồng) + code/mô hình; KHÔNG dùng cho file nhị phân bên thứ 3",
                  keyPoints: ["Almost any human-readable work product can be reviewed."],
                  keyPoints_vi: ["Hầu như mọi sản phẩm con người đọc hiểu được đều có thể review."]
                }
              ]
            },
            {
              id: "ch3-3.1.2",
              code: "FL-3.1.2",
              loCode: "FL-3.1.2",
              title: "Value of Static Testing (10 Qs)",
              title_vi: "Giá trị của Kiểm thử Tĩnh (10 câu)",
              keyPoints: [
                "Detects defects in earliest SDLC phases before costly rework propagates.",
                "Finds defects dynamic testing CANNOT find (unreachable code, unimplemented design patterns, defects in non-executable docs).",
                "Builds shared understanding among stakeholders and lowers total project cost."
              ],
              keyPoints_vi: [
                "Phát hiện khuyết tật ở các giai đoạn sớm nhất của SDLC trước khi lỗi lan rộng gây tốn kém.",
                "Tìm ra các lỗi kiểm thử động KHÔNG tìm được (mã không thể chạy tới/dead code, mẫu thiết kế chưa cài đặt, lỗi trong tài liệu phi thực thi).",
                "Tạo hiểu biết chung giữa các bên liên quan và giảm tổng chi phí dự án."
              ],
              examples: ["istqb-a-15"],
              children: [
                {
                  id: "ch3-3.1.2-leaf",
                  code: "Benefits",
                  loCode: "FL-3.1.2",
                  title: "Earliest defect detection, finds non-executable/unreachable-code defects, shared understanding, lower cost",
                  title_vi: "Phát hiện sớm nhất, bắt lỗi tài liệu & dead code, đồng thuận hiểu biết, giảm chi phí",
                  keyPoints: ["Prevents defects from being embedded into downstream artifacts."],
                  keyPoints_vi: ["Ngăn lỗi truyền từ yêu cầu sang thiết kế và mã nguồn."]
                }
              ]
            },
            {
              id: "ch3-3.1.3",
              code: "FL-3.1.3",
              loCode: "FL-3.1.3",
              title: "Static vs. Dynamic & Typical Defects (8 Qs)",
              title_vi: "So sánh Tĩnh vs Động & Lỗi điển hình (8 câu)",
              keyPoints: [
                "Static finds defects DIRECTLY and measures static metrics (complexity, maintainability); Dynamic triggers FAILURES on running code and measures runtime metrics (performance).",
                "Typical static defects: Requirement ambiguities/contradictions/omissions, poor modularization/DB structure, undeclared variables, dead/duplicate code, high cyclomatic complexity, interface mismatches, buffer overflows, test coverage gaps."
              ],
              keyPoints_vi: [
                "Tĩnh tìm khuyết tật TRỰC TIẾP & đo chỉ số tĩnh (độ phức tạp, bảo trì); Động kích hoạt SỰ CỐ trên mã chạy & đo chỉ số lúc chạy (hiệu năng).",
                "Lỗi dễ/rẻ tìm bằng kiểm thử tĩnh: Yêu cầu mơ hồ/mâu thuẫn/thiếu sót, phân rã thiết kế/CSDL kém, biến chưa khai báo, code thừa/trùng, độ phức tạp cao, lệch tham số giao diện, tràn bộ đệm, lỗ hổng phủ test."
              ],
              traps: [
                "Static testing CANNOT find runtime failures (e.g., memory leaks under load or response time latency) — it finds defects directly."
              ],
              traps_vi: [
                "Kiểm thử tĩnh KHÔNG thể bắt sự cố runtime (như rò rỉ bộ nhớ khi chịu tải hay độ trễ phản hồi) — nó tìm trực tiếp khuyết tật."
              ],
              examples: ["istqb-a-a12", "de05-40"],
              children: [
                {
                  id: "ch3-3.1.3-leaf",
                  code: "Comparison",
                  loCode: "FL-3.1.3",
                  title: "Static = finds defects directly (ambiguity, dead code, complexity); Dynamic = triggers runtime failures",
                  title_vi: "Tĩnh = tìm lỗi trực tiếp (mơ hồ, dead code, phức tạp); Động = kích hoạt sự cố khi chạy",
                  keyPoints: ["Static and dynamic testing complement each other."],
                  keyPoints_vi: ["Kiểm thử tĩnh và động bổ trợ lẫn nhau."]
                }
              ]
            }
          ]
        },
        {
          id: "ch3-3.2",
          code: "3.2 (42 Qs)",
          title: "Feedback & Review Process (ISO 20246)",
          title_vi: "3.2. Phản hồi & Quy trình Review (ISO 20246)",
          subtitle: "Feedback · 5 Steps · Roles · Types · Success",
          subtitle_vi: "Phản hồi sớm · 5 Bước · 6 Vai trò · 4 Loại Review",
          keyPoints: [
            "Structured review workflow, clearly separated roles, 4 review formality levels, and cultural/process success factors."
          ],
          keyPoints_vi: [
            "Quy trình review chuẩn, phân tách rõ 6 vai trò, 4 mức độ trang trọng và các yếu tố giúp review thành công."
          ],
          children: [
            {
              id: "ch3-3.2.1",
              code: "FL-3.2.1",
              loCode: "FL-3.2.1",
              title: "Early & Frequent Stakeholder Feedback (12 Qs)",
              title_vi: "Lợi ích phản hồi sớm & thường xuyên (12 câu)",
              keyPoints: [
                "Prevents requirement misunderstandings, costly rework, missed deadlines, and blame games.",
                "Ensures product delivers highest business value and keeps focus on critical risks."
              ],
              keyPoints_vi: [
                "Phòng tránh hiểu lầm yêu cầu, làm lại tốn kém, trễ hạn và đổ lỗi qua lại.",
                "Đảm bảo sản phẩm tập trung vào tính năng giá trị nghiệp vụ cao và rủi ro trọng yếu."
              ],
              examples: ["istqb-a-16"],
              children: [
                {
                  id: "ch3-3.2.1-leaf",
                  code: "Feedback",
                  loCode: "FL-3.2.1",
                  title: "Avoids misunderstandings, cuts costly rework, prevents blame, aligns focus on highest business value",
                  title_vi: "Tránh hiểu nhầm, giảm làm lại tốn kém, tránh đổ lỗi, tập trung giá trị cao nhất",
                  keyPoints: ["Core principle of Agile and shift-left collaboration."],
                  keyPoints_vi: ["Nguyên lý cốt lõi của Agile và cộng tác shift-left."]
                }
              ]
            },
            {
              id: "ch3-3.2.2",
              code: "FL-3.2.2",
              loCode: "FL-3.2.2",
              title: "5 Review Process Activities (8 Qs)",
              title_vi: "5 Hoạt động trong Quy trình Review (8 câu)",
              keyPoints: [
                "1. Planning: Define scope (purpose, work product, quality characteristics), exit criteria, standards, effort, timeframes.",
                "2. Review initiation: Distribute work product, clarify roles & responsibilities, check entry criteria.",
                "3. Individual review: Reviewers evaluate using techniques (e.g., checklist-based, scenario-based) and log anomalies/questions.",
                "4. Communication & analysis: Discuss logged anomalies (review meeting), classify status, assign ownership & actions.",
                "5. Fixing & reporting: Log confirmed defect reports, track fixes until exit criteria met, accept product, report results."
              ],
              keyPoints_vi: [
                "1. Lập kế hoạch (Planning): xác định phạm vi, mục tiêu, tiêu chí thoát, chuẩn áp dụng, công sức & thời hạn.",
                "2. Khởi tạo review (Initiation): phân phối tài liệu, làm rõ vai trò & trách nhiệm, kiểm tra điều kiện vào.",
                "3. Review cá nhân (Individual review): từng reviewer tự đánh giá theo kỹ thuật (checklist, scenario...) và ghi nhận bất thường.",
                "4. Trao đổi & phân tích (Communication & analysis): họp phân tích các bất thường, chốt trạng thái, người chịu trách nhiệm.",
                "5. Sửa & báo cáo (Fixing & reporting): tạo defect report cho lỗi đã xác nhận, theo dõi sửa tới khi đạt exit criteria & báo cáo."
              ],
              traps: [
                "Anomalies are logged DURING Individual Review (step 3) and evaluated/decided DURING Communication & Analysis (step 4)."
              ],
              traps_vi: [
                "Bất thường (anomalies) được ghi lại ở bước 3 (Individual Review) và được phân tích/quyết định ở bước 4 (Communication & Analysis)."
              ],
              examples: ["de08-8"],
              children: [
                {
                  id: "ch3-3.2.2-leaf",
                  code: "5 Activities",
                  loCode: "FL-3.2.2",
                  title: "1. Planning -> 2. Initiation -> 3. Individual review -> 4. Communication/analysis -> 5. Fixing/reporting",
                  title_vi: "1. Lập kế hoạch -> 2. Khởi tạo -> 3. Review cá nhân -> 4. Trao đổi & phân tích -> 5. Sửa & báo cáo",
                  keyPoints: ["Follows ISO/IEC 20246 review workflow."],
                  keyPoints_vi: ["Tuân theo quy trình chuẩn ISO/IEC 20246."]
                }
              ]
            },
            {
              id: "ch3-3.2.3",
              code: "FL-3.2.3",
              loCode: "FL-3.2.3",
              title: "Principal Review Roles (12 Qs)",
              title_vi: "6 Vai trò chính trong Review (12 câu)",
              keyPoints: [
                "Manager: Decides what to review, allocates resources, time, and budget.",
                "Author: Creates and fixes the work product under review.",
                "Moderator (Facilitator): Runs review meeting, mediates discussions, manages time, ensures safe/constructive atmosphere.",
                "Scribe (Recorder): Collates anomalies from reviewers and records new anomalies, decisions & action items.",
                "Reviewer: Subject-matter/technical/business experts who inspect product and log anomalies.",
                "Review Leader: Overall responsibility for review planning (who, when, where)."
              ],
              keyPoints_vi: [
                "Manager (Quản lý): quyết định tài liệu nào cần review, cấp nguồn lực, thời gian & ngân sách.",
                "Author (Tác giả): người tạo ra và sửa lại sản phẩm được review.",
                "Moderator (Điều phối viên): điều hành buổi họp review, kiểm soát thời gian & giữ bầu không khí an toàn/xây dựng.",
                "Scribe (Thư ký): tổng hợp bất thường từ reviewers, ghi chép quyết định & hành động.",
                "Reviewer (Người đánh giá): chuyên gia kỹ thuật/nghiệp vụ đọc kiểm và ghi nhận bất thường.",
                "Review Leader (Trưởng nhóm review): chịu trách nhiệm tổng thể lập lịch (ai, khi nào, ở đâu)."
              ],
              traps: [
                "In formal Inspections, the Author CANNOT act as Review Leader or Scribe; Moderator controls meeting effectiveness (not Manager)."
              ],
              traps_vi: [
                "Trong Inspection trang trọng, Author KHÔNG được làm Review Leader hay Scribe; Moderator điều phối hiệu quả buổi họp (không phải Manager)."
              ],
              examples: ["de08-7"],
              children: [
                {
                  id: "ch3-3.2.3-leaf",
                  code: "6 Roles",
                  loCode: "FL-3.2.3",
                  title: "Manager (resources) | Author (fixes) | Moderator (runs meeting) | Scribe (records) | Reviewer (finds bugs) | Leader (who/when/where)",
                  title_vi: "Manager (nguồn lực) | Author (sửa) | Moderator (điều phối họp) | Scribe (ghi chép) | Reviewer (tìm lỗi) | Leader (ai/khi/đâu)",
                  keyPoints: ["Clear role separation maximizes review objectivity."],
                  keyPoints_vi: ["Phân tách vai trò rõ ràng tăng tính khách quan khi review."]
                }
              ]
            },
            {
              id: "ch3-3.2.4",
              code: "FL-3.2.4 & 3.2.5",
              loCode: "FL-3.2.4",
              title: "4 Review Types (3 Qs) & Success Factors (5 Qs)",
              title_vi: "4 Loại Review (3 câu) & Yếu tố thành công (5 câu)",
              keyPoints: [
                "1. Informal review: No defined formal process/output; cheap way to spot anomalies (e.g., buddy check, pair review).",
                "2. Walkthrough: Led by AUTHOR; goals = educate team, achieve consensus, generate ideas, detect anomalies; individual prep optional.",
                "3. Technical review: Technically qualified peers, led by MODERATOR (author doesn't lead); goals = technical consensus & decisions.",
                "4. Inspection: Most formal; follows full defined process, uses entry/exit criteria & checklists, collects metrics for SDLC improvement; author CANNOT be leader or scribe.",
                "Success factors: Clear objectives & exit criteria (never evaluate participants!), right review type, small chunks, adequate prep time, management support, learning culture."
              ],
              keyPoints_vi: [
                "1. Informal review: không có quy trình chuẩn hay biên bản trang trọng; chi phí thấp (vd: buddy check, pair review).",
                "2. Walkthrough: do AUTHOR dẫn dắt; mục tiêu đào tạo, tạo đồng thuận, tìm ý tưởng & phát hiện lỗi; chuẩn bị trước là tùy chọn.",
                "3. Technical review: đồng nghiệp đủ trình độ kỹ thuật, do MODERATOR dẫn; mục tiêu chốt quyết định & đồng thuận kỹ thuật.",
                "4. Inspection: trang trọng nhất; theo đủ quy trình, dùng tiêu chí vào/ra & checklist, thu thập số liệu cải tiến SDLC; Author KHÔNG được làm leader hay scribe.",
                "Yếu tố thành công: Mục tiêu & exit criteria rõ (tuyệt đối KHÔNG dùng để đánh giá nhân sự!), chọn đúng loại review, chia nhỏ tài liệu, đủ thời gian chuẩn bị, văn hóa học hỏi."
              ],
              traps: [
                "Walkthrough is led by AUTHOR; Technical review & Inspection are led by MODERATOR; Management/Audit is NOT a review type in this list."
              ],
              traps_vi: [
                "Walkthrough do AUTHOR dẫn; Technical review & Inspection do MODERATOR dẫn; Management/Audit KHÔNG nằm trong 4 loại review này."
              ],
              examples: ["istqb-a-17", "istqb-a-18"],
              children: [
                {
                  id: "ch3-3.2.4-leaf",
                  code: "Types & Keys",
                  loCode: "FL-3.2.4",
                  title: "Informal (ad-hoc) | Walkthrough (Author-led) | Technical (Moderator-led peers) | Inspection (formal + metrics); NEVER evaluate staff",
                  title_vi: "Informal (tự do) | Walkthrough (Author dẫn) | Technical (Moderator dẫn đồng nghiệp) | Inspection (chuẩn + metrics); KHÔNG đánh giá nhân viên",
                  keyPoints: ["Keep chunks small so reviewers stay focused and thorough."],
                  keyPoints_vi: ["Chia nhỏ phần tài liệu để người review đọc kỹ và giữ tập trung."]
                }
              ]
            }
          ]
        }
      ]
    }
  },
  {
    chapter: "Chapter 4",
    shortLabel: "Ch.4 Test Techniques (161 Qs)",
    shortLabel_vi: "Ch.4 Kỹ thuật Test (161 câu)",
    questionCount: 161,
    root: {
      id: "ch4-root",
      code: "Chapter 4",
      title: "Test Analysis and Design (161 Qs)",
      title_vi: "Chương 4: Phân tích & Thiết kế Kiểm thử (161 câu)",
      subtitle: "FL-4.1.1 → FL-4.5.3",
      subtitle_vi: "Hộp đen · Hộp trắng · Kinh nghiệm · Cộng tác",
      keyPoints: [
        "Three classic technique categories (Black-box, White-box, Experience-based) plus Collaboration-based approaches (User Stories, AC, ATDD).",
        "Highest-weight practical calculation chapter in CTFL exams (EP, BVA, Decision Tables, State Transitions, Coverage)."
      ],
      keyPoints_vi: [
        "Ba nhóm kỹ thuật chính (Black-box, White-box, Experience-based) cùng Tiếp cận dựa trên Cộng tác (User Stories, AC, ATDD).",
        "Chương chiếm tỷ trọng bài tập tính toán cao nhất trong đề CTFL (EP, BVA, Bảng quyết định, Chuyển trạng thái, Độ phủ)."
      ],
      children: [
        {
          id: "ch4-4.1",
          code: "4.1 (21 Qs)",
          title: "Test Techniques Overview",
          title_vi: "4.1. Tổng quan các Kỹ thuật Kiểm thử",
          subtitle: "Black-Box · White-Box · Experience-Based",
          subtitle_vi: "Hộp đen · Hộp trắng · Kinh nghiệm",
          keyPoints: [
            "Categories differ by their test basis and source of test conditions."
          ],
          keyPoints_vi: [
            "Các nhóm kỹ thuật phân biệt theo nguồn test basis và cách suy dẫn test conditions."
          ],
          children: [
            {
              id: "ch4-4.1.1",
              code: "FL-4.1.1",
              loCode: "FL-4.1.1",
              title: "Three Technique Categories (14 Qs + NO_LO)",
              title_vi: "3 Nhóm kỹ thuật kiểm thử (14 câu + NO_LO)",
              keyPoints: [
                "Black-box (specification-based): Based on specified behavior without internal code knowledge; tests remain valid even if implementation changes.",
                "White-box (structure-based): Based on internal structure & processing; created after design/code exists.",
                "Experience-based: Relies on tester's knowledge, intuition & past defects; complements black-box & white-box."
              ],
              keyPoints_vi: [
                "Black-box (dựa trên đặc tả): dựa vào hành vi quy định, không nhìn cấu trúc code; test case vẫn dùng lại được nếu đổi cài đặt bên trong.",
                "White-box (dựa trên cấu trúc): dựa vào cấu trúc & xử lý bên trong; chỉ thiết kế được sau khi đã có thiết kế/mã nguồn.",
                "Experience-based (dựa trên kinh nghiệm): tận dụng kiến thức, trực giác & lịch sử lỗi của tester; bổ trợ cho Black-box và White-box."
              ],
              traps: [
                "Coverage = (covered items / total identified coverage items) * 100% (de05-bs1); no single technique suffices for mission-critical systems."
              ],
              traps_vi: [
                "Độ phủ = (số coverage item đã phủ / tổng số coverage item xác định) * 100% (de05-bs1); hệ thống trọng yếu cần kết hợp nhiều kỹ thuật."
              ],
              examples: ["de05-bs1", "de07-bs1", "de08-14"],
              children: [
                {
                  id: "ch4-4.1.1-leaf",
                  code: "Categories",
                  loCode: "FL-4.1.1",
                  title: "Black-Box (specs, implementation-independent) | White-Box (internal code/flow) | Experience-Based (tester skill)",
                  title_vi: "Hộp đen (đặc tả, độc lập code) | Hộp trắng (cấu trúc code/luồng) | Kinh nghiệm (kỹ năng tester)",
                  keyPoints: ["Select techniques based on risk, test basis availability, and test level."],
                  keyPoints_vi: ["Chọn kỹ thuật tùy theo rủi ro, độ sẵn có của test basis và cấp độ kiểm thử."]
                }
              ]
            }
          ]
        },
        {
          id: "ch4-4.2",
          code: "4.2 (65 Qs)",
          title: "Black-Box Test Techniques",
          title_vi: "4.2. Các Kỹ thuật Kiểm thử Hộp đen",
          subtitle: "EP · BVA · Decision Table · State Transition · Use Case",
          subtitle_vi: "Phân vùng · Giá trị biên · Bảng QĐ · Trạng thái · Use Case",
          keyPoints: [
            "Systematic behavioral techniques deriving minimal yet effective test sets from requirements/models."
          ],
          keyPoints_vi: [
            "Các kỹ thuật hành vi có hệ thống giúp sinh bộ test gọn mà phủ tối đa từ đặc tả/mô hình."
          ],
          children: [
            {
              id: "ch4-4.2.1",
              code: "FL-4.2.1",
              loCode: "FL-4.2.1",
              title: "Equivalence Partitioning — EP (20 Qs)",
              title_vi: "Phân vùng tương đương — EP (20 câu)",
              keyPoints: [
                "Divides data (inputs, outputs, configs, time, internal values) into non-overlapping, non-empty partitions processed identically.",
                "Coverage items = valid AND invalid partitions. 100% EP = every partition exercised >= 1 time.",
                "Test INVALID partitions in isolation (one invalid value at a time) to avoid defect masking.",
                "Multiple input sets: 'Each Choice' coverage hits each partition from each input at least once (min tests = max partition count among inputs)."
              ],
              keyPoints_vi: [
                "Chia dữ liệu (đầu vào, đầu ra, cấu hình, thời gian, biến nội bộ) thành các phân vùng KHÔNG giao nhau, khác rỗng được xử lý như nhau.",
                "Coverage item = cả phân vùng hợp lệ (valid) lẫn KHÔNG hợp lệ (invalid). 100% EP = chạm mỗi phân vùng >= 1 lần.",
                "Kiểm tra các phân vùng INVALID tách riêng từng cái một để tránh che khuất lỗi (defect masking).",
                "Nhiều biến đầu vào: Độ phủ 'Each Choice' cần số test tối thiểu = số phân vùng lớn nhất của một đầu vào bất kỳ."
              ],
              traps: [
                "Don't combine two invalid inputs in one test case (defect masking hides whether the second invalid check works)."
              ],
              traps_vi: [
                "Không gộp hai giá trị invalid vào chung một test case (sẽ che khuất lỗi nếu kiểm tra đầu tiên chặn trước)."
              ],
              examples: ["de01-6", "istqb-b-20"],
              children: [
                {
                  id: "ch4-4.2.1-leaf",
                  code: "EP Rules",
                  loCode: "FL-4.2.1",
                  title: "Valid + Invalid partitions; test invalid in isolation; Each Choice min tests = max(partitions of any input)",
                  title_vi: "Phân vùng Valid + Invalid; test Invalid riêng lẻ; Each Choice tối thiểu = max(số phân vùng mỗi input)",
                  keyPoints: ["Partitions must cover the full domain without gaps or overlaps."],
                  keyPoints_vi: ["Các phân vùng phải phủ kín miền giá trị, không hở và không chồng lấn."]
                }
              ]
            },
            {
              id: "ch4-4.2.2",
              code: "FL-4.2.2",
              loCode: "FL-4.2.2",
              title: "Boundary Value Analysis — BVA (13 Qs)",
              title_vi: "Phân tích Giá trị biên — BVA (13 câu)",
              keyPoints: [
                "Applies ONLY to ordered (sequential/numeric) partitions using min and max boundaries.",
                "2-value BVA: 2 items per boundary -> boundary value + closest adjacent neighbor (e.g., for 10..20: {9, 10} and {20, 21}).",
                "3-value BVA: 3 items per boundary -> boundary + BOTH neighbors (e.g., for 10..20: {9, 10, 11} and {19, 20, 21}). Catch '=' vs '<=' bugs like 'if (x=10)'."
              ],
              keyPoints_vi: [
                "CHỈ áp dụng cho các phân vùng có thứ tự (ordered/số học) tại biên min và max.",
                "BVA 2 giá trị: mỗi biên lấy 2 điểm -> chính giá trị biên và láng giềng sát nhất ở vùng kế bên (vd 10..20: {9, 10} và {20, 21}).",
                "BVA 3 giá trị: mỗi biên lấy 3 điểm -> giá trị biên và CẢ 2 láng giềng hai bên (vd 10..20: {9, 10, 11} và {19, 20, 21}). Bắt được lỗi viết nhầm 'x == 10' thay vì 'x <= 10' tại x=9."
              ],
              traps: [
                "Always check whether the exam question asks for 2-value or 3-value BVA! 2-value misses 'x == 10' instead of 'x <= 10'; 3-value catches it with x=9."
              ],
              traps_vi: [
                "Luôn đọc kỹ đề hỏi BVA 2 giá trị hay 3 giá trị! BVA 2 giá trị bỏ sót lỗi 'x == 10' thay vì 'x <= 10', còn BVA 3 giá trị bắt được nhờ x=9."
              ],
              examples: ["istqb-a-21", "de01-16"],
              children: [
                {
                  id: "ch4-4.2.2-leaf",
                  code: "2-val vs 3-val",
                  loCode: "FL-4.2.2",
                  title: "Ordered ranges only; 2-value = {b, neighbor}; 3-value = {b-1, b, b+1} (catches = vs <= operator bugs)",
                  title_vi: "Chỉ cho miền có thứ tự; 2-val = {biên, kề}; 3-val = {biên-1, biên, biên+1} (bắt lỗi toán tử = vs <=)",
                  keyPoints: ["Deduplicate boundary items if adjacent single-value partitions overlap."],
                  keyPoints_vi: ["Loại bỏ giá trị trùng nếu hai biên sát nhau giao nhau."]
                }
              ]
            },
            {
              id: "ch4-4.2.3",
              code: "FL-4.2.3",
              loCode: "FL-4.2.3",
              title: "Decision Table Testing (16 Qs)",
              title_vi: "Kiểm thử Bảng quyết định (16 câu)",
              keyPoints: [
                "Models complex business rules/logic combinations: rows = conditions & actions, columns = decision rules.",
                "Limited-entry (T/F booleans) vs Extended-entry (ranges/discrete values). Notations: T, F, '-' (irrelevant), N/A (infeasible); Actions: X (occurs), blank.",
                "Coverage = (exercised FEASIBLE columns / total FEASIBLE columns) * 100%. Collapse/delete infeasible & merge '-' columns."
              ],
              keyPoints_vi: [
                "Mô hình hóa tổ hợp quy tắc nghiệp vụ phức tạp: hàng = điều kiện & hành động, cột = quy tắc quyết định (decision rules).",
                "Limited-entry (T/F) vs Extended-entry (khoảng giá trị/rời rạc). Ký hiệu: T, F, '-' (không liên quan), N/A (bất khả thi); Hành động: X (xảy ra), trống (không).",
                "Độ phủ = (số cột KHẢ THI đã test / tổng số cột KHẢ THI) * 100%. Xóa cột bất khả thi & gộp các cột có '-'."
              ],
              traps: [
                "Do NOT count infeasible/impossible combinations in total feasible columns; check whether a column already covers '-' cases."
              ],
              traps_vi: [
                "KHÔNG tính các tổ hợp bất khả thi vào tổng số cột khả thi; kiểm tra xem cột đã phủ nhánh '-' chưa để tính đúng độ phủ."
              ],
              examples: ["istqb-a-22", "istqb-b-22", "istqb-c-22"],
              children: [
                {
                  id: "ch4-4.2.3-leaf",
                  code: "Decision Tables",
                  loCode: "FL-4.2.3",
                  title: "Conditions + Actions -> Feasible Columns = coverage items; '-' merges rules; exclude N/A infeasible rules",
                  title_vi: "Điều kiện + Hành động -> Cột khả thi = coverage items; '-' gộp cột; bỏ cột bất khả thi (N/A)",
                  keyPoints: ["Full table for N boolean conditions has 2^N raw columns before reduction."],
                  keyPoints_vi: ["Bảng đầy đủ với N điều kiện nhị phân có 2^N cột trước khi rút gọn."]
                }
              ]
            },
            {
              id: "ch4-4.2.4",
              code: "FL-4.2.4 & 4.2.5",
              loCode: "FL-4.2.4",
              title: "State Transition (14 Qs) & Use Case (2 Qs)",
              title_vi: "Chuyển trạng thái (14 câu) & Use Case (2 câu)",
              keyPoints: [
                "State diagram: states + valid transitions 'event [guard condition] / action'. State table (states x events) also reveals INVALID transitions (empty cells).",
                "3 State coverage levels (weak -> strong): (1) All States -> (2) Valid Transitions (0-switch, guarantees All States) -> (3) All Transitions (valid + attempted invalid; test 1 invalid per test case).",
                "Use Case Testing (FL-4.2.5): Exercises basic, alternative/exceptional, and error behaviors of user-system interactions."
              ],
              keyPoints_vi: [
                "Sơ đồ trạng thái: states + chuyển hợp lệ 'event [điều kiện canh/guard] / action'. Bảng trạng thái (states x events) còn lộ rõ các chuyển KHÔNG hợp lệ (ô trống).",
                "3 mức phủ từ yếu -> mạnh: (1) All States -> (2) Valid Transitions (0-switch, đảm bảo All States) -> (3) All Transitions (hợp lệ + thử không hợp lệ; mỗi test thử tối đa 1 chuyển lỗi).",
                "Use Case Testing (FL-4.2.5): Thiết kế test cho luồng chính (basic), luồng thay thế/ngoại lệ (exceptional) và luồng lỗi (error)."
              ],
              traps: [
                "Valid Transitions (0-switch) ONLY covers valid arrows; All Transitions ALSO tests invalid transitions (empty cells in state table)."
              ],
              traps_vi: [
                "Valid Transitions (0-switch) CHỈ phủ các mũi tên hợp lệ; All Transitions phải kiểm cả các ô trống (chuyển không hợp lệ) trong state table."
              ],
              examples: ["istqb-a-23", "istqb-b-23", "de02-18"],
              children: [
                {
                  id: "ch4-4.2.4-leaf",
                  code: "State & Use Case",
                  loCode: "FL-4.2.4",
                  title: "State: All States < Valid Transitions (0-switch) < All Transitions (valid + invalid) | Use Case: basic + exception + error",
                  title_vi: "State: All States < Valid Transitions (0-switch) < All Transitions (cả lỗi) | Use Case: chính + ngoại lệ + lỗi",
                  keyPoints: ["Guard conditions must evaluate TRUE for guarded transitions to fire."],
                  keyPoints_vi: ["Điều kiện guard [condition] phải đúng thì bước chuyển có guard mới kích hoạt được."]
                }
              ]
            }
          ]
        },
        {
          id: "ch4-4.3",
          code: "4.3 (35 Qs)",
          title: "White-Box Test Techniques",
          title_vi: "4.3. Kỹ thuật Kiểm thử Hộp trắng",
          subtitle: "Statement · Branch · Value",
          subtitle_vi: "Độ phủ Câu lệnh · Nhánh · Giá trị & Giới hạn",
          keyPoints: [
            "Code-structure coverage techniques and what they can or cannot detect."
          ],
          keyPoints_vi: [
            "Các kỹ thuật phủ cấu trúc mã nguồn cùng điểm mạnh và điểm yếu của chúng."
          ],
          children: [
            {
              id: "ch4-4.3.1",
              code: "FL-4.3.1 & 4.3.2",
              loCode: "FL-4.3.2",
              title: "Statement (11 Qs) vs. Branch Coverage (15 Qs)",
              title_vi: "Độ phủ Câu lệnh (11 câu) vs Độ phủ Nhánh (15 câu)",
              keyPoints: [
                "Statement testing: Coverage items = executable statements. 100% executes every statement >= 1 time, but CAN miss skipped false branches (e.g., 'if' without 'else') and data-dependent bugs (div by 0).",
                "Branch testing: Coverage items = control-flow transfers (both conditional True/False outcomes, switch cases, loop exit/continue, AND unconditional branches).",
                "Subsumption rule: 100% Branch Coverage GUARANTEES 100% Statement Coverage (in reachable code), NOT vice versa!"
              ],
              keyPoints_vi: [
                "Statement testing: Coverage item = câu lệnh thực thi. 100% statement chạy qua mọi lệnh >= 1 lần, nhưng vẫn bỏ sót nhánh False không có 'else' và lỗi phụ thuộc dữ liệu (chia cho 0).",
                "Branch testing: Coverage item = các nhánh chuyển điều khiển trong CFG (cả True/False của if, switch/case, thoát/lặp vòng lặp và nhánh vô điều kiện).",
                "Quy tắc bao hàm: 100% Branch Coverage BAO HÀM 100% Statement Coverage (trong mã chạm tới được), NHƯNG chiều ngược lại KHÔNG đúng!"
              ],
              traps: [
                "100% Statement/Branch coverage does NOT prove bug-free code — both miss missing requirements (defects of omission) and data-dependent bugs!"
              ],
              traps_vi: [
                "Đạt 100% Statement/Branch vẫn KHÔNG bảo đảm hết lỗi — cả hai đều bỏ sót yêu cầu chưa được lập trình (lỗi thiếu sót) và lỗi phụ thuộc dữ liệu!"
              ],
              examples: ["de01-22", "de05-13"],
              children: [
                {
                  id: "ch4-4.3.1-leaf",
                  code: "Subsumption",
                  loCode: "FL-4.3.2",
                  title: "100% Branch Coverage => 100% Statement Coverage (NOT vice versa); an 'if' without 'else' still has 2 branches (T/F)",
                  title_vi: "100% Branch => 100% Statement (ngược lại KHÔNG đúng); lệnh 'if' không 'else' vẫn tính 2 nhánh (T/F)",
                  keyPoints: ["Always trace both True and False outcomes of every decision node."],
                  keyPoints_vi: ["Luôn đếm đủ cả hai ngả True và False tại mọi nút điều kiện."]
                }
              ]
            },
            {
              id: "ch4-4.3.3",
              code: "FL-4.3.3",
              loCode: "FL-4.3.3",
              title: "Value & Limits of White-Box Testing (9 Qs)",
              title_vi: "Giá trị & Giới hạn của Kiểm thử Hộp trắng (9 câu)",
              keyPoints: [
                "Strengths: Uses full actual implementation even when specs are vague/outdated; applicable statically (dry runs, pseudocode); yields objective coverage metrics.",
                "Weakness: Cannot detect defects of omission (requirements never implemented in code)."
              ],
              keyPoints_vi: [
                "Điểm mạnh: Dựa vào mã cài đặt thật ngay cả khi đặc tả mơ hồ/lỗi thời; có thể làm tĩnh (dry run, pseudocode); cho số đo độ phủ khách quan.",
                "Điểm yếu: Không phát hiện được lỗi thiếu sót (yêu cầu bị bỏ quên hoàn toàn trong mã nguồn)."
              ],
              examples: ["de05-13", "de05-20"],
              children: [
                {
                  id: "ch4-4.3.3-leaf",
                  code: "Pros vs Limit",
                  loCode: "FL-4.3.3",
                  title: "Strength: objective coverage, works with poor specs; Weakness: CANNOT detect unimplemented missing requirements",
                  title_vi: "Mạnh: đo phủ khách quan, dùng khi đặc tả thiếu; Yếu: KHÔNG tìm ra tính năng bị lập trình thiếu",
                  keyPoints: ["Combine with black-box testing to catch missing functionality."],
                  keyPoints_vi: ["Phải kết hợp với Black-box testing để phát hiện các chức năng bị bỏ sót."]
                }
              ]
            }
          ]
        },
        {
          id: "ch4-4.4",
          code: "4.4 & 4.5 (40 Qs)",
          title: "Experience-Based & Collaboration Approaches",
          title_vi: "4.4 & 4.5. Kinh nghiệm & Cộng tác",
          subtitle: "Error Guessing · Exploratory · Checklist · Stories · ATDD",
          subtitle_vi: "Đoán lỗi · Thăm dò · Checklist · User Story · ATDD",
          keyPoints: [
            "Skill-driven techniques plus Agile collaborative defect-prevention approaches."
          ],
          keyPoints_vi: [
            "Nhóm kỹ thuật dựa vào kinh nghiệm tester và tiếp cận cộng tác phòng lỗi trong Agile."
          ],
          children: [
            {
              id: "ch4-4.4.1",
              code: "FL-4.4.1–4.4.3",
              loCode: "FL-4.4.2",
              title: "Experience-Based Techniques (25 Qs)",
              title_vi: "3 Kỹ thuật dựa trên Kinh nghiệm (25 câu)",
              keyPoints: [
                "Error Guessing (4.4.1): Anticipates errors, defects & failures from past experience using fault attacks (zero, null, special chars, overflows).",
                "Exploratory Testing (4.4.2): Simultaneously designs, executes & evaluates tests while learning object; often session-based (time-box, test charter, session sheet, debriefing). Best when specs are poor or time is tight.",
                "Checklist-Based Testing (4.4.3): Direct separate yes/no questions covering test conditions; exclude items verifiable automatically, entry/exit criteria, or overly generic points; refresh regularly."
              ],
              keyPoints_vi: [
                "Error Guessing (4.4.1): Dự đoán lỗi dựa vào kinh nghiệm quá khứ và bảng tấn công lỗi - fault attacks (0, rỗng, ký tự đặc biệt, tràn số).",
                "Exploratory Testing (4.4.2): Thiết kế, thực thi & đánh giá đồng thời trong khi khám phá hệ thống; thường tổ chức theo phiên (time-box, test charter, session sheet, debriefing). Hợp khi thiếu đặc tả hoặc gấp tiến độ.",
                "Checklist-Based Testing (4.4.3): Dùng danh sách câu hỏi trực tiếp, tách bạch từng điều kiện; loại bỏ mục tự động kiểm được, entry/exit criteria hay ý quá chung chung; phải cập nhật thường xuyên."
              ],
              traps: [
                "Exploratory testing still uses structure (test charters & time-boxes) — it is NOT random unguided clicking."
              ],
              traps_vi: [
                "Exploratory testing vẫn có cấu trúc kỷ luật (test charter & time-box) — KHÔNG phải bấm bừa ngẫu nhiên."
              ],
              examples: ["istqb-a-29", "istqb-d-30"],
              children: [
                {
                  id: "ch4-4.4.1-leaf",
                  code: "3 Techniques",
                  loCode: "FL-4.4.2",
                  title: "Error Guessing (fault attacks) | Exploratory (session-based charters, poor specs) | Checklist (direct questions, no auto-checks)",
                  title_vi: "Đoán lỗi (fault attack) | Thăm dò (test charter theo phiên) | Checklist (câu hỏi trực tiếp, bỏ mục tự động)",
                  keyPoints: ["Complements systematic black-box and white-box tests."],
                  keyPoints_vi: ["Bổ sung hiệu quả cho kỹ thuật hộp đen và hộp trắng có hệ thống."]
                }
              ]
            },
            {
              id: "ch4-4.5.1",
              code: "FL-4.5.1–4.5.3",
              loCode: "FL-4.5.3",
              title: "User Stories, Acceptance Criteria & ATDD (15 Qs)",
              title_vi: "User Stories, Acceptance Criteria & ATDD (15 câu)",
              keyPoints: [
                "User Stories (4.5.1): Avoids defects via 3 perspectives (business, dev, test). 3 C's = Card, Conversation, Confirmation. Good stories = INVEST (Independent, Negotiable, Valuable, Estimable, Small, Testable).",
                "Acceptance Criteria (4.5.2): Define scope, consensus, positive & negative cases, test basis. 2 formats: Scenario-oriented (Given/When/Then) & Rule-oriented (bullet list / input-output table).",
                "ATDD (4.5.3): Spec workshop -> write positive, then negative, then non-functional tests before code -> automate as executable requirements (cover all story traits, don't exceed story or duplicate)."
              ],
              keyPoints_vi: [
                "User Stories (4.5.1): Phòng lỗi nhờ 3 góc nhìn (business, dev, test). 3 C = Card, Conversation, Confirmation. Tiêu chí INVEST (Independent, Negotiable, Valuable, Estimable, Small, Testable).",
                "Acceptance Criteria (4.5.2): Chốt phạm vi, đồng thuận, ca đúng/sai, làm test basis. 2 định dạng: Scenario-oriented (Given/When/Then) & Rule-oriented (gạch đầu dòng / bảng input-output).",
                "ATDD (4.5.3): Họp specification workshop -> viết test tích cực (positive), tiêu cực (negative), phi chức năng trước khi code -> tự động hóa thành executable requirements (đủ ý, không dư vượt story, không trùng lặp)."
              ],
              traps: [
                "ATDD test cases should NOT duplicate the exact same characteristic across multiple tests or test outside story scope (de10-9)."
              ],
              traps_vi: [
                "Test case ATDD KHÔNG nên trùng lặp cùng một đặc tính ở nhiều test khác nhau hay vượt khỏi phạm vi user story (de10-9)."
              ],
              examples: ["istqb-a-31", "de10-9"],
              children: [
                {
                  id: "ch4-4.5.1-leaf",
                  code: "Collaboration",
                  loCode: "FL-4.5.3",
                  title: "3 C's & INVEST | AC: Scenario (Given/When/Then) or Rule-oriented | ATDD: Positive -> Negative -> Non-functional",
                  title_vi: "3 C & INVEST | AC: Kịch bản (Given/When/Then) hoặc Quy tắc | ATDD: Positive -> Negative -> Non-functional",
                  keyPoints: ["Focuses on shared understanding and defect prevention."],
                  keyPoints_vi: ["Tập trung vào hiểu chung từ đầu và phòng ngừa khuyết tật."]
                }
              ]
            }
          ]
        }
      ]
    }
  },
  {
    chapter: "Chapter 5",
    shortLabel: "Ch.5 Test Mgmt (144 Qs)",
    shortLabel_vi: "Ch.5 Quản lý Kiểm thử (144 câu)",
    questionCount: 144,
    root: {
      id: "ch5-root",
      code: "Chapter 5",
      title: "Managing the Test Activities (144 Qs)",
      title_vi: "Chương 5: Quản lý Hoạt động Kiểm thử (144 câu)",
      subtitle: "FL-5.1.1 → FL-5.5.1",
      subtitle_vi: "Lập kế hoạch · Rủi ro · Giám sát · CM · Quản lý lỗi",
      keyPoints: [
        "Covers Test Planning, Estimation, Prioritization, Test Pyramid, Testing Quadrants, Risk Management, Monitoring/Control/Reports, Configuration Management, and Defect Management."
      ],
      keyPoints_vi: [
        "Bao gồm: Lập kế hoạch, Ước lượng, Ưu tiên test, Kim tự tháp, Góc phần tư, Quản lý Rủi ro, Giám sát/Báo cáo, Quản lý Cấu hình và Quản lý Lỗi."
      ],
      children: [
        {
          id: "ch5-5.1",
          code: "5.1 (64 Qs)",
          title: "Test Planning & Strategy Models",
          title_vi: "5.1. Lập kế hoạch & Mô hình Chiến lược",
          subtitle: "Plan · Release/Sprint · Entry/Exit · Estimate · Prioritize · Pyramid & Quadrants",
          subtitle_vi: "Test Plan · Release/Sprint · Entry/Exit · Ước lượng · Ưu tiên · Tháp & 4 Góc",
          keyPoints: [
            "Planning aligns testing with objectives, constraints, risk, and stakeholders."
          ],
          keyPoints_vi: [
            "Lập kế hoạch gắn kết kiểm thử với mục tiêu, ràng buộc, rủi ro và các bên liên quan."
          ],
          children: [
            {
              id: "ch5-5.1.1",
              code: "FL-5.1.1–5.1.3",
              loCode: "FL-5.1.3",
              title: "Test Plan, Iteration/Release & Entry/Exit Criteria (22 Qs)",
              title_vi: "Test Plan, Kế hoạch Release/Sprint & Tiêu chí Entry/Exit (22 câu)",
              keyPoints: [
                "Test Plan (5.1.1): Documents means/schedule, compliance with policy/strategy, communication. Includes context, assumptions/constraints, stakeholders, risk register, approach, budget & schedule.",
                "Release vs Iteration Planning (5.1.2): Release = refine backlog, testable stories/AC, risk & story effort, overall approach; Iteration = detailed risk/testability, break stories into test tasks, estimate tasks.",
                "Entry Criteria (Agile: Definition of Ready) vs Exit Criteria (Agile: Definition of Done) (5.1.3): Exhausting time/budget IS a valid exit criterion if stakeholders accept residual risk."
              ],
              keyPoints_vi: [
                "Test Plan (5.1.1): tài liệu hóa phương thức/lịch trình, đảm bảo tuân thủ chính sách/chiến lược và giao tiếp. Gồm: ngữ cảnh, giả định/ràng buộc, stakeholders, risk register, cách tiếp cận, ngân sách & lịch trình.",
                "Release vs Iteration (5.1.2): Release = tinh chỉnh backlog, viết story/AC khả kiểm, phân tích rủi ro & ước lượng cấp story; Iteration = phân tích rủi ro chi tiết, tách task kiểm thử, ước lượng công sức từng task.",
                "Entry Criteria (Agile: Definition of Ready) vs Exit Criteria (Agile: Definition of Done) (5.1.3): Hết thời gian hoặc hết ngân sách CŨNG là exit criteria hợp lệ nếu các bên chấp nhận rủi ro còn lại."
              ],
              examples: ["istqb-b-30", "de07-25"],
              children: [
                {
                  id: "ch5-5.1.1-leaf",
                  code: "Planning",
                  loCode: "FL-5.1.3",
                  title: "Entry = DoR (preconditions/smoke pass) | Exit = DoD (coverage/defects/accepted budget limit) | Release vs Iteration tasks",
                  title_vi: "Entry = DoR (điều kiện đầu vào/smoke pass) | Exit = DoD (độ phủ/bug/hạn mức ngân sách được duyệt)",
                  keyPoints: ["Testers actively add testability & risk insights during planning."],
                  keyPoints_vi: ["Tester chủ động đóng góp về tính khả kiểm và rủi ro ngay khi lập kế hoạch."]
                }
              ]
            },
            {
              id: "ch5-5.1.4",
              code: "FL-5.1.4 & 5.2.6",
              loCode: "FL-5.1.4",
              title: "4 Estimation Techniques (18 Qs)",
              title_vi: "4 Kỹ thuật Ước lượng công sức (18 câu)",
              keyPoints: [
                "1. Ratios (Metrics-based): Uses historical ratios/budgets from similar past projects.",
                "2. Extrapolation: Uses early measurements in CURRENT project to project remaining effort (great for iterative SDLC).",
                "3. Wideband Delphi / Planning Poker: Experts estimate independently -> discuss outliers -> converge to consensus.",
                "4. Three-point estimation (PERT): E = (a + 4*m + b) / 6 and SD = (b - a) / 6 (a=optimistic, m=most likely, b=pessimistic)."
              ],
              keyPoints_vi: [
                "1. Ratios (Dựa trên số liệu cũ): dùng tỷ lệ/ngân sách lịch sử từ các dự án tương tự trước đây.",
                "2. Extrapolation (Ngoại suy): lấy số đo các vòng đầu của CHÍNH dự án hiện tại để suy ra phần còn lại (rất hợp mô hình lặp).",
                "3. Wideband Delphi / Planning Poker: chuyên gia ước lượng độc lập -> thảo luận điểm lệch -> ước lượng lại đến khi đồng thuận.",
                "4. Three-point (PERT): E = (a + 4*m + b) / 6 và độ lệch chuẩn SD = (b - a) / 6 (a=lạc quan, m=khả dĩ nhất, b=bi quan)."
              ],
              traps: [
                "Always compute PERT with E = (a + 4m + b) / 6 AND know Ratios/Extrapolation = metrics-based while Wideband Delphi/3-point = expert-based."
              ],
              traps_vi: [
                "Nhớ đúng công thức E = (a + 4m + b) / 6 (trọng số 4 cho m); Ratios/Extrapolation thuộc metrics-based, Wideband Delphi/3-point thuộc expert-based."
              ],
              examples: ["istqb-a-a20", "istqb-b-31", "de01-3", "de02-14"],
              children: [
                {
                  id: "ch5-5.1.4-leaf",
                  code: "Formulas & Types",
                  loCode: "FL-5.1.4",
                  title: "Ratios (past projects) | Extrapolation (early current data) | Wideband Delphi/Poker | 3-Point E=(a+4m+b)/6, SD=(b-a)/6",
                  title_vi: "Ratios (dự án cũ) | Extrapolation (đo sớm hiện tại) | Wideband Delphi/Poker | 3-Point E=(a+4m+b)/6, SD=(b-a)/6",
                  keyPoints: ["Expected defect count & rework strongly impact test effort (de05-36)."],
                  keyPoints_vi: ["Số lỗi dự kiến và công làm lại ảnh hưởng mạnh đến công sức kiểm thử (de05-36)."]
                }
              ]
            },
            {
              id: "ch5-5.1.5",
              code: "FL-5.1.5",
              loCode: "FL-5.1.5",
              title: "Test Case Prioritization (10 Qs)",
              title_vi: "Ưu tiên Test Case (10 câu)",
              keyPoints: [
                "3 strategies: Risk-based (highest risk first), Coverage-based (max or additional coverage first), Requirements-based (highest priority reqs first).",
                "CRITICAL DEPENDENCY RULE: If high-priority TC_high depends on low-priority TC_low, TC_low MUST execute FIRST! Must also respect resource/environment availability."
              ],
              keyPoints_vi: [
                "3 chiến lược: Risk-based (rủi ro cao chạy trước), Coverage-based (phủ cao/bổ sung chạy trước), Requirements-based (yêu cầu ưu tiên cao chạy trước).",
                "QUY TẮC PHỤ THUỘC QUAN TRỌNG: Nếu TC ưu tiên cao phụ thuộc vào TC ưu tiên thấp, TC phụ thuộc (ưu tiên thấp) BẮT BUỘC phải chạy TRƯỚC! Đồng thời xét độ sẵn có của tài nguyên."
              ],
              traps: [
                "Dependency overrides raw priority score in execution sequence calculations (istqb-a-33, istqb-b-32)!"
              ],
              traps_vi: [
                "Ràng buộc phụ thuộc (dependency) LUÔN thắng điểm ưu tiên thuần túy khi xếp thứ tự chạy (istqb-a-33, istqb-b-32)!"
              ],
              examples: ["istqb-a-33", "istqb-b-32", "istqb-c-32"],
              children: [
                {
                  id: "ch5-5.1.5-leaf",
                  code: "Priority Rule",
                  loCode: "FL-5.1.5",
                  title: "Risk / Coverage / Requirements-based; MUST run prerequisite lower-priority dependency BEFORE dependent high-priority TC",
                  title_vi: "Theo Rủi ro / Độ phủ / Yêu cầu; BẮT BUỘC chạy TC tiền điều kiện (dù ưu tiên thấp) TRƯỚC TC phụ thuộc",
                  keyPoints: ["Check dependencies carefully before ordering tests."],
                  keyPoints_vi: ["Luôn kiểm tra mũi tên/điều kiện phụ thuộc trước khi chốt thứ tự chạy."]
                }
              ]
            },
            {
              id: "ch5-5.1.6",
              code: "FL-5.1.6 & 5.1.7",
              loCode: "FL-5.1.7",
              title: "Test Pyramid (4 Qs) & Testing Quadrants (9 Qs)",
              title_vi: "Kim tự tháp Kiểm thử (4 câu) & 4 Góc phần tư (9 câu)",
              keyPoints: [
                "Test Pyramid: Bottom = many fast/isolated unit tests; Middle = integration/API tests; Top = fewer slow E2E/UI tests. Higher layers = lower granularity, lower isolation, longer execution time.",
                "Testing Quadrants (Brian Marick): Q1 (Tech + Support team: unit/comp integration, automated CI); Q2 (Business + Support: functional, stories, prototypes, API, auto/manual); Q3 (Business + Critique product: exploratory, usability, UAT, manual); Q4 (Tech + Critique: smoke + non-functional except usability, automated)."
              ],
              keyPoints_vi: [
                "Kim tự tháp: Đáy = nhiều unit test chạy nhanh, cô lập cao; Giữa = integration/API; Đỉnh = ít E2E/UI chậm. Càng lên cao: độ chi tiết (granularity) giảm, độ cô lập giảm, thời gian chạy tăng.",
                "4 Góc phần tư (Quadrants): Q1 (Kỹ thuật + Hỗ trợ team: unit/comp integration, tự động CI); Q2 (Nghiệp vụ + Hỗ trợ: functional, story tests, prototype, API); Q3 (Nghiệp vụ + Phản biện sản phẩm: exploratory, usability, UAT, thường thủ công); Q4 (Kỹ thuật + Phản biện: smoke & phi chức năng trừ usability, tự động)."
              ],
              traps: [
                "Usability testing is in Q3 (Business-facing Critique), NOT Q4! Security/Reliability/Perf are in Q4 (Tech-facing Critique)."
              ],
              traps_vi: [
                "Usability testing nằm ở Q3 (hướng Nghiệp vụ - Phản biện), KHÔNG nằm ở Q4! Security/Reliability/Performance nằm ở Q4."
              ],
              examples: ["istqb-a-34", "istqb-c-34"],
              children: [
                {
                  id: "ch5-5.1.6-leaf",
                  code: "Pyramid & Q1–Q4",
                  loCode: "FL-5.1.7",
                  title: "Pyramid: bottom=many fast unit, top=few slow E2E | Q1(Tech/Supp) Q2(Biz/Supp) Q3(Biz/Crit: UAT/Usability) Q4(Tech/Crit: Perf/Sec)",
                  title_vi: "Tháp: đáy=nhiều unit nhanh, đỉnh=ít E2E chậm | Q1(Tech/Hỗ trợ) Q2(Biz/Hỗ trợ) Q3(Biz/Phản biện: UAT/Usability) Q4(Tech/Phản biện: Perf/Sec)",
                  keyPoints: ["Helps balance automated vs manual and business vs technical tests."],
                  keyPoints_vi: ["Giúp cân bằng giữa test tự động vs thủ công và góc nhìn kỹ thuật vs nghiệp vụ."]
                }
              ]
            }
          ]
        },
        {
          id: "ch5-5.2",
          code: "5.2 (38 Qs)",
          title: "Risk Management",
          title_vi: "5.2. Quản lý Rủi ro",
          subtitle: "Risk Level · Project vs Product · Analysis & Control",
          subtitle_vi: "Mức rủi ro · Dự án vs Sản phẩm · Phân tích & Kiểm soát",
          keyPoints: [
            "Risk-based testing prioritizes effort where failures cause greatest harm."
          ],
          keyPoints_vi: [
            "Kiểm thử dựa trên rủi ro tập trung nguồn lực vào nơi sự cố gây thiệt hại lớn nhất."
          ],
          children: [
            {
              id: "ch5-5.2.1",
              code: "FL-5.2.1 & 5.2.2",
              loCode: "FL-5.2.2",
              title: "Risk Level & Project vs. Product Risks (19 Qs)",
              title_vi: "Mức rủi ro & Rủi ro Dự án vs Sản phẩm (19 câu)",
              keyPoints: [
                "Risk level = Risk likelihood (0 < p < 1) + Risk impact (harm).",
                "Project risks (schedule/budget/scope): org delays, budget cuts, staff shortage, scope creep, poor tools, vendor delays.",
                "Product risks (quality attributes): missing/wrong functionality, calculation errors, crashes, slow performance, poor UX, security vulnerabilities."
              ],
              keyPoints_vi: [
                "Mức rủi ro (Risk level) xác định từ Xác suất xảy ra (Likelihood, 0 < p < 1) và Tác động/Thiệt hại (Impact).",
                "Project risk (quản lý dự án - tiến độ/ngân sách/phạm vi): trễ tổ chức, cắt ngân sách, thiếu người, phình phạm vi, tool kém, nhà cung cấp trễ.",
                "Product risk (chất lượng sản phẩm): thiếu/sai chức năng, tính toán sai, crash, hiệu năng chậm, UX tệ, lỗ hổng bảo mật."
              ],
              traps: [
                "'Architecture fails to support expected security features' = PRODUCT risk (de02-2); 'Too few testers hired' = PROJECT risk."
              ],
              traps_vi: [
                "'Kiến trúc không hỗ trợ được tính năng bảo mật kỳ vọng' là PRODUCT risk (de02-2); 'Tuyển không đủ tester' là PROJECT risk."
              ],
              examples: ["de02-2", "de04-1", "istqb-d-35"],
              children: [
                {
                  id: "ch5-5.2.1-leaf",
                  code: "Project vs Product",
                  loCode: "FL-5.2.2",
                  title: "Level = Likelihood + Impact | Project = schedule/budget/staff/tools | Product = quality/functional/security/perf flaws",
                  title_vi: "Mức = Xác suất + Tác động | Dự án = tiến độ/ngân sách/nhân sự/tool | Sản phẩm = chất lượng/chức năng/bảo mật/hiệu năng",
                  keyPoints: ["Distinguish management obstacles from software quality hazards."],
                  keyPoints_vi: ["Phân biệt trở ngại quản lý dự án với nguy cơ chất lượng phần mềm."]
                }
              ]
            },
            {
              id: "ch5-5.2.3",
              code: "FL-5.2.3 & 5.2.4",
              loCode: "FL-5.2.4",
              title: "Product Risk Analysis & Control (15 Qs)",
              title_vi: "Phân tích & Kiểm soát Rủi ro Sản phẩm (15 câu)",
              keyPoints: [
                "Risk analysis = Identification + Assessment (quantitative = likelihood * impact; qualitative = risk matrix) -> drives scope, levels/types, techniques/coverage, effort, prioritization.",
                "Risk control = Mitigation + Monitoring. 4 responses: mitigate via testing, accept risk, transfer risk (e.g., insurance/outsourcing), contingency plan.",
                "Testing mitigations: skilled testers, higher independence, reviews/static analysis, stricter techniques/coverage, targeted non-functional & regression tests."
              ],
              keyPoints_vi: [
                "Phân tích rủi ro = Nhận diện (Identification) + Đánh giá (Assessment: định lượng = likelihood * impact; định tính = ma trận rủi ro) -> quyết định phạm vi, cấp độ/loại test, kỹ thuật/độ phủ, công sức & độ ưu tiên.",
                "Kiểm soát rủi ro = Giảm thiểu (Mitigation) + Giám sát (Monitoring). 4 hướng ứng phó: giảm thiểu bằng test, chấp nhận, chuyển giao (bảo hiểm/thuê ngoài), lập kế hoạch dự phòng.",
                "Biện pháp giảm thiểu bằng test: chọn tester giàu kinh nghiệm, tăng tính độc lập, review/phân tích tĩnh, chọn kỹ thuật/độ phủ chặt hơn, chạy test phi chức năng & hồi quy nhắm đúng đích."
              ],
              examples: ["istqb-a-35", "istqb-b-35"],
              children: [
                {
                  id: "ch5-5.2.3-leaf",
                  code: "Analysis & Control",
                  loCode: "FL-5.2.4",
                  title: "Analysis drives scope/priority/techniques; Control = Mitigate (test/reviews/independence), Accept, Transfer, Contingency",
                  title_vi: "Phân tích chi phối phạm vi/ưu tiên/kỹ thuật; Kiểm soát = Giảm thiểu (test/review/độc lập), Chấp nhận, Chuyển giao, Dự phòng",
                  keyPoints: ["Risk-based testing also monitors residual risk throughout execution."],
                  keyPoints_vi: ["Kiểm thử theo rủi ro còn theo dõi rủi ro tồn dư (residual risk) suốt quá trình chạy test."]
                }
              ]
            }
          ]
        },
        {
          id: "ch5-5.3",
          code: "5.3–5.5 (42 Qs)",
          title: "Monitoring, CM & Defect Management",
          title_vi: "5.3–5.5. Giám sát, Cấu hình & Quản lý Lỗi",
          subtitle: "Metrics · Reports · Config Mgmt · Defect Reports",
          subtitle_vi: "Chỉ số · Báo cáo · Quản lý Cấu hình · Báo cáo Bug",
          keyPoints: [
            "Tracks progress, preserves artifact integrity, and standardizes defect reporting."
          ],
          keyPoints_vi: [
            "Theo dõi tiến độ, bảo toàn tính nhất quán sản phẩm và chuẩn hóa quy trình báo lỗi."
          ],
          children: [
            {
              id: "ch5-5.3.1",
              code: "FL-5.3.1–5.3.3",
              loCode: "FL-5.3.2",
              title: "Monitoring, Control, Metrics & Reports (22 Qs)",
              title_vi: "Giám sát, Kiểm soát, Chỉ số & Báo cáo (22 câu)",
              keyPoints: [
                "Control directives: reprioritize tests when risk turns into issue, re-evaluate entry/exit criteria after rework, adjust schedule, add resources.",
                "7 Metric groups: project progress, test progress, product quality, defect metrics, risk metrics (residual risk), coverage, cost.",
                "Progress Reports (periodic): period, progress/deviations, impediments, metrics, new risks, next plan. Completion Reports (milestone): summary, quality vs exit criteria, variances, unmitigated risks/unfixed defects, lessons learned.",
                "Communication: dashboards/burn-down charts (Agile), verbal, chat, formal reports (best for distributed teams)."
              ],
              keyPoints_vi: [
                "Chỉ thị kiểm soát (Control): sắp xếp lại ưu tiên test khi rủi ro thành vấn đề thật, đánh giá lại entry/exit criteria khi phải làm lại, chỉnh lịch trình, bổ sung nhân lực.",
                "7 nhóm chỉ số (Metrics): tiến độ dự án, tiến độ test, chất lượng sản phẩm, lỗi (defect), rủi ro tồn dư, độ phủ, chi phí.",
                "Test Progress Report (định kỳ): chu kỳ báo cáo, tiến độ/độ lệch, trở ngại, metrics, rủi ro mới, kế hoạch kỳ tới. Test Completion Report (theo cột mốc): tổng kết, chất lượng so với exit criteria, sai lệch kế hoạch, rủi ro/lỗi chưa xử lý, bài học kinh nghiệm.",
                "Giao tiếp trạng thái: dashboard/burn-down chart (Agile), trao đổi miệng, chat, báo cáo trang trọng (tốt nhất cho nhóm phân tán địa lý)."
              ],
              examples: ["de04-12", "de04-22"],
              children: [
                {
                  id: "ch5-5.3.1-leaf",
                  code: "Reports & Control",
                  loCode: "FL-5.3.2",
                  title: "Progress (periodic) vs Completion (milestone/exit evaluation); Formal reports suit distributed teams",
                  title_vi: "Progress (định kỳ) vs Completion (chốt mốc/exit criteria); Nhóm phân tán nên dùng báo cáo trang trọng",
                  keyPoints: ["Metrics must align with stakeholder information needs."],
                  keyPoints_vi: ["Chỉ số báo cáo phải phục vụ đúng nhu cầu ra quyết định của các bên liên quan."]
                }
              ]
            },
            {
              id: "ch5-5.4.1",
              code: "FL-5.4.1",
              loCode: "FL-5.4.1",
              title: "Configuration Management (9 Qs)",
              title_vi: "Quản lý Cấu hình - CM (9 câu)",
              keyPoints: [
                "Ensures all testware & test items are uniquely identified, version-controlled, change-tracked, baselined (changed only via formal control), and revertible to reproduce previous test results.",
                "Preserves bidirectional traceability between test items, testware, and test basis."
              ],
              keyPoints_vi: [
                "Đảm bảo mọi test item & testware được định danh duy nhất, kiểm soát phiên bản, theo dõi thay đổi, chốt baseline (chỉ sửa qua quy trình kiểm soát) và khôi phục lại được phiên bản cũ để tái hiện kết quả test.",
                "Duy trì khả năng truy vết giữa test items, testware và test basis."
              ],
              examples: ["de03-27", "de05-29", "de10-12"],
              children: [
                {
                  id: "ch5-5.4.1-leaf",
                  code: "CM Support",
                  loCode: "FL-5.4.1",
                  title: "Unique ID, version control, baselines, traceability, ability to revert & reproduce prior test results",
                  title_vi: "Định danh duy nhất, quản lý phiên bản, baseline, truy vết, khôi phục để tái hiện kết quả cũ",
                  keyPoints: ["Essential for reliable regression and auditability."],
                  keyPoints_vi: ["Không thể thiếu để chạy hồi quy chính xác và phục vụ audit."]
                }
              ]
            },
            {
              id: "ch5-5.5.1",
              code: "FL-5.5.1",
              loCode: "FL-5.5.1",
              title: "Defect Management & Reports (11 Qs)",
              title_vi: "Quản lý Lỗi & Báo cáo khuyết tật (11 câu)",
              keyPoints: [
                "Workflow: Log -> Analyze & classify (or reject duplicate/non-bug) -> Decide fix -> Fix & Confirmation test -> Close.",
                "Defect report (ISO 29119-3): Unique ID, summary title, date/author/role, test object & environment ID, context (TC, SDLC phase, data), reproduction steps + logs/screenshots, Expected vs Actual results, Severity (impact) vs Priority (urgency to fix), Status, References."
              ],
              keyPoints_vi: [
                "Luồng xử lý: Ghi nhận -> Phân tích & phân loại (hoặc từ chối nếu trùng/không phải lỗi) -> Quyết định sửa -> Sửa & Confirmation test -> Đóng lỗi.",
                "Nội dung Defect Report (ISO 29119-3): ID duy nhất, tiêu đề ngắn, ngày/người báo, định danh test object & môi trường, ngữ cảnh (TC, pha SDLC, data), các bước tái hiện + log/ảnh, Kết quả kỳ vọng vs Thực tế, Severity (mức nghiêm trọng/tác động) vs Priority (độ khẩn cấp sửa), Trạng thái, Tham chiếu."
              ],
              traps: [
                "Severity = technical/business impact of failure; Priority = urgency/order to fix (e.g., typo on homepage = low severity, high priority)."
              ],
              traps_vi: [
                "Severity = mức tác động của sự cố; Priority = thứ tự khẩn cấp cần sửa (vd: sai chính tả tên công ty trang chủ = severity thấp nhưng priority cao)."
              ],
              examples: ["de01-11", "de06-18", "de09-5", "de10-8"],
              children: [
                {
                  id: "ch5-5.5.1-leaf",
                  code: "Defect Report",
                  loCode: "FL-5.5.1",
                  title: "ID, env/object, repro steps, Expected vs Actual, Severity vs Priority, Status (avoid blame; keep objective)",
                  title_vi: "ID, môi trường/object, bước tái hiện, Kỳ vọng vs Thực tế, Severity vs Priority, Trạng thái (khách quan, không đổ lỗi)",
                  keyPoints: ["Clear reproduction steps speed up debugging and confirmation testing."],
                  keyPoints_vi: ["Bước tái hiện rõ ràng giúp developer gỡ lỗi và tester xác nhận nhanh hơn."]
                }
              ]
            }
          ]
        }
      ]
    }
  },
  {
    chapter: "Chapter 6",
    shortLabel: "Ch.6 Test Tools (29 Qs)",
    shortLabel_vi: "Ch.6 Công cụ Kiểm thử (29 câu)",
    questionCount: 29,
    root: {
      id: "ch6-root",
      code: "Chapter 6",
      title: "Test Tools (29 Qs)",
      title_vi: "Chương 6: Công cụ Hỗ trợ Kiểm thử (29 câu)",
      subtitle: "FL-6.1.1 → FL-6.2.1",
      subtitle_vi: "Phân loại công cụ · Lợi ích & Rủi ro Tự động hóa",
      keyPoints: [
        "Tool classification by supported test activities plus benefits, risks, and pilot-project adoption practices for test automation."
      ],
      keyPoints_vi: [
        "Phân loại công cụ theo hoạt động hỗ trợ, cùng lợi ích, rủi ro và cách triển khai thử nghiệm (pilot) tự động hóa kiểm thử."
      ],
      children: [
        {
          id: "ch6-6.1",
          code: "6.1 (14 Qs)",
          title: "Tool Support for Testing",
          title_vi: "6.1. Phân loại Công cụ Hỗ trợ Kiểm thử",
          subtitle: "FL-6.1.1 Tool Categories",
          subtitle_vi: "8 nhóm công cụ theo hoạt động",
          keyPoints: [
            "Tools are grouped by the test activities they support."
          ],
          keyPoints_vi: [
            "Công cụ được phân nhóm dựa theo các hoạt động kiểm thử mà chúng hỗ trợ."
          ],
          children: [
            {
              id: "ch6-6.1.1",
              code: "FL-6.1.1",
              loCode: "FL-6.1.1",
              title: "8 Tool Categories (14 Qs)",
              title_vi: "8 Nhóm công cụ kiểm thử (14 câu)",
              keyPoints: [
                "1. Test Management tools: manage SDLC, requirements, tests, defects, configuration.",
                "2. Static testing tools: support reviews & static code/model analysis.",
                "3. Test design & implementation tools: generate test cases, test data & test procedures.",
                "4. Test execution & coverage tools: automated test running & code/structural coverage measurement.",
                "5. Non-functional testing tools: load/performance/stress/security tests impossible manually.",
                "6. DevOps tools: CI/CD delivery pipelines, workflow tracking, automated builds.",
                "7. Collaboration tools: team communication & sharing.",
                "8. Scalability & deployment standardization tools: virtual machines, containerization (e.g., Docker — de09-bs9), plus any supporting tool (e.g., spreadsheets)."
              ],
              keyPoints_vi: [
                "1. Quản lý kiểm thử (Test Management): quản lý SDLC, yêu cầu, test, lỗi, cấu hình.",
                "2. Kiểm thử tĩnh (Static testing): hỗ trợ review & phân tích tĩnh mã/mô hình.",
                "3. Thiết kế & hiện thực test: sinh test case, dữ liệu test & thủ tục test.",
                "4. Thực thi & đo độ phủ (Execution & Coverage): chạy test tự động & đo độ phủ cấu trúc mã.",
                "5. Kiểm thử phi chức năng: test tải/hiệu năng/chịu tải/bảo mật mà làm tay bất khả thi.",
                "6. DevOps: pipeline CI/CD, theo dõi luồng công việc, build tự động.",
                "7. Cộng tác (Collaboration): hỗ trợ giao tiếp & chia sẻ trong nhóm.",
                "8. Mở rộng & chuẩn hóa triển khai: máy ảo (VMs), container (vd: Docker — de09-bs9), và công cụ phụ trợ khác (vd: Excel/bảng tính)."
              ],
              traps: [
                "Docker/VMs support scalability & standardized deployment environments (de09-bs9); coverage tools belong with test execution/coverage."
              ],
              traps_vi: [
                "Docker/VM thuộc nhóm chuẩn hóa triển khai & mở rộng môi trường (de09-bs9); công cụ đo phủ đi chung nhóm thực thi & độ phủ."
              ],
              examples: ["istqb-a-39", "de09-bs9", "de10-20"],
              children: [
                {
                  id: "ch6-6.1.1-leaf",
                  code: "Tool Types",
                  loCode: "FL-6.1.1",
                  title: "Mgmt | Static | Design/Data | Execution & Coverage | Non-functional | DevOps CI/CD | Collaboration | VMs/Containers",
                  title_vi: "Quản lý | Tĩnh | Thiết kế/Data | Thực thi & Độ phủ | Phi chức năng | DevOps CI/CD | Cộng tác | VM/Container",
                  keyPoints: ["Match each tool category to its primary supported test activity."],
                  keyPoints_vi: ["Gắn đúng từng loại công cụ với hoạt động kiểm thử chính mà nó hỗ trợ."]
                }
              ]
            }
          ]
        },
        {
          id: "ch6-6.2",
          code: "6.2 (15 Qs)",
          title: "Benefits & Risks of Test Automation",
          title_vi: "6.2. Lợi ích & Rủi ro của Tự động hóa",
          subtitle: "FL-6.2.1 + Pilot Deployment",
          subtitle_vi: "Ưu nhược điểm & Triển khai thí điểm (Pilot)",
          keyPoints: [
            "Understand realistic ROI, maintenance costs, and phased rollout via pilot projects."
          ],
          keyPoints_vi: [
            "Đánh giá thực tế hiệu quả ROI, chi phí bảo trì script và lộ trình áp dụng qua dự án thí điểm (pilot)."
          ],
          children: [
            {
              id: "ch6-6.2.1",
              code: "FL-6.2.1",
              loCode: "FL-6.2.1",
              title: "Potential Benefits (8 Qs)",
              title_vi: "Lợi ích tiềm năng của Automation (8 câu)",
              keyPoints: [
                "Time saved on repetitive manual tasks (regression, data entry, result comparison, coding standards).",
                "Prevents simple human errors through greater consistency & repeatability (de04-18).",
                "More objective assessment & measurements too complex for humans (e.g., code coverage).",
                "Easier access to test information (statistics, graphs, failure rates, execution duration).",
                "Faster execution -> earlier defect detection, faster feedback & faster time to market.",
                "Frees testers' time to design deeper, more effective new tests."
              ],
              keyPoints_vi: [
                "Tiết kiệm thời gian làm việc lặp lại (hồi quy, nhập lại dữ liệu, so kết quả, kiểm chuẩn code).",
                "Tránh sai sót sơ đẳng của con người nhờ tính nhất quán và khả năng lặp lại chính xác (de04-18).",
                "Đánh giá khách quan & đo chỉ số quá phức tạp với con người (như code coverage).",
                "Truy cập dễ dàng số liệu, biểu đồ, tỷ lệ lỗi và thời lượng chạy test.",
                "Chạy nhanh hơn -> phát hiện lỗi sớm, phản hồi nhanh & ra thị trường nhanh hơn.",
                "Giải phóng thời gian để tester thiết kế các kịch bản test mới sâu sắc, hiệu quả hơn."
              ],
              traps: [
                "Consistency and repeatability are BENEFITS, never a risk (de04-18)."
              ],
              traps_vi: [
                "Tính nhất quán và lặp lại là LỢI ÍCH, không phải rủi ro của công cụ (de04-18)."
              ],
              examples: ["istqb-a-40", "de01-18", "de04-18", "de10-13"],
              children: [
                {
                  id: "ch6-6.2.1-leaf",
                  code: "Benefits",
                  loCode: "FL-6.2.1",
                  title: "Save repetitive regression time | Consistency/no human error | Objective coverage | Metrics/graphs | Deeper manual test design",
                  title_vi: "Giảm việc lặp | Nhất quán/tránh lỗi người | Đo phủ khách quan | Biểu đồ số liệu | Dành giờ thiết kế test sâu",
                  keyPoints: ["Automation shifts tester effort toward higher-value test design."],
                  keyPoints_vi: ["Tự động hóa giúp tester dồn sức vào thiết kế kiểm thử giá trị cao."]
                }
              ]
            },
            {
              id: "ch6-6.2.2",
              code: "FL-6.2.1–6.2.3",
              loCode: "FL-6.2.1",
              title: "Potential Risks & Tool Adoption (7 Qs)",
              title_vi: "Rủi ro & Áp dụng công cụ - Pilot (7 câu)",
              keyPoints: [
                "Risks: Unrealistic expectations of tool ease/capabilities; underestimating time/cost/effort to adopt, maintain scripts & change manual processes.",
                "Using automation when manual/exploratory testing is better; over-relying on tools & neglecting critical thinking.",
                "Vendor dependency (bankruptcy, discontinued tool, poor support) or abandoned open-source tools needing frequent updates.",
                "Platform incompatibility or failure to meet regulatory/safety compliance.",
                "Pilot project & Rollout (legacy FL-6.2.2/6.2.3): Use a pilot project first to check fit with processes & cost-benefit; NEVER roll out to all teams simultaneously (de04-30)."
              ],
              keyPoints_vi: [
                "Rủi ro: Kỳ vọng phi thực tế về khả năng & độ dễ dùng; ước tính thiếu thời gian/chi phí triển khai, bảo trì script và đổi quy trình thủ công.",
                "Dùng automation khi kiểm thử thủ công/thăm dò phù hợp hơn; ỷ lại công cụ, bỏ quên tư duy phản biện con người.",
                "Phụ thuộc nhà cung cấp (phá sản, ngừng bán, hỗ trợ kém) hoặc dự án mã nguồn mở bị bỏ hoang/cập nhật liên tục.",
                "Công cụ không tương thích nền tảng phát triển hoặc không đạt chuẩn pháp lý/an toàn.",
                "Dự án thí điểm (Pilot): Chạy pilot trước để đánh giá độ hợp quy trình & chi phí-lợi ích; TUYỆT ĐỐI không áp dụng đồng loạt cho mọi nhóm cùng lúc (de04-30)."
              ],
              traps: [
                "Introducing a tool to ALL teams at once is a major NEGATIVE deployment factor (de04-30)."
              ],
              traps_vi: [
                "Triển khai công cụ cho TẤT CẢ các nhóm cùng một lúc là yếu tố tiêu cực gây thất bại (de04-30)."
              ],
              examples: ["de02-39", "de03-7", "de04-30", "de06-22"],
              children: [
                {
                  id: "ch6-6.2.2-leaf",
                  code: "Risks & Pilot",
                  loCode: "FL-6.2.1",
                  title: "Unrealistic expectations | Script maintenance cost | Over-reliance | Vendor/OSS lock-in | Pilot first (NEVER big-bang rollout)",
                  title_vi: "Kỳ vọng ảo | Tốn công bảo trì script | Ỷ lại công cụ | Lệ thuộc vendor/OSS | Chạy Pilot trước (TRÁNH áp dụng đại trà ngay)",
                  keyPoints: ["Evaluate tool fit and maintenance budget before scaling organization-wide."],
                  keyPoints_vi: ["Luôn đánh giá mức độ phù hợp và ngân sách bảo trì trước khi nhân rộng toàn tổ chức."]
                }
              ]
            }
          ]
        }
      ]
    }
  }
];

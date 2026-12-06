export interface MindMapQAExample {
  id: string;
  en: string;
  vi: string;
}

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
  qaExamples?: MindMapQAExample[];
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
    "chapter": "Chapter 1",
    "shortLabel": "Ch.1 Fundamentals (113 Qs)",
    "shortLabel_vi": "Ch.1 Cơ sở Kiểm thử (113 câu)",
    "questionCount": 113,
    "root": {
      "id": "ch1-root",
      "code": "Chapter 1",
      "title": "Fundamentals of Testing (113 Qs)",
      "title_vi": "Chương 1: Cơ sở của Kiểm thử (113 câu)",
      "subtitle": "FL-1.1.1 → FL-1.5.3",
      "subtitle_vi": "Mục tiêu · Quy trình · Nguyên lý · Vai trò",
      "keyPoints": [
        "Software testing discovers defects and evaluates the quality of work products (test objects); it is NOT just test execution.",
        "Includes verification (meets specified specs) and validation (meets user/stakeholder needs in operational context), via dynamic and static testing."
      ],
      "keyPoints_vi": [
        "Kiểm thử phần mềm là tập hợp các hoạt động nhằm phát hiện khuyết tật và đánh giá chất lượng sản phẩm làm việc (test objects); KHÔNG chỉ là chạy test.",
        "Bao gồm cả Verification (kiểm tra đúng đặc tả) và Validation (kiểm tra đáp ứng nhu cầu người dùng trong ngữ cảnh vận hành), thông qua kiểm thử động và kiểm thử tĩnh."
      ],
      "traps": [
        "Testing is largely an intellectual activity (ISO/IEC/IEEE 29119-1) requiring analytical, critical, and systems thinking — not merely mechanical execution."
      ],
      "traps_vi": [
        "Kiểm thử chủ yếu là hoạt động trí tuệ (ISO/IEC/IEEE 29119-1) đòi hỏi tư duy phân tích, phản biện và hệ thống — không chỉ là thao tác cơ học."
      ],
      "children": [
        {
          "id": "ch1-1.1",
          "code": "1.1 (12 Qs)",
          "title": "What is Testing?",
          "title_vi": "1.1. Kiểm thử là gì?",
          "subtitle": "Objectives & Debugging",
          "subtitle_vi": "Mục tiêu & Gỡ lỗi (Debugging)",
          "keyPoints": [
            "Testing encompasses planning, managing, estimating, monitoring, controlling, and execution aligned with the SDLC.",
            "Dynamic testing executes software; static testing (reviews, static analysis) examines work products without execution."
          ],
          "keyPoints_vi": [
            "Kiểm thử bao gồm lập kế hoạch, quản lý, ước lượng, giám sát, kiểm soát và thực thi gắn với SDLC.",
            "Kiểm thử động thực thi phần mềm; kiểm thử tĩnh (review, phân tích tĩnh) kiểm tra tài liệu/mã mà không cần chạy phần mềm."
          ],
          "children": [
            {
              "id": "ch1-1.1.1",
              "code": "FL-1.1.1",
              "loCode": "FL-1.1.1",
              "title": "Typical Test Objectives (6 Qs)",
              "title_vi": "Các mục tiêu kiểm thử điển hình (6 câu)",
              "keyPoints": [
                "Evaluate work products (requirements, user stories, designs, code); cause failures & find defects.",
                "Ensure required coverage; reduce risk level of inadequate quality.",
                "Verify specified & contractual/legal/regulatory compliance; inform stakeholders; build confidence; validate fitness for stakeholder use."
              ],
              "keyPoints_vi": [
                "Đánh giá sản phẩm làm việc (yêu cầu, user stories, thiết kế, mã nguồn); gây ra sự cố & tìm khuyết tật.",
                "Đảm bảo mức độ bao phủ yêu cầu; giảm mức độ rủi ro về chất lượng không đạt.",
                "Xác minh tuân thủ đặc tả, hợp đồng/pháp lý/quy định; cung cấp thông tin cho các bên liên quan; xây dựng niềm tin; xác thực sự phù hợp với nhu cầu sử dụng."
              ],
              "traps": [
                "Debugging (fixing defects) is NOT a test objective; proving zero defects is impossible.",
                "Never swap Verification (specified/contractual/legal requirements) with Validation (user/stakeholder needs in operation — istqb-c-1, istqb-d-1)."
              ],
              "traps_vi": [
                "Debugging (sửa lỗi) KHÔNG phải mục tiêu của kiểm thử; không thể chứng minh phần mềm sạch 100% lỗi.",
                "Không tráo đổi Verification (kiểm tra đặc tả/hợp đồng/pháp lý) với Validation (xác thực nhu cầu/kỳ vọng người dùng — istqb-c-1, istqb-d-1)."
              ],
              "qaExamples": [
                {
                  "id": "ctfl4-s3-1",
                  "en": "Early Test Basis Verification: Checking requirements while designing tests early in the SDLC achieves the objective of 'evaluating work products'.",
                  "vi": "Đánh giá sản phẩm làm việc sớm: Kiểm tra tài liệu yêu cầu (test basis) lúc thiết kế test đầu vòng đời đạt mục tiêu 'đánh giá sản phẩm làm việc'."
                },
                {
                  "id": "istqb-a-1",
                  "en": "Risk Reduction & Confidence: Finding defects reduces the risk of inadequate quality, while passing dynamic tests builds stakeholder confidence.",
                  "vi": "Giảm rủi ro & Tạo niềm tin: Tìm lỗi giúp giảm rủi ro chất lượng kém; các bài test chạy PASS giúp củng cố niềm tin chất lượng."
                }
              ],
              "examples": [
                "istqb-a-1",
                "istqb-c-1",
                "istqb-d-1",
                "ctfl4-s3-1"
              ],
              "children": [
                {
                  "id": "ch1-1.1.1-leaf",
                  "code": "Objectives",
                  "loCode": "FL-1.1.1",
                  "title": "Find defects, reduce risk, verify specs, validate needs, build confidence, inform decisions",
                  "title_vi": "Tìm lỗi, giảm rủi ro, xác minh đặc tả, xác thực nhu cầu, tạo niềm tin, hỗ trợ ra quyết định",
                  "keyPoints": [
                    "Different test levels and contexts emphasize different combinations of these 9 objectives."
                  ],
                  "keyPoints_vi": [
                    "Mỗi cấp độ kiểm thử và ngữ cảnh dự án sẽ nhấn mạnh các mục tiêu khác nhau trong 9 mục tiêu trên."
                  ]
                }
              ]
            },
            {
              "id": "ch1-1.1.2",
              "code": "FL-1.1.2",
              "loCode": "FL-1.1.2",
              "title": "Testing vs. Debugging (6 Qs)",
              "title_vi": "Phân biệt Kiểm thử và Gỡ lỗi (6 câu)",
              "keyPoints": [
                "Separate activities: Dynamic testing triggers failures; static testing finds defects directly.",
                "Dynamic failure debugging: (1) Reproduce failure -> (2) Diagnose (locate defect) -> (3) Fix defect.",
                "Static defect debugging: Only concerned with removing the defect (no reproduction or diagnosis needed).",
                "Confirmation testing (preferably by same tester) checks the fix; regression testing checks for side effects."
              ],
              "keyPoints_vi": [
                "Là hai hoạt động tách biệt: Kiểm thử động kích hoạt sự cố (failures); kiểm thử tĩnh tìm trực tiếp khuyết tật (defects).",
                "Gỡ lỗi sự cố kiểm thử động: (1) Tái hiện sự cố -> (2) Chẩn đoán tìm nguyên nhân/khuyết tật -> (3) Sửa khuyết tật.",
                "Gỡ lỗi khuyết tật từ kiểm thử tĩnh: Chỉ cần loại bỏ khuyết tật (không cần tái hiện hay chẩn đoán).",
                "Kiểm thử xác nhận (ưu tiên người test cũ) kiểm tra bản sửa; kiểm thử hồi quy kiểm tra tác dụng phụ."
              ],
              "traps": [
                "Debugging is a development activity (removing defects), NOT part of testing; static testing cannot cause failures.",
                "Debugging removes DEFECTS (never 'fixes failures'); analyzing/fixing failure causes is Debugging, NOT Defect Management (istqb-a-a1)."
              ],
              "traps_vi": [
                "Debugging là hoạt động phát triển (loại bỏ lỗi), KHÔNG thuộc kiểm thử; kiểm thử tĩnh không thể gây ra failure.",
                "Debugging loại bỏ DEFECT (không nói 'sửa failure'); phân tích & sửa nguyên nhân sự cố là Debugging chứ KHÔNG phải Defect Management (istqb-a-a1)."
              ],
              "examples": [
                "ctfl4-s4-3",
                "de06-bs1",
                "istqb-c-2",
                "istqb-a-a1",
                "de01-5"
              ],
              "children": [
                {
                  "id": "ch1-1.1.2-leaf",
                  "code": "Distinction",
                  "loCode": "FL-1.1.2",
                  "title": "Testing triggers failures/finds defects; Debugging reproduces, diagnoses & fixes (static needs no diagnosis)",
                  "title_vi": "Testing kích hoạt failure/tìm defect; Debugging tái hiện, chẩn đoán & sửa (static không cần chẩn đoán)",
                  "keyPoints": [
                    "After fixing, confirmation testing verifies the defect is resolved."
                  ],
                  "keyPoints_vi": [
                    "Sau khi sửa xong, confirmation testing xác nhận lỗi đã được khắc phục."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "ctfl4-s4-3",
                  "en": "Unit Testing vs. Debugging: A developer running unit tests is performing testing; analyzing the failure cause and fixing code is debugging.",
                  "vi": "Unit Test vs. Debugging: Developer chạy unit test vẫn là đang kiểm thử; khi phân tích nguyên nhân sự cố và sửa mã nguồn mới là debugging."
                },
                {
                  "id": "istqb-c-2",
                  "en": "Direct vs. Indirect Identification: Static testing identifies defects directly; dynamic testing triggers failures so debugging can locate and remove defects.",
                  "vi": "Nhận diện trực tiếp vs. gián tiếp: Kiểm thử tĩnh tìm defect trực tiếp; kiểm thử động kích hoạt failure để debugging định vị và xóa bỏ defect."
                }
              ]
            }
          ]
        },
        {
          "id": "ch1-1.2",
          "code": "1.2 (19 Qs)",
          "title": "Why is Testing Necessary?",
          "title_vi": "1.2. Tại sao Kiểm thử lại cần thiết?",
          "subtitle": "Success · QA · Root Cause Chain",
          "subtitle_vi": "Đóng góp · QA vs QC · Chuỗi nguyên nhân",
          "keyPoints": [
            "Provides cost-effective defect detection, supports management release decisions, gives indirect user representation, and ensures legal/regulatory compliance."
          ],
          "keyPoints_vi": [
            "Phát hiện lỗi tiết kiệm chi phí, hỗ trợ quyết định phát hành, đại diện gián tiếp cho người dùng và đáp ứng yêu cầu pháp lý/hợp đồng."
          ],
          "children": [
            {
              "id": "ch1-1.2.1",
              "code": "FL-1.2.1",
              "loCode": "FL-1.2.1",
              "title": "Testing Contributions to Success (3 Qs)",
              "title_vi": "Đóng góp của Kiểm thử vào thành công (3 câu)",
              "keyPoints": [
                "Cost-effective defect detection; objective quality evaluation for release decisions.",
                "Indirect representation of end users without full-time user unavailability costs; compliance verification."
              ],
              "keyPoints_vi": [
                "Phát hiện khuyết tật hiệu quả chi phí; đánh giá chất lượng trực tiếp phục vụ quyết định release.",
                "Đại diện gián tiếp cho người dùng cuối khi không thể huy động họ toàn thời gian; kiểm tra tuân thủ quy định."
              ],
              "examples": [
                "istqb-a-2",
                "istqb-b-1",
                "de03-22"
              ],
              "children": [
                {
                  "id": "ch1-1.2.1-leaf",
                  "code": "Value",
                  "loCode": "FL-1.2.1",
                  "title": "Cost-effective defect detection, release decisions, indirect user representation, legal compliance",
                  "title_vi": "Phát hiện lỗi tiết kiệm chi phí, quyết định phát hành, đại diện người dùng, tuân thủ pháp lý",
                  "keyPoints": [
                    "Testing evaluates quality across SDLC phases."
                  ],
                  "keyPoints_vi": [
                    "Kiểm thử đánh giá chất lượng qua từng pha của SDLC."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "de03-22",
                  "en": "Design-Phase Contribution: Testers reviewing a proposed database design and spotting search bottlenecks early reduce the risk of fundamental design defects.",
                  "vi": "Đóng góp ở pha Thiết kế: Tester góp ý sớm cấu trúc CSDL bị nghẽn truy vấn giúp giảm rủi ro khuyết tật thiết kế nền tảng."
                },
                {
                  "id": "istqb-b-1",
                  "en": "Preventing Downstream Rework: Reviewing requirements increases spec quality so fewer changes are needed in derived design and code.",
                  "vi": "Ngăn sửa đổi dây chuyền: Review đặc tả yêu cầu giúp giảm số lần phải sửa đổi ở các sản phẩm phái sinh (thiết kế, mã nguồn)."
                }
              ]
            },
            {
              "id": "ch1-1.2.2",
              "code": "FL-1.2.2",
              "loCode": "FL-1.2.2",
              "title": "Testing vs. Quality Assurance (8 Qs)",
              "title_vi": "Kiểm thử (QC) và Đảm bảo chất lượng QA (8 câu)",
              "keyPoints": [
                "Testing = Product-oriented, corrective Quality Control (QC) approach focusing on finding/fixing defects in products.",
                "QA = Process-oriented, preventive approach implementing & improving dev/test processes (good process -> good product); everyone's responsibility.",
                "Test results feed back into QA to evaluate how well processes work.",
                "Glossary Definition of Quality (de03-29): Degree to which a component/system satisfies stated and implied needs of stakeholders."
              ],
              "keyPoints_vi": [
                "Testing = Hướng sản phẩm, mang tính khắc phục thuộc Kiểm soát chất lượng (QC), tập trung đạt chất lượng sản phẩm.",
                "QA = Hướng quy trình, mang tính phòng ngừa nhằm xây dựng & cải tiến quy trình dev/test (quy trình tốt -> sản phẩm tốt); trách nhiệm của mọi người.",
                "Kết quả kiểm thử phản hồi ngược lại cho QA để đánh giá hiệu quả quy trình.",
                "Định nghĩa Chất lượng (de03-29): Mức độ thành phần/hệ thống thỏa mãn các nhu cầu đã nêu rõ (stated) và ngầm định (implied) của các bên liên quan."
              ],
              "traps": [
                "Testing is NOT QA! Testing is a form of Quality Control (alongside formal methods, simulation, prototyping).",
                "Static reviews of design/requirements are STILL Quality Control (QC), NOT QA, because they examine a work product for defects (de09-bs8)."
              ],
              "traps_vi": [
                "Testing KHÔNG phải là QA! Testing là một dạng Quality Control (bên cạnh formal methods, mô phỏng, prototyping).",
                "Review tài liệu yêu cầu/thiết kế VẪN thuộc QC (kiểm tra sản phẩm tìm lỗi) chứ KHÔNG phải QA (de09-bs8)."
              ],
              "examples": [
                "istqb-b-2",
                "de06-bs2",
                "de09-bs8",
                "de03-29",
                "ctfl4-s4-1"
              ],
              "children": [
                {
                  "id": "ch1-1.2.2-leaf",
                  "code": "QC vs QA",
                  "loCode": "FL-1.2.2",
                  "title": "Testing (QC) = product-oriented, corrective; QA = process-oriented, preventive (everyone owns)",
                  "title_vi": "Testing (QC) = hướng sản phẩm, khắc phục; QA = hướng quy trình, phòng ngừa (mọi người cùng chịu trách nhiệm)",
                  "keyPoints": [
                    "QA improves processes; testing assesses the product."
                  ],
                  "keyPoints_vi": [
                    "QA cải tiến quy trình; testing đánh giá chất lượng sản phẩm."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "de09-bs8",
                  "en": "QA vs. QC Classification: Auditing dev processes is QA (process/preventive); running system tests AND reviewing design docs are both QC (product/corrective).",
                  "vi": "Phân loại QA vs. QC: Audit quy trình phát triển là QA; chạy system test VÀ review tài liệu thiết kế đều thuộc QC (hướng sản phẩm)."
                },
                {
                  "id": "de03-29",
                  "en": "Quality Definition: Satisfying both stated and implied needs of various stakeholders.",
                  "vi": "Định nghĩa Quality: Thỏa mãn cả nhu cầu phát biểu tường minh lẫn nhu cầu ngầm định của stakeholders."
                }
              ]
            },
            {
              "id": "ch1-1.2.3",
              "code": "FL-1.2.3",
              "loCode": "FL-1.2.3",
              "title": "Root Cause -> Error -> Defect -> Failure (11 Qs)",
              "title_vi": "Chuỗi Root Cause -> Error -> Defect -> Failure (11 câu)",
              "keyPoints": [
                "Error (mistake): Human action producing an incorrect result (due to time pressure, fatigue, complexity, lack of training).",
                "Defect (fault/bug): Flaw in work product (code, docs, build files). Some defects always fail, some under specific conditions, some never.",
                "Failure: Event where component/system deviates from expected delivery/service (can also be triggered by environmental factors like radiation).",
                "Root cause: Fundamental reason behind errors; analyzed via Root Cause Analysis (RCA) to prevent future similar defects."
              ],
              "keyPoints_vi": [
                "Error (sai sót con người): Hành động của con người tạo ra kết quả sai (do áp lực thời gian, mệt mỏi, phức tạp, thiếu đào tạo).",
                "Defect (khuyết tật/bug): Lỗi nằm trong sản phẩm làm việc (mã, tài liệu, file build). Có defect luôn fail, có defect chỉ fail theo điều kiện, có defect không bao giờ fail.",
                "Failure (sự cố): Hệ thống vận hành sai khác so với kỳ vọng (cũng có thể do môi trường như bức xạ, từ trường).",
                "Root cause (nguyên nhân gốc): Lý do cốt lõi gây ra error; được phân tích (RCA) để phòng ngừa lỗi tương tự."
              ],
              "traps": [
                "Not every defect causes a failure; environmental conditions (radiation, EM fields) can cause failures without human error.",
                "Poor testing NEVER introduces defects into software (it only misses existing defects — de04-7); regulatory fines are CONSEQUENCES of failures, not failures themselves (istqb-d-2)."
              ],
              "traps_vi": [
                "Không phải defect nào cũng gây failure; yếu tố môi trường (bức xạ, điện từ) có thể gây failure mà không do error con người.",
                "Kiểm thử kém KHÔNG tạo ra defect trong phần mềm (chỉ làm sót lỗi — de04-7); tiền phạt pháp lý là HỆ QUẢ của failure chứ không phải bản thân failure (istqb-d-2)."
              ],
              "examples": [
                "ctfl4-s3-3",
                "istqb-a-a3",
                "istqb-d-2",
                "de03-33",
                "de04-16"
              ],
              "children": [
                {
                  "id": "ch1-1.2.3-leaf",
                  "code": "Causal Chain",
                  "loCode": "FL-1.2.3",
                  "title": "Root cause -> Human Error -> Defect (in artifact) -> Failure (when executed or via environment)",
                  "title_vi": "Nguyên nhân gốc -> Sai sót con người -> Khuyết tật (trong tài liệu/code) -> Sự cố (khi chạy hoặc do môi trường)",
                  "keyPoints": [
                    "RCA reduces future occurrences of similar defects."
                  ],
                  "keyPoints_vi": [
                    "Phân tích nguyên nhân gốc giúp giảm lặp lại khuyết tật tương tự."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "de03-33",
                  "en": "4-Link Causal Chain: Phone distraction (Root cause) -> programmer mental slip (Error) -> wrong boundary code (Defect) -> invalid input accepted at runtime (Failure).",
                  "vi": "Chuỗi 4 mắt xích chuẩn: Chuông điện thoại gây xao nhãng (Root cause) -> dev nhầm lẫn (Error) -> code sai điều kiện biên (Defect) -> nhận input sai khi chạy (Failure)."
                },
                {
                  "id": "istqb-d-2",
                  "en": "Artifact Defect vs. Runtime Failure vs. Fine: Poor UI spec = design defect; runtime bonus miscalculation = failure (even if unnoticed); regulatory fine = consequence.",
                  "vi": "Phân biệt Defect, Failure & Tiền phạt: Thiết kế thiếu trợ năng = defect; tính sai thưởng khi chạy = failure (dù chưa ai thấy); bị phạt tiền = hệ quả."
                }
              ]
            }
          ]
        },
        {
          "id": "ch1-1.3",
          "code": "1.3 (8 Qs)",
          "title": "Seven Testing Principles",
          "title_vi": "1.3. Bảy nguyên lý Kiểm thử",
          "subtitle": "FL-1.3.1",
          "subtitle_vi": "7 nguyên lý nền tảng",
          "keyPoints": [
            "Fundamental rules proven over decades of testing practice."
          ],
          "keyPoints_vi": [
            "7 quy tắc cốt lõi được đúc kết qua hàng thập kỷ thực hành kiểm thử."
          ],
          "children": [
            {
              "id": "ch1-1.3.1",
              "code": "FL-1.3.1",
              "loCode": "FL-1.3.1",
              "title": "7 Principles (6 Qs + NO_LO)",
              "title_vi": "7 Nguyên lý kiểm thử (6 câu + NO_LO)",
              "keyPoints": [
                "1. Testing shows presence, NOT absence of defects (cannot prove 100% defect-free).",
                "2. Exhaustive testing is impossible (except trivial cases) -> use test techniques, prioritization & risk-based testing.",
                "3. Early testing saves time & money (start static & dynamic early).",
                "4. Defects cluster together (Pareto principle: few modules contain most defects).",
                "5. Tests wear out (repeating same tests stops finding new defects -> vary tests/data; exception: automated regression).",
                "6. Testing is context dependent (no single universal test approach).",
                "7. Absence-of-defects fallacy (fixing all bugs ≠ useful system if user/business needs are unmet -> validation matters)."
              ],
              "keyPoints_vi": [
                "1. Kiểm thử chỉ chứng minh có lỗi, KHÔNG chứng minh hết lỗi (không thể chứng minh đúng tuyệt đối 100%).",
                "2. Kiểm thử vét cạn là bất khả thi (trừ trường hợp cực đơn giản) -> dùng kỹ thuật test, ưu tiên & kiểm thử theo rủi ro.",
                "3. Kiểm thử sớm tiết kiệm thời gian & tiền bạc (làm sớm cả static và dynamic).",
                "4. Lỗi thường tụ thành cụm (nguyên lý Pareto: số ít module chứa đa số lỗi).",
                "5. Hiệu ứng nhờn test / Tests wear out (chạy lặp lại test cũ khó tìm lỗi mới -> phải sửa/viết test mới; ngoại lệ: hồi quy tự động).",
                "6. Kiểm thử phụ thuộc ngữ cảnh (không có một cách test chung cho mọi dự án).",
                "7. Ngộ nhận vắng bóng lỗi / Absence-of-defects fallacy (sửa hết lỗi nhưng sai nhu cầu người dùng vẫn thất bại -> cần Validation)."
              ],
              "traps": [
                "CTFL v4.0 renamed 'Pesticide paradox' to 'Tests wear out' (de04-bs1) and 'Absence-of-errors' to 'Absence-of-defects fallacy' (de05-1).",
                "Automated regression testing IS a valid exception where repeating identical tests stays effective."
              ],
              "traps_vi": [
                "CTFL v4.0 đổi tên 'Pesticide paradox' thành 'Tests wear out' (de04-bs1) và 'Absence-of-errors' thành 'Absence-of-defects fallacy' (de05-1).",
                "Automated regression testing là ngoại lệ hợp lệ mà việc chạy lặp lại test y hệt vẫn rất hiệu quả."
              ],
              "examples": [
                "istqb-a-3",
                "istqb-b-3",
                "istqb-c-3",
                "istqb-d-3",
                "de04-bs1",
                "de05-1",
                "de08-11"
              ],
              "children": [
                {
                  "id": "ch1-1.3.1-a",
                  "code": "Principles 1–4",
                  "loCode": "FL-1.3.1",
                  "title": "Presence not absence | Exhaustive impossible | Early testing saves time/money | Defects cluster (Pareto)",
                  "title_vi": "Chỉ ra có lỗi (không hết lỗi) | Vét cạn bất khả thi | Test sớm tiết kiệm | Lỗi tụ cụm (Pareto)",
                  "keyPoints": [
                    "Use risk-based testing and test techniques instead of exhaustive inputs."
                  ],
                  "keyPoints_vi": [
                    "Thay kiểm thử vét cạn bằng kỹ thuật thiết kế test và kiểm thử dựa trên rủi ro."
                  ]
                },
                {
                  "id": "ch1-1.3.1-b",
                  "code": "Principles 5–7",
                  "loCode": "FL-1.3.1",
                  "title": "Tests wear out (regression exception) | Context dependent | Absence-of-defects fallacy (need validation)",
                  "title_vi": "Test bị mòn (trừ hồi quy tự động) | Tùy ngữ cảnh | Sai lầm tưởng hết lỗi là đạt (cần validation)",
                  "keyPoints": [
                    "Verification without validation leads to unusable software even with 0 bugs."
                  ],
                  "keyPoints_vi": [
                    "Chỉ verify đúng đặc tả mà thiếu validation nhu cầu người dùng vẫn thất bại dù 0 bug."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "de08-11",
                  "en": "Configuration Explosion (Principle 2): 5 OSs × 3 DBs × 3 app servers = 45 combinations; exhaustive testing quickly becomes infeasible, requiring EP/BVA & risk prioritization.",
                  "vi": "Bùng nổ tổ hợp (Nguyên lý 2): 5 HĐH × 3 CSDL × 3 App Server = 45 cấu hình; vét cạn là bất khả thi nên phải dùng EP/BVA và ưu tiên theo rủi ro."
                },
                {
                  "id": "istqb-c-3",
                  "en": "Addressing Principle 7 (Absence-of-Defects Fallacy): Supporting end users during acceptance testing validates real business usefulness beyond zero code bugs.",
                  "vi": "Khắc phục Nguyên lý 7 (Ngộ nhận vắng bóng lỗi): Hỗ trợ end user làm acceptance testing để xác thực hệ thống thực sự hữu ích với nghiệp vụ."
                }
              ]
            }
          ]
        },
        {
          "id": "ch1-1.4",
          "code": "1.4 (39 Qs)",
          "title": "Test Activities, Testware & Roles",
          "title_vi": "1.4. Hoạt động, Testware, Truy vết & Vai trò",
          "subtitle": "ISO 29119-2 Process · Context · Traceability",
          "subtitle_vi": "Quy trình 7 bước · Ngữ cảnh · Truy vết",
          "keyPoints": [
            "7 test activity groups, 8 context factors, mapped testware, bidirectional traceability, and 2 principal roles."
          ],
          "keyPoints_vi": [
            "7 nhóm hoạt động kiểm thử, 8 yếu tố ngữ cảnh, sản phẩm testware từng bước, truy vết hai chiều và 2 vai trò chính."
          ],
          "children": [
            {
              "id": "ch1-1.4.1",
              "code": "FL-1.4.1",
              "loCode": "FL-1.4.1",
              "title": "Test Activities & Tasks (8 Qs)",
              "title_vi": "Các hoạt động & nhiệm vụ kiểm thử (8 câu)",
              "keyPoints": [
                "Planning: define objectives & select approach within context.",
                "Monitoring & Control: compare actual vs plan; take corrective actions.",
                "Analysis ('What to test?'): analyze test basis, define/prioritize test conditions, assess testability & coverage criteria.",
                "Design ('How to test?'): elaborate conditions into test cases & charters, coverage items, test data & environment requirements.",
                "Implementation: create test suites/procedures, manual/automated scripts, test data, execution schedule, verify env.",
                "Execution: run tests, compare actual vs expected, log results, analyze anomalies & report defects.",
                "Completion: handle unresolved defects (CRs/backlog), archive testware, shut down env, lessons learned, completion report.",
                "Test Condition definition (de01-16): A testable aspect of a component/system identified as a basis for testing. Test techniques (EP, BVA) are used in BOTH Analysis AND Design (istqb-c-4); Test Control occurs during ALL activities (ctfl4-s3-5)."
              ],
              "keyPoints_vi": [
                "Planning (Lập kế hoạch): xác định mục tiêu & cách tiếp cận phù hợp ngữ cảnh.",
                "Monitoring & Control (Giám sát & Kiểm soát): so tiến độ thực tế với kế hoạch; đưa hành động điều chỉnh.",
                "Analysis ('Kiểm thử cái gì?'): phân tích test basis, định nghĩa/ưu tiên test conditions, đánh giá tính khả kiểm & tiêu chí phủ.",
                "Design ('Kiểm thử như thế nào?'): cụ thể hóa thành test cases & charters, coverage items, yêu cầu test data & môi trường.",
                "Implementation (Hiện thực hóa): tạo suites/procedures, scripts thủ công/tự động, dữ liệu test, lịch chạy, kiểm tra môi trường.",
                "Execution (Thực thi): chạy test, so thực tế với kỳ vọng, ghi log, phân tích bất thường & báo lỗi.",
                "Completion (Kết thúc): xử lý bug tồn đọng (CR/backlog), lưu trữ testware, đóng môi trường, bài học kinh nghiệm, báo cáo kết thúc.",
                "Định nghĩa Test Condition (de01-16): Khía cạnh có thể kiểm thử được của hệ thống làm cơ sở kiểm thử. Kỹ thuật EP/BVA dùng ở CẢ Analysis LẪN Design (istqb-c-4); Test Control diễn ra xuyên suốt MỌI hoạt động (ctfl4-s3-5)."
              ],
              "traps": [
                "Test conditions = Analysis ('What to test'); Test cases & charters = Design ('How to test'); Test scripts & suites = Implementation."
              ],
              "traps_vi": [
                "Test conditions = Analysis ('What to test'); Test cases & charters = Design ('How to test'); Test scripts & suites = Implementation."
              ],
              "examples": [
                "istqb-a-4",
                "istqb-c-4",
                "ctfl4-s3-5",
                "ctfl4-s3-6",
                "de01-16"
              ],
              "children": [
                {
                  "id": "ch1-1.4.1-leaf",
                  "code": "7 Activities",
                  "loCode": "FL-1.4.1",
                  "title": "Plan -> Monitor/Control -> Analyze (What) -> Design (How) -> Implement (Scripts/Suites) -> Execute -> Complete",
                  "title_vi": "Kế hoạch -> Giám sát -> Phân tích (What) -> Thiết kế (How) -> Hiện thực (Scripts/Suites) -> Thực thi -> Kết thúc",
                  "keyPoints": [
                    "Activities are often iterative and concurrent rather than strictly waterfall."
                  ],
                  "keyPoints_vi": [
                    "Các hoạt động thường lặp lại và song song chứ không tách cứng theo tuần tự."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-a-4",
                  "en": "Activity Mapping: Estimating 8 person-days = Planning; deciding to test split payments = Analysis (condition); BVA for min payment = Design; logging card bug = Execution.",
                  "vi": "Ánh xạ hoạt động: Ước lượng 8 ngày công = Planning; xác định cần test chia tiền = Analysis; dùng BVA tìm biên thanh toán = Design; báo bug thẻ = Execution."
                },
                {
                  "id": "istqb-c-4",
                  "en": "Where EP & BVA Apply: Used in Test Analysis (identifying test conditions) AND Test Design (deriving coverage items & test cases).",
                  "vi": "Phạm vi dùng EP & BVA: Áp dụng trong cả Test Analysis (xác định test conditions) và Test Design (tạo coverage items & test cases)."
                }
              ]
            },
            {
              "id": "ch1-1.4.2",
              "code": "FL-1.4.2",
              "loCode": "FL-1.4.2",
              "title": "Test Process in Context (12 Qs)",
              "title_vi": "Quy trình kiểm thử theo Ngữ cảnh (12 câu)",
              "keyPoints": [
                "8 contextual factors: Stakeholders, Team members, Business domain, Technical factors, Project constraints (time/budget/scope/resources), Organizational factors, SDLC, Tools."
              ],
              "keyPoints_vi": [
                "8 yếu tố ngữ cảnh: Các bên liên quan, Thành viên nhóm, Lĩnh vực nghiệp vụ, Yếu tố kỹ thuật, Ràng buộc dự án (thời gian/ngân sách/phạm vi/nguồn lực), Tổ chức, SDLC, Công cụ."
              ],
              "traps": [
                "Time/budget pressure favors exploratory & checklist testing over heavy upfront scripted docs; safety-critical favors formal rigor."
              ],
              "traps_vi": [
                "Áp lực thời gian/ngân sách ưu tiên kiểm thử thăm dò (exploratory) & checklist thay vì viết đặc tả kịch bản chi tiết tốn giờ; hệ thống an toàn cao đòi hỏi quy trình chặt chẽ."
              ],
              "examples": [
                "istqb-a-5",
                "istqb-b-5",
                "ctfl4-s3-7",
                "de09-12"
              ],
              "children": [
                {
                  "id": "ch1-1.4.2-leaf",
                  "code": "8 Context Factors",
                  "loCode": "FL-1.4.2",
                  "title": "Stakeholders, Team skills, Domain/Risk, Tech, Constraints (time/budget), Org policies, SDLC, Tools",
                  "title_vi": "Stakeholders, Kỹ năng nhóm, Nghiệp vụ/Rủi ro, Công nghệ, Ràng buộc (thời gian/tiền), Chính sách, SDLC, Tools",
                  "keyPoints": [
                    "Every test process must adapt to these constraints."
                  ],
                  "keyPoints_vi": [
                    "Mọi quy trình kiểm thử đều phải điều chỉnh linh hoạt theo các ràng buộc này."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "ctfl4-s3-7",
                  "en": "Adapting to Time & Budget Pressure: Use lightweight exploratory and checklist-based testing instead of heavy upfront scripted test cases.",
                  "vi": "Thích ứng áp lực thời gian & ngân sách: Chuyển sang exploratory và checklist-based testing để giảm thời gian viết kịch bản chi tiết ban đầu."
                },
                {
                  "id": "de09-12",
                  "en": "Domain Risk Shift: Moving from library software to hospital pharmacy software requires updating test policies due to higher safety/regulatory risk.",
                  "vi": "Đổi lĩnh vực nghiệp vụ: Chuyển từ phần mềm thư viện sang kho dược bệnh viện buộc phải cập nhật chính sách kiểm thử do rủi ro an toàn cao hơn."
                }
              ]
            },
            {
              "id": "ch1-1.4.3",
              "code": "FL-1.4.3",
              "loCode": "FL-1.4.3",
              "title": "Testware Mapping (9 Qs)",
              "title_vi": "Phân biệt Testware theo hoạt động (9 câu)",
              "keyPoints": [
                "Planning -> test plan, schedule, risk register, entry/exit criteria.",
                "Monitoring & Control -> progress reports, control directives, risk info.",
                "Analysis -> prioritized test conditions, test basis defect reports.",
                "Design -> test cases, test charters, coverage items, data/env requirements.",
                "Implementation -> test procedures, scripts, suites, test data, execution schedule, stubs/drivers/simulators.",
                "Execution -> test logs, defect reports. Completion -> completion report, action items, lessons learned, CRs."
              ],
              "keyPoints_vi": [
                "Planning -> kế hoạch test, lịch trình, risk register, tiêu chí vào/ra.",
                "Monitoring & Control -> báo cáo tiến độ, chỉ thị điều chỉnh, thông tin rủi ro.",
                "Analysis -> test conditions (ưu tiên), báo cáo lỗi trong test basis.",
                "Design -> test cases, test charters, coverage items, yêu cầu dữ liệu & môi trường.",
                "Implementation -> thủ tục test, scripts, suites, dữ liệu test thực tế, lịch chạy, stubs/drivers/simulators.",
                "Execution -> test logs, defect reports. Completion -> báo cáo kết thúc, mục cải tiến, bài học kinh nghiệm, CRs."
              ],
              "traps": [
                "Test charters & data requirements belong to DESIGN; test data, scripts & suites belong to IMPLEMENTATION.",
                "Do NOT confuse Test Case (preconditions, inputs, actions, expected results, postconditions — de02-1) with Test Oracle (source used to determine expected results)!"
              ],
              "traps_vi": [
                "Test charters & yêu cầu dữ liệu thuộc DESIGN; dữ liệu test thực tế, scripts & suites thuộc IMPLEMENTATION.",
                "KHÔNG nhầm Test Case (tiền điều kiện, đầu vào, hành động, kết quả kỳ vọng, hậu điều kiện — de02-1) với Test Oracle (nguồn xác định kết quả kỳ vọng)!"
              ],
              "examples": [
                "istqb-a-a4",
                "istqb-c-5",
                "istqb-d-5",
                "ctfl4-s4-7",
                "de02-1"
              ],
              "children": [
                {
                  "id": "ch1-1.4.3-leaf",
                  "code": "Artifacts",
                  "loCode": "FL-1.4.3",
                  "title": "Analysis=Conditions | Design=Cases/Charters/DataReqs | Impl=Scripts/Suites/TestData | Exec=Logs/Defects",
                  "title_vi": "Phân tích=Conditions | Thiết kế=Cases/Charters/Yêu cầu data | Hiện thực=Scripts/Suites/Data | Thực thi=Logs/Defects",
                  "keyPoints": [
                    "Know exact activity-to-testware mapping."
                  ],
                  "keyPoints_vi": [
                    "Cần nhớ chính xác testware nào được sinh ra ở hoạt động nào."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-a-a4",
                  "en": "Test Charter Artifact: 'Session time: 1h | Explore: Registration page | With: Incorrect inputs | To discover: Defects' is a Test Charter created in Test Design.",
                  "vi": "Nhận diện Test Charter: Tài liệu 'Explore / With / To discover' cho phiên 1 giờ là Test Charter — đầu ra của Test Design."
                },
                {
                  "id": "istqb-d-5",
                  "en": "Requirements vs. Concrete Assets: Env element lists & test cases = Design; actual DB test data & ordered test procedures = Implementation.",
                  "vi": "Yêu cầu vs. Tài sản thực thi: Danh sách phần tử môi trường cần có & test cases = Design; dữ liệu test trong CSDL & test procedures = Implementation."
                }
              ]
            },
            {
              "id": "ch1-1.4.4",
              "code": "FL-1.4.4 & 1.4.5",
              "loCode": "FL-1.4.4",
              "title": "Traceability (5 Qs) & Roles (5 Qs)",
              "title_vi": "Truy vết (5 câu) & Vai trò kiểm thử (5 câu)",
              "keyPoints": [
                "Traceability links test basis <-> testware <-> test results <-> defects: enables coverage evaluation (KPIs), impact analysis, audits, IT governance, clearer reporting.",
                "2 Principal Roles: Test Management (planning, monitoring, control, completion) and Testing (analysis, design, implementation, execution).",
                "Depending on context (e.g., Agile), one person may hold both roles or share management tasks.",
                "Residual Risk Rule (istqb-b-6): Requires tracing ALL identified risks to test results (tracing only mitigated risks to passed tests misses unmitigated residual risks!). In Agile, cross-team org test management is handled by an external Test Manager (istqb-c-6)."
              ],
              "keyPoints_vi": [
                "Truy vết nối test basis <-> testware <-> kết quả test <-> defect: giúp đo độ phủ (KPI), phân tích tác động thay đổi, audit, quản trị IT, báo cáo rõ ràng.",
                "2 Vai trò chính: Test Management (lập kế hoạch, giám sát, kiểm soát, kết thúc) và Testing (phân tích, thiết kế, hiện thực, thực thi).",
                "Tùy ngữ cảnh (như Agile), một người có thể kiêm cả 2 vai trò hoặc cả nhóm cùng chia sẻ việc quản lý.",
                "Quy tắc tính Residual Risk (istqb-b-6): Phải truy vết TOÀN BỘ rủi ro với kết quả test. Trong Agile, quản lý kiểm thử liên nhóm (multi-team) do Test Manager bên ngoài nhóm đảm nhiệm (istqb-c-6)."
              ],
              "examples": [
                "istqb-a-a5",
                "istqb-b-6",
                "istqb-a-6",
                "istqb-c-6",
                "istqb-d-6"
              ],
              "children": [
                {
                  "id": "ch1-1.4.4-leaf",
                  "code": "Value & Roles",
                  "loCode": "FL-1.4.4",
                  "title": "Traceability -> coverage KPIs, impact analysis, audits; Roles = Test Management vs Testing (can overlap)",
                  "title_vi": "Truy vết -> đo KPI độ phủ, phân tích tác động, audit; Vai trò = Quản lý test vs Thực hành test (có thể kiêm)",
                  "keyPoints": [
                    "Traceability supports release decisions and change impact assessment."
                  ],
                  "keyPoints_vi": [
                    "Truy vết hỗ trợ ra quyết định phát hành và đánh giá tác động thay đổi."
                  ]
                }
              ],
              "traps": [
                "Traceability is NEVER used to measure individual tester skill levels from failed test counts (istqb-b-6)."
              ],
              "traps_vi": [
                "Truy vết KHÔNG BAO GIỜ dùng để chấm trình độ cá nhân tester dựa trên số test fail (istqb-b-6)."
              ],
              "qaExamples": [
                {
                  "id": "istqb-b-6",
                  "en": "Traceability for Business Progress: Tracing user requirements to test results directly measures project progress against business goals.",
                  "vi": "Đo tiến độ theo mục tiêu kinh doanh: Truy vết giữa yêu cầu người dùng và kết quả test cho biết yêu cầu nào đã được kiểm chứng."
                },
                {
                  "id": "istqb-a-6",
                  "en": "Role Task Split: Analyzing test basis, assessing testability, and configuring environments = Testing role; Test Plan & Completion Report = Test Management role.",
                  "vi": "Phân vai chuẩn: Phân tích test basis, đánh giá testability, cấu hình môi trường = Testing role; viết Test Plan & Completion Report = Test Management role."
                }
              ]
            }
          ]
        },
        {
          "id": "ch1-1.5",
          "code": "1.5 (26 Qs)",
          "title": "Essential Skills & Good Practices",
          "title_vi": "1.5. Kỹ năng thiết yếu & Thực hành tốt",
          "subtitle": "Skills · Whole Team · Independence",
          "subtitle_vi": "Kỹ năng · Toàn nhóm · Độc lập kiểm thử",
          "keyPoints": [
            "Generic testing skills, Whole Team Approach, and Degrees of Independence."
          ],
          "keyPoints_vi": [
            "Kỹ năng kiểm thử tổng quát, Cách tiếp cận Toàn nhóm (Whole Team) và các Mức độ Độc lập kiểm thử."
          ],
          "children": [
            {
              "id": "ch1-1.5.1",
              "code": "FL-1.5.1",
              "loCode": "FL-1.5.1",
              "title": "Generic Testing Skills (7 Qs)",
              "title_vi": "Kỹ năng chung cần có của Tester (7 câu)",
              "keyPoints": [
                "Testing knowledge (effectiveness), Technical knowledge (efficiency/tools), Domain knowledge (business communication).",
                "Thoroughness, curiosity, attention to details, methodical work, analytical & critical thinking, creativity.",
                "Communication & active listening: deliver defect reports constructively to overcome confirmation bias.",
                "Tester mindset = professional pessimism, curiosity & attention to detail (de03-17); Constructive bug reporting criticizes the WORK PRODUCT objectively, NEVER the author (de04-bs5, de09-bs5)."
              ],
              "keyPoints_vi": [
                "Kiến thức kiểm thử (tăng hiệu quả), Kiến thức kỹ thuật (tăng hiệu suất/tools), Kiến thức nghiệp vụ (giao tiếp với người dùng).",
                "Sự kỹ lưỡng, tò mò, chú ý tiểu tiết, làm việc có phương pháp, tư duy phân tích, phản biện & sáng tạo.",
                "Kỹ năng giao tiếp & lắng nghe tích cực: báo lỗi mang tính xây dựng để vượt qua thiên kiến xác nhận.",
                "Tư duy Tester = sự bi quan nghề nghiệp, tò mò & chú ý tiểu tiết (de03-17); giao tiếp báo lỗi luôn phê bình khách quan SẢN PHẨM LÀM VIỆC, tuyệt đối không công kích người viết (de04-bs5)."
              ],
              "examples": [
                "istqb-a-7",
                "istqb-b-7",
                "ctfl4-s4-8",
                "de04-bs5",
                "de09-bs5"
              ],
              "children": [
                {
                  "id": "ch1-1.5.1-leaf",
                  "code": "Skillset",
                  "loCode": "FL-1.5.1",
                  "title": "Test/Tech/Domain knowledge + Curiosity + Critical thinking + Constructive communication",
                  "title_vi": "Kiến thức Test/Kỹ thuật/Nghiệp vụ + Tò mò + Tư duy phản biện + Giao tiếp xây dựng",
                  "keyPoints": [
                    "Good communication prevents friction when reporting defects."
                  ],
                  "keyPoints_vi": [
                    "Giao tiếp khéo léo tránh xung đột khi thông báo khuyết tật."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "ctfl4-s4-8",
                  "en": "Skill Diagnosis: A junior tester writing only 1 happy-path test and missing negative scenarios lacks creativity.",
                  "vi": "Chẩn đoán kỹ năng thiếu: Tester mới chỉ viết đúng 1 kịch bản luồng dương, bỏ sót kịch bản âm là thiếu tính sáng tạo (creativity)."
                },
                {
                  "id": "istqb-b-7",
                  "en": "Domain Knowledge Application: A former pilot testing helicopter control acceptance criteria leverages domain knowledge.",
                  "vi": "Vận dụng Domain Knowledge: Cựu phi công hiểu sâu acceptance criteria của hệ thống lái trực thăng nhờ kiến thức miền nghiệp vụ."
                }
              ]
            },
            {
              "id": "ch1-1.5.2",
              "code": "FL-1.5.2",
              "loCode": "FL-1.5.2",
              "title": "Whole Team Approach (12 Qs)",
              "title_vi": "Cách tiếp cận Toàn nhóm - Whole Team (12 câu)",
              "keyPoints": [
                "Originated in XP: any team member with needed skills can do any task; everyone shares responsibility for quality.",
                "Testers work closely with business reps (acceptance tests) and developers (test strategy, automation).",
                "Co-located / daily collaboration enhances communication, synergy, and skill sharing."
              ],
              "keyPoints_vi": [
                "Bắt nguồn từ XP: bất kỳ thành viên nào đủ kỹ năng đều có thể làm mọi việc; cả nhóm cùng chịu trách nhiệm chất lượng.",
                "Tester phối hợp chặt với đại diện nghiệp vụ (acceptance tests) và developer (chiến lược test, tự động hóa).",
                "Làm việc chung không gian/hằng ngày giúp tăng giao tiếp, sức mạnh tập thể và chia sẻ kỹ năng."
              ],
              "traps": [
                "Whole team is NOT always suitable for safety-critical systems requiring strict regulatory independence (de02-bs4).",
                "Collective quality ownership does NOT reduce individual accountability (istqb-d-7), nor let unskilled members take any role at any time (istqb-b-8)."
              ],
              "traps_vi": [
                "Whole team KHÔNG phù hợp cho hệ thống safety-critical đòi hỏi tính độc lập kiểm thử nghiêm ngặt (de02-bs4).",
                "Trách nhiệm chung KHÔNG làm giảm trách nhiệm cá nhân (istqb-d-7) và vẫn đòi hỏi có kỹ năng phù hợp khi nhận việc (istqb-b-8)."
              ],
              "examples": [
                "istqb-a-8",
                "istqb-b-8",
                "istqb-c-7",
                "istqb-d-7",
                "ctfl4-s4-2",
                "de02-bs4"
              ],
              "children": [
                {
                  "id": "ch1-1.5.2-leaf",
                  "code": "Whole Team",
                  "loCode": "FL-1.5.2",
                  "title": "Shared quality ownership, dev-tester-PO collaboration, knowledge transfer (less suited if high independence needed)",
                  "title_vi": "Cùng chịu trách nhiệm chất lượng, phối hợp Dev-Tester-PO, chia sẻ kỹ năng (kém hợp khi cần độc lập cao)",
                  "keyPoints": [
                    "Promotes team synergy and flexible task ownership."
                  ],
                  "keyPoints_vi": [
                    "Thúc đẩy hợp tác đồng đội và linh hoạt phân công công việc."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-a-8",
                  "en": "Collaboration Partners: Testers help business representatives create suitable acceptance tests, and work with developers on test strategy & automation.",
                  "vi": "Đối tác phối hợp: Tester cùng đại diện nghiệp vụ tạo acceptance tests, và cùng developer quyết định chiến lược kiểm thử & tự động hóa."
                },
                {
                  "id": "ctfl4-s4-2",
                  "en": "Resolving System Test Bottlenecks: Under Whole Team, developers pitch in to help complete testing rather than accusing testers of slowing delivery.",
                  "vi": "Xóa nút thắt tiến độ: Khi system test quá tải trong nhóm Agile, developer cùng tham gia hỗ trợ kiểm thử theo tinh thần Whole Team."
                }
              ]
            },
            {
              "id": "ch1-1.5.3",
              "code": "FL-1.5.3",
              "loCode": "FL-1.5.3",
              "title": "Independence of Testing (7 Qs)",
              "title_vi": "Tính độc lập trong Kiểm thử (7 câu)",
              "keyPoints": [
                "Levels: None (author) -> Some (peers in team) -> High (external team in org) -> Very high (outside org). Combine multiple levels.",
                "Benefits: Different cognitive biases find different defects; challenges author assumptions; verifies specs objectively.",
                "Drawbacks: Isolation from dev team, communication problems, adversarial attitude, devs lose quality ownership, testers become bottleneck.",
                "Main flaw of developer self-testing is lack of objectivity / shared conceptual misunderstanding (ctfl4-s3-8, de08-3). When hiring is frozen, peer cross-testing boosts independence at zero headcount cost (de09-bs10)."
              ],
              "keyPoints_vi": [
                "Các mức độ: Không (tác giả tự test) -> Có một phần (đồng nghiệp cùng nhóm) -> Cao (nhóm khác trong công ty) -> Rất cao (tổ chức ngoài). Nên kết hợp nhiều mức.",
                "Lợi ích: Thiên kiến nhận thức khác giúp tìm lỗi khác; đặt câu hỏi cho giả định của tác giả; đánh giá khách quan.",
                "Nhược điểm: Cô lập khỏi nhóm dev, khó giao tiếp, thái độ đối đầu, dev mất trách nhiệm chất lượng, tester thành nút thắt cổ chai.",
                "Điểm yếu lớn nhất khi dev tự test là thiếu khách quan / lặp lại cùng giả định sai (ctfl4-s3-8, de08-3). Khi không tuyển thêm người, áp dụng cross-testing chéo giữa các dev giúp tăng tính độc lập (de09-bs10)."
              ],
              "traps": [
                "Independent testers complement — NEVER replace — developers' own component testing."
              ],
              "traps_vi": [
                "Tester độc lập bổ sung chứ KHÔNG BAO GIỜ thay thế việc developer tự kiểm thử component."
              ],
              "examples": [
                "istqb-a-a6",
                "istqb-c-8",
                "istqb-d-8",
                "ctfl4-s3-8",
                "de09-bs10"
              ],
              "children": [
                {
                  "id": "ch1-1.5.3-leaf",
                  "code": "Pros vs Cons",
                  "loCode": "FL-1.5.3",
                  "title": "Pros: different cognitive bias, challenges assumptions; Cons: isolation, bottleneck, devs drop quality responsibility",
                  "title_vi": "Ưu: góc nhìn nhận thức khác, phản biện giả định; Nhược: cô lập, nút cổ chai, dev ỷ lại chất lượng",
                  "keyPoints": [
                    "Most projects combine author tests with peer/independent testing."
                  ],
                  "keyPoints_vi": [
                    "Đa số dự án kết hợp developer tự test với peer/independent testing."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-a-a6",
                  "en": "Challenging Hidden Assumptions: Independent testers bring different backgrounds and cognitive biases to question developer assumptions on ambiguous specs.",
                  "vi": "Phản biện giả định ngầm: Tester độc lập có nền tảng và thiên kiến nhận thức khác giúp đặt câu hỏi kiểm chứng các giả định của developer."
                },
                {
                  "id": "de09-bs10",
                  "en": "Increasing Independence Without Hiring: Peer cross-testing (each feature tested by a different developer than its author) upgrades independence from Level 0 to Level 1.",
                  "vi": "Tăng độc lập khi đóng băng tuyển dụng: Cho các developer kiểm thử chéo tính năng của nhau kết hợp peer review."
                }
              ]
            }
          ]
        }
      ]
    }
  },
  {
    "chapter": "Chapter 2",
    "shortLabel": "Ch.2 SDLC & Levels (91 Qs)",
    "shortLabel_vi": "Ch.2 SDLC & Cấp độ (91 câu)",
    "questionCount": 91,
    "root": {
      "id": "ch2-root",
      "code": "Chapter 2",
      "title": "Testing Throughout the SDLC (91 Qs)",
      "title_vi": "Chương 2: Kiểm thử xuyên suốt vòng đời SDLC (91 câu)",
      "subtitle": "FL-2.1.1 → FL-2.3.1",
      "subtitle_vi": "SDLC · 5 Cấp độ · 4 Loại hình · Bảo trì",
      "keyPoints": [
        "Quality control applies to all development activities across the Software Development Lifecycle (SDLC).",
        "Covers SDLC impacts (2.1), 5 test levels & 4 test types + confirmation/regression (2.2), and maintenance testing (2.3)."
      ],
      "keyPoints_vi": [
        "Kiểm soát chất lượng áp dụng cho mọi hoạt động phát triển xuyên suốt vòng đời phần mềm (SDLC).",
        "Gồm: Tác động SDLC (2.1), 5 cấp độ & 4 loại hình + xác nhận/hồi quy (2.2), và kiểm thử bảo trì (2.3)."
      ],
      "traps": [
        "Distinguish Test Levels from Test Types and Test Technique groups.",
        "Distinguish Maintainability Testing (non-functional type) from Maintenance Testing (operational change testing)."
      ],
      "traps_vi": [
        "Phân biệt rạch ròi Test Levels (cấp độ) với Test Types (loại hình) và Nhóm kỹ thuật thiết kế test.",
        "Phân biệt Maintainability Testing (phi chức năng - độ dễ sửa) với Maintenance Testing (kiểm thử khi hệ thống vận hành thay đổi)."
      ],
      "children": [
        {
          "id": "ch2-2.1",
          "code": "2.1 (43 Qs)",
          "title": "Testing in SDLC Context",
          "title_vi": "2.1. Kiểm thử trong ngữ cảnh SDLC",
          "subtitle": "Models · Test-First · DevOps · Shift-Left · Retros",
          "subtitle_vi": "Mô hình · Test-First · DevOps · Shift-Left · Retrospective",
          "keyPoints": [
            "SDLC shapes scope, timing, documentation detail, techniques, automation, and tester roles."
          ],
          "keyPoints_vi": [
            "Mô hình SDLC quyết định phạm vi, thời điểm, mức độ tài liệu, kỹ thuật, tự động hóa và vai trò tester."
          ],
          "children": [
            {
              "id": "ch2-2.1.1",
              "code": "FL-2.1.1",
              "loCode": "FL-2.1.1",
              "title": "Impact of SDLC (10 Qs)",
              "title_vi": "Tác động của mô hình SDLC đến kiểm thử (10 câu)",
              "keyPoints": [
                "5 SDLC impacts: scope & timing, doc detail, technique choice, automation extent, tester roles/responsibilities.",
                "Sequential (Waterfall, V-model): early = static reviews + planning/analysis/design; late = dynamic execution. Original Waterfall puts test at end (no early testing). V-model pairs each dev phase with a test level.",
                "Iterative & Incremental (Agile): short cycles/increments; static & dynamic testing at all levels per increment; regression grows critical from iteration 2 (automate)."
              ],
              "keyPoints_vi": [
                "5 khía cạnh bị SDLC chi phối: phạm vi & thời điểm, mức chi tiết tài liệu, kỹ thuật chọn, mức độ tự động hóa, vai trò tester.",
                "Tuần tự (Waterfall, V-model): đầu dự án làm review tĩnh + planning/analysis/design; kiểm thử động chạy ở pha sau. Waterfall thuần đưa test ra cuối (không hỗ trợ early testing). V-model gắn từng pha dev với 1 test level.",
                "Lặp & Tăng trưởng (Agile): mỗi chu kỳ ngắn làm cả static lẫn dynamic ở nhiều cấp độ; regression testing cực kỳ quan trọng từ vòng 2 trở đi (nên tự động hóa)."
              ],
              "traps": [
                "V-model is sequential (NOT iterative); Agile streamlines docs (does NOT eliminate them); white-box/black-box are techniques (NOT V-model levels)."
              ],
              "traps_vi": [
                "V-model là mô hình TUẦN TỰ (không phải lặp); Agile tinh gọn tài liệu (không xóa bỏ); white-box/black-box là kỹ thuật (không phải test level của V-model)."
              ],
              "examples": [
                "istqb-a-a7",
                "de04-28",
                "de06-23",
                "de06-36",
                "de10-23"
              ],
              "children": [
                {
                  "id": "ch2-2.1.1-seq",
                  "code": "Sequential",
                  "loCode": "FL-2.1.1",
                  "title": "Waterfall & V-Model: early static & planning, late dynamic; Waterfall lacks early testing",
                  "title_vi": "Tuần tự (Waterfall & V-Model): đầu làm tĩnh & lập kế hoạch, cuối chạy động; Waterfall thiếu test sớm",
                  "keyPoints": [
                    "V-model starts test planning/analysis/design early alongside dev phases."
                  ],
                  "keyPoints_vi": [
                    "V-model khởi động planning/analysis/design song song từ sớm với pha phát triển."
                  ]
                },
                {
                  "id": "ch2-2.1.1-iter",
                  "code": "Iterative / Agile",
                  "loCode": "FL-2.1.1",
                  "title": "Test each increment at all levels; automate regression from iteration 2; lightweight docs",
                  "title_vi": "Lặp/Agile: test mỗi phần tăng trưởng ở đủ cấp độ; tự động hồi quy từ vòng 2; tài liệu gọn",
                  "keyPoints": [
                    "Frequent deliveries require strong automated component/regression suites."
                  ],
                  "keyPoints_vi": [
                    "Bàn giao liên tục đòi hỏi bộ kiểm thử tự động component/regression vững chắc."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "de01-10",
                  "en": "Incremental Model Definition: Defines requirements, designs, builds, and tests in slices where each phase adds a functional piece to the system.",
                  "vi": "Định nghĩa Mô hình Tăng trưởng (Incremental): Xác định yêu cầu, thiết kế, code và kiểm thử theo từng phần để ghép thêm mảnh chức năng mới."
                },
                {
                  "id": "istqb-a-a7",
                  "en": "Early V-Model Phase: Before code exists, testers perform static testing (reviews) and test planning/analysis/design — NOT dynamic execution.",
                  "vi": "Đầu dự án V-Model: Khi chưa có code, tester thực hiện kiểm thử tĩnh (review) và lập kế hoạch/phân tích/thiết kế test."
                }
              ]
            },
            {
              "id": "ch2-2.1.2",
              "code": "FL-2.1.2",
              "loCode": "FL-2.1.2",
              "title": "Good Practices for All SDLCs (7 Qs)",
              "title_vi": "Thực hành tốt cho MỌI mô hình SDLC (7 câu)",
              "keyPoints": [
                "Every dev activity has a corresponding test activity.",
                "Each test level has specific and distinct objectives.",
                "Test analysis & design start during corresponding dev phase (implementation waits; design needs agreed test basis).",
                "Testers review work products as soon as readable drafts are available.",
                "Testers (NOT developers) determine test execution order in test procedures based on risk & priority (ctfl4-s3-9)."
              ],
              "keyPoints_vi": [
                "Mỗi hoạt động phát triển đều có một hoạt động kiểm thử tương ứng.",
                "Mỗi test level có mục tiêu riêng, cụ thể (tránh trùng lặp).",
                "Phân tích & thiết kế test bắt đầu ngay trong pha phát triển tương ứng (hiện thực hóa làm sau; thiết kế test cần test basis đã thống nhất).",
                "Tester review sản phẩm làm việc ngay khi có bản nháp đọc được (readable draft).",
                "Tester (KHÔNG phải developer) quyết định thứ tự thực thi các bước test trong test procedure theo rủi ro & độ ưu tiên (ctfl4-s3-9)."
              ],
              "traps": [
                "No symmetry with user activities or between every static activity and dynamic test."
              ],
              "traps_vi": [
                "Không có sự đối xứng tương tự với hoạt động người dùng hay giữa mọi static test với dynamic test."
              ],
              "examples": [
                "istqb-a-9",
                "istqb-b-10",
                "de02-19",
                "de06-bs3"
              ],
              "children": [
                {
                  "id": "ch2-2.1.2-leaf",
                  "code": "4 Rules",
                  "loCode": "FL-2.1.2",
                  "title": "1:1 dev-test activity | Distinct level goals | Early analysis & design | Review readable drafts ASAP",
                  "title_vi": "1:1 hoạt động dev-test | Mục tiêu riêng từng cấp | Phân tích & thiết kế sớm | Review ngay từ bản nháp",
                  "keyPoints": [
                    "Applies to sequential, incremental, and iterative SDLCs."
                  ],
                  "keyPoints_vi": [
                    "Đúng với mọi mô hình tuần tự, tăng trưởng và lặp."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-c-9",
                  "en": "Universal Good Practice: 'For every development activity, there is a corresponding test activity' (whereas 'development level' is not a valid term).",
                  "vi": "Thực hành chuẩn cho mọi SDLC: 'Mỗi hoạt động phát triển đều có một hoạt động kiểm thử tương ứng' (còn 'development level' là thuật ngữ bẫy)."
                },
                {
                  "id": "istqb-b-10",
                  "en": "Draft Review Timing: Testers review specs as soon as readable drafts are available during test analysis to stop defects propagating downstream.",
                  "vi": "Thời điểm Review bản nháp: Tham gia review ngay khi có bản nháp đọc được (readable draft) để chặn lỗi lan sang pha sau."
                }
              ]
            },
            {
              "id": "ch2-2.1.3",
              "code": "FL-2.1.3",
              "loCode": "FL-2.1.3",
              "title": "Test-First Approaches (9 Qs)",
              "title_vi": "Các cách tiếp cận Test-First (9 câu)",
              "keyPoints": [
                "TDD: Automated component tests written first -> code -> refactor (Red-Green-Refactor).",
                "ATDD: Tests derived collaboratively from acceptance criteria as part of design before coding.",
                "BDD: Structured natural language (GIVEN / WHEN / THEN) shared specs converted to automated tests."
              ],
              "keyPoints_vi": [
                "TDD: Viết automated component (unit) test trước -> viết code cho qua -> tái cấu trúc (Red-Green-Refactor).",
                "ATDD: Nhóm cùng suy dẫn acceptance test từ tiêu chí chấp nhận (acceptance criteria) như một phần thiết kế trước khi code.",
                "BDD: Dùng ngôn ngữ tự nhiên có cấu trúc (GIVEN / WHEN / THEN) để mọi người hiểu chung rồi chuyển thành test tự động."
              ],
              "traps": [
                "Feature-Driven Development (FDD), Coverage/Quality/System/Function-Driven Development are NOT test-first approaches."
              ],
              "traps_vi": [
                "Feature-Driven Development (FDD), Coverage-Driven, Quality-Driven, System/Function-Driven đều KHÔNG phải test-first."
              ],
              "examples": [
                "istqb-a-10",
                "de08-bs1",
                "de09-bs1"
              ],
              "children": [
                {
                  "id": "ch2-2.1.3-leaf",
                  "code": "TDD / ATDD / BDD",
                  "loCode": "FL-2.1.3",
                  "title": "TDD (unit tests) | ATDD (acceptance criteria) | BDD (Given-When-Then) — NOT FDD!",
                  "title_vi": "TDD (unit test) | ATDD (tiêu chí chấp nhận) | BDD (Given-When-Then) — KHÔNG phải FDD!",
                  "keyPoints": [
                    "All three write behavioral expectations before implementation."
                  ],
                  "keyPoints_vi": [
                    "Cả ba đều viết kỳ vọng/kiểm thử trước khi lập trình."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "ctfl4-s3-10",
                  "en": "TDD Keyword Trigger: 'Coding is directed by test cases' (write failing automated unit test -> minimal code -> refactor).",
                  "vi": "Dấu hiệu nhận biết TDD: 'Việc viết code được dẫn dắt bởi test cases' (viết unit test trước -> viết code vừa đủ pass -> refactor)."
                },
                {
                  "id": "de09-bs1",
                  "en": "BDD Keyword Trigger: Captures desired behavior in Given/When/Then natural language understood by PO, Dev, and Tester, then automates as executable specs.",
                  "vi": "Dấu hiệu nhận biết BDD: Mô tả hành vi mong muốn theo Given/When/Then dễ hiểu cho cả PO, Dev, Tester rồi tự động hóa thành tài liệu sống."
                }
              ]
            },
            {
              "id": "ch2-2.1.4",
              "code": "FL-2.1.4",
              "loCode": "FL-2.1.4",
              "title": "DevOps & CI/CD (6 Qs)",
              "title_vi": "Tác động của DevOps & CI/CD (6 câu)",
              "keyPoints": [
                "Benefits: Fast feedback per commit, faster time to market, constant executable software, pipeline performance testing, stable environments.",
                "Risks: High cost/effort to build & maintain pipeline/automation, MORE automated regression tests needed, risk of neglecting manual/exploratory UX tests."
              ],
              "keyPoints_vi": [
                "Lợi ích: Phản hồi nhanh sau mỗi commit, phát hành nhanh ra thị trường, luôn có phần mềm chạy được, chạy performance test xuyên suốt pipeline, môi trường ổn định.",
                "Rủi ro: Tốn kém thiết lập & bảo trì pipeline/automation, CẦN NHIỀU automated regression tests hơn, dễ bỏ quên manual/exploratory test góc nhìn người dùng."
              ],
              "traps": [
                "DevOps NEVER reduces the need for regression testing; it requires MORE automated regression tests."
              ],
              "traps_vi": [
                "DevOps KHÔNG làm giảm nhu cầu regression test mà ngược lại đòi hỏi NHIỀU automated regression tests hơn."
              ],
              "examples": [
                "istqb-a-a8",
                "istqb-b-12",
                "de09-bs2"
              ],
              "children": [
                {
                  "id": "ch2-2.1.4-leaf",
                  "code": "Pros & Risks",
                  "loCode": "FL-2.1.4",
                  "title": "Fast commit feedback + pipeline perf tests | Costly automation maintenance + MORE regression tests needed",
                  "title_vi": "Phản hồi nhanh + test hiệu năng trong pipeline | Tốn bảo trì automation + cần NHIỀU hồi quy hơn",
                  "keyPoints": [
                    "CI/CD does not eliminate manual exploratory testing or system/acceptance levels."
                  ],
                  "keyPoints_vi": [
                    "CI/CD không xóa bỏ kiểm thử thăm dò thủ công hay cấp độ system/acceptance."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "ctfl4-s4-14",
                  "en": "Solving Production Performance Problems: Integrate performance testing throughout the CI/CD pipeline so performance is checked incrementally from unit level onward.",
                  "vi": "Xử lý sự cố hiệu năng bằng CI/CD: Tích hợp kiểm thử hiệu năng xuyên suốt pipeline để kiểm tra lặp lại ngay từ mức đơn vị."
                },
                {
                  "id": "istqb-d-11",
                  "en": "DevOps Pros vs. Challenge: Delivers faster release, constant executable software & stable environments; main challenge is setting up & maintaining the CI/CD automation pipeline.",
                  "vi": "Ưu điểm vs. Thách thức DevOps: Ra thị trường nhanh, môi trường ổn định; thách thức chính là chi phí dựng và bảo trì pipeline tự động hóa."
                }
              ]
            },
            {
              "id": "ch2-2.1.5",
              "code": "FL-2.1.5",
              "loCode": "FL-2.1.5",
              "title": "Shift-Left Approach (5 Qs)",
              "title_vi": "Cách tiếp cận Shift-Left (5 câu)",
              "keyPoints": [
                "Move testing/QA earlier in SDLC where cost-effective to cut late defect costs.",
                "Examples: Early spec reviews, test-first, CI static analysis + component tests, early non-functional testing (using test harnesses)."
              ],
              "keyPoints_vi": [
                "Đưa hoạt động kiểm thử & QA về SỚM hơn trong SDLC (nơi hiệu quả chi phí) để giảm lỗi phát hiện muộn.",
                "Ví dụ: Review đặc tả sớm, viết test trước code, CI chạy phân tích tĩnh + component test, làm phi chức năng sớm ở mức component (dùng test harness)."
              ],
              "traps": [
                "Writing test scripts BEFORE configuration management is set up is NOT shift-left (istqb-a-11)."
              ],
              "traps_vi": [
                "Viết test script TRƯỚC khi thiết lập quy trình quản lý cấu hình (CM) KHÔNG phải shift-left (istqb-a-11)."
              ],
              "examples": [
                "istqb-a-11",
                "de10-1"
              ],
              "children": [
                {
                  "id": "ch2-2.1.5-leaf",
                  "code": "Early QA",
                  "loCode": "FL-2.1.5",
                  "title": "Review specs early, test-first, CI static & unit tests, early non-functional (NOT scripts before CM)",
                  "title_vi": "Review sớm, test-first, CI static & unit test, phi chức năng sớm (KHÔNG viết script trước khi có CM)",
                  "keyPoints": [
                    "Higher early training/effort yields greater downstream savings."
                  ],
                  "keyPoints_vi": [
                    "Có thể tốn thêm công đào tạo lúc đầu nhưng tiết kiệm lớn ở giai đoạn sau."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-c-11",
                  "en": "Shift-Left Definition: Where cost-effective, moving test activities earlier on the SDLC timeline reduces total cost of quality by cutting late defects.",
                  "vi": "Định nghĩa Shift-Left: Ở nơi hiệu quả chi phí, đưa hoạt động kiểm thử về sớm trên trục SDLC để giảm tổng chi phí chất lượng."
                },
                {
                  "id": "istqb-a-11",
                  "en": "Non-Example Trap: Writing test scripts BEFORE setting up configuration management is NOT shift-left because scripts must be version-controlled.",
                  "vi": "Phản ví dụ Shift-Left: Viết test script TRƯỚC khi thiết lập quản lý cấu hình (CM) là sai vì chính script cần quản lý phiên bản."
                }
              ]
            },
            {
              "id": "ch2-2.1.6",
              "code": "FL-2.1.6",
              "loCode": "FL-2.1.6",
              "title": "Retrospectives (6 Qs)",
              "title_vi": "Họp nhìn lại - Retrospectives (6 câu)",
              "keyPoints": [
                "Held at end of iteration/release/project: what worked (retain), what didn't (improve), how & WHEN accepted changes are made; recorded in Test Completion Report.",
                "Benefits: Continuous process improvement, better test effectiveness/efficiency, higher testware quality/reuse, Dev–Test bonding."
              ],
              "keyPoints_vi": [
                "Tổ chức cuối mỗi iteration/release/dự án: điều gì tốt cần giữ, điều gì chưa ổn cần sửa, cách áp dụng & KHI NÀO thực hiện thay đổi; ghi nhận trong Test Completion Report.",
                "Lợi ích: Cải tiến quy trình liên tục, tăng hiệu lực/hiệu suất test, nâng chất lượng & tái sử dụng testware, gắn kết Dev–Test."
              ],
              "traps": [
                "End users RARELY attend; NOT for blaming individuals, planning next sprint, or bypassing exit criteria."
              ],
              "traps_vi": [
                "End users HIẾM KHI tham dự; KHÔNG phải chỗ đổ lỗi cá nhân, lập kế hoạch sprint mới hay bỏ qua exit criteria."
              ],
              "examples": [
                "istqb-a-12",
                "istqb-c-12",
                "de10-2"
              ],
              "children": [
                {
                  "id": "ch2-2.1.6-leaf",
                  "code": "Improvement",
                  "loCode": "FL-2.1.6",
                  "title": "End of sprint/release: keep, improve, WHEN changes apply; internal team only (NO end users)",
                  "title_vi": "Cuối chặng: giữ điểm tốt, cải thiện, chốt KHI NÀO đổi; chỉ nội bộ team (KHÔNG có end user)",
                  "keyPoints": [
                    "Follow-up actions drive continuous process improvement."
                  ],
                  "keyPoints_vi": [
                    "Các hành động theo sau tạo nên cải tiến quy trình liên tục."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-a-12",
                  "en": "Business Case for Retrospectives: Process weaknesses identified at release end become an actionable to-do list for continuous process improvement.",
                  "vi": "Lý do thuyết phục tổ chức Retrospective: Phân tích điểm yếu quy trình thành danh sách hành động cụ thể cho chương trình cải tiến liên tục."
                },
                {
                  "id": "istqb-c-12",
                  "en": "Attendee Boundary: End users' understanding of dev/test processes does NOT improve via retrospectives because end users rarely attend or read the report.",
                  "vi": "Giới hạn người tham dự: End user hiếm khi dự hoặc nhận báo cáo retrospective nên không làm tăng hiểu biết quy trình của end user."
                }
              ]
            }
          ]
        },
        {
          "id": "ch2-2.2",
          "code": "2.2 (35 Qs)",
          "title": "Test Levels & Test Types",
          "title_vi": "2.2. Cấp độ & Loại hình Kiểm thử",
          "subtitle": "5 Levels · 4 Types · Confirmation vs Regression",
          "subtitle_vi": "5 Cấp độ · 4 Loại hình · Xác nhận & Hồi quy",
          "keyPoints": [
            "5 attributes distinguish levels: test object, objectives, test basis, defects/failures, approach & responsibilities."
          ],
          "keyPoints_vi": [
            "5 tiêu chí phân biệt các test levels: đối tượng test, mục tiêu, test basis, loại lỗi đặc thù, cách tiếp cận & trách nhiệm."
          ],
          "children": [
            {
              "id": "ch2-2.2.1",
              "code": "FL-2.2.1 & 2.2.4",
              "loCode": "FL-2.2.1",
              "title": "Five Test Levels & Acceptance Forms (12 Qs)",
              "title_vi": "5 Cấp độ kiểm thử & các dạng Acceptance (12 câu)",
              "keyPoints": [
                "1. Component: isolated module logic; test harnesses; usually devs.",
                "2. Component Integration: interfaces/communication between components (bottom-up, top-down, big-bang).",
                "3. System: E2E behavior, business rules, functional + non-functional; SRS/use cases/risks; builds confidence.",
                "4. System Integration: interfaces with external systems/services.",
                "5. Acceptance: validation vs business needs (UAT, OAT [backup/DR/user mgmt], Contractual & Regulatory AT, Alpha at dev site, Beta at customer site).",
                "System vs. Acceptance contrast (de05-2, de03-14): System verifies specs/dev interpretation in prod-like env; Acceptance validates customer understanding & fitness for use and is NOT focused on finding defects!"
              ],
              "keyPoints_vi": [
                "1. Component: logic từng module tách biệt; dùng test harness; thường do developer thực hiện.",
                "2. Component Integration: giao diện/giao tiếp giữa các component (bottom-up, top-down, big-bang).",
                "3. System: hành vi end-to-end toàn hệ thống, quy tắc nghiệp vụ, chức năng + phi chức năng; xây dựng niềm tin.",
                "4. System Integration: giao tiếp với hệ thống/dịch vụ bên ngoài.",
                "5. Acceptance: xác thực theo nhu cầu nghiệp vụ (UAT, OAT [backup/khôi phục/quản lý user], Hợp đồng & Pháp lý, Alpha tại chỗ dev, Beta tại chỗ khách hàng).",
                "Đối lập System vs. Acceptance (de05-2, de03-14): System xác minh theo đặc tả trên môi trường giống thật; Acceptance xác thực theo cách hiểu khách hàng và KHÔNG đặt trọng tâm vào tìm lỗi!"
              ],
              "traps": [
                "Alpha, Beta, Maintenance are NOT test levels; testing after release to users is Maintenance (NOT multi-level acceptance)."
              ],
              "traps_vi": [
                "Alpha, Beta, Maintenance KHÔNG phải test level; kiểm thử sau khi đã phát hành ra người dùng là Maintenance (không phải acceptance đa cấp)."
              ],
              "examples": [
                "istqb-a-13",
                "istqb-b-13",
                "de03-bs1",
                "de05-16",
                "de06-34",
                "de05-2"
              ],
              "children": [
                {
                  "id": "ch2-2.2.1-a",
                  "code": "Levels 1–4",
                  "loCode": "FL-2.2.1",
                  "title": "Component (logic) -> Comp Integration (interfaces) -> System (E2E/rules/confidence) -> Sys Integration (external)",
                  "title_vi": "Component (logic) -> Comp Integration (giao diện) -> System (E2E/nghiệp vụ/niềm tin) -> Sys Integration (hệ thống ngoài)",
                  "keyPoints": [
                    "Reasons for multiple levels: target specific defects, detect earlier, reduce load on later levels."
                  ],
                  "keyPoints_vi": [
                    "Chia nhiều cấp độ để nhắm đúng loại lỗi, phát hiện sớm và giảm tải bug cho cấp sau."
                  ]
                },
                {
                  "id": "ch2-2.2.1-b",
                  "code": "Level 5 (AT)",
                  "loCode": "FL-2.2.4",
                  "title": "Acceptance: validation (UAT, OAT, Regulatory, Alpha at dev site, Beta at customer site; NOT post-release)",
                  "title_vi": "Acceptance: xác thực nhu cầu (UAT, OAT, Pháp lý, Alpha tại dev, Beta tại khách hàng; KHÔNG sau release)",
                  "keyPoints": [
                    "Can occur at COTS install, component usability, or pre-system enhancement."
                  ],
                  "keyPoints_vi": [
                    "Có thể diễn ra lúc cài COTS, kiểm usability ở component, hoặc trước system test cho tính năng mới."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-b-13",
                  "en": "Distinguishing Levels in Practice: Credit system security test by independent team = System; external bank API = System Integration; internal UI-to-DB = Component Integration; customer-site trial = Beta Acceptance.",
                  "vi": "Phân biệt cấp độ thực tế: Đội độc lập test bảo mật = System; nối ngân hàng ngoài = System Integration; nối UI-DB nội bộ = Component Integration; khách dùng thử tại chỗ họ = Beta."
                },
                {
                  "id": "de06-34",
                  "en": "Early Acceptance Exceptions: Valid at COTS installation, component usability check, or pre-system feature validation — NEVER after releasing changes to live users.",
                  "vi": "Ngoại lệ Acceptance sớm: Hợp lệ khi cài COTS, kiểm usability của component, hoặc trước system test — KHÔNG làm sau khi đã release ra người dùng."
                }
              ]
            },
            {
              "id": "ch2-2.2.2",
              "code": "FL-2.2.2 & 2.3.5",
              "loCode": "FL-2.2.2",
              "title": "Four Test Types & Cross-Level Rule (11 Qs)",
              "title_vi": "4 Loại hình kiểm thử & Quy tắc mọi cấp độ (11 câu)",
              "keyPoints": [
                "Functional ('WHAT'): completeness, correctness, appropriateness (e.g., sorting, overtime calculation).",
                "Non-Functional ('HOW well' — ISO 25010): Performance (Load = target load e.g. 100 users <= 5s vs Stress = beyond limits), Compatibility, Usability, Reliability, Security, Maintainability, Portability (32->64 bit, x86 PCs), Safety.",
                "Black-box (external specs) vs White-box (internal structure: code, architecture, work/data flows).",
                "Golden rule: ANY test type can be executed at ANY test level."
              ],
              "keyPoints_vi": [
                "Functional ('WHAT' - làm gì): tính đầy đủ, chính xác, phù hợp (vd: sắp xếp mảng, tính lương OT).",
                "Non-Functional ('HOW well' - tốt ra sao theo ISO 25010): Hiệu năng (Load = đúng tải kỳ vọng vd 100 user <= 5s vs Stress = vượt giới hạn), Tương thích, Khả dụng, Tin cậy, Bảo mật, Bảo trì được (Maintainability), Khả chuyển (Portability: 32->64 bit, nhiều máy x86), An toàn.",
                "Black-box (đặc tả ngoài) vs White-box (cấu trúc trong: code, kiến trúc, luồng công việc/dữ liệu).",
                "Nguyên tắc vàng: MỌI test type đều có thể chạy ở MỌI test level."
              ],
              "traps": [
                "High-priority performance requirement is still NON-FUNCTIONAL; de08-6 (100 users <= 5s) is LOAD testing (exam key typo said stress)."
              ],
              "traps_vi": [
                "Yêu cầu hiệu năng dù khách hàng ưu tiên cao vẫn là NON-FUNCTIONAL; câu de08-6 (100 users <= 5s) là LOAD testing (đề gốc in nhầm stress)."
              ],
              "examples": [
                "istqb-d-13",
                "istqb-a-a9",
                "de02-28",
                "de03-2",
                "de08-6",
                "de10-14"
              ],
              "children": [
                {
                  "id": "ch2-2.2.2-leaf",
                  "code": "4 Types",
                  "loCode": "FL-2.2.2",
                  "title": "Functional (WHAT) | Non-Functional (ISO 25010: Load vs Stress, Portability, Maintainability) | Black-box | White-box (ANY level)",
                  "title_vi": "Functional (làm gì) | Non-Functional (ISO 25010: Load vs Stress, Portability, Maintainability) | Black-box | White-box (MỌI cấp)",
                  "keyPoints": [
                    "Every test type applies across all 5 test levels."
                  ],
                  "keyPoints_vi": [
                    "Không có loại hình nào bị giới hạn chỉ ở một cấp độ."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-d-13",
                  "en": "One Sort Function, 4 Test Types: Ascending order = Functional; <1s speed = Performance; ease of changing asc->desc = Maintainability (modifiability); 32->64-bit = Portability (adaptability).",
                  "vi": "Cùng 1 hàm Sort qua 4 Test Types: Xếp đúng thứ tự = Functional; xong <1s = Performance; dễ sửa tăng->giảm = Maintainability; chuyển 32->64-bit = Portability."
                },
                {
                  "id": "de03-2",
                  "en": "2D Type × Level Matrix: Testing interface network bottlenecks between system components is a Non-functional test at the Integration test level.",
                  "vi": "Kết hợp Loại hình × Cấp độ: Đo nghẽn mạng ở giao diện giữa các component là Non-functional test thực hiện ở cấp Integration testing."
                }
              ]
            },
            {
              "id": "ch2-2.2.3",
              "code": "FL-2.2.3 & 2.3.4",
              "loCode": "FL-2.2.3",
              "title": "Confirmation vs. Regression Testing (12 Qs)",
              "title_vi": "Kiểm thử Xác nhận vs Hồi quy (12 câu)",
              "keyPoints": [
                "Confirmation (re-testing): re-run FAILED tests (+ fix tests) on CHANGED code to confirm fix works (tight budget -> re-execute failure steps). Runs FIRST.",
                "Regression: re-run PASSED tests on UNCHANGED code (same/other components or environment) for unintended side effects. Runs SECOND, repeatedly, automated & maintained."
              ],
              "keyPoints_vi": [
                "Confirmation (re-testing): chạy lại các test ĐÃ FAIL (+ test cho phần sửa) trên mã ĐÃ ĐỔI để xác nhận defect gốc đã hết (thiếu thời gian -> chạy lại bước tái hiện lỗi). Chạy TRƯỚC.",
                "Regression: chạy lại các test ĐÃ PASS trên phần KHÔNG ĐỔI (cùng/khác component hoặc môi trường) để tìm tác dụng phụ ngoài ý muốn. Chạy SAU, lặp đi lặp lại, tự động hóa & phải bảo trì."
              ],
              "traps": [
                "History matrix rule (istqb-a-14): Prior run Failed -> Confirmation; Prior run Passed -> Regression."
              ],
              "traps_vi": [
                "Mẹo giải bài bảng lịch sử (istqb-a-14): Lần trước Failed -> lần này Confirmation; Lần trước Passed -> lần này Regression."
              ],
              "examples": [
                "istqb-a-14",
                "istqb-b-14",
                "istqb-c-14",
                "ctfl4-s4-12",
                "de06-15"
              ],
              "children": [
                {
                  "id": "ch2-2.2.3-leaf",
                  "code": "Order & Focus",
                  "loCode": "FL-2.2.3",
                  "title": "1st Confirmation (changed code / prior Fail) -> 2nd Regression (unchanged code / prior Pass, automated & maintained)",
                  "title_vi": "1. Confirmation (code đổi / trước đó Fail) -> 2. Regression (code không đổi / trước đó Pass, tự động & bảo trì)",
                  "keyPoints": [
                    "Regression suites grow over time and must be maintained."
                  ],
                  "keyPoints_vi": [
                    "Bộ hồi quy ngày càng phình to và bắt buộc phải cập nhật, bảo trì."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-a-14",
                  "en": "Execution History Matrix: Re-running a test whose immediately preceding run PASSED = Regression test; re-running one whose preceding run FAILED = Confirmation test.",
                  "vi": "Bảng lịch sử chạy test: Chạy lại TC mà lần ngay trước đó PASSED = Regression test; lần ngay trước đó FAILED = Confirmation test."
                },
                {
                  "id": "de06-15",
                  "en": "Environment Upgrades vs. Bug Fix: Testing after OS/DBMS upgrades or security patches = Regression testing; verifying a payroll bug fix works = Confirmation testing.",
                  "vi": "Nâng cấp môi trường vs. Sửa bug: Test sau nâng cấp OS/DBMS/vá bảo mật = Regression testing; kiểm tra bản sửa lỗi tính lương = Confirmation testing."
                }
              ]
            }
          ]
        },
        {
          "id": "ch2-2.3",
          "code": "2.3 (13 Qs)",
          "title": "Maintenance Testing",
          "title_vi": "2.3. Kiểm thử Bảo trì",
          "subtitle": "Triggers · Scope · Impact Analysis",
          "subtitle_vi": "Tác nhân · Phạm vi · Phân tích tác động",
          "keyPoints": [
            "Tests changes to an already operational/deployed system plus regression on unchanged parts."
          ],
          "keyPoints_vi": [
            "Kiểm thử hệ thống đã đưa vào vận hành khi có thay đổi, gồm kiểm phần thay đổi và hồi quy phần không đổi."
          ],
          "children": [
            {
              "id": "ch2-2.3.1",
              "code": "FL-2.3.1 & 2.4.1",
              "loCode": "FL-2.3.1",
              "title": "Triggers & Scope (10 Qs)",
              "title_vi": "Tác nhân kích hoạt & Phạm vi (10 câu)",
              "keyPoints": [
                "Scope depends on: (1) Risk of change, (2) Size of existing system, (3) Size of change.",
                "Triggers: (1) Modifications (planned upgrades, hotfixes, OS/DBMS/security patches), (2) Migration (new platform + data conversion), (3) Retirement (data migration, archiving & restore/retrieve)."
              ],
              "keyPoints_vi": [
                "Phạm vi phụ thuộc 3 yếu tố: (1) Mức rủi ro thay đổi, (2) Kích thước hệ thống hiện tại, (3) Kích thước thay đổi.",
                "3 Trigger: (1) Sửa đổi (nâng cấp, hotfix, vá OS/DBMS/bảo mật), (2) Di trú nền tảng (chuyển môi trường + chuyển đổi dữ liệu), (3) Ngừng dùng/khai tử (chuyển dữ liệu, lưu trữ & khôi phục/truy xuất)."
              ],
              "traps": [
                "NOT triggers: Maintainability testing (de01-24), audit prep (de08-5 exam key error), brand-new system, routine config.",
                "'Retirement testing' is a fake test type trap when decommissioning — the actual test required is Data Migration (+ archiving/restore) testing (ctfl4-s3-12)!"
              ],
              "traps_vi": [
                "KHÔNG phải trigger: Kiểm thử Maintainability (de01-24), chuẩn bị Audit (de08-5 đề gốc in sai), làm hệ thống mới tinh, cấu hình thông thường.",
                "'Retirement testing' là tên loại test BẪY khi khai tử hệ thống — hoạt động đúng phải chọn là Data migration testing + kiểm lưu trữ/khôi phục (ctfl4-s3-12)!"
              ],
              "examples": [
                "ctfl4-s3-12",
                "istqb-d-14",
                "de01-24",
                "de06-19",
                "de06-bs4",
                "de08-5"
              ],
              "children": [
                {
                  "id": "ch2-2.3.1-leaf",
                  "code": "3 Triggers",
                  "loCode": "FL-2.3.1",
                  "title": "Modifications (fixes/env) | Migration (platform/data) | Retirement (archive/restore) — NOT maintainability or audit!",
                  "title_vi": "Sửa đổi (fix/môi trường) | Di trú (nền tảng/data) | Khai tử (lưu trữ/khôi phục) — KHÔNG phải maintainability hay audit!",
                  "keyPoints": [
                    "Decommissioning requires testing data archiving and restore procedures."
                  ],
                  "keyPoints_vi": [
                    "Khi khai tử hệ thống phải kiểm thử cả việc lưu trữ và thủ tục khôi phục dữ liệu."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "ctfl4-s3-12",
                  "en": "System Decommissioning Scenario: Retiring a legacy system triggers Maintenance Testing in the form of data migration, archiving, and data restore testing.",
                  "vi": "Tình huống khai tử hệ thống: Ngừng vận hành hệ thống cũ kích hoạt Maintenance testing dưới dạng kiểm thử di trú dữ liệu (data migration) và lưu trữ/khôi phục."
                },
                {
                  "id": "istqb-d-14",
                  "en": "Operational Prerequisite: Removing a broken refund option in live currency software triggers maintenance testing (pre-release sprint stories or existing config toggles do NOT).",
                  "vi": "Điều kiện đang vận hành: Gỡ tính năng hoàn tiền bị sai trên hệ thống đang chạy kích hoạt bảo trì (làm user story mới trong sprint hoặc bật cấu hình sẵn có thì KHÔNG)."
                }
              ]
            },
            {
              "id": "ch2-2.3.2",
              "code": "FL-2.4.2",
              "loCode": "FL-2.4.2",
              "title": "Impact Analysis (3 Qs)",
              "title_vi": "Phân tích tác động - Impact Analysis (3 câu)",
              "keyPoints": [
                "Role 1: Done BEFORE change to decide whether a fix/change is worthwhile.",
                "Role 2: Identifies impacted areas to scope REGRESSION testing.",
                "Hard when: Outdated/missing specs, unmaintained testware, broken traceability, poor tools, legacy knowledge loss."
              ],
              "keyPoints_vi": [
                "Vai trò 1: Làm TRƯỚC khi sửa để quyết định việc sửa đổi có đáng thực hiện không.",
                "Vai trò 2: Khoanh vùng khu vực bị ảnh hưởng để xác định phạm vi REGRESSION testing.",
                "Khó khăn khi: Đặc tả lỗi thời/thất lạc, testware không được bảo trì, đứt gãy truy vết (traceability), thiếu công cụ hoặc thiếu người hiểu hệ thống cũ."
              ],
              "traps": [
                "Impact analysis scopes REGRESSION testing, NOT confirmation testing."
              ],
              "traps_vi": [
                "Impact analysis phục vụ khoanh vùng REGRESSION testing, KHÔNG dùng cho confirmation testing."
              ],
              "examples": [
                "de02-7",
                "de03-3",
                "de10-4"
              ],
              "children": [
                {
                  "id": "ch2-2.3.2-leaf",
                  "code": "Impact Analysis",
                  "loCode": "FL-2.4.2",
                  "title": "Decide if fix is worthwhile + scope regression; hard if stale specs, unmaintained testware, no traceability",
                  "title_vi": "Quyết định sửa có đáng không + khoanh phạm vi hồi quy; khó khi tài liệu cũ, testware bỏ bê, mất truy vết",
                  "keyPoints": [
                    "Crucial for maintaining large legacy systems."
                  ],
                  "keyPoints_vi": [
                    "Rất quan trọng khi bảo trì các hệ thống lâu năm (legacy)."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "de02-7",
                  "en": "Pre-Change Go/No-Go Decision: Impact analysis evaluates intended consequences & side effects BEFORE changing a live system to decide if the fix is worthwhile.",
                  "vi": "Quyết định trước khi sửa: Phân tích tác động đánh giá hệ quả & tác dụng phụ TRƯỚC khi sửa để xem thay đổi có đáng làm không."
                },
                {
                  "id": "de10-4",
                  "en": "Legacy System Bottlenecks: Impact analysis on a 15-year-old system fails when specs are outdated, testware is unmaintained, and traceability is broken.",
                  "vi": "Rào cản hệ thống 15 năm tuổi: Phân tích tác động khó khăn khi tài liệu lỗi thời, testware bỏ bê và mất liên kết truy vết."
                }
              ]
            }
          ]
        }
      ]
    }
  },
  {
    "chapter": "Chapter 3",
    "shortLabel": "Ch.3 Static Testing (66 Qs)",
    "shortLabel_vi": "Ch.3 Kiểm thử Tĩnh (66 câu)",
    "questionCount": 66,
    "root": {
      "id": "ch3-root",
      "code": "Chapter 3",
      "title": "Static Testing (66 Qs)",
      "title_vi": "Chương 3: Kiểm thử Tĩnh (66 câu)",
      "subtitle": "FL-3.1.1 → FL-3.2.5",
      "subtitle_vi": "Cơ bản · Review ISO 20246 · Vai trò & Loại hình",
      "keyPoints": [
        "Examines software work products WITHOUT executing code, via manual Reviews or tool-driven Static Analysis.",
        "Finds defects directly (no failure triggered) in the earliest SDLC phases."
      ],
      "keyPoints_vi": [
        "Kiểm tra các sản phẩm phần mềm MÀ KHÔNG cần thực thi mã, qua Review thủ công hoặc Phân tích tĩnh (Static Analysis) bằng công cụ.",
        "Phát hiện trực tiếp khuyết tật (không cần gây failure) ngay từ những giai đoạn sớm nhất của SDLC."
      ],
      "children": [
        {
          "id": "ch3-3.1",
          "code": "3.1 (24 Qs)",
          "title": "Static Testing Basics",
          "title_vi": "3.1. Cơ bản về Kiểm thử Tĩnh",
          "subtitle": "Work Products · Value · Static vs Dynamic",
          "subtitle_vi": "Sản phẩm áp dụng · Giá trị · So sánh Tĩnh & Động",
          "keyPoints": [
            "Reviews apply to any readable work product; static analysis applies to formal-structure artifacts (code, models)."
          ],
          "keyPoints_vi": [
            "Review áp dụng cho mọi tài liệu đọc được; phân tích tĩnh áp dụng cho sản phẩm có cấu trúc hình thức (code, mô hình)."
          ],
          "children": [
            {
              "id": "ch3-3.1.1",
              "code": "FL-3.1.1",
              "loCode": "FL-3.1.1",
              "title": "Examinable Work Products (6 Qs)",
              "title_vi": "Các sản phẩm có thể kiểm tra tĩnh (6 câu)",
              "keyPoints": [
                "Reviews: Requirements, user stories, designs, code, test plans/cases, test charters, contracts, models, user guides.",
                "Static analysis: Work products with formal structure (source code, architecture/DB models, HTML/XML).",
                "NOT appropriate: Artifacts too hard for humans to interpret or legally barred from tool analysis (e.g., 3rd-party compiled executables).",
                "Schedules, test budgets, contracts, test plans & charters ARE reviewable; 3rd-party binaries (istqb-a-a11) and encrypted code (istqb-d-15) are NOT. Human peer reviews catch missing requirements that static analysis tools cannot (de08-7)."
              ],
              "keyPoints_vi": [
                "Review: Tài liệu yêu cầu, user story, thiết kế, code, test plan/case, charter, hợp đồng, mô hình, hướng dẫn.",
                "Static analysis: Sản phẩm có cấu trúc chuẩn (mã nguồn, mô hình kiến trúc/CSDL, HTML/XML).",
                "KHÔNG phù hợp: Tài liệu con người khó đọc hiểu hoặc không được phép phân tích hợp pháp (vd: file nhị phân thực thi của bên thứ 3).",
                "Lịch trình, ngân sách test, hợp đồng, test plan & charter ĐỀU review được; mã thực thi bên thứ 3 (istqb-a-a11) và mã bị mã hóa (istqb-d-15) thì KHÔNG. Con người review bắt được yêu cầu bị thiếu mà tool không biết (de08-7)."
              ],
              "traps": [
                "Compiled third-party binary executables without source/legal permission are NOT suitable for static testing (istqb-a-a11)."
              ],
              "traps_vi": [
                "File thực thi đã biên dịch của bên thứ 3 (không có mã nguồn/quyền pháp lý) KHÔNG phù hợp cho kiểm thử tĩnh (istqb-a-a11)."
              ],
              "examples": [
                "istqb-a-a11",
                "istqb-d-15",
                "de03-11",
                "de08-7"
              ],
              "children": [
                {
                  "id": "ch3-3.1.1-leaf",
                  "code": "Artifacts",
                  "loCode": "FL-3.1.1",
                  "title": "Readable docs (specs, testware, contracts) + formal code/models; NOT 3rd-party compiled executables",
                  "title_vi": "Tài liệu đọc được (đặc tả, testware, hợp đồng) + code/mô hình; KHÔNG dùng cho file nhị phân bên thứ 3",
                  "keyPoints": [
                    "Almost any human-readable work product can be reviewed."
                  ],
                  "keyPoints_vi": [
                    "Hầu như mọi sản phẩm con người đọc hiểu được đều có thể review."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "de03-11",
                  "en": "Catching Story Contradictions Early: Reviewing AC1 ('any object size'), AC3 ('transform within 1 ms'), and AC5 ('1 meter per ms') spots an impossible contradiction for >1m objects before coding.",
                  "vi": "Bắt mâu thuẫn User Story sớm: Đối chiếu AC1 ('mọi kích thước'), AC3 ('xong trong 1 ms') và AC5 ('tốc độ 1m/ms') phát hiện ngay mâu thuẫn với vật >1m trước khi code."
                },
                {
                  "id": "istqb-d-15",
                  "en": "Non-Examinable Artifact: Encrypted code cannot be reviewed by humans or analyzed by static tools, whereas contracts, test plans, and charters can.",
                  "vi": "Tài liệu không kiểm thử tĩnh được: Mã đã bị mã hóa (encrypted code) không thể review hay phân tích tĩnh; hợp đồng, test plan và charter đều review được."
                }
              ]
            },
            {
              "id": "ch3-3.1.2",
              "code": "FL-3.1.2",
              "loCode": "FL-3.1.2",
              "title": "Value of Static Testing (10 Qs)",
              "title_vi": "Giá trị của Kiểm thử Tĩnh (10 câu)",
              "keyPoints": [
                "Detects defects in earliest SDLC phases before costly rework propagates.",
                "Finds defects dynamic testing CANNOT find (unreachable code, unimplemented design patterns, defects in non-executable docs).",
                "Builds shared understanding among stakeholders and lowers total project cost."
              ],
              "keyPoints_vi": [
                "Phát hiện khuyết tật ở các giai đoạn sớm nhất của SDLC trước khi lỗi lan rộng gây tốn kém.",
                "Tìm ra các lỗi kiểm thử động KHÔNG tìm được (mã không thể chạy tới/dead code, mẫu thiết kế chưa cài đặt, lỗi trong tài liệu phi thực thi).",
                "Tạo hiểu biết chung giữa các bên liên quan và giảm tổng chi phí dự án."
              ],
              "examples": [
                "istqb-a-15",
                "istqb-d-16",
                "de03-25",
                "de07-15"
              ],
              "children": [
                {
                  "id": "ch3-3.1.2-leaf",
                  "code": "Benefits",
                  "loCode": "FL-3.1.2",
                  "title": "Earliest defect detection, finds non-executable/unreachable-code defects, shared understanding, lower cost",
                  "title_vi": "Phát hiện sớm nhất, bắt lỗi tài liệu & dead code, đồng thuận hiểu biết, giảm chi phí",
                  "keyPoints": [
                    "Prevents defects from being embedded into downstream artifacts."
                  ],
                  "keyPoints_vi": [
                    "Ngăn lỗi truyền từ yêu cầu sang thiết kế và mã nguồn."
                  ]
                }
              ],
              "traps": [
                "Watch for the word 'LATER': Static testing lowers costs by finding defects EARLIER in the SDLC, never 'later' (istqb-a-15, de02-17)!"
              ],
              "traps_vi": [
                "Cảnh giác bẫy chữ 'MUỘN HƠN (LATER)': Kiểm thử tĩnh tiết kiệm chi phí nhờ phát hiện lỗi SỚM, không bao giờ là phát hiện muộn (istqb-a-15)!"
              ],
              "qaExamples": [
                {
                  "id": "istqb-d-16",
                  "en": "Static–Dynamic Defect Overlap: Dynamic testing can identify SOME defects found by static testing (e.g., runnable logic bugs), but NOT ALL of them (e.g., dead code or doc defects).",
                  "vi": "Giao thoa tập lỗi Tĩnh – Động: Kiểm thử động tìm được MỘT SỐ lỗi mà kiểm thử tĩnh bắt được, nhưng KHÔNG PHẢI TẤT CẢ (như dead code hay lỗi tài liệu)."
                },
                {
                  "id": "de03-25",
                  "en": "Agile Velocity Boost: Better user-story refinement reviews directly increase development productivity (higher burndown velocity) by preventing rework.",
                  "vi": "Tăng Velocity nhóm Agile: Review làm rõ user story hiệu quả giúp tăng trực tiếp năng suất phát triển nhờ giảm làm lại."
                }
              ]
            },
            {
              "id": "ch3-3.1.3",
              "code": "FL-3.1.3",
              "loCode": "FL-3.1.3",
              "title": "Static vs. Dynamic & Typical Defects (8 Qs)",
              "title_vi": "So sánh Tĩnh vs Động & Lỗi điển hình (8 câu)",
              "keyPoints": [
                "Static finds defects DIRECTLY and measures static metrics (complexity, maintainability); Dynamic triggers FAILURES on running code and measures runtime metrics (performance).",
                "Typical static defects: Requirement ambiguities/contradictions/omissions, poor modularization/DB structure, undeclared variables, dead/duplicate code, high cyclomatic complexity, interface mismatches, buffer overflows, test coverage gaps."
              ],
              "keyPoints_vi": [
                "Tĩnh tìm khuyết tật TRỰC TIẾP & đo chỉ số tĩnh (độ phức tạp, bảo trì); Động kích hoạt SỰ CỐ trên mã chạy & đo chỉ số lúc chạy (hiệu năng).",
                "Lỗi dễ/rẻ tìm bằng kiểm thử tĩnh: Yêu cầu mơ hồ/mâu thuẫn/thiếu sót, phân rã thiết kế/CSDL kém, biến chưa khai báo, code thừa/trùng, độ phức tạp cao, lệch tham số giao diện, tràn bộ đệm, lỗ hổng phủ test."
              ],
              "traps": [
                "Static testing CANNOT find runtime failures (e.g., memory leaks under load or response time latency) — it finds defects directly.",
                "Deadlocks & race conditions are runtime concurrency issues (NOT static analysis defects — de05-40); static testing does NOT strictly 'MUST' run before dynamic testing (ctfl4-s4-17)."
              ],
              "traps_vi": [
                "Kiểm thử tĩnh KHÔNG thể bắt sự cố runtime (như rò rỉ bộ nhớ khi chịu tải hay độ trễ phản hồi) — nó tìm trực tiếp khuyết tật.",
                "Deadlocks & race conditions là lỗi luồng lúc chạy động (KHÔNG phải lỗi static analysis — de05-40); kiểm thử tĩnh không mang tính 'BẮT BUỘC (must)' làm trước động (ctfl4-s4-17)."
              ],
              "examples": [
                "istqb-b-15",
                "istqb-c-15",
                "istqb-a-a12",
                "de05-40",
                "ctfl4-s4-17"
              ],
              "children": [
                {
                  "id": "ch3-3.1.3-leaf",
                  "code": "Comparison",
                  "loCode": "FL-3.1.3",
                  "title": "Static = finds defects directly (ambiguity, dead code, complexity); Dynamic = triggers runtime failures",
                  "title_vi": "Tĩnh = tìm lỗi trực tiếp (mơ hồ, dead code, phức tạp); Động = kích hoạt sự cố khi chạy",
                  "keyPoints": [
                    "Static and dynamic testing complement each other."
                  ],
                  "keyPoints_vi": [
                    "Kiểm thử tĩnh và động bổ trợ lẫn nhau."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-b-15",
                  "en": "Exclusively Static Defect: Code with no path reaching it (unreachable/dead code) can be found by static testing but NEVER by dynamic testing (whereas missing features & UI usability can be found by both).",
                  "vi": "Lỗi chỉ Tĩnh mới bắt được: Nhánh mã không có đường chạy tới (unreachable code) chỉ kiểm thử tĩnh mới tìm ra, kiểm thử động không thể chạm tới."
                },
                {
                  "id": "istqb-c-15",
                  "en": "Static vs. Dynamic Defect Split: Unused variables, contradicting design specs & unreachable paths = Static; slow response time & excessive report RAM = Dynamic.",
                  "vi": "Phân loại lỗi Tĩnh vs. Động: Biến khai báo không dùng, mâu thuẫn thiết kế & nhánh chết = Tĩnh; phản hồi chậm & ngốn RAM = Động."
                }
              ]
            }
          ]
        },
        {
          "id": "ch3-3.2",
          "code": "3.2 (42 Qs)",
          "title": "Feedback & Review Process (ISO 20246)",
          "title_vi": "3.2. Phản hồi & Quy trình Review (ISO 20246)",
          "subtitle": "Feedback · 5 Steps · Roles · Types · Success",
          "subtitle_vi": "Phản hồi sớm · 5 Bước · 6 Vai trò · 4 Loại Review",
          "keyPoints": [
            "Structured review workflow, clearly separated roles, 4 review formality levels, and cultural/process success factors."
          ],
          "keyPoints_vi": [
            "Quy trình review chuẩn, phân tách rõ 6 vai trò, 4 mức độ trang trọng và các yếu tố giúp review thành công."
          ],
          "children": [
            {
              "id": "ch3-3.2.1",
              "code": "FL-3.2.1",
              "loCode": "FL-3.2.1",
              "title": "Early & Frequent Stakeholder Feedback (12 Qs)",
              "title_vi": "Lợi ích phản hồi sớm & thường xuyên (12 câu)",
              "keyPoints": [
                "Prevents requirement misunderstandings, costly rework, missed deadlines, and blame games.",
                "Ensures product delivers highest business value and keeps focus on critical risks."
              ],
              "keyPoints_vi": [
                "Phòng tránh hiểu lầm yêu cầu, làm lại tốn kém, trễ hạn và đổ lỗi qua lại.",
                "Đảm bảo sản phẩm tập trung vào tính năng giá trị nghiệp vụ cao và rủi ro trọng yếu."
              ],
              "examples": [
                "istqb-a-16",
                "istqb-b-16",
                "istqb-c-16",
                "ctfl4-s3-16",
                "de10-28"
              ],
              "children": [
                {
                  "id": "ch3-3.2.1-leaf",
                  "code": "Feedback",
                  "loCode": "FL-3.2.1",
                  "title": "Avoids misunderstandings, cuts costly rework, prevents blame, aligns focus on highest business value",
                  "title_vi": "Tránh hiểu nhầm, giảm làm lại tốn kém, tránh đổ lỗi, tập trung giá trị cao nhất",
                  "keyPoints": [
                    "Core principle of Agile and shift-left collaboration."
                  ],
                  "keyPoints_vi": [
                    "Nguyên lý cốt lõi của Agile và cộng tác shift-left."
                  ]
                }
              ],
              "traps": [
                "Early feedback does NOT mean 'Product Owners can change requirements unlimited times without constraint' (istqb-c-16) or 'UAT is no longer needed' (de10-28)."
              ],
              "traps_vi": [
                "Phản hồi sớm KHÔNG có nghĩa 'PO được đổi yêu cầu vô hạn lần tùy thích' (istqb-c-16) hay 'bỏ luôn kiểm thử chấp nhận UAT' (de10-28)."
              ],
              "qaExamples": [
                {
                  "id": "istqb-b-16",
                  "en": "Core v4.0 Feedback Benefits: Facilitates early communication of potential quality issues and ensures stakeholder requirement changes are understood & implemented sooner (istqb-c-16).",
                  "vi": "Lợi ích cốt lõi v4.0: Giúp trao đổi sớm các vấn đề chất lượng tiềm ẩn và hiểu/triển khai sớm các thay đổi yêu cầu của stakeholder."
                },
                {
                  "id": "ctfl4-s3-16",
                  "en": "Product Vision Alignment: Ensures stakeholders' vision for the product is realized, avoiding building the wrong solution.",
                  "vi": "Hiện thực đúng tầm nhìn: Đảm bảo tầm nhìn sản phẩm (product vision) của stakeholder được hiện thực hóa chính xác."
                }
              ]
            },
            {
              "id": "ch3-3.2.2",
              "code": "FL-3.2.2",
              "loCode": "FL-3.2.2",
              "title": "5 Review Process Activities (8 Qs)",
              "title_vi": "5 Hoạt động trong Quy trình Review (8 câu)",
              "keyPoints": [
                "1. Planning: Define scope (purpose, work product, quality characteristics), exit criteria, standards, effort, timeframes.",
                "2. Review initiation: Distribute work product, clarify roles & responsibilities, check entry criteria.",
                "3. Individual review: Reviewers evaluate using techniques (e.g., checklist-based, scenario-based) and log anomalies/questions.",
                "4. Communication & analysis: Discuss logged anomalies (review meeting), classify status, assign ownership & actions.",
                "5. Fixing & reporting: Log confirmed defect reports, track fixes until exit criteria met, accept product, report results."
              ],
              "keyPoints_vi": [
                "1. Lập kế hoạch (Planning): xác định phạm vi, mục tiêu, tiêu chí thoát, chuẩn áp dụng, công sức & thời hạn.",
                "2. Khởi tạo review (Initiation): phân phối tài liệu, làm rõ vai trò & trách nhiệm, kiểm tra điều kiện vào.",
                "3. Review cá nhân (Individual review): từng reviewer tự đánh giá theo kỹ thuật (checklist, scenario...) và ghi nhận bất thường.",
                "4. Trao đổi & phân tích (Communication & analysis): họp phân tích các bất thường, chốt trạng thái, người chịu trách nhiệm.",
                "5. Sửa & báo cáo (Fixing & reporting): tạo defect report cho lỗi đã xác nhận, theo dõi sửa tới khi đạt exit criteria & báo cáo."
              ],
              "traps": [
                "Anomalies are logged DURING Individual Review (step 3) and evaluated/decided DURING Communication & Analysis (step 4).",
                "Checklists are distributed at Review Initiation (de02-34), anomalies outside the checklist MUST still be logged (de01-33), and formal defect reports are created in Fixing & Reporting (step 5 — de04-17)."
              ],
              "traps_vi": [
                "Bất thường (anomalies) được ghi lại ở bước 3 (Individual Review) và được phân tích/quyết định ở bước 4 (Communication & Analysis).",
                "Checklist phát ở bước Khởi tạo (de02-34), thấy lỗi ngoài checklist VẪN PHẢI ghi nhận (de01-33), và lập defect report chính thức thuộc bước 5 Sửa & Báo cáo (de04-17)."
              ],
              "examples": [
                "istqb-b-17",
                "istqb-d-17",
                "ctfl4-s3-18",
                "de08-8",
                "de01-33"
              ],
              "children": [
                {
                  "id": "ch3-3.2.2-leaf",
                  "code": "5 Activities",
                  "loCode": "FL-3.2.2",
                  "title": "1. Planning -> 2. Initiation -> 3. Individual review -> 4. Communication/analysis -> 5. Fixing/reporting",
                  "title_vi": "1. Lập kế hoạch -> 2. Khởi tạo -> 3. Review cá nhân -> 4. Trao đổi & phân tích -> 5. Sửa & báo cáo",
                  "keyPoints": [
                    "Follows ISO/IEC 20246 review workflow."
                  ],
                  "keyPoints_vi": [
                    "Tuân theo quy trình chuẩn ISO/IEC 20246."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-b-17",
                  "en": "5-Step Activity Match: Exit criteria = Planning; granting document access = Initiation; logging anomalies = Individual review; deciding status & ownership = Communication & analysis.",
                  "vi": "Ghép 5 bước chuẩn: Đặt exit criteria = Planning; cấp quyền mở tài liệu = Initiation; tìm bất thường = Individual review; chốt trạng thái/người sở hữu = Communication & analysis."
                },
                {
                  "id": "de08-8",
                  "en": "Checklist Review of Test Cases: Cross-checking 4 login TCs against rules & a 3-item checklist catches a missing blank-password error test and inconsistent field names ('User Id' vs 'User Name').",
                  "vi": "Review Test Case bằng Checklist: Đối chiếu 4 TC đăng nhập với bảng quy tắc phát hiện thiếu TC bỏ trống mật khẩu và dùng lệch tên trường ('User Id' vs 'User Name')."
                }
              ]
            },
            {
              "id": "ch3-3.2.3",
              "code": "FL-3.2.3",
              "loCode": "FL-3.2.3",
              "title": "Principal Review Roles (12 Qs)",
              "title_vi": "6 Vai trò chính trong Review (12 câu)",
              "keyPoints": [
                "Manager: Decides what to review, allocates resources, time, and budget.",
                "Author: Creates and fixes the work product under review.",
                "Moderator (Facilitator): Runs review meeting, mediates discussions, manages time, ensures safe/constructive atmosphere.",
                "Scribe (Recorder): Collates anomalies from reviewers and records new anomalies, decisions & action items.",
                "Reviewer: Subject-matter/technical/business experts who inspect product and log anomalies.",
                "Review Leader: Overall responsibility for review planning (who, when, where)."
              ],
              "keyPoints_vi": [
                "Manager (Quản lý): quyết định tài liệu nào cần review, cấp nguồn lực, thời gian & ngân sách.",
                "Author (Tác giả): người tạo ra và sửa lại sản phẩm được review.",
                "Moderator (Điều phối viên): điều hành buổi họp review, kiểm soát thời gian & giữ bầu không khí an toàn/xây dựng.",
                "Scribe (Thư ký): tổng hợp bất thường từ reviewers, ghi chép quyết định & hành động.",
                "Reviewer (Người đánh giá): chuyên gia kỹ thuật/nghiệp vụ đọc kiểm và ghi nhận bất thường.",
                "Review Leader (Trưởng nhóm review): chịu trách nhiệm tổng thể lập lịch (ai, khi nào, ở đâu)."
              ],
              "traps": [
                "In formal Inspections, the Author CANNOT act as Review Leader or Scribe; Moderator controls meeting effectiveness (not Manager).",
                "Overall responsibility = Review Leader (NOT Manager — istqb-a-a14); safe meeting environment = Moderator/Facilitator; job titles like 'Developer', 'Tester', 'Chairperson' are NOT review roles (de01-39, istqb-d-18)."
              ],
              "traps_vi": [
                "Trong Inspection trang trọng, Author KHÔNG được làm Review Leader hay Scribe; Moderator điều phối hiệu quả buổi họp (không phải Manager).",
                "Chịu trách nhiệm tổng thể = Review Leader (không phải Manager — istqb-a-a14); giữ không khí họp an toàn = Moderator/Facilitator; 'Developer', 'Tester', 'Chairperson' KHÔNG phải vai trò review (istqb-d-18)."
              ],
              "examples": [
                "istqb-b-18",
                "istqb-d-18",
                "istqb-a-a14",
                "ctfl4-s3-15",
                "de03-30"
              ],
              "children": [
                {
                  "id": "ch3-3.2.3-leaf",
                  "code": "6 Roles",
                  "loCode": "FL-3.2.3",
                  "title": "Manager (resources) | Author (fixes) | Moderator (runs meeting) | Scribe (records) | Reviewer (finds bugs) | Leader (who/when/where)",
                  "title_vi": "Manager (nguồn lực) | Author (sửa) | Moderator (điều phối họp) | Scribe (ghi chép) | Reviewer (tìm lỗi) | Leader (ai/khi/đâu)",
                  "keyPoints": [
                    "Clear role separation maximizes review objectivity."
                  ],
                  "keyPoints_vi": [
                    "Phân tách vai trò rõ ràng tăng tính khách quan khi review."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-d-18",
                  "en": "Moderator (Facilitator) Role: Ensures effective running of review meetings and creates a safe environment where everyone can speak freely.",
                  "vi": "Vai trò Moderator (Facilitator): Đảm bảo điều hành buổi họp hiệu quả và tạo môi trường an toàn để mọi thành viên tự do nêu ý kiến."
                },
                {
                  "id": "istqb-b-18",
                  "en": "Manager vs. Review Leader vs. Scribe: Manager allocates staff/time; Review Leader schedules when/where & holds overall responsibility; Scribe records decisions & open issues.",
                  "vi": "Phân định Manager – Review Leader – Scribe: Manager cấp người/thời gian; Review Leader xếp lịch khi nào/ở đâu & chịu trách nhiệm chung; Scribe ghi biên bản & open issues."
                }
              ]
            },
            {
              "id": "ch3-3.2.4",
              "code": "FL-3.2.4 & 3.2.5",
              "loCode": "FL-3.2.4",
              "title": "4 Review Types (3 Qs) & Success Factors (5 Qs)",
              "title_vi": "4 Loại Review (3 câu) & Yếu tố thành công (5 câu)",
              "keyPoints": [
                "1. Informal review: No defined formal process/output; cheap way to spot anomalies (e.g., buddy check, pair review).",
                "2. Walkthrough: Led by AUTHOR; goals = educate team, achieve consensus, generate ideas, detect anomalies; individual prep optional.",
                "3. Technical review: Technically qualified peers, led by MODERATOR (author doesn't lead); goals = technical consensus & decisions.",
                "4. Inspection: Most formal; follows full defined process, uses entry/exit criteria & checklists, collects metrics for SDLC improvement; author CANNOT be leader or scribe.",
                "Success factors: Clear objectives & exit criteria (never evaluate participants!), right review type, small chunks, adequate prep time, management support, learning culture."
              ],
              "keyPoints_vi": [
                "1. Informal review: không có quy trình chuẩn hay biên bản trang trọng; chi phí thấp (vd: buddy check, pair review).",
                "2. Walkthrough: do AUTHOR dẫn dắt; mục tiêu đào tạo, tạo đồng thuận, tìm ý tưởng & phát hiện lỗi; chuẩn bị trước là tùy chọn.",
                "3. Technical review: đồng nghiệp đủ trình độ kỹ thuật, do MODERATOR dẫn; mục tiêu chốt quyết định & đồng thuận kỹ thuật.",
                "4. Inspection: trang trọng nhất; theo đủ quy trình, dùng tiêu chí vào/ra & checklist, thu thập số liệu cải tiến SDLC; Author KHÔNG được làm leader hay scribe.",
                "Yếu tố thành công: Mục tiêu & exit criteria rõ (tuyệt đối KHÔNG dùng để đánh giá nhân sự!), chọn đúng loại review, chia nhỏ tài liệu, đủ thời gian chuẩn bị, văn hóa học hỏi."
              ],
              "traps": [
                "Walkthrough is led by AUTHOR; Technical review & Inspection are led by MODERATOR; Management/Audit is NOT a review type in this list.",
                "Even WITH a scribe, individual prep & a report, if the AUTHOR leads the meeting it is a WALKTHROUGH (istqb-a-17)! Also watch for 'FAILURES found in reviews' — reviews find DEFECTS/anomalies, never failures (istqb-a-18)!"
              ],
              "traps_vi": [
                "Walkthrough do AUTHOR dẫn; Technical review & Inspection do MODERATOR dẫn; Management/Audit KHÔNG nằm trong 4 loại review này.",
                "Dù có đủ Scribe, chuẩn bị cá nhân và báo cáo, hễ AUTHOR chủ trì cuộc họp thì chắc chắn là WALKTHROUGH (istqb-a-17)! Và review chỉ tìm DEFECTS/anomalies, bẫy ghi 'tìm thấy FAILURES' là SAI (istqb-a-18)!"
              ],
              "examples": [
                "istqb-a-17",
                "istqb-c-17",
                "istqb-a-18",
                "istqb-c-18",
                "ctfl4-s4-16"
              ],
              "children": [
                {
                  "id": "ch3-3.2.4-leaf",
                  "code": "Types & Keys",
                  "loCode": "FL-3.2.4",
                  "title": "Informal (ad-hoc) | Walkthrough (Author-led) | Technical (Moderator-led peers) | Inspection (formal + metrics); NEVER evaluate staff",
                  "title_vi": "Informal (tự do) | Walkthrough (Author dẫn) | Technical (Moderator dẫn đồng nghiệp) | Inspection (chuẩn + metrics); KHÔNG đánh giá nhân viên",
                  "keyPoints": [
                    "Keep chunks small so reviewers stay focused and thorough."
                  ],
                  "keyPoints_vi": [
                    "Chia nhỏ phần tài liệu để người review đọc kỹ và giữ tập trung."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-a-17",
                  "en": "Walkthrough Fingerprint: A review featuring individual prep, a scribe, and a review report — with the meeting led by the Author — is a Walkthrough (educating reviewers is also unique to Walkthroughs, istqb-c-17).",
                  "vi": "Dấu hiệu nhận diện Walkthrough: Có chuẩn bị trước, có thư ký và báo cáo nhưng buổi họp do Tác giả (Author) dẫn dắt -> chắc chắn là Walkthrough."
                },
                {
                  "id": "ctfl4-s4-16",
                  "en": "Review Success Factors: Sending specs the night before violates adequate preparation time; review large docs in small chunks, and management supports (not sits in as reviewers, istqb-c-18).",
                  "vi": "Yếu tố thành công của Review: Gửi tài liệu sát đêm trước vi phạm thời gian chuẩn bị; tài liệu lớn phải chia phần nhỏ (small chunks), quản lý hỗ trợ nguồn lực chứ không ngồi làm reviewer."
                }
              ]
            }
          ]
        }
      ]
    }
  },
  {
    "chapter": "Chapter 4",
    "shortLabel": "Ch.4 Test Techniques (161 Qs)",
    "shortLabel_vi": "Ch.4 Kỹ thuật Test (161 câu)",
    "questionCount": 161,
    "root": {
      "id": "ch4-root",
      "code": "Chapter 4",
      "title": "Test Analysis and Design (161 Qs)",
      "title_vi": "Chương 4: Phân tích & Thiết kế Kiểm thử (161 câu)",
      "subtitle": "FL-4.1.1 → FL-4.5.3",
      "subtitle_vi": "Hộp đen · Hộp trắng · Kinh nghiệm · Cộng tác",
      "keyPoints": [
        "Three classic technique categories (Black-box, White-box, Experience-based) plus Collaboration-based approaches (User Stories, AC, ATDD).",
        "Highest-weight practical calculation chapter in CTFL exams (EP, BVA, Decision Tables, State Transitions, Coverage)."
      ],
      "keyPoints_vi": [
        "Ba nhóm kỹ thuật chính (Black-box, White-box, Experience-based) cùng Tiếp cận dựa trên Cộng tác (User Stories, AC, ATDD).",
        "Chương chiếm tỷ trọng bài tập tính toán cao nhất trong đề CTFL (EP, BVA, Bảng quyết định, Chuyển trạng thái, Độ phủ)."
      ],
      "children": [
        {
          "id": "ch4-4.1",
          "code": "4.1 (21 Qs)",
          "title": "Test Techniques Overview",
          "title_vi": "4.1. Tổng quan các Kỹ thuật Kiểm thử",
          "subtitle": "Black-Box · White-Box · Experience-Based",
          "subtitle_vi": "Hộp đen · Hộp trắng · Kinh nghiệm",
          "keyPoints": [
            "Categories differ by their test basis and source of test conditions."
          ],
          "keyPoints_vi": [
            "Các nhóm kỹ thuật phân biệt theo nguồn test basis và cách suy dẫn test conditions."
          ],
          "children": [
            {
              "id": "ch4-4.1.1",
              "code": "FL-4.1.1",
              "loCode": "FL-4.1.1",
              "title": "Three Technique Categories (14 Qs + NO_LO)",
              "title_vi": "3 Nhóm kỹ thuật kiểm thử (14 câu + NO_LO)",
              "keyPoints": [
                "Black-box (specification-based): Based on specified behavior without internal code knowledge; tests remain valid even if implementation changes.",
                "White-box (structure-based): Based on internal structure & processing; created after design/code exists.",
                "Experience-based: Relies on tester's knowledge, intuition & past defects; complements black-box & white-box.",
                "CTFL v4.0 catalog (de07-bs1): 4 Black-box (EP, BVA, Decision Table, State Transition) + 2 White-box (Statement, Branch) + 3 Experience-based (Error Guessing, Exploratory, Checklist)."
              ],
              "keyPoints_vi": [
                "Black-box (dựa trên đặc tả): dựa vào hành vi quy định, không nhìn cấu trúc code; test case vẫn dùng lại được nếu đổi cài đặt bên trong.",
                "White-box (dựa trên cấu trúc): dựa vào cấu trúc & xử lý bên trong; chỉ thiết kế được sau khi đã có thiết kế/mã nguồn.",
                "Experience-based (dựa trên kinh nghiệm): tận dụng kiến thức, trực giác & lịch sử lỗi của tester; bổ trợ cho Black-box và White-box.",
                "Danh mục chuẩn CTFL v4.0 (de07-bs1): 4 Hộp đen (EP, BVA, Decision Table, State Transition) + 2 Hộp trắng (Statement, Branch) + 3 Kinh nghiệm (Error Guessing, Exploratory, Checklist)."
              ],
              "traps": [
                "Coverage = (covered items / total identified coverage items) * 100% (de05-bs1); no single technique suffices for mission-critical systems."
              ],
              "traps_vi": [
                "Độ phủ = (số coverage item đã phủ / tổng số coverage item xác định) * 100% (de05-bs1); hệ thống trọng yếu cần kết hợp nhiều kỹ thuật."
              ],
              "examples": [
                "istqb-b-19",
                "istqb-c-19",
                "de05-bs1",
                "de07-bs1",
                "de08-14",
                "de09-8"
              ],
              "children": [
                {
                  "id": "ch4-4.1.1-leaf",
                  "code": "Categories",
                  "loCode": "FL-4.1.1",
                  "title": "Black-Box (specs, implementation-independent) | White-Box (internal code/flow) | Experience-Based (tester skill)",
                  "title_vi": "Hộp đen (đặc tả, độc lập code) | Hộp trắng (cấu trúc code/luồng) | Kinh nghiệm (kỹ năng tester)",
                  "keyPoints": [
                    "Select techniques based on risk, test basis availability, and test level."
                  ],
                  "keyPoints_vi": [
                    "Chọn kỹ thuật tùy theo rủi ro, độ sẵn có của test basis và cấp độ kiểm thử."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-b-19",
                  "en": "Decision Table vs. Branch Testing: Decision Table (black-box) tests business rules from specs anytime; Branch Testing (white-box) tests control-flow edges only after code/design exists.",
                  "vi": "Decision Table vs. Branch Testing: Decision Table (hộp đen) dựa trên quy tắc nghiệp vụ; Branch Testing (hộp trắng) dựa trên luồng điều khiển sau khi có thiết kế/mã nguồn."
                },
                {
                  "id": "de05-bs1",
                  "en": "Coverage Formula: Coverage = (exercised coverage items / total identified coverage items) × 100% — applies to both black-box and white-box, NOT pass rate.",
                  "vi": "Công thức Độ phủ chuẩn: Coverage = (số coverage item đã thực thi / tổng số coverage item xác định) × 100% — không phải tỷ lệ test pass."
                }
              ]
            }
          ]
        },
        {
          "id": "ch4-4.2",
          "code": "4.2 (65 Qs)",
          "title": "Black-Box Test Techniques",
          "title_vi": "4.2. Các Kỹ thuật Kiểm thử Hộp đen",
          "subtitle": "EP · BVA · Decision Table · State Transition · Use Case",
          "subtitle_vi": "Phân vùng · Giá trị biên · Bảng QĐ · Trạng thái · Use Case",
          "keyPoints": [
            "Systematic behavioral techniques deriving minimal yet effective test sets from requirements/models."
          ],
          "keyPoints_vi": [
            "Các kỹ thuật hành vi có hệ thống giúp sinh bộ test gọn mà phủ tối đa từ đặc tả/mô hình."
          ],
          "children": [
            {
              "id": "ch4-4.2.1",
              "code": "FL-4.2.1",
              "loCode": "FL-4.2.1",
              "title": "Equivalence Partitioning — EP (20 Qs)",
              "title_vi": "Phân vùng tương đương — EP (20 câu)",
              "keyPoints": [
                "Divides data (inputs, outputs, configs, time, internal values) into non-overlapping, non-empty partitions processed identically.",
                "Coverage items = valid AND invalid partitions. 100% EP = every partition exercised >= 1 time.",
                "Test INVALID partitions in isolation (one invalid value at a time) to avoid defect masking.",
                "Multiple input sets: 'Each Choice' coverage hits each partition from each input at least once (min tests = max partition count among inputs).",
                "Constrained Each-Choice exception (istqb-a-20): Cross-input constraints forbidding combinations increase min tests above max(partitions)! Drop-downs include 'no selection' as an invalid partition (ctfl4-s4-25); UI restrictions blocking negatives/decimals remove impossible partitions (de03-26)."
              ],
              "keyPoints_vi": [
                "Chia dữ liệu (đầu vào, đầu ra, cấu hình, thời gian, biến nội bộ) thành các phân vùng KHÔNG giao nhau, khác rỗng được xử lý như nhau.",
                "Coverage item = cả phân vùng hợp lệ (valid) lẫn KHÔNG hợp lệ (invalid). 100% EP = chạm mỗi phân vùng >= 1 lần.",
                "Kiểm tra các phân vùng INVALID tách riêng từng cái một để tránh che khuất lỗi (defect masking).",
                "Nhiều biến đầu vào: Độ phủ 'Each Choice' cần số test tối thiểu = số phân vùng lớn nhất của một đầu vào bất kỳ.",
                "Ngoại lệ ràng buộc chéo Each-Choice (istqb-a-20): Nếu quy tắc cấm ghép một số phân vùng thì số test tối thiểu sẽ lớn hơn max(số phân vùng)! Drop-down tính thêm phân vùng 'chưa chọn' (ctfl4-s4-25); UI khóa phím chặn âm/thập phân thì không tính phân vùng đó (de03-26)."
              ],
              "traps": [
                "Don't combine two invalid inputs in one test case (defect masking hides whether the second invalid check works)."
              ],
              "traps_vi": [
                "Không gộp hai giá trị invalid vào chung một test case (sẽ che khuất lỗi nếu kiểm tra đầu tiên chặn trước)."
              ],
              "examples": [
                "istqb-a-20",
                "istqb-b-20",
                "de02-40",
                "de07-29",
                "ctfl4-s4-25"
              ],
              "children": [
                {
                  "id": "ch4-4.2.1-leaf",
                  "code": "EP Rules",
                  "loCode": "FL-4.2.1",
                  "title": "Valid + Invalid partitions; test invalid in isolation; Each Choice min tests = max(partitions of any input)",
                  "title_vi": "Phân vùng Valid + Invalid; test Invalid riêng lẻ; Each Choice tối thiểu = max(số phân vùng mỗi input)",
                  "keyPoints": [
                    "Partitions must cover the full domain without gaps or overlaps."
                  ],
                  "keyPoints_vi": [
                    "Các phân vùng phải phủ kín miền giá trị, không hở và không chồng lấn."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-a-20",
                  "en": "Constrained Each-Choice: Floor {ground, 1st, 2nd+} (3) & Garden {no, small, large} (3) where ONLY ground has gardens -> (ground,small), (ground,large), (1st,no), (2nd+,no) = 4 TCs (not 3!).",
                  "vi": "Each-Choice có ràng buộc: Tầng {trệt, lầu 1, lầu 2+} & Vườn {không, nhỏ, lớn} với luật chỉ tầng trệt có vườn -> cần tối thiểu 4 TCs thay vì 3!"
                },
                {
                  "id": "de07-29",
                  "en": "Cumulative Tax Brackets: £4,000 free + next £1,500 (10%) + next £28,000 (22%) -> cumulative 22% bracket is [£5,501..£33,500], so {5800, 28000, 32000} share ONE partition.",
                  "vi": "Biểu thuế lũy tiến cộng dồn: £4,000 đầu + £1,500 tiếp + £28,000 tiếp -> bậc 22% thực chất là [£5,501..£33,500], nên {5800, 28000, 32000} cùng 1 phân vùng."
                }
              ]
            },
            {
              "id": "ch4-4.2.2",
              "code": "FL-4.2.2",
              "loCode": "FL-4.2.2",
              "title": "Boundary Value Analysis — BVA (13 Qs)",
              "title_vi": "Phân tích Giá trị biên — BVA (13 câu)",
              "keyPoints": [
                "Applies ONLY to ordered (sequential/numeric) partitions using min and max boundaries.",
                "2-value BVA: 2 items per boundary -> boundary value + closest adjacent neighbor (e.g., for 10..20: {9, 10} and {20, 21}).",
                "3-value BVA: 3 items per boundary -> boundary + BOTH neighbors (e.g., for 10..20: {9, 10, 11} and {19, 20, 21}). Catch '=' vs '<=' bugs like 'if (x=10)'.",
                "Neighbor step = smallest input precision (±1 integer, ±0.1 decimal — de08-10). Single-value partition {12} under 3-val BVA yields 5 items {10,11,12,13,14} (istqb-a-a15); password length [6..12] has floor boundary 0 in {0..5} (istqb-b-21)."
              ],
              "keyPoints_vi": [
                "CHỈ áp dụng cho các phân vùng có thứ tự (ordered/số học) tại biên min và max.",
                "BVA 2 giá trị: mỗi biên lấy 2 điểm -> chính giá trị biên và láng giềng sát nhất ở vùng kế bên (vd 10..20: {9, 10} và {20, 21}).",
                "BVA 3 giá trị: mỗi biên lấy 3 điểm -> giá trị biên và CẢ 2 láng giềng hai bên (vd 10..20: {9, 10, 11} và {19, 20, 21}). Bắt được lỗi viết nhầm 'x == 10' thay vì 'x <= 10' tại x=9.",
                "Bước nhảy kề biên = độ chính xác nhỏ nhất của kiểu dữ liệu (±1 số nguyên, ±0.1 thập phân — de08-10). Phân vùng 1 điểm {12} với BVA 3 giá trị cho 5 điểm {10,11,12,13,14} (istqb-a-a15); độ dài mật khẩu [6..12] có cả biên sàn 0 của vùng {0..5} (istqb-b-21)."
              ],
              "traps": [
                "Always check whether the exam question asks for 2-value or 3-value BVA! 2-value misses 'x == 10' instead of 'x <= 10'; 3-value catches it with x=9."
              ],
              "traps_vi": [
                "Luôn đọc kỹ đề hỏi BVA 2 giá trị hay 3 giá trị! BVA 2 giá trị bỏ sót lỗi 'x == 10' thay vì 'x <= 10', còn BVA 3 giá trị bắt được nhờ x=9."
              ],
              "examples": [
                "istqb-a-21",
                "istqb-b-21",
                "istqb-c-21",
                "istqb-a-a15",
                "de08-10"
              ],
              "children": [
                {
                  "id": "ch4-4.2.2-leaf",
                  "code": "2-val vs 3-val",
                  "loCode": "FL-4.2.2",
                  "title": "Ordered ranges only; 2-value = {b, neighbor}; 3-value = {b-1, b, b+1} (catches = vs <= operator bugs)",
                  "title_vi": "Chỉ cho miền có thứ tự; 2-val = {biên, kề}; 3-val = {biên-1, biên, biên+1} (bắt lỗi toán tử = vs <=)",
                  "keyPoints": [
                    "Deduplicate boundary items if adjacent single-value partitions overlap."
                  ],
                  "keyPoints_vi": [
                    "Loại bỏ giá trị trùng nếu hai biên sát nhau giao nhau."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-a-21",
                  "en": "2-Value BVA Coverage %: 6 grade ranges (0–50, 51–60, ..., 91–100) have 12 boundaries; 6 tests {91,50,81,60,70,80} cover 6/12 = 50%.",
                  "vi": "Tính % phủ BVA 2 giá trị: 6 khoảng điểm từ 0 đến 100 có tổng 12 giá trị biên; chạy 6 điểm biên đạt 6/12 = 50%."
                },
                {
                  "id": "istqb-b-21",
                  "en": "Upgrading 2-Value to 3-Value BVA: For password length valid [6..12] (floor 0), 2-val covers {0,5,6,12,13}; adding {1, 4, 7, 11, 14} achieves 100% 3-value BVA.",
                  "vi": "Nâng từ BVA 2 điểm lên 3 điểm: Mật khẩu hợp lệ [6..12] (rỗng = 0), BVA 2 điểm đã có {0,5,6,12,13}; cần bổ sung {1, 4, 7, 11, 14}."
                }
              ]
            },
            {
              "id": "ch4-4.2.3",
              "code": "FL-4.2.3",
              "loCode": "FL-4.2.3",
              "title": "Decision Table Testing (16 Qs)",
              "title_vi": "Kiểm thử Bảng quyết định (16 câu)",
              "keyPoints": [
                "Models complex business rules/logic combinations: rows = conditions & actions, columns = decision rules.",
                "Limited-entry (T/F booleans) vs Extended-entry (ranges/discrete values). Notations: T, F, '-' (irrelevant), N/A (infeasible); Actions: X (occurs), blank.",
                "Coverage = (exercised FEASIBLE columns / total FEASIBLE columns) * 100%. Collapse/delete infeasible & merge '-' columns.",
                "Spec defect detection (istqb-c-22): Input matching 2 collapsed rules with conflicting actions = Contradiction; feasible input matching 0 rules = Omission."
              ],
              "keyPoints_vi": [
                "Mô hình hóa tổ hợp quy tắc nghiệp vụ phức tạp: hàng = điều kiện & hành động, cột = quy tắc quyết định (decision rules).",
                "Limited-entry (T/F) vs Extended-entry (khoảng giá trị/rời rạc). Ký hiệu: T, F, '-' (không liên quan), N/A (bất khả thi); Hành động: X (xảy ra), trống (không).",
                "Độ phủ = (số cột KHẢ THI đã test / tổng số cột KHẢ THI) * 100%. Xóa cột bất khả thi & gộp các cột có '-'.",
                "Bắt lỗi đặc tả bằng Bảng quyết định (istqb-c-22): Một đầu vào khớp 2 cột rút gọn có action trái nhau = Mâu thuẫn (Contradiction); không khớp cột nào = Thiếu sót (Omission)."
              ],
              "traps": [
                "Do NOT count infeasible/impossible combinations in total feasible columns; check whether a column already covers '-' cases."
              ],
              "traps_vi": [
                "KHÔNG tính các tổ hợp bất khả thi vào tổng số cột khả thi; kiểm tra xem cột đã phủ nhánh '-' chưa để tính đúng độ phủ."
              ],
              "examples": [
                "istqb-a-22",
                "istqb-b-22",
                "istqb-c-22",
                "de03-8",
                "de10-17"
              ],
              "children": [
                {
                  "id": "ch4-4.2.3-leaf",
                  "code": "Decision Tables",
                  "loCode": "FL-4.2.3",
                  "title": "Conditions + Actions -> Feasible Columns = coverage items; '-' merges rules; exclude N/A infeasible rules",
                  "title_vi": "Điều kiện + Hành động -> Cột khả thi = coverage items; '-' gộp cột; bỏ cột bất khả thi (N/A)",
                  "keyPoints": [
                    "Full table for N boolean conditions has 2^N raw columns before reduction."
                  ],
                  "keyPoints_vi": [
                    "Bảng đầy đủ với N điều kiện nhị phân có 2^N cột trước khi rút gọn."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-b-22",
                  "en": "Duplicate Column Hits Don't Add Coverage: Running 5 TCs on a 5-rule table where only 3 distinct columns (R2, R4, R5) are hit achieves 3/5 = 60% coverage.",
                  "vi": "Trùng cột không tăng độ phủ: Chạy 5 TC trên bảng 5 cột nhưng rơi trùng vào 3 cột (R2, R4, R5) thì độ phủ chỉ đạt 3/5 = 60%."
                },
                {
                  "id": "istqb-c-22",
                  "en": "Proving Contradictory Rules: Input (C1=F, C2=F, C3=F) matches BOTH R2(-,F,-)->Retake and R3(F,-,F)->Lessons simultaneously, proving a contradiction.",
                  "vi": "Chứng minh quy tắc mâu thuẫn: Bộ (F, F, F) khớp đồng thời cột R2(-,F,-) và cột R3(F,-,F) nhưng hai cột yêu cầu hành động khác nhau."
                }
              ]
            },
            {
              "id": "ch4-4.2.4",
              "code": "FL-4.2.4 & 4.2.5",
              "loCode": "FL-4.2.4",
              "title": "State Transition (14 Qs) & Use Case (2 Qs)",
              "title_vi": "Chuyển trạng thái (14 câu) & Use Case (2 câu)",
              "keyPoints": [
                "State diagram: states + valid transitions 'event [guard condition] / action'. State table (states x events) also reveals INVALID transitions (empty cells).",
                "3 State coverage levels (weak -> strong): (1) All States -> (2) Valid Transitions (0-switch, guarantees All States) -> (3) All Transitions (valid + attempted invalid; test 1 invalid per test case).",
                "Use Case Testing (FL-4.2.5): Exercises basic, alternative/exceptional, and error behaviors of user-system interactions.",
                "State diagram shows ONLY valid transitions (incl. self-loops — ctfl4-s4-28); State table shows invalid transitions too. If initial state is unknown, guaranteed coverage = min% across all possible start states (de09-9)."
              ],
              "keyPoints_vi": [
                "Sơ đồ trạng thái: states + chuyển hợp lệ 'event [điều kiện canh/guard] / action'. Bảng trạng thái (states x events) còn lộ rõ các chuyển KHÔNG hợp lệ (ô trống).",
                "3 mức phủ từ yếu -> mạnh: (1) All States -> (2) Valid Transitions (0-switch, đảm bảo All States) -> (3) All Transitions (hợp lệ + thử không hợp lệ; mỗi test thử tối đa 1 chuyển lỗi).",
                "Use Case Testing (FL-4.2.5): Thiết kế test cho luồng chính (basic), luồng thay thế/ngoại lệ (exceptional) và luồng lỗi (error).",
                "State diagram CHỈ vẽ chuyển hợp lệ (gồm cả vòng tự lặp — ctfl4-s4-28); State table hiện rõ cả chuyển không hợp lệ. Khi chưa biết trạng thái đầu, lấy min% trên mọi trạng thái xuất phát (de09-9)."
              ],
              "traps": [
                "Valid Transitions (0-switch) ONLY covers valid arrows; All Transitions ALSO tests invalid transitions (empty cells in state table)."
              ],
              "traps_vi": [
                "Valid Transitions (0-switch) CHỈ phủ các mũi tên hợp lệ; All Transitions phải kiểm cả các ô trống (chuyển không hợp lệ) trong state table."
              ],
              "examples": [
                "istqb-a-23",
                "istqb-b-23",
                "ctfl4-s4-28",
                "de03-23",
                "de09-9",
                "de02-18"
              ],
              "children": [
                {
                  "id": "ch4-4.2.4-leaf",
                  "code": "State & Use Case",
                  "loCode": "FL-4.2.4",
                  "title": "State: All States < Valid Transitions (0-switch) < All Transitions (valid + invalid) | Use Case: basic + exception + error",
                  "title_vi": "State: All States < Valid Transitions (0-switch) < All Transitions (cả lỗi) | Use Case: chính + ngoại lệ + lỗi",
                  "keyPoints": [
                    "Guard conditions must evaluate TRUE for guarded transitions to fire."
                  ],
                  "keyPoints_vi": [
                    "Điều kiện guard [condition] phải đúng thì bước chuyển có guard mới kích hoạt được."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-b-23",
                  "en": "Guarded Transitions & Infeasible Sequence: On a 3-item buffer (EMPTY, NOT FULL, FULL), 'Add, Add, Add, Remove, Remove' hits 5/5 (100%) valid transitions, whereas 4 consecutive 'Add's is infeasible.",
                  "vi": "Điều kiện Guard & Chuỗi bất khả thi: Với bộ đệm tối đa 3 phần tử, 'Add, Add, Add, Remove, Remove' phủ 5/5 (100%) chuyển hợp lệ; 'Add' lần 4 khi đã FULL là bất khả thi."
                },
                {
                  "id": "de09-9",
                  "en": "Unknown Initial State Coverage: Running 'ON -> Toggle -> ON -> OFF -> Toggle' on an ON/OFF switch (6 transitions) covers 4/6 (66%) from OFF and 5/6 (83%) from ON -> guaranteed = 66%.",
                  "vi": "Độ phủ bảo đảm khi chưa biết trạng thái đầu: Từ OFF đạt 4/6 (66%), từ ON đạt 5/6 (83%) -> mức phủ chắc chắn đạt ít nhất là 66%."
                }
              ]
            }
          ]
        },
        {
          "id": "ch4-4.3",
          "code": "4.3 (35 Qs)",
          "title": "White-Box Test Techniques",
          "title_vi": "4.3. Kỹ thuật Kiểm thử Hộp trắng",
          "subtitle": "Statement · Branch · Value",
          "subtitle_vi": "Độ phủ Câu lệnh · Nhánh · Giá trị & Giới hạn",
          "keyPoints": [
            "Code-structure coverage techniques and what they can or cannot detect."
          ],
          "keyPoints_vi": [
            "Các kỹ thuật phủ cấu trúc mã nguồn cùng điểm mạnh và điểm yếu của chúng."
          ],
          "children": [
            {
              "id": "ch4-4.3.1",
              "code": "FL-4.3.1 & 4.3.2",
              "loCode": "FL-4.3.2",
              "title": "Statement (11 Qs) vs. Branch Coverage (15 Qs)",
              "title_vi": "Độ phủ Câu lệnh (11 câu) vs Độ phủ Nhánh (15 câu)",
              "keyPoints": [
                "Statement testing: Coverage items = executable statements. 100% executes every statement >= 1 time, but CAN miss skipped false branches (e.g., 'if' without 'else') and data-dependent bugs (div by 0).",
                "Branch testing: Coverage items = control-flow transfers (both conditional True/False outcomes, switch cases, loop exit/continue, AND unconditional branches).",
                "Subsumption rule: 100% Branch Coverage GUARANTEES 100% Statement Coverage (in reachable code), NOT vice versa!",
                "v4.0 Branch Coverage counts BOTH conditional + unconditional branches (istqb-b-25). If Cov(T1)+Cov(T2) > 100%, they MUST overlap (istqb-b-24). Branch testing catches 0-iteration empty-loop bugs missed by statement testing (de03-37)."
              ],
              "keyPoints_vi": [
                "Statement testing: Coverage item = câu lệnh thực thi. 100% statement chạy qua mọi lệnh >= 1 lần, nhưng vẫn bỏ sót nhánh False không có 'else' và lỗi phụ thuộc dữ liệu (chia cho 0).",
                "Branch testing: Coverage item = các nhánh chuyển điều khiển trong CFG (cả True/False của if, switch/case, thoát/lặp vòng lặp và nhánh vô điều kiện).",
                "Quy tắc bao hàm: 100% Branch Coverage BAO HÀM 100% Statement Coverage (trong mã chạm tới được), NHƯNG chiều ngược lại KHÔNG đúng!",
                "Branch Coverage v4.0 đếm CẢ nhánh có điều kiện LẪN vô điều kiện (istqb-b-25). Nếu Cov(T1)+Cov(T2) > 100% thì chắc chắn có lệnh chạy trùng (istqb-b-24). Branch bắt được lỗi vòng lặp 0 lần mà Statement bỏ lọt (de03-37)."
              ],
              "traps": [
                "100% Statement/Branch coverage does NOT prove bug-free code — both miss missing requirements (defects of omission) and data-dependent bugs!"
              ],
              "traps_vi": [
                "Đạt 100% Statement/Branch vẫn KHÔNG bảo đảm hết lỗi — cả hai đều bỏ sót yêu cầu chưa được lập trình (lỗi thiếu sót) và lỗi phụ thuộc dữ liệu!"
              ],
              "examples": [
                "istqb-b-24",
                "istqb-b-25",
                "de05-31",
                "de04-35",
                "de07-1",
                "de03-37"
              ],
              "children": [
                {
                  "id": "ch4-4.3.1-leaf",
                  "code": "Subsumption",
                  "loCode": "FL-4.3.2",
                  "title": "100% Branch Coverage => 100% Statement Coverage (NOT vice versa); an 'if' without 'else' still has 2 branches (T/F)",
                  "title_vi": "100% Branch => 100% Statement (ngược lại KHÔNG đúng); lệnh 'if' không 'else' vẫn tính 2 nhánh (T/F)",
                  "keyPoints": [
                    "Always trace both True and False outcomes of every decision node."
                  ],
                  "keyPoints_vi": [
                    "Luôn đếm đủ cả hai ngả True và False tại mọi nút điều kiện."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-b-24",
                  "en": "Pigeonhole Statement Overlap: If T1 achieves 40% statement coverage and T2 achieves 65%, at least 5% of executable statements (≥1 statement) were run by BOTH tests.",
                  "vi": "Giao thoa độ phủ câu lệnh: T1 phủ 40%, T2 phủ 65% (tổng 105% > 100%) => ít nhất 5% câu lệnh thực thi được chạy bởi CẢ hai test."
                },
                {
                  "id": "de05-31",
                  "en": "Nested IF Without Outer ELSE: 'IF Age>18 { IF Male..ELSE.. }; IF Country==VN..ELSE..' needs only 2 TCs for 100% Statement, but 3 TCs for 100% Branch (adding Age≤18 — de04-35).",
                  "vi": "Lệnh IF lồng thiếu ELSE ngoài: Chỉ cần 2 TC để đạt 100% Statement, nhưng cần 3 TC để đạt 100% Branch (thêm TC cho nhánh Age ≤ 18 — de04-35)."
                }
              ]
            },
            {
              "id": "ch4-4.3.3",
              "code": "FL-4.3.3",
              "loCode": "FL-4.3.3",
              "title": "Value & Limits of White-Box Testing (9 Qs)",
              "title_vi": "Giá trị & Giới hạn của Kiểm thử Hộp trắng (9 câu)",
              "keyPoints": [
                "Strengths: Uses full actual implementation even when specs are vague/outdated; applicable statically (dry runs, pseudocode); yields objective coverage metrics.",
                "Weakness: Cannot detect defects of omission (requirements never implemented in code)."
              ],
              "keyPoints_vi": [
                "Điểm mạnh: Dựa vào mã cài đặt thật ngay cả khi đặc tả mơ hồ/lỗi thời; có thể làm tĩnh (dry run, pseudocode); cho số đo độ phủ khách quan.",
                "Điểm yếu: Không phát hiện được lỗi thiếu sót (yêu cầu bị bỏ quên hoàn toàn trong mã nguồn)."
              ],
              "examples": [
                "istqb-c-25",
                "istqb-d-25",
                "de05-13",
                "de05-20",
                "de09-7",
                "de10-30"
              ],
              "children": [
                {
                  "id": "ch4-4.3.3-leaf",
                  "code": "Pros vs Limit",
                  "loCode": "FL-4.3.3",
                  "title": "Strength: objective coverage, works with poor specs; Weakness: CANNOT detect unimplemented missing requirements",
                  "title_vi": "Mạnh: đo phủ khách quan, dùng khi đặc tả thiếu; Yếu: KHÔNG tìm ra tính năng bị lập trình thiếu",
                  "keyPoints": [
                    "Combine with black-box testing to catch missing functionality."
                  ],
                  "keyPoints_vi": [
                    "Phải kết hợp với Black-box testing để phát hiện các chức năng bị bỏ sót."
                  ]
                }
              ],
              "traps": [
                "Subsumption ONLY holds at 100%: 80% branch coverage does NOT guarantee 80% statement coverage (de09-7)! Also, white-box does NOT replace specifications (needed for expected results — de10-30)."
              ],
              "traps_vi": [
                "Quan hệ bao hàm CHỈ đúng ở mốc 100%: 80% branch coverage KHÔNG bảo đảm đạt 80% statement coverage (de09-7)! White-box vẫn cần đặc tả để biết kết quả kỳ vọng (de10-30)."
              ],
              "qaExamples": [
                {
                  "id": "de09-7",
                  "en": "Partial Coverage Fallacy: Achieving 80% branch coverage does NOT prove an '80% statement coverage' exit criterion is met because the unvisited 20% branch may hold >20% of statements.",
                  "vi": "Ngộ nhận suy diễn dưới 100%: Đạt 80% branch KHÔNG chứng minh đạt tiêu chí '80% statement' vì 20% nhánh chưa qua có thể chứa khối lệnh rất dài."
                },
                {
                  "id": "de05-13",
                  "en": "Omission Blind Spot: Partially implemented features cannot be detected by white-box techniques alone because missing code has zero statements/branches to cover.",
                  "vi": "Điểm mù lỗi thiếu sót: Tính năng mới cài đặt một phần không thể phát hiện nếu chỉ dùng white-box vì phần code thiếu không tồn tại để đo phủ."
                }
              ]
            }
          ]
        },
        {
          "id": "ch4-4.4",
          "code": "4.4 & 4.5 (40 Qs)",
          "title": "Experience-Based & Collaboration Approaches",
          "title_vi": "4.4 & 4.5. Kinh nghiệm & Cộng tác",
          "subtitle": "Error Guessing · Exploratory · Checklist · Stories · ATDD",
          "subtitle_vi": "Đoán lỗi · Thăm dò · Checklist · User Story · ATDD",
          "keyPoints": [
            "Skill-driven techniques plus Agile collaborative defect-prevention approaches."
          ],
          "keyPoints_vi": [
            "Nhóm kỹ thuật dựa vào kinh nghiệm tester và tiếp cận cộng tác phòng lỗi trong Agile."
          ],
          "children": [
            {
              "id": "ch4-4.4.1",
              "code": "FL-4.4.1–4.4.3",
              "loCode": "FL-4.4.2",
              "title": "Experience-Based Techniques (25 Qs)",
              "title_vi": "3 Kỹ thuật dựa trên Kinh nghiệm (25 câu)",
              "keyPoints": [
                "Error Guessing (4.4.1): Anticipates errors, defects & failures from past experience using fault attacks (zero, null, special chars, overflows).",
                "Exploratory Testing (4.4.2): Simultaneously designs, executes & evaluates tests while learning object; often session-based (time-box, test charter, session sheet, debriefing). Best when specs are poor or time is tight.",
                "Checklist-Based Testing (4.4.3): Direct separate yes/no questions covering test conditions; exclude items verifiable automatically, entry/exit criteria, or overly generic points; refresh regularly.",
                "Error Guessing anticipates Errors, Defects & Failures — NOT organizational root causes (istqb-d-26). Exploratory defect reports lack a 'Test Case ID' (de09-3). High-level checklists increase coverage across testers but reduce repeatability (istqb-c-27)."
              ],
              "keyPoints_vi": [
                "Error Guessing (4.4.1): Dự đoán lỗi dựa vào kinh nghiệm quá khứ và bảng tấn công lỗi - fault attacks (0, rỗng, ký tự đặc biệt, tràn số).",
                "Exploratory Testing (4.4.2): Thiết kế, thực thi & đánh giá đồng thời trong khi khám phá hệ thống; thường tổ chức theo phiên (time-box, test charter, session sheet, debriefing). Hợp khi thiếu đặc tả hoặc gấp tiến độ.",
                "Checklist-Based Testing (4.4.3): Dùng danh sách câu hỏi trực tiếp, tách bạch từng điều kiện; loại bỏ mục tự động kiểm được, entry/exit criteria hay ý quá chung chung; phải cập nhật thường xuyên.",
                "Error Guessing dự đoán Error, Defect & Failure — KHÔNG dự đoán root cause tổ chức (istqb-d-26). Báo cáo lỗi từ Exploratory không có 'Test case ID' (de09-3). Checklist mức cao tăng độ phủ nhưng giảm tính lặp lại (istqb-c-27)."
              ],
              "traps": [
                "Exploratory testing still uses structure (test charters & time-boxes) — it is NOT random unguided clicking."
              ],
              "traps_vi": [
                "Exploratory testing vẫn có cấu trúc kỷ luật (test charter & time-box) — KHÔNG phải bấm bừa ngẫu nhiên."
              ],
              "examples": [
                "istqb-c-26",
                "istqb-d-26",
                "istqb-a-27",
                "istqb-b-27",
                "de09-3",
                "istqb-a-a17"
              ],
              "children": [
                {
                  "id": "ch4-4.4.1-leaf",
                  "code": "3 Techniques",
                  "loCode": "FL-4.4.2",
                  "title": "Error Guessing (fault attacks) | Exploratory (session-based charters, poor specs) | Checklist (direct questions, no auto-checks)",
                  "title_vi": "Đoán lỗi (fault attack) | Thăm dò (test charter theo phiên) | Checklist (câu hỏi trực tiếp, bỏ mục tự động)",
                  "keyPoints": [
                    "Complements systematic black-box and white-box tests."
                  ],
                  "keyPoints_vi": [
                    "Bổ sung hiệu quả cho kỹ thuật hộp đen và hộp trắng có hệ thống."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-c-26",
                  "en": "Fault Attack vs. Checklist: Using a list of potential failures ('Wrong output format, Division by zero') is a Fault Attack (Error Guessing), whereas human-verifiable UI rules ('Error messages are understandable', istqb-b-27) form a Checklist.",
                  "vi": "Phân biệt Fault Attack và Checklist: Danh sách lỗi khả dĩ ('Sai định dạng, Chia cho 0') là Fault Attack; danh sách điều kiện kiểm tra ('Thông báo lỗi dễ hiểu', istqb-b-27) là Checklist."
                },
                {
                  "id": "istqb-a-27",
                  "en": "Brand-New Product + Missing Specs + Tight Deadline: Exploratory testing is optimal because a brand-new product has no existing checklist or historical bug profile.",
                  "vi": "Sản phẩm mới tinh + thiếu đặc tả + gấp tiến độ: Chọn Exploratory testing (vì sản phẩm mới chưa có sẵn checklist hay lịch sử lỗi)."
                }
              ]
            },
            {
              "id": "ch4-4.5.1",
              "code": "FL-4.5.1–4.5.3",
              "loCode": "FL-4.5.3",
              "title": "User Stories, Acceptance Criteria & ATDD (15 Qs)",
              "title_vi": "User Stories, Acceptance Criteria & ATDD (15 câu)",
              "keyPoints": [
                "User Stories (4.5.1): Avoids defects via 3 perspectives (business, dev, test). 3 C's = Card, Conversation, Confirmation. Good stories = INVEST (Independent, Negotiable, Valuable, Estimable, Small, Testable).",
                "Acceptance Criteria (4.5.2): Define scope, consensus, positive & negative cases, test basis. 2 formats: Scenario-oriented (Given/When/Then) & Rule-oriented (bullet list / input-output table).",
                "ATDD (4.5.3): Spec workshop -> write positive, then negative, then non-functional tests before code -> automate as executable requirements (cover all story traits, don't exceed story or duplicate)."
              ],
              "keyPoints_vi": [
                "User Stories (4.5.1): Phòng lỗi nhờ 3 góc nhìn (business, dev, test). 3 C = Card, Conversation, Confirmation. Tiêu chí INVEST (Independent, Negotiable, Valuable, Estimable, Small, Testable).",
                "Acceptance Criteria (4.5.2): Chốt phạm vi, đồng thuận, ca đúng/sai, làm test basis. 2 định dạng: Scenario-oriented (Given/When/Then) & Rule-oriented (gạch đầu dòng / bảng input-output).",
                "ATDD (4.5.3): Họp specification workshop -> viết test tích cực (positive), tiêu cực (negative), phi chức năng trước khi code -> tự động hóa thành executable requirements (đủ ý, không dư vượt story, không trùng lặp)."
              ],
              "traps": [
                "Primary goal of 4.5 collaborative approaches is DEFECT AVOIDANCE before coding (unlike 4.2–4.4 defect detection — de10-9).",
                "ATDD test cases MUST stay strictly inside the user story's AC scope — reject 'nice-to-have' out-of-scope tests (scheduling posts, Floor 5, extra currencies — istqb-a-29..d-29)!"
              ],
              "traps_vi": [
                "Mục đích chính của tiếp cận cộng tác 4.5 là PHÒNG TRÁNH LỖI (Defect Avoidance) ngay trước khi code (khác với 4.2–4.4 phát hiện lỗi — de10-9).",
                "Test case ATDD BẮT BUỘC nằm gọn trong phạm vi AC của story — loại ngay các phương án gài thêm tính năng ngoài story (hẹn giờ đăng bài, tầng 5, đổi ngoại tệ — istqb-a-29..d-29)!"
              ],
              "examples": [
                "istqb-a-28",
                "istqb-c-28",
                "istqb-a-29",
                "istqb-c-29",
                "ctfl4-s3-29",
                "de10-9"
              ],
              "children": [
                {
                  "id": "ch4-4.5.1-leaf",
                  "code": "Collaboration",
                  "loCode": "FL-4.5.3",
                  "title": "3 C's & INVEST | AC: Scenario (Given/When/Then) or Rule-oriented | ATDD: Positive -> Negative -> Non-functional",
                  "title_vi": "3 C & INVEST | AC: Kịch bản (Given/When/Then) hoặc Quy tắc | ATDD: Positive -> Negative -> Non-functional",
                  "keyPoints": [
                    "Focuses on shared understanding and defect prevention."
                  ],
                  "keyPoints_vi": [
                    "Tập trung vào hiểu chung từ đầu và phòng ngừa khuyết tật."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "ctfl4-s3-29",
                  "en": "ATDD Strict Design Order: Design (1) Positive valid tests first -> (2) Negative invalid tests (e.g., overbooked floor) -> (3) Non-functional tests (usability, performance).",
                  "vi": "Thứ tự ưu tiên viết test ATDD: (1) Kịch bản hợp lệ (Positive) -> (2) Kịch bản không hợp lệ (Negative, vd đặt quá số phòng) -> (3) Phi chức năng (usability, performance)."
                },
                {
                  "id": "istqb-c-28",
                  "en": "Scenario-Oriented vs. Rule-Oriented AC: 'When customer adds item and checks out...' is Scenario-oriented; GDPR deletion & Section 508 compliance are Rule-oriented; raw code 'IF contain(...)' is invalid.",
                  "vi": "Phân loại định dạng AC: Chuỗi sự kiện 'Khi khách thêm hàng vào giỏ...' là Scenario-oriented; quy định GDPR & chuẩn 508 là Rule-oriented; viết câu lệnh 'IF...' là sai chuẩn AC."
                }
              ]
            }
          ]
        }
      ]
    }
  },
  {
    "chapter": "Chapter 5",
    "shortLabel": "Ch.5 Test Mgmt (144 Qs)",
    "shortLabel_vi": "Ch.5 Quản lý Kiểm thử (144 câu)",
    "questionCount": 144,
    "root": {
      "id": "ch5-root",
      "code": "Chapter 5",
      "title": "Managing the Test Activities (144 Qs)",
      "title_vi": "Chương 5: Quản lý Hoạt động Kiểm thử (144 câu)",
      "subtitle": "FL-5.1.1 → FL-5.5.1",
      "subtitle_vi": "Lập kế hoạch · Rủi ro · Giám sát · CM · Quản lý lỗi",
      "keyPoints": [
        "Covers Test Planning, Estimation, Prioritization, Test Pyramid, Testing Quadrants, Risk Management, Monitoring/Control/Reports, Configuration Management, and Defect Management."
      ],
      "keyPoints_vi": [
        "Bao gồm: Lập kế hoạch, Ước lượng, Ưu tiên test, Kim tự tháp, Góc phần tư, Quản lý Rủi ro, Giám sát/Báo cáo, Quản lý Cấu hình và Quản lý Lỗi."
      ],
      "children": [
        {
          "id": "ch5-5.1",
          "code": "5.1 (64 Qs)",
          "title": "Test Planning & Strategy Models",
          "title_vi": "5.1. Lập kế hoạch & Mô hình Chiến lược",
          "subtitle": "Plan · Release/Sprint · Entry/Exit · Estimate · Prioritize · Pyramid & Quadrants",
          "subtitle_vi": "Test Plan · Release/Sprint · Entry/Exit · Ước lượng · Ưu tiên · Tháp & 4 Góc",
          "keyPoints": [
            "Planning aligns testing with objectives, constraints, risk, and stakeholders."
          ],
          "keyPoints_vi": [
            "Lập kế hoạch gắn kết kiểm thử với mục tiêu, ràng buộc, rủi ro và các bên liên quan."
          ],
          "children": [
            {
              "id": "ch5-5.1.1",
              "code": "FL-5.1.1–5.1.3",
              "loCode": "FL-5.1.3",
              "title": "Test Plan, Iteration/Release & Entry/Exit Criteria (22 Qs)",
              "title_vi": "Test Plan, Kế hoạch Release/Sprint & Tiêu chí Entry/Exit (22 câu)",
              "keyPoints": [
                "Test Plan (5.1.1): Documents means/schedule, compliance with policy/strategy, communication. Includes context, assumptions/constraints, stakeholders, risk register, approach, budget & schedule.",
                "Release vs Iteration Planning (5.1.2): Release = refine backlog, testable stories/AC, risk & story effort, overall approach; Iteration = detailed risk/testability, break stories into test tasks, estimate tasks.",
                "Entry Criteria (Agile: Definition of Ready) vs Exit Criteria (Agile: Definition of Done) (5.1.3): Exhausting time/budget IS a valid exit criterion if stakeholders accept residual risk.",
                "Test Plan documents justified deviations (e.g., excluding a test level — istqb-c-30) and test data REQUIREMENTS (never concrete test data/logs). Legacy 5.1.2 split: Vendor selection, summary reports & automation scope = Test Manager; testability review, data prep & env setup = Tester (de07-35)."
              ],
              "keyPoints_vi": [
                "Test Plan (5.1.1): tài liệu hóa phương thức/lịch trình, đảm bảo tuân thủ chính sách/chiến lược và giao tiếp. Gồm: ngữ cảnh, giả định/ràng buộc, stakeholders, risk register, cách tiếp cận, ngân sách & lịch trình.",
                "Release vs Iteration (5.1.2): Release = tinh chỉnh backlog, viết story/AC khả kiểm, phân tích rủi ro & ước lượng cấp story; Iteration = phân tích rủi ro chi tiết, tách task kiểm thử, ước lượng công sức từng task.",
                "Entry Criteria (Agile: Definition of Ready) vs Exit Criteria (Agile: Definition of Done) (5.1.3): Hết thời gian hoặc hết ngân sách CŨNG là exit criteria hợp lệ nếu các bên chấp nhận rủi ro còn lại.",
                "Test Plan ghi nhận cả lý do loại trừ cấp độ test (istqb-c-30) và YÊU CẦU dữ liệu test (không chứa test data cụ thể/log). Phân vai 5.1.2 (v3.1): Làm việc với vendor tool, viết summary report, chốt mức tự động hóa = Test Manager; đánh giá testability, chuẩn bị data, dựng môi trường = Tester (de07-35)."
              ],
              "examples": [
                "istqb-a-31",
                "istqb-b-30",
                "istqb-c-30",
                "ctfl4-s4-31",
                "de07-35",
                "de08-bs3"
              ],
              "children": [
                {
                  "id": "ch5-5.1.1-leaf",
                  "code": "Planning",
                  "loCode": "FL-5.1.3",
                  "title": "Entry = DoR (preconditions/smoke pass) | Exit = DoD (coverage/defects/accepted budget limit) | Release vs Iteration tasks",
                  "title_vi": "Entry = DoR (điều kiện đầu vào/smoke pass) | Exit = DoD (độ phủ/bug/hạn mức ngân sách được duyệt)",
                  "keyPoints": [
                    "Testers actively add testability & risk insights during planning."
                  ],
                  "keyPoints_vi": [
                    "Tester chủ động đóng góp về tính khả kiểm và rủi ro ngay khi lập kế hoạch."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-b-30",
                  "en": "CI Pipeline Entry Criterion: For step (2) 'Merge code into test branch', 'Static analysis returns no high-severity warnings' is the right Entry Criterion ('80% statement coverage' is step 3's Exit Criterion).",
                  "vi": "Entry Criterion cho bước Merge nhánh test: 'Phân tích tĩnh không có cảnh báo mức nghiêm trọng cao' là Entry Criterion chuẩn ('80% statement coverage' là Exit của bước chạy unit test)."
                },
                {
                  "id": "istqb-a-31",
                  "en": "System Exit vs. Entry Criteria: 'Estimated defect density reached' and 'Regression tests are automated' are Exit Criteria; 'Env ready' & 'Reqs in Given/When/Then' are Entry Criteria.",
                  "vi": "Phân biệt Exit vs. Entry Criteria: 'Đạt mật độ lỗi ước tính' & 'Regression test đã tự động hóa' là Exit Criteria; 'Môi trường sẵn sàng' là Entry Criteria."
                }
              ]
            },
            {
              "id": "ch5-5.1.4",
              "code": "FL-5.1.4 & 5.2.6",
              "loCode": "FL-5.1.4",
              "title": "4 Estimation Techniques (18 Qs)",
              "title_vi": "4 Kỹ thuật Ước lượng công sức (18 câu)",
              "keyPoints": [
                "1. Ratios (Metrics-based): Uses historical ratios/budgets from similar past projects.",
                "2. Extrapolation: Uses early measurements in CURRENT project to project remaining effort (great for iterative SDLC).",
                "3. Wideband Delphi / Planning Poker: Experts estimate independently -> discuss outliers -> converge to consensus.",
                "4. Three-point estimation (PERT): E = (a + 4*m + b) / 6 and SD = (b - a) / 6 (a=optimistic, m=most likely, b=pessimistic)."
              ],
              "keyPoints_vi": [
                "1. Ratios (Dựa trên số liệu cũ): dùng tỷ lệ/ngân sách lịch sử từ các dự án tương tự trước đây.",
                "2. Extrapolation (Ngoại suy): lấy số đo các vòng đầu của CHÍNH dự án hiện tại để suy ra phần còn lại (rất hợp mô hình lặp).",
                "3. Wideband Delphi / Planning Poker: chuyên gia ước lượng độc lập -> thảo luận điểm lệch -> ước lượng lại đến khi đồng thuận.",
                "4. Three-point (PERT): E = (a + 4*m + b) / 6 và độ lệch chuẩn SD = (b - a) / 6 (a=lạc quan, m=khả dĩ nhất, b=bi quan)."
              ],
              "traps": [
                "Always compute PERT with E = (a + 4m + b) / 6 AND know Ratios/Extrapolation = metrics-based while Wideband Delphi/3-point = expert-based."
              ],
              "traps_vi": [
                "Nhớ đúng công thức E = (a + 4m + b) / 6 (trọng số 4 cho m); Ratios/Extrapolation thuộc metrics-based, Wideband Delphi/3-point thuộc expert-based."
              ],
              "examples": [
                "istqb-b-31",
                "istqb-c-31",
                "istqb-d-31",
                "istqb-a-a20",
                "ctfl4-s4-36",
                "de09-bs6"
              ],
              "children": [
                {
                  "id": "ch5-5.1.4-leaf",
                  "code": "Formulas & Types",
                  "loCode": "FL-5.1.4",
                  "title": "Ratios (past projects) | Extrapolation (early current data) | Wideband Delphi/Poker | 3-Point E=(a+4m+b)/6, SD=(b-a)/6",
                  "title_vi": "Ratios (dự án cũ) | Extrapolation (đo sớm hiện tại) | Wideband Delphi/Poker | 3-Point E=(a+4m+b)/6, SD=(b-a)/6",
                  "keyPoints": [
                    "Expected defect count & rework strongly impact test effort (de05-36)."
                  ],
                  "keyPoints_vi": [
                    "Số lỗi dự kiến và công làm lại ảnh hưởng mạnh đến công sức kiểm thử (de05-36)."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-b-31",
                  "en": "Ratios Calculation: 4 past projects avg Dev = $900k, avg Test = $90k -> Ratio = 1:10 (10%). For new project Dev = $800,000, Test = 10% × $800k = $80,000.",
                  "vi": "Bài toán Ratios: Trung bình 4 dự án cũ Dev = $900k, Test = $90k => Tỷ lệ 10%. Dự án mới Dev = $800,000 => ước lượng Test = $80,000."
                },
                {
                  "id": "istqb-d-31",
                  "en": "Three-Point Scaled to N Tests: Single TC (a=1h, m=3h, b=8h) => E = (1 + 4×3 + 8)/6 = 3.5h; for 4 test cases, total = 3.5 × 4 = 14 hours!",
                  "vi": "Three-Point nhân số lượng TC: 1 TC (a=1h, m=3h, b=8h) => E = 21/6 = 3.5 giờ; cho 4 test cases phải nhân 4 = 14 giờ!"
                },
                {
                  "id": "istqb-c-31",
                  "en": "Weighted Extrapolation: Using ACTUAL past iteration efforts A(3)=8, A(4)=6 in E(n)=(3A(n-1)+A(n-2))/4 gives E(5) = (18+8)/4 = 6.5 person-days.",
                  "vi": "Ngoại suy có trọng số: Thay số liệu THỰC TẾ A(3)=8, A(4)=6 vào công thức cho E(5) = (3×6 + 8)/4 = 6.5 ngày công."
                }
              ]
            },
            {
              "id": "ch5-5.1.5",
              "code": "FL-5.1.5",
              "loCode": "FL-5.1.5",
              "title": "Test Case Prioritization (10 Qs)",
              "title_vi": "Ưu tiên Test Case (10 câu)",
              "keyPoints": [
                "3 strategies: Risk-based (highest risk first), Coverage-based (max or additional coverage first), Requirements-based (highest priority reqs first).",
                "CRITICAL DEPENDENCY RULE: If high-priority TC_high depends on low-priority TC_low, TC_low MUST execute FIRST! Must also respect resource/environment availability.",
                "Additional Coverage algorithm (istqb-d-32): At each step pick the TC adding the MOST NOT-YET-COVERED items (high-overlap TCs drop to last!). Among low-priority prerequisites, run first whichever chain unlocks Priority 1 earliest (istqb-b-32)."
              ],
              "keyPoints_vi": [
                "3 chiến lược: Risk-based (rủi ro cao chạy trước), Coverage-based (phủ cao/bổ sung chạy trước), Requirements-based (yêu cầu ưu tiên cao chạy trước).",
                "QUY TẮC PHỤ THUỘC QUAN TRỌNG: Nếu TC ưu tiên cao phụ thuộc vào TC ưu tiên thấp, TC phụ thuộc (ưu tiên thấp) BẮT BUỘC phải chạy TRƯỚC! Đồng thời xét độ sẵn có của tài nguyên.",
                "Thuật toán Độ phủ bổ sung (istqb-d-32): Mỗi bước chọn TC phủ thêm được NHIỀU YÊU CẦU MỚI NHẤT (TC bị trùng hết sẽ rớt xuống cuối!). Giữa nhiều nhánh tiền đề, chạy trước nhánh mở khóa cho TC Priority 1 sớm nhất (istqb-b-32)."
              ],
              "traps": [
                "Dependency overrides raw priority score in execution sequence calculations (istqb-a-33, istqb-b-32)!"
              ],
              "traps_vi": [
                "Ràng buộc phụ thuộc (dependency) LUÔN thắng điểm ưu tiên thuần túy khi xếp thứ tự chạy (istqb-a-33, istqb-b-32)!"
              ],
              "examples": [
                "istqb-b-32",
                "istqb-c-32",
                "istqb-d-32",
                "de09-11",
                "ctfl4-s3-37"
              ],
              "children": [
                {
                  "id": "ch5-5.1.5-leaf",
                  "code": "Priority Rule",
                  "loCode": "FL-5.1.5",
                  "title": "Risk / Coverage / Requirements-based; MUST run prerequisite lower-priority dependency BEFORE dependent high-priority TC",
                  "title_vi": "Theo Rủi ro / Độ phủ / Yêu cầu; BẮT BUỘC chạy TC tiền điều kiện (dù ưu tiên thấp) TRƯỚC TC phụ thuộc",
                  "keyPoints": [
                    "Check dependencies carefully before ordering tests."
                  ],
                  "keyPoints_vi": [
                    "Luôn kiểm tra mũi tên/điều kiện phụ thuộc trước khi chốt thứ tự chạy."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-d-32",
                  "en": "Additional Coverage Ordering: TC1{R1,R3,R4,R7}(4) -> TC3{R5,R6}(+2 new) -> TC4{R2}(+1 new) -> TC2{R1,R5,R7} runs LAST (+0 new coverage).",
                  "vi": "Xếp lịch Additional Coverage: TC1 (4 req) -> TC3 (+2 mới) -> TC4 (+1 mới) -> TC2 (dù phủ 3 req nhưng trùng sạch +0 mới nên chạy CUỐI CÙNG)."
                },
                {
                  "id": "istqb-b-32",
                  "en": "Unlocking Priority 1 First: Since TC6(Add Product B) has Priority 1, run Product B chain (TC2->TC4->TC6) before Product A chain (TC1->TC3->TC5) and Order (TC7, P5).",
                  "vi": "Mở khóa Priority 1 sớm nhất: Vì TC6(Thêm SP B) có Priority 1, phải chạy trọn nhánh SP B (TC2->TC4->TC6) trước khi sang SP A (TC1 thứ 4)."
                }
              ]
            },
            {
              "id": "ch5-5.1.6",
              "code": "FL-5.1.6 & 5.1.7",
              "loCode": "FL-5.1.7",
              "title": "Test Pyramid (4 Qs) & Testing Quadrants (9 Qs)",
              "title_vi": "Kim tự tháp Kiểm thử (4 câu) & 4 Góc phần tư (9 câu)",
              "keyPoints": [
                "Test Pyramid: Bottom = many fast/isolated unit tests; Middle = integration/API tests; Top = fewer slow E2E/UI tests. Higher layers = lower granularity, lower isolation, longer execution time.",
                "Testing Quadrants (Brian Marick): Q1 (Tech + Support team: unit/comp integration, automated CI); Q2 (Business + Support: functional, stories, prototypes, API, auto/manual); Q3 (Business + Critique product: exploratory, usability, UAT, manual); Q4 (Tech + Critique: smoke + non-functional except usability, automated)."
              ],
              "keyPoints_vi": [
                "Kim tự tháp: Đáy = nhiều unit test chạy nhanh, cô lập cao; Giữa = integration/API; Đỉnh = ít E2E/UI chậm. Càng lên cao: độ chi tiết (granularity) giảm, độ cô lập giảm, thời gian chạy tăng.",
                "4 Góc phần tư (Quadrants): Q1 (Kỹ thuật + Hỗ trợ team: unit/comp integration, tự động CI); Q2 (Nghiệp vụ + Hỗ trợ: functional, story tests, prototype, API); Q3 (Nghiệp vụ + Phản biện sản phẩm: exploratory, usability, UAT, thường thủ công); Q4 (Kỹ thuật + Phản biện: smoke & phi chức năng trừ usability, tự động)."
              ],
              "traps": [
                "Usability testing is in Q3 (Business-facing Critique), NOT Q4! Security/Reliability/Perf are in Q4 (Tech-facing Critique).",
                "Test Pyramid describes automated test GRANULARITY & volume (istqb-c-33), NOT Quadrants! Quadrants are NOT 4 sequential SDLC phases (istqb-d-33); Component Integration is in Q1 (istqb-b-33)."
              ],
              "traps_vi": [
                "Usability testing nằm ở Q3 (hướng Nghiệp vụ - Phản biện), KHÔNG nằm ở Q4! Security/Reliability/Performance nằm ở Q4.",
                "Test Pyramid mô tả ĐỘ MỊN (granularity) & số lượng test tự động (istqb-c-33), còn Quadrants KHÔNG phải 4 pha tuần tự của SDLC (istqb-d-33); Component Integration thuộc Q1 (istqb-b-33)."
              ],
              "examples": [
                "istqb-a-34",
                "istqb-b-33",
                "istqb-c-33",
                "istqb-c-34",
                "de08-bs2"
              ],
              "children": [
                {
                  "id": "ch5-5.1.6-leaf",
                  "code": "Pyramid & Q1–Q4",
                  "loCode": "FL-5.1.7",
                  "title": "Pyramid: bottom=many fast unit, top=few slow E2E | Q1(Tech/Supp) Q2(Biz/Supp) Q3(Biz/Crit: UAT/Usability) Q4(Tech/Crit: Perf/Sec)",
                  "title_vi": "Tháp: đáy=nhiều unit nhanh, đỉnh=ít E2E chậm | Q1(Tech/Hỗ trợ) Q2(Biz/Hỗ trợ) Q3(Biz/Phản biện: UAT/Usability) Q4(Tech/Phản biện: Perf/Sec)",
                  "keyPoints": [
                    "Helps balance automated vs manual and business vs technical tests."
                  ],
                  "keyPoints_vi": [
                    "Giúp cân bằng giữa test tự động vs thủ công và góc nhìn kỹ thuật vs nghiệp vụ."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-a-34",
                  "en": "4-Quadrant Mapping: Component -> Q1 (Tech/Support); Functional -> Q2 (Biz/Support); Usability -> Q3 (Biz/Critique); Reliability -> Q4 (Tech/Critique).",
                  "vi": "Ghép chuẩn 4 Góc phần tư: Component -> Q1; Functional -> Q2; Usability -> Q3; Reliability -> Q4."
                },
                {
                  "id": "de08-bs2",
                  "en": "Fixing Inverted 'Ice-Cream Cone' (900 UI / 100 API / 50 Unit): Invert to a wide fast isolated unit base, medium API layer, and small critical UI E2E top.",
                  "vi": "Sửa phản mẫu Kim tự tháp ngược (900 UI / 100 API / 50 Unit): Đảo lại thành đáy rộng Unit nhanh/cô lập, tầng giữa API vừa phải, đỉnh ít UI E2E."
                }
              ]
            }
          ]
        },
        {
          "id": "ch5-5.2",
          "code": "5.2 (38 Qs)",
          "title": "Risk Management",
          "title_vi": "5.2. Quản lý Rủi ro",
          "subtitle": "Risk Level · Project vs Product · Analysis & Control",
          "subtitle_vi": "Mức rủi ro · Dự án vs Sản phẩm · Phân tích & Kiểm soát",
          "keyPoints": [
            "Risk-based testing prioritizes effort where failures cause greatest harm."
          ],
          "keyPoints_vi": [
            "Kiểm thử dựa trên rủi ro tập trung nguồn lực vào nơi sự cố gây thiệt hại lớn nhất."
          ],
          "children": [
            {
              "id": "ch5-5.2.1",
              "code": "FL-5.2.1 & 5.2.2",
              "loCode": "FL-5.2.2",
              "title": "Risk Level & Project vs. Product Risks (19 Qs)",
              "title_vi": "Mức rủi ro & Rủi ro Dự án vs Sản phẩm (19 câu)",
              "keyPoints": [
                "Risk likelihood (0 < p < 1) and Risk impact (harm) are statistically INDEPENDENT; Qualitative risk level = matrix combination; Quantitative = Likelihood × Impact (thus Impact = Risk Level / Likelihood).",
                "Project risks (schedule/budget/scope): org delays, budget cuts, staff shortage, scope creep, low quality of design/code/test data/tests, vendor delays.",
                "Product risks (delivered quality attributes): missing/wrong functionality, calculation errors, crashes, slow performance, poor UX/accessibility, security flaws."
              ],
              "keyPoints_vi": [
                "Xác suất (Likelihood, 0 < p < 1) và Tác động (Impact) ĐỘC LẬP nhau; Định tính = ma trận kết hợp; Định lượng = Likelihood × Impact (suy ra Impact = Risk Level / Likelihood).",
                "Project risk (quản lý dự án - tiến độ/ngân sách/phạm vi): trễ tổ chức, cắt ngân sách, thiếu người, phình phạm vi, chất lượng thấp của tài liệu/test data/bộ test, nhà cung cấp trễ.",
                "Product risk (chất lượng sản phẩm bàn giao): thiếu/sai chức năng, tính toán sai, crash, hiệu năng chậm, khó tiếp cận người khuyết tật, lỗ hổng bảo mật."
              ],
              "traps": [
                "NEVER add Likelihood + Impact (wrong distractor in de10-11); multiply Likelihood × Impact (and divide Risk Level / Likelihood to find Impact — istqb-d-34)!",
                "'Architecture fails to support expected security features' = PRODUCT risk (de02-2); 'Low quality of design/test data/tests' or 'Too few testers' = PROJECT risk (de06-24)."
              ],
              "traps_vi": [
                "TUYỆT ĐỐI KHÔNG cộng Likelihood + Impact (bẫy sai ở de10-11); định lượng phải NHÂN Likelihood × Impact (tìm Impact thì lấy Risk Level chia cho Likelihood — istqb-d-34)!",
                "'Kiến trúc không hỗ trợ bảo mật' = PRODUCT risk (de02-2); 'Chất lượng tài liệu/test data/bộ test thấp' hoặc 'Thiếu tester' = PROJECT risk (de06-24)."
              ],
              "qaExamples": [
                {
                  "id": "istqb-d-34",
                  "en": "Inverse Risk Formula: Given Risk Level = $1,000 and Risk Likelihood = 50%, Risk Impact = $1,000 / 0.50 = $2,000 (do NOT multiply to get $500!).",
                  "vi": "Tính ngược Risk Impact: Biết Risk Level = $1,000 và Likelihood = 50% => Impact = $1,000 / 0.50 = $2,000 (không nhân nhầm ra $500!)."
                },
                {
                  "id": "istqb-a-a23",
                  "en": "Project vs. Product Risk Split: Moving 2 experienced testers to another project and inaccurate stakeholder expectations are Project risks; accessibility issues for disabled users are Product risks.",
                  "vi": "Phân loại Project vs. Product Risk: Điều chuyển 2 tester kinh nghiệm và kỳ vọng sai của stakeholder là Project risk; lỗi trợ năng cho người khuyết tật là Product risk."
                }
              ],
              "examples": [
                "istqb-d-34",
                "de10-11",
                "istqb-a-a23",
                "de02-2",
                "de04-1",
                "istqb-d-35"
              ],
              "children": [
                {
                  "id": "ch5-5.2.1-leaf",
                  "code": "Project vs Product",
                  "loCode": "FL-5.2.2",
                  "title": "Level = Likelihood × Impact | Project = schedule/budget/staff/tools | Product = quality/functional/security/perf flaws",
                  "title_vi": "Mức = Xác suất × Tác động | Dự án = tiến độ/ngân sách/nhân sự/tool | Sản phẩm = chất lượng/chức năng/bảo mật/hiệu năng",
                  "keyPoints": [
                    "Distinguish management obstacles from software quality hazards."
                  ],
                  "keyPoints_vi": [
                    "Phân biệt trở ngại quản lý dự án với nguy cơ chất lượng phần mềm."
                  ]
                }
              ]
            },
            {
              "id": "ch5-5.2.3",
              "code": "FL-5.2.3 & 5.2.4",
              "loCode": "FL-5.2.4",
              "title": "Product Risk Analysis & Control (15 Qs)",
              "title_vi": "Phân tích & Kiểm soát Rủi ro Sản phẩm (15 câu)",
              "keyPoints": [
                "Risk analysis = Identification + Assessment (quantitative = likelihood * impact; qualitative = risk matrix) -> drives scope, levels/types, techniques/coverage, effort, prioritization.",
                "Risk control = Mitigation + Monitoring. 4 responses: mitigate via testing, accept risk, transfer risk (e.g., insurance/outsourcing), contingency plan.",
                "Testing mitigations: skilled testers, higher independence, reviews/static analysis, stricter techniques/coverage, targeted non-functional & regression tests."
              ],
              "keyPoints_vi": [
                "Phân tích rủi ro = Nhận diện (Identification) + Đánh giá (Assessment: định lượng = likelihood * impact; định tính = ma trận rủi ro) -> quyết định phạm vi, cấp độ/loại test, kỹ thuật/độ phủ, công sức & độ ưu tiên.",
                "Kiểm soát rủi ro = Giảm thiểu (Mitigation) + Giám sát (Monitoring). 4 hướng ứng phó: giảm thiểu bằng test, chấp nhận, chuyển giao (bảo hiểm/thuê ngoài), lập kế hoạch dự phòng.",
                "Biện pháp giảm thiểu bằng test: chọn tester giàu kinh nghiệm, tăng tính độc lập, review/phân tích tĩnh, chọn kỹ thuật/độ phủ chặt hơn, chạy test phi chức năng & hồi quy nhắm đúng đích."
              ],
              "examples": [
                "istqb-a-35",
                "istqb-b-34",
                "istqb-c-35",
                "istqb-a-a24",
                "de10-27"
              ],
              "children": [
                {
                  "id": "ch5-5.2.3-leaf",
                  "code": "Analysis & Control",
                  "loCode": "FL-5.2.4",
                  "title": "Analysis drives scope/priority/techniques; Control = Mitigate (test/reviews/independence), Accept, Transfer, Contingency",
                  "title_vi": "Phân tích chi phối phạm vi/ưu tiên/kỹ thuật; Kiểm soát = Giảm thiểu (test/review/độc lập), Chấp nhận, Chuyển giao, Dự phòng",
                  "keyPoints": [
                    "Risk-based testing also monitors residual risk throughout execution."
                  ],
                  "keyPoints_vi": [
                    "Kiểm thử theo rủi ro còn theo dõi rủi ro tồn dư (residual risk) suốt quá trình chạy test."
                  ]
                }
              ],
              "traps": [
                "Risk analysis selects testing rigor/scope — it does NOT derive coverage items (test techniques do — istqb-c-35)! Insurance (Transfer) & dropping features (Avoidance) are risk control, NOT 'mitigation by testing' (de10-27)."
              ],
              "traps_vi": [
                "Phân tích rủi ro quyết định phạm vi/độ kỹ chứ KHÔNG sinh coverage items (việc của kỹ thuật test — istqb-c-35)! Mua bảo hiểm hay bỏ tính năng không phải là 'giảm thiểu thông qua kiểm thử' (de10-27)."
              ],
              "qaExamples": [
                {
                  "id": "istqb-b-34",
                  "en": "4 Risk Control Responses: Slow loop -> Mitigate via Performance testing; Consumer preferences change -> Risk Acceptance; Server room flooding -> Risk Transfer (insurance); Age-cutoff report bugs -> Mitigate via BVA.",
                  "vi": "Ghép 4 biện pháp xử lý rủi ro: Vòng lặp chậm -> Performance testing; Thị hiếu đổi -> Chấp nhận; Ngập phòng server -> Chuyển giao (bảo hiểm); Sai báo cáo theo mốc tuổi -> BVA."
                },
                {
                  "id": "istqb-a-a24",
                  "en": "Risk Analysis Driving Scope: Assessing performance risk as very high drives detailed performance efficiency testing early in the SDLC.",
                  "vi": "Phân tích rủi ro quyết định phạm vi: Rủi ro hiệu năng cao dẫn tới thực hiện kiểm thử hiệu năng chi tiết ngay từ sớm trong SDLC."
                }
              ]
            }
          ]
        },
        {
          "id": "ch5-5.3",
          "code": "5.3–5.5 (42 Qs)",
          "title": "Monitoring, CM & Defect Management",
          "title_vi": "5.3–5.5. Giám sát, Cấu hình & Quản lý Lỗi",
          "subtitle": "Metrics · Reports · Config Mgmt · Defect Reports",
          "subtitle_vi": "Chỉ số · Báo cáo · Quản lý Cấu hình · Báo cáo Bug",
          "keyPoints": [
            "Tracks progress, preserves artifact integrity, and standardizes defect reporting."
          ],
          "keyPoints_vi": [
            "Theo dõi tiến độ, bảo toàn tính nhất quán sản phẩm và chuẩn hóa quy trình báo lỗi."
          ],
          "children": [
            {
              "id": "ch5-5.3.1",
              "code": "FL-5.3.1–5.3.3",
              "loCode": "FL-5.3.2",
              "title": "Monitoring, Control, Metrics & Reports (22 Qs)",
              "title_vi": "Giám sát, Kiểm soát, Chỉ số & Báo cáo (22 câu)",
              "keyPoints": [
                "Control directives: reprioritize tests when risk turns into issue, re-evaluate entry/exit criteria after rework, adjust schedule, add resources.",
                "7 Metric groups: project progress, test progress, product quality, defect metrics, risk metrics (residual risk), coverage, cost.",
                "Progress Reports (periodic): period, progress/deviations, impediments, metrics, new risks, next plan. Completion Reports (milestone): summary, quality vs exit criteria, variances, unmitigated risks/unfixed defects, lessons learned.",
                "Communication: dashboards/burn-down charts (Agile), verbal, chat, formal reports (best for distributed teams)."
              ],
              "keyPoints_vi": [
                "Chỉ thị kiểm soát (Control): sắp xếp lại ưu tiên test khi rủi ro thành vấn đề thật, đánh giá lại entry/exit criteria khi phải làm lại, chỉnh lịch trình, bổ sung nhân lực.",
                "7 nhóm chỉ số (Metrics): tiến độ dự án, tiến độ test, chất lượng sản phẩm, lỗi (defect), rủi ro tồn dư, độ phủ, chi phí.",
                "Test Progress Report (định kỳ): chu kỳ báo cáo, tiến độ/độ lệch, trở ngại, metrics, rủi ro mới, kế hoạch kỳ tới. Test Completion Report (theo cột mốc): tổng kết, chất lượng so với exit criteria, sai lệch kế hoạch, rủi ro/lỗi chưa xử lý, bài học kinh nghiệm.",
                "Giao tiếp trạng thái: dashboard/burn-down chart (Agile), trao đổi miệng, chat, báo cáo trang trọng (tốt nhất cho nhóm phân tán địa lý)."
              ],
              "examples": [
                "istqb-b-35",
                "istqb-c-36",
                "istqb-a-a26",
                "de09-10",
                "de04-22",
                "ctfl4-s3-34"
              ],
              "children": [
                {
                  "id": "ch5-5.3.1-leaf",
                  "code": "Reports & Control",
                  "loCode": "FL-5.3.2",
                  "title": "Progress (periodic) vs Completion (milestone/exit evaluation); Formal reports suit distributed teams",
                  "title_vi": "Progress (định kỳ) vs Completion (chốt mốc/exit criteria); Nhóm phân tán nên dùng báo cáo trang trọng",
                  "keyPoints": [
                    "Metrics must align with stakeholder information needs."
                  ],
                  "keyPoints_vi": [
                    "Chỉ số báo cáo phải phục vụ đúng nhu cầu ra quyết định của các bên liên quan."
                  ]
                }
              ],
              "traps": [
                "Mean Time to Failure (MTTF) = Product Quality metric, whereas Defect count & DDP = Defect metrics (istqb-b-35)! Branch coverage is least useful for business stakeholders (istqb-a-a26)."
              ],
              "traps_vi": [
                "Mean Time to Failure (MTTF) thuộc Product quality metric, còn số lỗi & DDP thuộc Defect metric (istqb-b-35)! Branch coverage ít hữu ích nhất với đại diện nghiệp vụ (istqb-a-a26)."
              ],
              "qaExamples": [
                {
                  "id": "de09-10",
                  "en": "Completion Trend Chart: In a successful project, Line A rising then flattening = Cumulative executed tests; Line B dropping toward zero = Number of open bugs.",
                  "vi": "Đọc biểu đồ xu hướng cuối dự án: Đường tăng rồi đi ngang = Tổng số test đã chạy; Đường giảm dần về 0 = Số bug đang mở (open bugs)."
                },
                {
                  "id": "istqb-c-36",
                  "en": "Who Consumes Progress Reports Most: Test Completion relies heavily on Test Progress Reports to assemble the milestone Test Completion Report.",
                  "vi": "Hoạt động dùng nhiều nhất Test Progress Reports: Chính là Test Completion (dùng để tổng hợp thành Báo cáo kết thúc kiểm thử)."
                }
              ]
            },
            {
              "id": "ch5-5.4.1",
              "code": "FL-5.4.1",
              "loCode": "FL-5.4.1",
              "title": "Configuration Management (9 Qs)",
              "title_vi": "Quản lý Cấu hình - CM (9 câu)",
              "keyPoints": [
                "Ensures all testware & test items are uniquely identified, version-controlled, change-tracked, baselined (changed only via formal control), and revertible to reproduce previous test results.",
                "Preserves bidirectional traceability between test items, testware, and test basis."
              ],
              "keyPoints_vi": [
                "Đảm bảo mọi test item & testware được định danh duy nhất, kiểm soát phiên bản, theo dõi thay đổi, chốt baseline (chỉ sửa qua quy trình kiểm soát) và khôi phục lại được phiên bản cũ để tái hiện kết quả test.",
                "Duy trì khả năng truy vết giữa test items, testware và test basis."
              ],
              "examples": [
                "istqb-b-37",
                "istqb-c-37",
                "istqb-d-37",
                "ctfl4-s4-35",
                "de03-27"
              ],
              "children": [
                {
                  "id": "ch5-5.4.1-leaf",
                  "code": "CM Support",
                  "loCode": "FL-5.4.1",
                  "title": "Unique ID, version control, baselines, traceability, ability to revert & reproduce prior test results",
                  "title_vi": "Định danh duy nhất, quản lý phiên bản, baseline, truy vết, khôi phục để tái hiện kết quả cũ",
                  "keyPoints": [
                    "Essential for reliable regression and auditability."
                  ],
                  "keyPoints_vi": [
                    "Không thể thiếu để chạy hồi quy chính xác và phục vụ audit."
                  ]
                }
              ],
              "traps": [
                "'All identified defects have an assigned status' is Defect Management, NOT Configuration Management (istqb-c-37)!"
              ],
              "traps_vi": [
                "'Mọi defect đều có trạng thái được gán' là việc của Quản lý lỗi (Defect Management), KHÔNG phải Quản lý cấu hình CM (istqb-c-37)!"
              ],
              "qaExamples": [
                {
                  "id": "ctfl4-s4-35",
                  "en": "Bisecting Re-Introduced Regressions: Bug fixed in Iteration 4 reappears in Iteration 7 -> CM lets testers reload and retest Iterations 5 & 6 to pinpoint where it returned.",
                  "vi": "Truy tìm bản làm lỗi tái phát: Bug đóng ở vòng 4 sống lại ở vòng 7 -> nhờ CM tải lại bản vòng 5 & 6 chạy test để tìm đúng bản gây lỗi."
                },
                {
                  "id": "de03-27",
                  "en": "Fixes Passing in Dev Env but Failing in Test Env: Points directly to broken Configuration Management during daily build packaging/deployment.",
                  "vi": "Fix chạy đúng ở môi trường Dev nhưng fail ở môi trường Test: Lỗi nằm ở khâu Quản lý cấu hình (CM) lúc đóng gói bản build."
                }
              ]
            },
            {
              "id": "ch5-5.5.1",
              "code": "FL-5.5.1",
              "loCode": "FL-5.5.1",
              "title": "Defect Management & Reports (11 Qs)",
              "title_vi": "Quản lý Lỗi & Báo cáo khuyết tật (11 câu)",
              "keyPoints": [
                "Workflow: Log -> Analyze & classify (or reject duplicate/non-bug) -> Decide fix -> Fix & Confirmation test -> Close.",
                "Defect report (ISO 29119-3): Unique ID, summary title, date/author/role, test object & environment ID, context (TC, SDLC phase, data), reproduction steps + logs/screenshots, Expected vs Actual results, Severity (impact) vs Priority (urgency to fix), Status, References.",
                "Symmetric Severity vs. Priority: Typo on homepage = Low Severity + High Priority; Crash ONLY after 10 consecutive purchase voids = High Severity + Low Priority (ctfl4-s3-38). Share concise cause patterns (istqb-b-38), avoid dictating code fixes (de06-30) or attaching memory dumps on every step (istqb-d-38)."
              ],
              "keyPoints_vi": [
                "Luồng xử lý: Ghi nhận -> Phân tích & phân loại (hoặc từ chối nếu trùng/không phải lỗi) -> Quyết định sửa -> Sửa & Confirmation test -> Đóng lỗi.",
                "Nội dung Defect Report (ISO 29119-3): ID duy nhất, tiêu đề ngắn, ngày/người báo, định danh test object & môi trường, ngữ cảnh (TC, pha SDLC, data), các bước tái hiện + log/ảnh, Kết quả kỳ vọng vs Thực tế, Severity (mức nghiêm trọng/tác động) vs Priority (độ khẩn cấp sửa), Trạng thái, Tham chiếu.",
                "Hai chiều Severity vs. Priority: Sai chính tả trang chủ = Severity thấp + Priority cao; Crash nhưng CHỈ khi hủy liên tiếp 10 đơn = Severity cao + Priority thấp (ctfl4-s3-38). Nên tóm tắt quy luật lỗi (istqb-b-38), tránh chỉ đạo cách code sửa (de06-30) hay chụp memory dump sau mỗi bước (istqb-d-38)."
              ],
              "traps": [
                "Severity = technical/business impact of failure; Priority = urgency/order to fix (e.g., typo on homepage = low severity, high priority)."
              ],
              "traps_vi": [
                "Severity = mức tác động của sự cố; Priority = thứ tự khẩn cấp cần sửa (vd: sai chính tả tên công ty trang chủ = severity thấp nhưng priority cao)."
              ],
              "examples": [
                "istqb-a-38",
                "istqb-b-38",
                "istqb-c-38",
                "istqb-d-38",
                "ctfl4-s3-38",
                "de06-18"
              ],
              "children": [
                {
                  "id": "ch5-5.5.1-leaf",
                  "code": "Defect Report",
                  "loCode": "FL-5.5.1",
                  "title": "ID, env/object, repro steps, Expected vs Actual, Severity vs Priority, Status (avoid blame; keep objective)",
                  "title_vi": "ID, môi trường/object, bước tái hiện, Kỳ vọng vs Thực tế, Severity vs Priority, Trạng thái (khách quan, không đổ lỗi)",
                  "keyPoints": [
                    "Clear reproduction steps speed up debugging and confirmation testing."
                  ],
                  "keyPoints_vi": [
                    "Bước tái hiện rõ ràng giúp developer gỡ lỗi và tester xác nhận nhanh hơn."
                  ]
                }
              ],
              "qaExamples": [
                {
                  "id": "istqb-b-38",
                  "en": "Synthesizing Test Logs: When TC3(8 7 3 7 1 -> 1 3 7 8) & TC4(-2 -2 -2 -3 -3 -> -3 -2) fail, the sharpest defect summary is: 'The system seems to disregard duplicates while sorting. Ref: TC3, TC4, TC5.'",
                  "vi": "Tổng hợp quy luật từ Test Log: Khi mảng sau sắp xếp bị mất các số lặp lại, mô tả chuẩn nhất là: 'Hệ thống dường như bỏ qua các giá trị trùng lặp khi sắp xếp (TC3, TC4, TC5).'"
                },
                {
                  "id": "ctfl4-s3-38",
                  "en": "High Severity, Low Priority Case: App crashes ONLY if a user makes and voids 10 purchases in a row -> High Severity (crash), Low Priority (ultra-rare trigger).",
                  "vi": "Ví dụ Severity Cao, Priority Thấp: Ứng dụng sập nhưng chỉ khi mua và hủy 10 lần liên tiếp -> Severity Cao (crash), Priority Thấp (hiếm gặp)."
                }
              ]
            }
          ]
        }
      ]
    }
  },
  {
    "chapter": "Chapter 6",
    "shortLabel": "Ch.6 Test Tools (29 Qs)",
    "shortLabel_vi": "Ch.6 Công cụ Kiểm thử (29 câu)",
    "questionCount": 29,
    "root": {
      "id": "ch6-root",
      "code": "Chapter 6",
      "title": "Test Tools (29 Qs)",
      "title_vi": "Chương 6: Công cụ Hỗ trợ Kiểm thử (29 câu)",
      "subtitle": "FL-6.1.1 → FL-6.2.3 & 6.2.4",
      "subtitle_vi": "8 Nhóm công cụ · Lợi ích/Rủi ro · Pilot (6.2.2) · Rollout (6.2.3) · Scripting & ROI (6.2.4)",
      "keyPoints": [
        "Tool classification by supported test activities (6.1.1) and sub-tool specifics (6.1.2: static analysis, harness, comparator, coverage, CM).",
        "Effective automation lifecycle (6.2.1–6.2.4): Benefits & risks, 'Process first, tool second' selection & 4 Pilot goals (6.2.2), 6-step incremental rollout (6.2.3), and Data-Driven / Keyword-Driven scripting + ROI (6.2.4)."
      ],
      "keyPoints_vi": [
        "Phân loại 8 nhóm công cụ theo hoạt động hỗ trợ (6.1.1) và phân biệt chi tiết các công cụ con hay ra thi (6.1.2: static analysis, test harness, comparator, coverage, CM).",
        "Vòng đời tự động hóa hiệu quả (6.2.1–6.2.4): Lợi ích & rủi ro, nguyên tắc 'Quy trình trước – Công cụ sau' & 4 mục tiêu Pilot (6.2.2), lộ trình nhân rộng 6 bước (6.2.3), kỹ thuật Data-Driven / Keyword-Driven & ROI (6.2.4)."
      ],
      "children": [
        {
          "id": "ch6-6.1",
          "code": "6.1 (16 Qs)",
          "title": "Tool Support for Testing",
          "title_vi": "6.1. Phân loại Công cụ Hỗ trợ Kiểm thử",
          "subtitle": "6.1.1 (8 Categories) · 6.1.2 (Sub-tools)",
          "subtitle_vi": "8 nhóm v4.0 · Phân biệt chi tiết công cụ con",
          "keyPoints": [
            "Tools are grouped by the test activities they support; Test Execution, DevOps, and Non-functional tools all facilitate test execution."
          ],
          "keyPoints_vi": [
            "Công cụ được phân nhóm theo hoạt động kiểm thử mà chúng hỗ trợ; cả nhóm Execution, DevOps và Non-functional đều hỗ trợ thực thi test."
          ],
          "children": [
            {
              "id": "ch6-6.1.1",
              "code": "FL-6.1.1",
              "loCode": "FL-6.1.1",
              "title": "6.1.1 Eight Tool Categories (10 Qs)",
              "title_vi": "6.1.1. Tám Nhóm công cụ kiểm thử v4.0 (10 câu)",
              "keyPoints": [
                "1. Test Management tools: manage SDLC, requirements, tests, defects, configuration, and report test metrics (standalone defect tools manage defects only).",
                "2. Static testing tools: support human reviews & static code/model analysis.",
                "3. Test design & implementation tools: generate test cases, test data (data preparation tools) & test procedures.",
                "4. Test execution & coverage tools: primary purpose = run automated test scripts against test object & measure structural coverage.",
                "5. Non-functional testing tools: load/performance/stress/security tests impossible manually (also facilitate test execution).",
                "6. DevOps tools: CI/CD delivery pipelines, workflow tracking, automated builds (also facilitate test execution).",
                "7. Collaboration tools: team communication & shared understanding.",
                "8. Scalability & deployment standardization tools: VMs & containers (e.g., Docker) spinning up identical reproducible environments, plus spreadsheets."
              ],
              "keyPoints_vi": [
                "1. Quản lý kiểm thử (Test Management): quản lý SDLC, yêu cầu, test, lỗi, cấu hình & báo cáo test metrics (defect tool lẻ chỉ quản lý bug).",
                "2. Kiểm thử tĩnh (Static testing): hỗ trợ review & phân tích tĩnh mã/mô hình.",
                "3. Thiết kế & hiện thực test: sinh test case, dữ liệu test (data preparation tools) & thủ tục test.",
                "4. Thực thi & đo độ phủ (Execution & Coverage): mục đích chính là chạy test script tự động trên test object & đo độ phủ mã.",
                "5. Kiểm thử phi chức năng: test tải/hiệu năng/chịu tải/bảo mật mà làm tay bất khả thi (cũng hỗ trợ thực thi test).",
                "6. DevOps: pipeline CI/CD, theo dõi workflow, build tự động (cũng hỗ trợ thực thi test).",
                "7. Cộng tác (Collaboration): hỗ trợ giao tiếp & chia sẻ trong nhóm.",
                "8. Mở rộng & chuẩn hóa triển khai: máy ảo (VM), container (Docker) dựng môi trường đồng nhất tái lập được, và công cụ phụ trợ (spreadsheet)."
              ],
              "traps": [
                "Both DevOps tools and Non-functional tools facilitate test execution (not just Execution/Coverage tools — istqb-d-39); Test design & Management tools do NOT.",
                "Primary purpose of a test execution tool is running automated scripts on the test object, NOT logging bugs into a tracker (ctfl4-s4-39)."
              ],
              "traps_vi": [
                "Cả DevOps tools và Non-functional tools đều hỗ trợ thực thi test (istqb-d-39); nhóm Thiết kế & Quản lý thì KHÔNG.",
                "Mục đích chính của công cụ thực thi test là chạy script tự động trên đối tượng test, KHÔNG phải tự động ghi bug (ctfl4-s4-39)."
              ],
              "qaExamples": [
                {
                  "id": "istqb-d-39",
                  "en": "Tool Categories Facilitating Execution: DevOps tools (CI/CD automated builds) and Non-functional tools (dynamic load/security runs) facilitate test execution; Collaboration, Management, and Design tools do not.",
                  "vi": "Nhóm công cụ hỗ trợ Thực thi: DevOps tools (CI/CD build) và Non-functional tools (chạy tải/bảo mật) hỗ trợ thực thi test; nhóm Collaboration, Management và Design thì không."
                },
                {
                  "id": "istqb-a-39",
                  "en": "Data Preparation Tool: Supports Test Design and Test Implementation by creating/acquiring test data (not analysis or monitoring).",
                  "vi": "Công cụ chuẩn bị dữ liệu (Data preparation tool): Hỗ trợ hoạt động Test Design và Test Implementation (tạo/thu thập dữ liệu test)."
                },
                {
                  "id": "de09-bs9",
                  "en": "Docker & VMs Classification: Belong to tools supporting scalability and deployment standardization, eliminating 'works on my machine' environment drift.",
                  "vi": "Phân loại Docker & Máy ảo: Thuộc nhóm công cụ mở rộng & chuẩn hóa triển khai, tạo môi trường đồng nhất, tái lập được theo nhu cầu."
                }
              ],
              "examples": [
                "istqb-a-39",
                "istqb-b-39",
                "istqb-c-39",
                "istqb-d-39",
                "ctfl4-s4-39",
                "de09-bs9",
                "de10-20"
              ],
              "children": [
                {
                  "id": "ch6-6.1.1-leaf",
                  "code": "8 Groups",
                  "loCode": "FL-6.1.1",
                  "title": "Mgmt | Static | Design/Data | Exec & Coverage | Non-functional | DevOps CI/CD | Collaboration | VMs/Docker",
                  "title_vi": "Quản lý | Tĩnh | Thiết kế/Data | Thực thi & Độ phủ | Phi chức năng | DevOps CI/CD | Cộng tác | VM/Docker",
                  "keyPoints": [
                    "Execution is supported by Execution/Coverage, DevOps, and Non-functional tools."
                  ],
                  "keyPoints_vi": [
                    "Thực thi test được hỗ trợ bởi nhóm Execution/Coverage, DevOps và Non-functional."
                  ]
                }
              ]
            },
            {
              "id": "ch6-6.1.2",
              "code": "6.1.2 Sub-Tools",
              "loCode": "FL-6.1.1",
              "title": "6.1.2 Sub-Tool Specifics (6 Qs)",
              "title_vi": "6.1.2. Phân biệt chi tiết các Công cụ con (6 câu)",
              "keyPoints": [
                "Static analysis tools: Best suited for developers; measure cyclomatic complexity, enforce coding standards, detect undefined variables/dead code — CANNOT measure code coverage!",
                "Test harnesses & unit test frameworks: Simulate component environment using stubs and drivers.",
                "Test comparators: Compare actual outputs/files/DB states against expected results.",
                "Coverage tools vs Dynamic analysis tools: Coverage tools measure % of code structures (statements/branches) executed; dynamic analysis detects runtime memory leaks/pointer faults.",
                "CM tools store & version testware across OS/browser matrices; Test Management tools aggregate test metrics and should interface with other tools."
              ],
              "keyPoints_vi": [
                "Static analysis tools: Phù hợp nhất cho developer; đo độ phức tạp cyclomatic, kiểm chuẩn code, tìm biến chưa khởi tạo/dead code — KHÔNG THỂ đo code coverage!",
                "Test harness & unit test framework: Giả lập môi trường chạy cho component bằng stubs và drivers.",
                "Test comparator: Tự động đối chiếu kết quả thực tế (file/màn hình/DB) với kết quả kỳ vọng.",
                "Coverage tool vs Dynamic analysis tool: Coverage tool đo % cấu trúc mã (statement/branch) đã thực thi; Dynamic analysis bắt rò rỉ bộ nhớ (memory leak) lúc đang chạy.",
                "CM tool lưu trữ & quản lý phiên bản testware trên đa cấu hình OS/trình duyệt; Test management tool báo cáo test metrics và nên tích hợp với các công cụ khác."
              ],
              "traps": [
                "Static analysis tools NEVER measure code coverage (de06-32), and compiler/static warnings that don't block compilation must NEVER be ignored (de09-14)."
              ],
              "traps_vi": [
                "Static analysis tools KHÔNG BAO GIỜ đo được code coverage (de06-32), và TUYỆT ĐỐI không phớt lờ cảnh báo (warnings) dù code vẫn biên dịch được (de09-14)."
              ],
              "qaExamples": [
                {
                  "id": "de06-32",
                  "en": "Static Analysis Limit: Static analysis tools check coding standards and complexity without running code, so claiming they 'measure code coverage' is WRONG.",
                  "vi": "Giới hạn của Static Analysis: Chỉ kiểm tra chuẩn code và độ phức tạp mà không chạy mã, nên nói nó 'đo độ phủ mã (code coverage)' là SAI."
                },
                {
                  "id": "de01-13",
                  "en": "Developer-Oriented Tool: Static analysis tools are most suitable for developers rather than testers, whereas test management/comparison/CM tools serve testers broadly.",
                  "vi": "Công cụ thiên về Developer: Static analysis tools phù hợp nhất cho lập trình viên sửa cấu trúc mã trực tiếp."
                },
                {
                  "id": "de03-38",
                  "en": "Reporting Test Metrics: Test management tools aggregate and report overall test metrics across execution, defects, and requirements.",
                  "vi": "Báo cáo Test Metrics: Test management tool là công cụ hữu ích nhất để tổng hợp và báo cáo các chỉ số kiểm thử (test metrics)."
                }
              ],
              "examples": [
                "de01-13",
                "de02-37",
                "de03-38",
                "de04-19",
                "de04-21",
                "de06-32"
              ],
              "children": [
                {
                  "id": "ch6-6.1.2-leaf",
                  "code": "Sub-Tools",
                  "loCode": "FL-6.1.1",
                  "title": "Static Analysis (devs, NO coverage) | Harness (stubs/drivers) | Comparator | Coverage (% code run) | CM (versions)",
                  "title_vi": "Static Analysis (cho dev, KHÔNG đo phủ) | Harness (stub/driver) | Comparator | Coverage (% mã chạy) | CM (phiên bản)",
                  "keyPoints": [
                    "Test management tools should interface with CM, execution, and defect tools."
                  ],
                  "keyPoints_vi": [
                    "Test management tool nên kết nối liên thông với công cụ CM, thực thi và quản lý lỗi."
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "ch6-6.2",
          "code": "6.2 (14 Qs)",
          "title": "Automation Benefits, Risks, Pilot, Rollout & Scripting",
          "title_vi": "6.2. Lợi ích/Rủi ro, Pilot (6.2.2), Nhân rộng (6.2.3) & Kịch bản/ROI (6.2.4)",
          "subtitle": "6.2.1 · 6.2.2 · 6.2.3 · 6.2.4",
          "subtitle_vi": "6.2.1 Lợi ích/Rủi ro · 6.2.2 Pilot · 6.2.3 Nhân rộng · 6.2.4 Scripting & ROI",
          "keyPoints": [
            "Complete coverage of 6.2.1 (Benefits & Risks), 6.2.2 (Tool Selection & 4 Pilot Goals), 6.2.3 (6-Step Rollout Success Factors), and 6.2.4 (Data-Driven, Keyword-Driven, Maintenance & ROI)."
          ],
          "keyPoints_vi": [
            "Bao quát đầy đủ 4 phần: 6.2.1 (Lợi ích & Rủi ro), 6.2.2 (Chọn tool & 4 mục tiêu Pilot), 6.2.3 (6 bước triển khai nhân rộng), và 6.2.4 (Data-Driven, Keyword-Driven, Bảo trì & ROI)."
          ],
          "children": [
            {
              "id": "ch6-6.2.1",
              "code": "6.2.1 (FL-6.2.1)",
              "loCode": "FL-6.2.1",
              "title": "6.2.1 Benefits & Risks of Automation (9 Qs)",
              "title_vi": "6.2.1. Lợi ích & Rủi ro của Test Automation (9 câu)",
              "keyPoints": [
                "Benefits: Save repetitive manual work (regression, data entry, result comparison); prevent human errors via consistency & repeatability; objective complex metrics (white-box coverage); faster EXECUTION & feedback; more time to design deeper manual tests.",
                "Risks: Unrealistic expectations; underestimating initial setup & ongoing TESTWARE MAINTENANCE effort; using tools when manual testing fits better; over-reliance (ignoring critical thinking); vendor lock-in/retirement or abandoned open-source; platform incompatibility; non-compliance with safety/regulatory standards."
              ],
              "keyPoints_vi": [
                "Lợi ích: Giảm việc lặp lại (hồi quy, nhập liệu, đối chiếu kết quả); ngừa lỗi thao tác người nhờ tính nhất quán & lặp lại; đo chỉ số phức tạp khách quan; THỰC THI (execution) nhanh hơn; thêm giờ thiết kế test mới sâu hơn.",
                "Rủi ro: Kỳ vọng phi thực tế; đánh giá thấp chi phí/công sức BẢO TRÌ testware; lạm dụng khi test tay tốt hơn; ỷ lại quên tư duy phản biện; vendor ngừng hỗ trợ hoặc open-source bị bỏ hoang; không tương thích nền tảng; vi phạm chuẩn pháp lý/an toàn."
              ],
              "traps": [
                "Test EXECUTION is faster, NOT test IMPLEMENTATION (writing scripts takes longer — ctfl4-s3-40)!",
                "Objective assessment measures coverage — it does NOT automatically increase coverage (istqb-c-40); tools CANNOT generate tests without the test basis or from code alone (istqb-b-40)."
              ],
              "traps_vi": [
                "Chạy test (EXECUTION) nhanh hơn, còn viết script (IMPLEMENTATION) tốn NHIỀU thời gian hơn (ctfl4-s3-40)!",
                "Đánh giá khách quan chỉ đo độ phủ chứ KHÔNG tự làm tăng độ phủ (istqb-c-40); công cụ KHÔNG thể sinh test nếu thiếu test basis hoặc chỉ từ mã nguồn (istqb-b-40)."
              ],
              "qaExamples": [
                {
                  "id": "istqb-a-40",
                  "en": "Testware Maintenance Risk: Failing to properly allocate sufficient effort to maintain testware is a classic risk (automation does NOT introduce unknown production regressions, and reducing manual execution time is a benefit).",
                  "vi": "Rủi ro Bảo trì Testware: Phân bổ không đủ công sức bảo trì testware là rủi ro thực tế (giảm thời gian test thủ công lặp lại là lợi ích chứ không phải rủi ro)."
                },
                {
                  "id": "istqb-c-40",
                  "en": "Consistency Benefit vs. Coverage Wording Trap: Preventing human errors via greater consistency & repeatability is true; 'increasing coverage through objective assessment' is FALSE.",
                  "vi": "Lợi ích Nhất quán vs. Bẫy câu chữ Độ phủ: Ngừa lỗi người nhờ tính nhất quán & lặp lại là ĐÚNG; nói 'tăng độ phủ nhờ đánh giá khách quan' là SAI."
                },
                {
                  "id": "istqb-d-40",
                  "en": "Platform Incompatibility Risk: Incompatibility between the automation tool and the development platform prevents passing inputs or reading outputs from the SUT.",
                  "vi": "Rủi ro Không tương thích nền tảng: Công cụ không tương thích nền tảng phát triển khiến không thể truyền input hoặc lấy output từ đối tượng test."
                }
              ],
              "examples": [
                "istqb-a-40",
                "istqb-b-40",
                "istqb-c-40",
                "istqb-d-40",
                "ctfl4-s3-40",
                "ctfl4-s4-40",
                "de01-18",
                "de04-18",
                "de10-13"
              ],
              "children": [
                {
                  "id": "ch6-6.2.1-leaf",
                  "code": "Pros & Cons",
                  "loCode": "FL-6.2.1",
                  "title": "Pros: faster execution, consistency, complex coverage | Cons: maintenance cost, platform incompatibility, unsupported tool",
                  "title_vi": "Ưu: chạy nhanh, nhất quán, đo phủ phức tạp | Nhược: tốn bảo trì script, lệch nền tảng, tool ngừng hỗ trợ",
                  "keyPoints": [
                    "Testing responsibility stays with the team — never shared with tool vendors."
                  ],
                  "keyPoints_vi": [
                    "Trách nhiệm kiểm thử thuộc về đội dự án, không bao giờ chia sẻ với nhà cung cấp tool."
                  ]
                }
              ]
            },
            {
              "id": "ch6-6.2.2",
              "code": "6.2.2 (FL-6.2.2)",
              "loCode": "FL-6.2.2",
              "title": "6.2.2 Tool Selection & Pilot Project (3 Qs)",
              "title_vi": "6.2.2. Nguyên tắc Chọn công cụ & Dự án Pilot (3 câu)",
              "keyPoints": [
                "Golden Selection Rule ('Process First, Tool Second' — de07-32): Analyze the current test process FIRST (strengths/weaknesses), then assess whether a tool can support it.",
                "Pre-pilot checks: Match clear requirements, avoid duplicating existing tools, check tech compatibility & vendor support.",
                "4 Pilot Project Objectives (de02-39, de03-7): (1) Learn deep details about the tool; (2) See how it fits existing processes & what must change; (3) Decide standard ways to use, manage, store & maintain tool/test assets; (4) Assess whether benefits are achieved at reasonable cost."
              ],
              "keyPoints_vi": [
                "Nguyên tắc vàng 'Quy trình trước – Công cụ sau' (de07-32): Phân tích quy trình kiểm thử hiện tại TRƯỚC rồi mới đánh giá công cụ hỗ trợ (tool không ép quy trình hỗn loạn thành tốt).",
                "Kiểm tra trước Pilot: Đối chiếu yêu cầu tính năng, tránh trùng tool sẵn có, kiểm tương thích kỹ thuật & hỗ trợ của vendor.",
                "4 Mục tiêu chuẩn của Pilot Project (de02-39, de03-7): (1) Học hiểu sâu công cụ; (2) Xem độ khớp với quy trình hiện có & điểm cần đổi; (3) Chuẩn hóa cách dùng, quản lý, lưu trữ & bảo trì công cụ/test assets; (4) Đánh giá lợi ích có đạt được với chi phí hợp lý không."
              ],
              "traps": [
                "Checking non-duplication with existing tools or evaluating vendor support are PRE-PILOT selection tasks, NOT pilot project goals (de02-39)."
              ],
              "traps_vi": [
                "Kiểm tra tránh trùng công cụ cũ hoặc đánh giá dịch vụ vendor là bước CHỌN TOOL TRƯỚC PILOT, không phải mục tiêu của Pilot Project (de02-39)."
              ],
              "qaExamples": [
                {
                  "id": "de07-32",
                  "en": "Process Analysis Before Tool Adoption: An organization must analyze its test process first and then assess whether tool support helps — tools never enforce a good process by themselves.",
                  "vi": "Phân tích quy trình trước khi mua công cụ: Tổ chức phải phân tích quy trình kiểm thử hiện tại trước rồi mới đánh giá công cụ hỗ trợ."
                },
                {
                  "id": "de03-7",
                  "en": "Completing the 4 Pilot Goals: After learning the tool, tailoring processes, and standardizing usage/storage, the remaining pilot goal is assessing whether benefits will be achieved at reasonable cost.",
                  "vi": "Mục tiêu thứ 4 của Pilot: Sau khi đã hiểu sâu tool, chỉnh quy trình và chuẩn hóa cách dùng/lưu trữ, mục tiêu còn lại là đánh giá lợi ích có đạt được với chi phí hợp lý không."
                }
              ],
              "examples": [
                "de02-39",
                "de03-7",
                "de07-32"
              ],
              "children": [
                {
                  "id": "ch6-6.2.2-leaf",
                  "code": "4 Pilot Goals",
                  "loCode": "FL-6.2.2",
                  "title": "Analyze process first -> Pilot: (1) Learn tool | (2) Process fit | (3) Standardize usage/storage | (4) Cost-benefit check",
                  "title_vi": "Phân tích quy trình trước -> Pilot: (1) Hiểu sâu tool | (2) Độ khớp quy trình | (3) Chuẩn hóa lưu trữ | (4) Chi phí–Lợi ích",
                  "keyPoints": [
                    "Never skip the pilot project when introducing a major new tool."
                  ],
                  "keyPoints_vi": [
                    "Luôn chạy dự án thí điểm (Pilot) trước khi đưa công cụ mới ra toàn tổ chức."
                  ]
                }
              ]
            },
            {
              "id": "ch6-6.2.3",
              "code": "6.2.3 (FL-6.2.3)",
              "loCode": "FL-6.2.3",
              "title": "6.2.3 Deployment & Rollout Success Factors (2 Qs)",
              "title_vi": "6.2.3. Yếu tố Thành công khi Triển khai Nhân rộng (2 câu)",
              "keyPoints": [
                "6-Step Organization Rollout Sequence (de06-22): (1) Pilot project -> (2) Adaptation of processes -> (3) Training -> (4) Stepwise (incremental) introduction -> (5) Ongoing coaching & mentoring -> (6) Follow-up of costs & benefits.",
                "Establish usage guidelines, collect usage metrics & lessons learned from early projects to refine tool adoption.",
                "NEVER introduce the tool to ALL test teams at the same time (big-bang rollout is a major failure factor — de04-30)."
              ],
              "keyPoints_vi": [
                "Chuỗi 6 bước triển khai chuẩn (de06-22): (1) Dự án Pilot -> (2) Điều chỉnh quy trình -> (3) Đào tạo (Training) -> (4) Triển khai tăng dần từng bước (Stepwise introduction) -> (5) Kèm cặp/huấn luyện (Coaching) -> (6) Theo dõi chi phí & lợi ích.",
                "Ban hành hướng dẫn sử dụng chuẩn (usage guidelines) và thu thập thông tin/bài học thực tế từ các dự án đầu tiên.",
                "TUYỆT ĐỐI KHÔNG tung công cụ cho TẤT CẢ các nhóm cùng một lúc (triển khai đồng loạt big-bang là yếu tố tiêu cực gây thất bại — de04-30)."
              ],
              "traps": [
                "Do NOT put 'stepwise introduction' BEFORE 'adaptation of processes' and 'training' (de06-22), and NEVER roll out to all teams simultaneously (de04-30)."
              ],
              "traps_vi": [
                "KHÔNG xếp 'triển khai từng bước' lên TRƯỚC 'điều chỉnh quy trình' và 'đào tạo' (de06-22), và CẤM tung đồng loạt cho mọi team cùng lúc (de04-30)."
              ],
              "qaExamples": [
                {
                  "id": "de06-22",
                  "en": "Best Tool Introduction Sequence: Pilot project -> adaptation of processes -> training -> stepwise introduction -> coaching -> follow-up of costs and benefits.",
                  "vi": "Trình tự đưa công cụ vào tổ chức chuẩn nhất: Pilot project -> điều chỉnh quy trình -> đào tạo -> triển khai từng bước -> coaching -> theo dõi chi phí & lợi ích."
                },
                {
                  "id": "de04-30",
                  "en": "Negative Rollout Factor: Introducing the tool to all test teams of the organization at the same time negatively impacts deployment success.",
                  "vi": "Yếu tố tiêu cực khi triển khai: Đưa công cụ áp dụng đồng loạt cho tất cả các nhóm kiểm thử cùng lúc sẽ làm giảm khả năng thành công."
                }
              ],
              "examples": [
                "de04-30",
                "de06-22"
              ],
              "children": [
                {
                  "id": "ch6-6.2.3-leaf",
                  "code": "6-Step Rollout",
                  "loCode": "FL-6.2.3",
                  "title": "Pilot -> Adapt process -> Train -> Stepwise rollout -> Coach -> Track ROI/lessons (NEVER all teams at once!)",
                  "title_vi": "Pilot -> Chỉnh quy trình -> Đào tạo -> Triển khai từng bước -> Coaching -> Theo dõi ROI (CẤM tung đồng loạt!)",
                  "keyPoints": [
                    "Incremental rollout lets early lessons improve subsequent teams' adoption."
                  ],
                  "keyPoints_vi": [
                    "Triển khai tăng dần giúp rút kinh nghiệm từ nhóm đầu để hỗ trợ nhóm sau tốt hơn."
                  ]
                }
              ]
            },
            {
              "id": "ch6-6.2.4",
              "code": "6.2.4 Scripting & ROI",
              "loCode": "FL-6.2.1",
              "title": "6.2.4 Data/Keyword-Driven Scripting, Maintenance & ROI (4 Qs)",
              "title_vi": "6.2.4. Kỹ thuật Script (Data/Keyword-Driven), Bảo trì & ROI (4 câu)",
              "keyPoints": [
                "Capture/Playback (linear): Hard-codes inputs & UI clicks inside recorded scripts -> high maintenance cost when UI changes; never automate unstable new features first.",
                "Data-Driven Testing (de09-14): Stores test inputs & expected results in external tables/files separate from the script so ONE script runs with many data sets.",
                "Keyword-Driven Testing (de08-13): Separates high-level action keywords (e.g., Login, Create_Order) AND test data from the tool's interpreter script -> resilient to UI changes & usable by non-programmers.",
                "Maintenance & ROI (de04-18, ctfl4-s3-40): Version-control all test assets inside CM; embed automated expected-result verification; ROI is complex to calculate (upfront + maintenance vs saved manual runs)."
              ],
              "keyPoints_vi": [
                "Capture/Playback (tuyến tính): Ghi cứng thao tác & dữ liệu vào script -> rất dễ gãy khi đổi giao diện; không nên tự động hóa ngay tính năng mới chưa ổn định.",
                "Data-Driven Testing (de09-14): Tách dữ liệu đầu vào & kết quả kỳ vọng ra bảng/file ngoài để CÙNG MỘT SCRIPT chạy lặp với nhiều bộ dữ liệu.",
                "Keyword-Driven Testing (de08-13): Tách cả từ khóa hành động nghiệp vụ (Đăng_nhập, Tạo_đơn...) VÀ dữ liệu khỏi script công cụ -> đổi UI chỉ sửa 1 chỗ, người không biết code vẫn viết được test.",
                "Bảo trì & ROI (de04-18, ctfl4-s3-40): Đưa mọi test assets vào quản lý phiên bản (version control); đối chiếu kết quả tự động ngay trong tool; tính ROI rất phức tạp (chi phí đầu tư + bảo trì so với công chạy tay tiết kiệm được)."
              ],
              "traps": [
                "Keyword-driven does NOT mean 'prompting the tester to manually type values during run' (de09-14); never keep expected results separate for manual checking (de08-13)!"
              ],
              "traps_vi": [
                "Keyword-driven KHÔNG phải là 'dừng lại nhắc tester gõ tay giá trị khi đang chạy' (de09-14); không tách kết quả kỳ vọng ra ngoài để dò tay (de08-13)!"
              ],
              "qaExamples": [
                {
                  "id": "de08-13",
                  "en": "Improving Automation Maintainability: Using a keyword-driven approach separates actions and data from the tool's script so UI changes only require updating one handler.",
                  "vi": "Cải thiện khả năng bảo trì Automation: Áp dụng Keyword-driven testing để tách rời hành động và dữ liệu khỏi script của công cụ."
                },
                {
                  "id": "de09-14",
                  "en": "Data-Driven Definition: Testers store test inputs separately from the test script (in external files/tables), allowing the same script to run with different data sets.",
                  "vi": "Định nghĩa Data-Driven: Lưu dữ liệu đầu vào tách biệt khỏi test script để cùng một script chạy được với nhiều bộ dữ liệu khác nhau."
                },
                {
                  "id": "ctfl4-s3-40",
                  "en": "ROI & Implementation Effort Reality: Test execution becomes faster, but test implementation is slower and ROI is NOT easy to determine.",
                  "vi": "Thực tế về ROI & Công viết Script: Chạy test nhanh hơn nhưng viết script lâu hơn, và việc xác định ROI KHÔNG hề dễ dàng."
                }
              ],
              "examples": [
                "de08-13",
                "de09-14",
                "de04-18",
                "ctfl4-s3-40"
              ],
              "children": [
                {
                  "id": "ch6-6.2.4-leaf",
                  "code": "Scripting & ROI",
                  "loCode": "FL-6.2.1",
                  "title": "Data-Driven (external data table) | Keyword-Driven (action words + data) | Version-control assets | Complex ROI",
                  "title_vi": "Data-Driven (tách bảng dữ liệu) | Keyword-Driven (từ khóa hành động + data) | Quản lý version | ROI phức tạp",
                  "keyPoints": [
                    "Separate 'what to test' from 'how the tool clicks the UI'."
                  ],
                  "keyPoints_vi": [
                    "Tách bạch 'kiểm thử cái gì' khỏi 'cách công cụ thao tác giao diện'."
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  }
];

"""Full bilingual (EN + VI) content for ISTQB CTFL v4.0.1 Chapters 4, 5, and 6."""

CHAPTERS_4_TO_6 = [
    {
        "chapter": "Chapter 4",
        "order": 4,
        "title_vi": "Chương 4: Phân tích và Thiết kế Kiểm thử",
        "title_en": "Chapter 4: Test Analysis and Design (390 minutes)",
        "keywords": [
            {"en": "acceptance criteria", "vi": "tiêu chí chấp nhận"},
            {"en": "acceptance test-driven development (ATDD)", "vi": "phát triển hướng kiểm thử chấp nhận"},
            {"en": "black-box test technique", "vi": "kỹ thuật kiểm thử hộp đen"},
            {"en": "boundary value analysis (BVA)", "vi": "phân tích giá trị biên"},
            {"en": "branch coverage", "vi": "độ phủ nhánh"},
            {"en": "checklist-based testing", "vi": "kiểm thử dựa trên danh sách kiểm tra"},
            {"en": "collaboration-based test approach", "vi": "tiếp cận kiểm thử dựa trên cộng tác"},
            {"en": "coverage", "vi": "độ phủ"},
            {"en": "coverage item", "vi": "hạng mục phủ"},
            {"en": "decision table testing", "vi": "kiểm thử bảng quyết định"},
            {"en": "equivalence partitioning (EP)", "vi": "phân vùng tương đương"},
            {"en": "error guessing", "vi": "đoán lỗi"},
            {"en": "experience-based test technique", "vi": "kỹ thuật kiểm thử dựa trên kinh nghiệm"},
            {"en": "exploratory testing", "vi": "kiểm thử khám phá"},
            {"en": "state transition testing", "vi": "kiểm thử chuyển đổi trạng thái"},
            {"en": "statement coverage", "vi": "độ phủ câu lệnh"},
            {"en": "test technique", "vi": "kỹ thuật kiểm thử"},
            {"en": "white-box test technique", "vi": "kỹ thuật kiểm thử hộp trắng"},
        ],
        "learning_objectives_list": [
            {"code": "FL-4.1.1", "k_level": "K2", "en": "Distinguish black-box test techniques, white-box test techniques and experience-based test techniques", "vi": "Phân biệt kỹ thuật hộp đen, hộp trắng và dựa trên kinh nghiệm"},
            {"code": "FL-4.2.1", "k_level": "K3", "en": "Use equivalence partitioning to derive test cases", "vi": "Áp dụng phân vùng tương đương để thiết kế test case"},
            {"code": "FL-4.2.2", "k_level": "K3", "en": "Use boundary value analysis to derive test cases", "vi": "Áp dụng phân tích giá trị biên để thiết kế test case"},
            {"code": "FL-4.2.3", "k_level": "K3", "en": "Use decision table testing to derive test cases", "vi": "Áp dụng kiểm thử bảng quyết định để thiết kế test case"},
            {"code": "FL-4.2.4", "k_level": "K3", "en": "Use state transition testing to derive test cases", "vi": "Áp dụng kiểm thử chuyển đổi trạng thái để thiết kế test case"},
            {"code": "FL-4.3.1", "k_level": "K2", "en": "Explain statement testing", "vi": "Giải thích kiểm thử câu lệnh (statement testing)"},
            {"code": "FL-4.3.2", "k_level": "K2", "en": "Explain branch testing", "vi": "Giải thích kiểm thử nhánh (branch testing)"},
            {"code": "FL-4.3.3", "k_level": "K2", "en": "Explain the value of white-box testing", "vi": "Giải thích giá trị của kiểm thử hộp trắng"},
            {"code": "FL-4.4.1", "k_level": "K2", "en": "Explain error guessing", "vi": "Giải thích kỹ thuật đoán lỗi (error guessing)"},
            {"code": "FL-4.4.2", "k_level": "K2", "en": "Explain exploratory testing", "vi": "Giải thích kiểm thử khám phá (exploratory testing)"},
            {"code": "FL-4.4.3", "k_level": "K2", "en": "Explain checklist-based testing", "vi": "Giải thích kiểm thử dựa trên checklist"},
            {"code": "FL-4.5.1", "k_level": "K2", "en": "Explain how to write user stories in collaboration with developers and business representatives", "vi": "Giải thích cách viết user story cộng tác với dev và đại diện nghiệp vụ"},
            {"code": "FL-4.5.2", "k_level": "K2", "en": "Classify the different options for writing acceptance criteria", "vi": "Phân loại các cách viết tiêu chí chấp nhận (acceptance criteria)"},
            {"code": "FL-4.5.3", "k_level": "K3", "en": "Use acceptance test-driven development (ATDD) to derive test cases", "vi": "Áp dụng ATDD để tạo test case"},
        ],
        "sections": [
            {
                "section": "4.1",
                "title": "Tổng quan các Kỹ thuật Kiểm thử (Test Techniques Overview)",
                "title_en": "4.1. Test Techniques Overview",
                "title_vi": "4.1. Tổng quan các Kỹ thuật Kiểm thử",
                "learning_objectives": ["FL-4.1.1"],
                "key_points": [
                    "Kỹ thuật kiểm thử hỗ trợ Test Analysis (what to test) và Test Design (how to test) để tạo tập test case nhỏ gọn nhưng đủ bao phủ một cách có hệ thống (ISO/IEC/IEEE 29119-4).",
                    "Black-box (specification-based): Dựa trên hành vi đặc tả bên ngoài, không phụ thuộc cấu trúc code -> đổi code nhưng giữ hành vi thì test case vẫn dùng lại được.",
                    "White-box (structure-based): Dựa trên cấu trúc & xử lý bên trong -> chỉ tạo được sau khi có thiết kế hoặc cài đặt.",
                    "Experience-based: Dựa trên kiến thức & kỹ năng của tester -> tìm lỗi mà black-box và white-box dễ bỏ sót (bổ trợ nhau)."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "en": [
                            "Black-box (specification-based): Based on specified behavior without reference to internal structure; test cases remain useful even if implementation changes while required behavior stays the same.",
                            "White-box (structure-based): Based on internal structure and processing; can only be created after design or implementation.",
                            "Experience-based: Uses tester's knowledge and experience; effectiveness depends heavily on tester skills and complements black-box and white-box techniques."
                        ],
                        "vi": [
                            "Black-box (dựa trên đặc tả): Phân tích hành vi theo đặc tả mà không xét cấu trúc bên trong; nếu code thay đổi nhưng hành vi yêu cầu giữ nguyên thì test case vẫn dùng được.",
                            "White-box (dựa trên cấu trúc): Phân tích cấu trúc và luồng xử lý nội tại; chỉ tạo được sau khi đã thiết kế hoặc cài đặt đối tượng kiểm thử.",
                            "Experience-based (dựa trên kinh nghiệm): Tận dụng kinh nghiệm và kỹ năng của tester; bổ trợ cho black-box và white-box để bắt những lỗi hay bị bỏ sót."
                        ]
                    }
                ]
            },
            {
                "section": "4.2",
                "title": "Kỹ thuật Black-box (EP, BVA, Decision Table, State Transition)",
                "title_en": "4.2. Black-Box Test Techniques",
                "title_vi": "4.2. Các Kỹ thuật Kiểm thử Hộp đen",
                "learning_objectives": ["FL-4.2.1", "FL-4.2.2", "FL-4.2.3", "FL-4.2.4", "FL-4.2.5"],
                "key_points": [
                    "4.2.1 Equivalence Partitioning (EP): Chia dữ liệu (input, output, cấu hình, thời gian...) thành các phân vùng valid và invalid không giao nhau, khác rỗng. Coverage items = các phân vùng; đạt 100% khi phủ mỗi phân vùng (cả valid lẫn invalid) ít nhất 1 lần. Khi có nhiều đầu vào, tiêu chí đơn giản nhất là Each Choice coverage. Lưu ý v4.0.1: nên test riêng từng phân vùng invalid để tránh defect masking!",
                    "4.2.2 Boundary Value Analysis (BVA): Chỉ áp dụng cho phân vùng CÓ THỨ TỰ (ordered). 2-value BVA: gồm giá trị biên và lân cận gần nhất ở phân vùng kề. 3-value BVA: gồm giá trị biên và CẢ HAI lân cận trước/sau (nghiêm ngặt hơn — bắt được lỗi kiểu 'if (x = 10)' thay vì 'if (x <= 10)' bằng x=9).",
                    "4.2.3 Decision Table Testing: Hàng = Conditions & Actions, Cột = Rules. Ký hiệu điều kiện: T (True), F (False), '-' (irrelevant/don't care), N/A (infeasible). Ký hiệu hành động: X (xảy ra), trống (không xảy ra). Coverage items = các cột khả thi (feasible columns). Bảng đầy đủ cho N điều kiện nhị phân có 2^N cột; rút gọn bằng cách xóa cột infeasible hoặc gộp cột.",
                    "4.2.4 State Transition Testing: Sơ đồ trạng thái dùng cú pháp 'event [guard condition] / action'. State table (hàng = states, cột = events) thể hiện rõ cả chuyển KHÔNG hợp lệ (ô trống). Ba mức phủ: (1) All states (mỗi trạng thái >= 1 lần); (2) Valid transitions / 0-switch (mỗi chuyển hợp lệ >= 1 lần — kéo theo 100% all states); (3) All transitions (mọi chuyển hợp lệ + thử chuyển không hợp lệ — kéo theo cả 2 mức kia; mỗi test chỉ nên thử 1 chuyển không hợp lệ để tránh defect masking)."
                ],
                "blocks": [
                    {
                        "type": "paragraph",
                        "heading_en": "4.2.1. Equivalence Partitioning (EP)",
                        "heading_vi": "4.2.1. Phân vùng Tương đương — EP (FL-4.2.1)",
                        "en": "EP divides data (inputs, outputs, configuration items, internal/time-related/interface values) into non-overlapping, non-empty partitions expected to be processed the same way. In EP, coverage items are the equivalence partitions (both valid and invalid). 100% coverage requires exercising every identified partition at least once (testing invalid partitions in isolation avoids defect masking). With multiple input sets, Each Choice coverage exercises each partition from each set at least once without considering combinations.",
                        "vi": "EP chia dữ liệu (đầu vào, đầu ra, cấu hình, giá trị thời gian, tham số giao diện) thành các phân vùng không giao nhau, khác rỗng mà hệ thống xử lý giống nhau. Coverage items là các phân vùng (cả hợp lệ lẫn không hợp lệ). Đạt 100% EP khi phủ mỗi phân vùng ít nhất 1 lần (test riêng các phân vùng invalid để tránh che khuất lỗi — defect masking). Với nhiều biến đầu vào, tiêu chí Each Choice yêu cầu mỗi phân vùng của từng biến được chạy ít nhất 1 lần (không xét tổ hợp)."
                    },
                    {
                        "type": "paragraph",
                        "heading_en": "4.2.2. Boundary Value Analysis (2-value vs 3-value BVA)",
                        "heading_vi": "4.2.2. Phân tích Giá trị Biên — BVA 2 giá trị & 3 giá trị (FL-4.2.2)",
                        "en": "BVA applies only to ordered partitions using minimum and maximum boundary values. In 2-value BVA, each boundary has 2 coverage items: the boundary value and its closest neighbor in the adjacent partition. In 3-value BVA, each boundary has 3 coverage items: the boundary value and BOTH its neighbors (more rigorous: e.g., if 'if (x <= 10)' is wrongly coded as 'if (x = 10)', 2-value BVA {10, 11} misses it, whereas 3-value BVA {9, 10, 11} catches it with x=9).",
                        "vi": "BVA chỉ áp dụng cho các phân vùng có thứ tự dựa trên giá trị min và max. Trong 2-value BVA, mỗi biên có 2 coverage items: chính giá trị biên và lân cận gần nhất thuộc phân vùng kề. Trong 3-value BVA, mỗi biên có 3 coverage items: giá trị biên và CẢ HAI lân cận hai bên — nghiêm ngặt hơn 2-value BVA (ví dụ: 'if (x <= 10)' bị code nhầm thành 'if (x = 10)', 2-value BVA gồm {10, 11} không bắt được lỗi, còn 3-value BVA gồm {9, 10, 11} sẽ bắt được tại x=9)."
                    },
                    {
                        "type": "paragraph",
                        "heading_en": "4.2.3. Decision Table Testing",
                        "heading_vi": "4.2.3. Kiểm thử Bảng Quyết định (FL-4.2.3)",
                        "en": "Decision tables model complex business rules with rows for conditions and actions and columns for decision rules. Limited-entry tables use Boolean values; extended-entry tables allow ranges/discrete values. Condition notations: T (true), F (false), '-' (irrelevant), N/A (infeasible). Action notations: X (occurs), blank (does not occur). Coverage items are the feasible columns (coverage = exercised feasible columns / total feasible columns). Infeasible columns can be deleted and irrelevant-condition columns merged.",
                        "vi": "Bảng quyết định mô hình hóa quy tắc nghiệp vụ phức tạp (hàng = điều kiện và hành động, cột = luật quyết định). Bảng limited-entry chỉ dùng đúng/sai; bảng extended-entry dùng nhiều giá trị/khoảng. Ký hiệu điều kiện: T (đúng), F (sai), '-' (không ảnh hưởng), N/A (bất khả thi). Ký hiệu hành động: X (thực hiện), trống (không). Coverage items là các cột khả thi (feasible columns); có thể xóa cột bất khả thi và gộp các cột có điều kiện không ảnh hưởng."
                    },
                    {
                        "type": "paragraph",
                        "heading_en": "4.2.4. State Transition Testing",
                        "heading_vi": "4.2.4. Kiểm thử Chuyển đổi Trạng thái (FL-4.2.4)",
                        "en": "A state diagram shows states and valid transitions labeled 'event [guard condition] / action'. A state table (rows = states, columns = events) explicitly shows both valid transitions and invalid transitions (empty cells). Three coverage criteria: (1) All states coverage (exercised states / total states — weakest); (2) Valid transitions / 0-switch coverage (exercised valid transitions / total valid transitions — guarantees 100% all states); (3) All transitions coverage (valid + attempted invalid transitions / total — guarantees both others; test one invalid transition per test case to avoid defect masking).",
                        "vi": "State diagram biểu diễn các trạng thái và chuyển đổi hợp lệ theo cú pháp 'event [guard condition] / action'. State table (hàng = trạng thái, cột = sự kiện) thể hiện cả chuyển hợp lệ lẫn chuyển không hợp lệ (ô trống). Ba tiêu chí phủ: (1) All states (mỗi trạng thái được đi qua — yếu nhất); (2) Valid transitions / 0-switch (mỗi chuyển hợp lệ được chạy — đảm bảo 100% all states); (3) All transitions (gồm cả chuyển hợp lệ và thử chuyển không hợp lệ — đảm bảo cả hai mức trên; mỗi test case chỉ nên thử 1 chuyển không hợp lệ để tránh defect masking)."
                    }
                ]
            },
            {
                "section": "4.3",
                "title": "Kỹ thuật White-box (Statement & Branch Testing)",
                "title_en": "4.3. White-Box Test Techniques",
                "title_vi": "4.3. Kỹ thuật Kiểm thử Hộp trắng",
                "learning_objectives": ["FL-4.3.1", "FL-4.3.2", "FL-4.3.3"],
                "key_points": [
                    "4.3.1 Statement Testing: Coverage items = các câu lệnh thực thi được (executable statements). 100% statement coverage đảm bảo mọi câu lệnh có lỗi đều được chạy ít nhất 1 lần, nhưng KHÔNG bắt được lỗi phụ thuộc dữ liệu (vd chia cho 0 chỉ xảy ra khi mẫu = 0) và KHÔNG đảm bảo phủ hết mọi nhánh logic.",
                    "4.3.2 Branch Testing: Coverage items = các nhánh chuyển điều khiển (conditional như True/False của if, switch/case, tiếp tục/thoát vòng lặp; và unconditional). 100% branch coverage đảm bảo 100% statement coverage (với chương trình có ít nhất 1 câu lệnh), nhưng chiều ngược lại KHÔNG đúng! (Lưu ý v4.0 thay 'decision coverage' ở v3.1 bằng 'branch coverage').",
                    "4.3.3 Giá trị White-box: Xét toàn bộ phần cài đặt thực tế ngay cả khi đặc tả mơ hồ/lỗi thời; dùng được trong kiểm thử tĩnh (dry run mã chưa chạy được, pseudocode); đo độ phủ code khách quan. Điểm yếu: không phát hiện lỗi thiếu sót yêu cầu (defects of omission) nếu chức năng đó không được lập trình."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "en": [
                            "4.3.1 Statement testing: Coverage items are executable statements. 100% statement coverage executes every executable statement at least once, but may miss data-dependent defects (e.g., division by zero) and does not guarantee exercising all branches.",
                            "4.3.2 Branch testing: Coverage items are branches (transfers of control in the control flow graph, unconditional and conditional such as if/then True/False, switch/case, loop exit/continue). 100% branch coverage subsumes 100% statement coverage (but not vice versa).",
                            "4.3.3 Value of white-box testing: Takes full implementation into account even when specs are vague/outdated; usable statically (dry runs, pseudocode); gives objective code coverage measures. Weakness: may miss defects of omission when requirements were never implemented."
                        ],
                        "vi": [
                            "4.3.1 Kiểm thử câu lệnh: Coverage items là các câu lệnh thực thi được. 100% statement coverage đảm bảo mọi câu lệnh chạy ít nhất 1 lần, nhưng vẫn có thể sót lỗi phụ thuộc dữ liệu (như chia cho 0) và không đảm bảo phủ hết nhánh.",
                            "4.3.2 Kiểm thử nhánh: Coverage items là các nhánh chuyển điều khiển trong đồ thị luồng điều khiển (gồm nhánh vô điều kiện và nhánh điều kiện như True/False của if, switch/case, vào/thoát vòng lặp). 100% branch coverage bao hàm 100% statement coverage (ngược lại thì không).",
                            "4.3.3 Giá trị kiểm thử hộp trắng: Xem xét toàn bộ phần cài đặt kể cả khi đặc tả mơ hồ/cũ; áp dụng được trong static testing (dry run, pseudocode); đo lường độ phủ code khách quan. Nhược điểm: không phát hiện được lỗi bỏ sót tính năng (defects of omission) nếu code không cài đặt yêu cầu đó."
                        ]
                    }
                ]
            },
            {
                "section": "4.4",
                "title": "Kỹ thuật dựa trên Kinh nghiệm (Error Guessing, Exploratory, Checklist)",
                "title_en": "4.4. Experience-based Test Techniques",
                "title_vi": "4.4. Kỹ thuật Kiểm thử dựa trên Kinh nghiệm",
                "learning_objectives": ["FL-4.4.1", "FL-4.4.2", "FL-4.4.3"],
                "key_points": [
                    "4.4.1 Error Guessing: Dự đoán lỗi dựa vào lịch sử ứng dụng, lỗi dev hay mắc, lỗi ở ứng dụng tương tự (liên quan input, output, logic, tính toán, giao diện, dữ liệu). Triển khai qua Fault Attacks (danh sách lỗi/cách phá phần mềm thường gặp).",
                    "4.4.2 Exploratory Testing: Thiết kế, thực thi và đánh giá test đồng thời trong lúc tìm hiểu đối tượng kiểm thử. Thường tổ chức theo Session-based testing với time-box, Test Charter (mục tiêu kiểm thử), test session sheets và debriefing. Hiệu quả cao khi đặc tả thiếu/kém hoặc áp lực thời gian lớn.",
                    "4.4.3 Checklist-Based Testing: Thiết kế & chạy test theo danh sách điều kiện kiểm thử (thường viết dạng câu hỏi kiểm tra từng mục độc lập). KHÔNG đưa vào checklist các mục kiểm tra tự động được, entry/exit criteria hay mục quá chung chung. Cần cập nhật định kỳ để tránh mòn test và giữ danh sách không quá dài."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "en": [
                            "4.4.1 Error guessing: Anticipates errors, defects, and failures (in input, output, logic, computation, interfaces, data) from past experience; implemented via fault attacks.",
                            "4.4.2 Exploratory testing: Simultaneously designs, executes, and evaluates tests while learning about the test object. Often structured via session-based testing (time box, test charter, session sheets, debriefing); ideal when specs are inadequate or time pressure is high.",
                            "4.4.3 Checklist-based testing: Covers test conditions from a checklist (phrased as direct, separate questions). Exclude items checkable automatically, entry/exit criteria, or overly general items; update regularly and avoid making it too long."
                        ],
                        "vi": [
                            "4.4.1 Đoán lỗi (Error guessing): Dự đoán sai sót/lỗi (về input, output, logic, tính toán, giao diện, dữ liệu) dựa trên lịch sử và kinh nghiệm; thường thực hiện qua danh sách fault attacks.",
                            "4.4.2 Kiểm thử khám phá (Exploratory testing): Vừa học hệ thống, vừa thiết kế, thực thi và đánh giá test đồng thời. Hay dùng session-based testing (khung thời gian time-box, test charter, test session sheets và họp debriefing); rất hữu ích khi thiếu đặc tả hoặc gấp tiến độ.",
                            "4.4.3 Kiểm thử theo danh sách kiểm tra (Checklist-based): Thiết kế và chạy test theo các điều kiện trong checklist (thường đặt dạng câu hỏi kiểm tra riêng từng mục). Không đưa mục kiểm tra tự động được, entry/exit criteria hoặc câu quá chung chung; cần cập nhật định kỳ và giữ độ dài vừa phải."
                        ]
                    }
                ]
            },
            {
                "section": "4.5",
                "title": "Tiếp cận Cộng tác (User Story, Acceptance Criteria, ATDD)",
                "title_en": "4.5. Collaboration-based Test Approaches",
                "title_vi": "4.5. Tiếp cận Kiểm thử dựa trên Cộng tác",
                "learning_objectives": ["FL-4.5.1", "FL-4.5.2", "FL-4.5.3"],
                "key_points": [
                    "4.5.1 Collaborative User Story Writing: Tập trung vào phòng ngừa lỗi (defect avoidance) qua giao tiếp 3 góc nhìn (business, development, testing). 3 C's: Card (phương tiện mô tả), Conversation (trao đổi cách dùng phần mềm), Confirmation (acceptance criteria). Mẫu: 'As a [role], I want [goal], so that [business value]'. Chuẩn INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable.",
                    "4.5.2 Acceptance Criteria: Điều kiện để user story được stakeholders chấp nhận (xác định phạm vi, đạt đồng thuận, mô tả cả kịch bản positive & negative, làm cơ sở cho acceptance testing, hỗ trợ ước lượng). Hai dạng phổ biến: Scenario-oriented (Given/When/Then) và Rule-oriented (danh sách gạch đầu dòng hoặc bảng input-output).",
                    "4.5.3 ATDD (FL-4.5.3 - K3): Tạo acceptance tests từ acceptance criteria TRƯỚC khi lập trình story (bắt đầu bằng specification workshop để xóa mơ hồ/thiếu sót). Viết theo thứ tự: positive test cases -> negative test cases -> non-functional quality characteristics. Test case phải phủ hết các đặc tính của story, không vượt quá phạm vi story, không trùng lặp đặc tính giữa 2 test case, và viết dễ hiểu (preconditions, inputs, postconditions); khi tự động hóa sẽ thành executable requirements."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "en": [
                            "4.5.1 User stories: Collaboration focuses on defect avoidance across business, development, and testing perspectives. 3 C's: Card, Conversation, Confirmation. Good stories follow INVEST (Independent, Negotiable, Valuable, Estimable, Small, Testable).",
                            "4.5.2 Acceptance criteria: Define scope, build consensus, cover positive & negative scenarios, serve as test basis, and support estimation. Two main formats: Scenario-oriented (Given/When/Then) and Rule-oriented (bullet list or input-output table).",
                            "4.5.3 ATDD: Starts with a specification workshop to resolve ambiguities, then derives tests before coding: first positive cases, then negative testing, then non-functional characteristics. Tests must cover all story characteristics without going beyond the story or duplicating characteristics across tests; once automated, they become executable requirements."
                        ],
                        "vi": [
                            "4.5.1 User story cộng tác: Hướng tới phòng ngừa lỗi bằng cách kết hợp 3 góc nhìn (nghiệp vụ, phát triển, kiểm thử). Gồm 3 C's: Card (thẻ), Conversation (trao đổi), Confirmation (tiêu chí chấp nhận). User story tốt đạt chuẩn INVEST (Độc lập, Thương lượng được, Có giá trị, Ước lượng được, Nhỏ, Kiểm thử được).",
                            "4.5.2 Acceptance criteria: Xác định phạm vi story, tạo đồng thuận, mô tả cả kịch bản tích cực & tiêu cực, làm cơ sở cho acceptance test và hỗ trợ ước lượng. Hai định dạng chính: Scenario-oriented (Given/When/Then) và Rule-oriented (gạch đầu dòng hoặc bảng input-output).",
                            "4.5.3 ATDD: Mở đầu bằng specification workshop để loại bỏ mơ hồ, rồi viết test trước khi code theo thứ tự: positive test cases → negative testing → đặc tính phi chức năng. Phải phủ đủ đặc tính của story, không vượt phạm vi story và hai test case không mô tả trùng cùng một đặc tính; khi tự động hóa sẽ trở thành executable requirements."
                        ]
                    }
                ]
            }
        ]
    },
    {
        "chapter": "Chapter 5",
        "order": 5,
        "title_vi": "Chương 5: Quản lý Hoạt động Kiểm thử",
        "title_en": "Chapter 5: Managing the Test Activities (335 minutes)",
        "keywords": [
            {"en": "defect management", "vi": "quản lý khuyết tật"},
            {"en": "defect report", "vi": "báo cáo lỗi"},
            {"en": "entry criteria", "vi": "tiêu chí đầu vào"},
            {"en": "exit criteria", "vi": "tiêu chí đầu ra"},
            {"en": "product risk", "vi": "rủi ro sản phẩm"},
            {"en": "project risk", "vi": "rủi ro dự án"},
            {"en": "risk", "vi": "rủi ro"},
            {"en": "risk analysis", "vi": "phân tích rủi ro"},
            {"en": "risk assessment", "vi": "đánh giá rủi ro"},
            {"en": "risk control", "vi": "kiểm soát rủi ro"},
            {"en": "risk identification", "vi": "nhận diện rủi ro"},
            {"en": "risk level", "vi": "mức độ rủi ro"},
            {"en": "risk management", "vi": "quản lý rủi ro"},
            {"en": "risk mitigation", "vi": "giảm thiểu rủi ro"},
            {"en": "risk monitoring", "vi": "giám sát rủi ro"},
            {"en": "risk-based testing", "vi": "kiểm thử dựa trên rủi ro"},
            {"en": "test approach", "vi": "cách tiếp cận kiểm thử"},
            {"en": "test completion report", "vi": "báo cáo kết thúc kiểm thử"},
            {"en": "test control", "vi": "kiểm soát kiểm thử"},
            {"en": "test monitoring", "vi": "giám sát kiểm thử"},
            {"en": "test plan", "vi": "kế hoạch kiểm thử"},
            {"en": "test planning", "vi": "lập kế hoạch kiểm thử"},
            {"en": "test progress report", "vi": "báo cáo tiến độ kiểm thử"},
            {"en": "test pyramid", "vi": "kim tự tháp kiểm thử"},
            {"en": "test strategy", "vi": "chiến lược kiểm thử"},
            {"en": "testing quadrants", "vi": "bốn góc phần tư kiểm thử"},
        ],
        "learning_objectives_list": [
            {"code": "FL-5.1.1", "k_level": "K2", "en": "Exemplify the purpose and content of a test plan", "vi": "Nêu ví dụ mục đích và nội dung của kế hoạch kiểm thử"},
            {"code": "FL-5.1.2", "k_level": "K1", "en": "Recognize how a tester adds value to iteration and release planning", "vi": "Nhận biết đóng góp của tester vào lập kế hoạch iteration và release"},
            {"code": "FL-5.1.3", "k_level": "K2", "en": "Compare and contrast entry criteria and exit criteria", "vi": "So sánh đối chiếu tiêu chí đầu vào và tiêu chí đầu ra"},
            {"code": "FL-5.1.4", "k_level": "K3", "en": "Use estimation techniques to calculate the required test effort", "vi": "Áp dụng các kỹ thuật ước lượng công sức kiểm thử"},
            {"code": "FL-5.1.5", "k_level": "K3", "en": "Apply test case prioritization", "vi": "Áp dụng ưu tiên hóa ca kiểm thử"},
            {"code": "FL-5.1.6", "k_level": "K1", "en": "Recall the concepts of the test pyramid", "vi": "Nhớ khái niệm kim tự tháp kiểm thử"},
            {"code": "FL-5.1.7", "k_level": "K2", "en": "Summarize the testing quadrants and their relationships with test levels and test types", "vi": "Tóm tắt 4 góc phần tư kiểm thử và mối liên hệ với cấp độ/loại hình kiểm thử"},
            {"code": "FL-5.2.1", "k_level": "K1", "en": "Identify risk level by using risk likelihood and risk impact", "vi": "Xác định mức độ rủi ro qua khả năng xảy ra và tác động"},
            {"code": "FL-5.2.2", "k_level": "K2", "en": "Distinguish between project risks and product risks", "vi": "Phân biệt rủi ro dự án và rủi ro sản phẩm"},
            {"code": "FL-5.2.3", "k_level": "K2", "en": "Explain how product risk analysis may influence thoroughness and test scope", "vi": "Giải thích cách phân tích rủi ro sản phẩm ảnh hưởng độ kỹ và phạm vi test"},
            {"code": "FL-5.2.4", "k_level": "K2", "en": "Explain what measures can be taken in response to analyzed product risks", "vi": "Giải thích các biện pháp ứng phó với rủi ro sản phẩm đã phân tích"},
            {"code": "FL-5.3.1", "k_level": "K1", "en": "Recall metrics used for testing", "vi": "Nhớ các chỉ số (metrics) dùng trong kiểm thử"},
            {"code": "FL-5.3.2", "k_level": "K2", "en": "Summarize the purposes, content, and audiences for test reports", "vi": "Tóm tắt mục đích, nội dung và đối tượng đọc báo cáo kiểm thử"},
            {"code": "FL-5.3.3", "k_level": "K2", "en": "Exemplify how to communicate the status of testing", "vi": "Nêu ví dụ cách truyền đạt trạng thái kiểm thử"},
            {"code": "FL-5.4.1", "k_level": "K2", "en": "Summarize how configuration management supports testing", "vi": "Tóm tắt cách quản lý cấu hình hỗ trợ kiểm thử"},
            {"code": "FL-5.5.1", "k_level": "K3", "en": "Prepare a defect report", "vi": "Lập báo cáo lỗi (defect report)"},
        ],
        "sections": [
            {
                "section": "5.1",
                "title": "Lập kế hoạch, Entry/Exit Criteria, Ước lượng, Ưu tiên, Pyramid & Quadrants",
                "title_en": "5.1. Test Planning",
                "title_vi": "5.1. Lập kế hoạch Kiểm thử",
                "learning_objectives": ["FL-5.1.1", "FL-5.1.2", "FL-5.1.3", "FL-5.1.4", "FL-5.1.5", "FL-5.1.6", "FL-5.1.7"],
                "key_points": [
                    "5.1.1 Test Plan (ISO/IEC/IEEE 29119-3): ghi nhận phương tiện/lịch đạt mục tiêu, truyền thông với stakeholders, chứng minh tuân thủ test policy & strategy. Nội dung: Context, Assumptions & constraints, Stakeholders, Communication, Risk register, Test approach, Budget & schedule.",
                    "5.1.2 Release planning (nhìn tới release: viết story/AC test được, phân tích rủi ro dự án/chất lượng, ước lượng & chọn test approach) vs Iteration planning (nhìn tới cuối iteration: phân tích rủi ro chi tiết story, kiểm tra testability, chia nhỏ thành test tasks, ước lượng chi tiết, xác định functional/non-functional).",
                    "5.1.3 Entry Criteria (Agile: Definition of Ready - DoR) là tiền điều kiện bắt đầu (sẵn sàng nguồn lực, testware, smoke tests pass). Exit Criteria (Agile: Definition of Done - DoD) là điều kiện hoàn thành (mức độ phủ, mật độ lỗi, tiêu chí yes/no như đã chạy xong test kế hoạch). Lưu ý: Hết thời gian hoặc hết ngân sách cũng là exit criteria hợp lệ nếu stakeholders chấp nhận rủi ro go-live!",
                    "5.1.4 Ước lượng (4 kỹ thuật): (1) Ratios (tỷ lệ lịch sử, vd Dev:Test = 3:2); (2) Extrapolation (ngoại suy từ các iteration đầu); (3) Wideband Delphi / Planning Poker (chuyên gia ước lượng độc lập -> thảo luận độ lệch -> ước lượng lại đến đồng thuận); (4) Three-point estimation: E = (a + 4*m + b) / 6 và sai số SD = (b - a) / 6.",
                    "5.1.5 Ưu tiên Test Case: (1) Risk-based, (2) Coverage-based / Additional coverage, (3) Requirements-based. QUAN TRỌNG: Nếu test ưu tiên cao PHỤ THUỘC vào test ưu tiên thấp -> test ưu tiên thấp PHẢI chạy trước! Cũng cần xét lịch sẵn có của công cụ/môi trường/nhân sự.",
                    "5.1.6 Test Pyramid: Tầng càng cao thì độ chi tiết (granularity) càng thấp, độ cô lập (isolation) càng thấp và thời gian chạy càng lâu. Đáy = nhiều unit/component tests (nhanh, cô lập cao); Giữa = integration/service tests; Đỉnh = ít UI/E2E tests.",
                    "5.1.7 Testing Quadrants (Brian Marick): Q1 (Technology-facing + Support team: component & component integration tests, tự động hóa trong CI); Q2 (Business-facing + Support team: functional, examples, story tests, UX prototypes, API, simulations — manual/auto); Q3 (Business-facing + Critique product: exploratory, usability, UAT — thường manual); Q4 (Technology-facing + Critique product: smoke tests & non-functional tests trừ usability — thường tự động)."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "heading_en": "5.1.1. Test Plan, 5.1.2. Iteration/Release Planning & 5.1.3. Entry/Exit Criteria",
                        "heading_vi": "5.1.1. Test Plan, 5.1.2. Kế hoạch Iteration/Release & 5.1.3. Entry/Exit Criteria (FL-5.1.1 – FL-5.1.3)",
                        "en": [
                            "Test plan documents means/schedule to meet objectives, ensures compliance with criteria and test policy/strategy, and communicates with stakeholders. Content: context, assumptions & constraints, stakeholders, communication, risk register, test approach, budget & schedule.",
                            "Release planning: refines product backlog, writes testable stories/AC, performs risk analysis, estimates story test effort, defines overall test approach. Iteration planning: detailed story risk analysis, testability check, breaks stories into testing tasks, estimates tasks, refines functional/non-functional aspects.",
                            "Entry criteria (Agile: Definition of Ready): preconditions to start (resources, testware, initial quality like smoke tests passed). Exit criteria (Agile: Definition of Done): completion conditions (coverage, unresolved defects, yes/no completion criteria). Running out of time or budget is also a valid exit criterion if stakeholders accept the risk."
                        ],
                        "vi": [
                            "Test plan ghi nhận cách thức và lịch đạt mục tiêu, đảm bảo tuân thủ test policy/strategy và làm công cụ giao tiếp. Nội dung: bối cảnh, giả định & ràng buộc, stakeholders, truyền thông, sổ rủi ro, test approach, ngân sách & lịch trình.",
                            "Release planning: tinh chỉnh backlog, viết story/AC kiểm thử được, phân tích rủi ro, ước lượng test tổng thể, chọn test approach. Iteration planning: phân tích rủi ro chi tiết story, kiểm tra tính testability, tách nhỏ thành test tasks, ước lượng chi tiết, làm rõ yêu cầu chức năng/phi chức năng.",
                            "Entry criteria (trong Agile là Definition of Ready): điều kiện tiên quyết để bắt đầu (nguồn lực, testware, chất lượng đầu vào như smoke test đạt). Exit criteria (trong Agile là Definition of Done): điều kiện kết thúc (độ phủ, số lỗi tồn đọng, tiêu chí hoàn thành). Hết thời gian hoặc ngân sách cũng là exit criteria hợp lệ nếu stakeholders chấp nhận rủi ro go-live."
                        ]
                    },
                    {
                        "type": "bullets",
                        "heading_en": "5.1.4. Estimation, 5.1.5. Prioritization, 5.1.6. Test Pyramid & 5.1.7. Testing Quadrants",
                        "heading_vi": "5.1.4. Ước lượng, 5.1.5. Ưu tiên, 5.1.6. Test Pyramid & 5.1.7. Testing Quadrants (FL-5.1.4 – FL-5.1.7)",
                        "en": [
                            "Estimation techniques: (1) Ratios (from historical projects); (2) Extrapolation (early measurements in current project, great for iterative SDLCs); (3) Wideband Delphi / Planning Poker (isolated estimates -> discuss out-of-range deviations -> re-estimate until consensus); (4) Three-point estimation: E = (a + 4*m + b) / 6 and SD = (b - a) / 6.",
                            "Test case prioritization: Risk-based, Coverage-based (or additional coverage), and Requirements-based. Critical rule: if a high-priority test depends on a lower-priority test, the lower-priority test MUST run first; also account for resource availability.",
                            "Test pyramid: Higher layers have lower test granularity, lower test isolation, and longer execution time (bottom = many small/fast unit tests; middle = integration/service tests; top = few slow E2E/UI tests).",
                            "Testing Quadrants: Q1 (Tech + Support: component/integration, automated in CI); Q2 (Business + Support: functional, examples, story tests, UX prototypes, API, simulations); Q3 (Business + Critique: exploratory, usability, UAT — often manual); Q4 (Tech + Critique: smoke & non-functional except usability — often automated)."
                        ],
                        "vi": [
                            "4 kỹ thuật ước lượng: (1) Tỷ lệ — Ratios (dựa dữ liệu dự án cũ); (2) Ngoại suy — Extrapolation (lấy số liệu từ các vòng đầu dự án hiện tại); (3) Wideband Delphi / Planning Poker (ước lượng độc lập → thảo luận điểm lệch → ước lượng lại đến khi đồng thuận); (4) Ước lượng 3 điểm: E = (a + 4*m + b)/6 và sai số SD = (b - a)/6.",
                            "Ưu tiên test case: Theo rủi ro (Risk-based), theo độ phủ (Coverage / Additional coverage), hoặc theo độ ưu tiên yêu cầu. Quy tắc sống còn: nếu test ưu tiên cao phụ thuộc vào test ưu tiên thấp thì test ưu tiên thấp PHẢI chạy trước; đồng thời xét tính sẵn có của công cụ/môi trường/nhân sự.",
                            "Test Pyramid: Tầng càng lên cao thì granularity càng thô, độ cô lập (test isolation) càng thấp và thời gian chạy càng lâu (đáy: rất nhiều unit test nhỏ/nhanh; giữa: integration/service; đỉnh: ít E2E/UI test).",
                            "Testing Quadrants: Q1 (Công nghệ + Hỗ trợ đội: component & component integration, tự động trong CI); Q2 (Nghiệp vụ + Hỗ trợ đội: functional, story tests, API, prototype, simulation); Q3 (Nghiệp vụ + Đánh giá sản phẩm: exploratory, usability, UAT — thường thủ công); Q4 (Công nghệ + Đánh giá sản phẩm: smoke tests & non-functional trừ usability — thường tự động)."
                        ]
                    }
                ]
            },
            {
                "section": "5.2",
                "title": "Quản lý Rủi ro (Risk Management)",
                "title_en": "5.2. Risk Management",
                "title_vi": "5.2. Quản lý Rủi ro",
                "learning_objectives": ["FL-5.2.1", "FL-5.2.2", "FL-5.2.3", "FL-5.2.4", "FL-5.2.5", "FL-5.2.6"],
                "key_points": [
                    "5.2.1 Risk (ISO 31000) đặc trưng bởi 2 thuộc tính: Risk likelihood (0 < xác suất < 1) và Risk impact / harm (tác động). Hai yếu tố này tạo nên Risk level.",
                    "5.2.2 Project Risks (ảnh hưởng tiến độ, ngân sách, phạm vi: vấn đề tổ chức giao hàng trễ, thiếu nhân sự/kỹ năng, scope creep, công cụ kém, nhà cung cấp phá sản/trễ hạn) vs Product Risks (liên quan đặc tính chất lượng ISO 25010: sai/thiếu chức năng, tính toán sai, crash, hiệu năng chậm, trải nghiệm kém, lỗ hổng bảo mật).",
                    "5.2.3 Product Risk Analysis = Risk Identification + Risk Assessment (định lượng = Likelihood * Impact; định tính = Risk Matrix). Kết quả dùng để: xác định test scope, chọn test levels/types, chọn test techniques & mức độ phủ, ước lượng test effort, ưu tiên test sớm, và quyết định hoạt động giảm rủi ro ngoài testing.",
                    "5.2.4 Product Risk Control = Risk Mitigation + Risk Monitoring. Lựa chọn ứng phó: giảm thiểu bằng kiểm thử (mitigation by testing), chấp nhận (acceptance), chuyển giao (transfer), hoặc kế hoạch dự phòng (contingency). Hành động giảm thiểu qua test: chọn tester đúng kỹ năng, tăng độc lập kiểm thử, chạy review & static analysis, chọn kỹ thuật & độ phủ phù hợp, chọn test type đúng đặc tính, chạy dynamic & regression testing."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "en": [
                            "5.2.1 Risk level is expressed by Risk likelihood (0 < probability < 1) and Risk impact (harm).",
                            "5.2.2 Project risks relate to project management/control (organizational delays, cost cuts, staff shortage, scope creep, poor tools, supplier failure) affecting schedule, budget, or scope. Product risks relate to product quality characteristics (wrong/missing functionality, bad calculations, crashes, slow response, poor UX, security flaws).",
                            "5.2.3 Product risk analysis = Risk identification + Risk assessment (quantitative = likelihood × impact; qualitative = risk matrix). Influences test scope, test levels/types, techniques & coverage, effort estimation, prioritization, and non-testing risk reduction.",
                            "5.2.4 Product risk control = Risk mitigation + Risk monitoring. Responses: mitigation by testing, risk acceptance, risk transfer, contingency plan. Testing mitigation actions: assign skilled testers, apply appropriate independence, perform reviews & static analysis, choose thorough techniques/coverage, target affected quality types, run dynamic & regression tests."
                        ],
                        "vi": [
                            "5.2.1 Mức độ rủi ro (Risk level) được xác định bởi Khả năng xảy ra (Risk likelihood, từ 0 đến 1) và Mức độ tác động (Risk impact).",
                            "5.2.2 Project risks liên quan đến quản lý/kiểm soát dự án (trễ bàn giao, cắt ngân sách, thiếu nhân sự, phình phạm vi, công cụ kém, lỗi nhà cung cấp) ảnh hưởng tiến độ/ngân sách/phạm vi. Product risks liên quan đến chất lượng sản phẩm (thiếu/sai chức năng, tính sai, crash, chậm, UX kém, lỗ hổng bảo mật).",
                            "5.2.3 Phân tích rủi ro sản phẩm = Nhận diện (Identification) + Đánh giá (Assessment — định lượng bằng tích Likelihood × Impact hoặc định tính qua Risk Matrix). Ảnh hưởng đến phạm vi test, test levels/types, kỹ thuật & độ phủ, ước lượng effort, ưu tiên test và hoạt động bổ trợ.",
                            "5.2.4 Kiểm soát rủi ro sản phẩm = Giảm thiểu (Mitigation) + Giám sát (Monitoring). Các phương án ứng phó: giảm thiểu bằng kiểm thử, chấp nhận rủi ro, chuyển giao rủi ro, lập phương án dự phòng. Biện pháp giảm thiểu bằng test: chọn tester phù hợp, tăng độ độc lập, thực hiện review & static analysis, chọn kỹ thuật/độ phủ sâu hơn, test đúng loại chất lượng bị ảnh hưởng và chạy dynamic/regression testing."
                        ]
                    }
                ]
            },
            {
                "section": "5.3",
                "title": "Giám sát, Kiểm soát, Kết thúc, Cấu hình & Quản lý Lỗi",
                "title_en": "5.3. Monitoring/Control/Completion, 5.4. Configuration Management, 5.5. Defect Management",
                "title_vi": "5.3. Giám sát & Báo cáo, 5.4. Cấu hình & 5.5. Quản lý Lỗi",
                "learning_objectives": ["FL-5.3.1", "FL-5.3.2", "FL-5.3.3", "FL-5.4.1", "FL-5.5.1", "FL-5.5.2"],
                "key_points": [
                    "5.3.1 7 nhóm Test Metrics: Project progress, Test progress (run/not run, pass/fail, execution time), Product quality (availability, MTTF, response time), Defect metrics (density, DDP - defect detection percentage), Risk metrics (residual risk), Coverage metrics, Cost metrics.",
                    "5.3.2 Test Progress Reports (định kỳ hằng ngày/tuần: testing period, tiến độ, trở ngại & workaround, metrics, rủi ro mới, kế hoạch kỳ tới) vs Test Completion Reports (1 lần cuối mốc: test summary, đánh giá chất lượng theo test plan & exit criteria, SAI LỆCH so với kế hoạch/variances, trở ngại, metrics, rủi ro/defect chưa đóng, lessons learned — ISO/IEC/IEEE 29119-3).",
                    "5.3.3 Cách truyền đạt trạng thái test: trao đổi trực tiếp (verbal), dashboards (CI/CD, burn-down), email/chat, tài liệu online, báo cáo chính thức (phù hợp đội phân tán).",
                    "5.4 Configuration Management (CM): Định danh duy nhất, kiểm soát phiên bản (baseline chỉ sửa qua change control), theo dõi thay đổi, khôi phục lại baseline cũ để tái lập kết quả test và duy trì truy vết.",
                    "5.5 Defect Management (FL-5.5.1 - K3): Quy trình log -> phân tích & phân loại -> quyết định (fix hay giữ) -> đóng. Nội dung Defect Report chuẩn: ID duy nhất, Tiêu đề ngắn, Ngày/tổ chức/tác giả & vai trò, Định danh test object & environment, Ngữ cảnh (test case, pha SDLC, kỹ thuật/data), Mô tả & các bước tái lập (kèm log/dump/screenshot), Expected vs Actual results, Severity (mức tác động kỹ thuật), Priority (độ khẩn cấp sửa), Status (open, deferred, duplicate, re-opened, closed, rejected...), References."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "heading_en": "5.3. Monitoring, Metrics, Reports & Communication",
                        "heading_vi": "5.3. Chỉ số (Metrics), Báo cáo & Truyền đạt Trạng thái (FL-5.3.1 – FL-5.3.3)",
                        "en": [
                            "Control directives examples: reprioritizing tests when a risk becomes an issue, re-evaluating entry/exit criteria due to rework, adjusting test schedule, adding resources.",
                            "Metrics: project progress, test progress, product quality, defect metrics, risk metrics (residual risk), coverage metrics, cost metrics.",
                            "Test progress reports (periodic): testing period, progress & deviations, impediments/workarounds, test metrics, new/changed risks, next period plan. Test completion reports (once per milestone): summary, quality evaluation vs test plan/exit criteria, deviations from plan (variances), impediments, metrics, unmitigated risks & unfixed defects, lessons learned.",
                            "Communication options: verbal, dashboards (CI/CD, task boards, burn-down charts), email/chat, online docs, formal reports (best for distributed teams)."
                        ],
                        "vi": [
                            "Ví dụ chỉ đạo kiểm soát (control directives): sắp xếp lại ưu tiên test khi rủi ro thành sự cố, đánh giá lại entry/exit criteria khi phải làm lại, điều chỉnh lịch, bổ sung nguồn lực.",
                            "7 nhóm Metrics: tiến độ dự án, tiến độ test, chất lượng sản phẩm, chỉ số lỗi, rủi ro còn lại, độ phủ, và chi phí.",
                            "Test progress report (định kỳ): giai đoạn báo cáo, tiến độ & sai lệch, trở ngại & cách xử lý tạm, metrics, rủi ro mới, kế hoạch kỳ tiếp. Test completion report (mỗi mốc hoàn thành): tóm tắt, đánh giá so với test plan/exit criteria, sai lệch kế hoạch (variances), trở ngại, metrics, rủi ro/lỗi chưa xử lý, bài học kinh nghiệm.",
                            "Kênh truyền đạt: trao đổi miệng, dashboards (CI/CD, burn-down), email/chat, tài liệu online, và báo cáo chính thức (phù hợp nhóm làm việc phân tán)."
                        ]
                    },
                    {
                        "type": "bullets",
                        "heading_en": "5.4. Configuration Management & 5.5. Defect Management",
                        "heading_vi": "5.4. Quản lý Cấu hình & 5.5. Quản lý Lỗi (FL-5.4.1, FL-5.5.1)",
                        "en": [
                            "Configuration Management (CM): Ensures all configuration items (including test items) are uniquely identified, version controlled, tracked for changes, baselined (changed only via formal change control), and revertible to reproduce previous test results, preserving traceability.",
                            "Defect report content (ISO/IEC/IEEE 29119-3 incident report): Unique ID, Short summary title, Date/organization/author & role, Test object & environment ID, Context (test case, SDLC phase, technique, test data), Failure description & reproduction steps (logs, dumps, screenshots), Expected vs Actual results, Severity (impact), Priority to fix, Status (open, deferred, duplicate, waiting to be fixed, awaiting confirmation, re-opened, closed, rejected), and References."
                        ],
                        "vi": [
                            "Quản lý cấu hình (CM): Đảm bảo mọi hạng mục cấu hình (gồm cả test items) được định danh duy nhất, kiểm soát phiên bản, theo dõi thay đổi, tạo baseline (chỉ sửa qua quy trình kiểm soát thay đổi) và cho phép quay về baseline cũ để tái lập kết quả kiểm thử, duy trì truy vết.",
                            "Nội dung Defect Report chuẩn (ISO/IEC/IEEE 29119-3): Mã duy nhất (ID), Tiêu đề tóm tắt, Ngày phát hiện/đơn vị/tác giả & vai trò, Định danh đối tượng & môi trường test, Ngữ cảnh (test case, pha SDLC, kỹ thuật, dữ liệu), Mô tả sự cố & các bước tái lập (kèm log/dump/ảnh), Kết quả mong đợi vs thực tế, Severity (mức độ ảnh hưởng), Priority (độ ưu tiên sửa), Trạng thái (open, deferred, duplicate, re-opened, closed, rejected...), và Tham chiếu."
                        ]
                    }
                ]
            }
        ]
    },
    {
        "chapter": "Chapter 6",
        "order": 6,
        "title_vi": "Chương 6: Công cụ Hỗ trợ Kiểm thử",
        "title_en": "Chapter 6: Test Tools (20 minutes)",
        "keywords": [
            {"en": "test automation", "vi": "tự động hóa kiểm thử"}
        ],
        "learning_objectives_list": [
            {"code": "FL-6.1.1", "k_level": "K2", "en": "Explain how different types of test tools support testing", "vi": "Giải thích cách các loại công cụ kiểm thử hỗ trợ hoạt động kiểm thử"},
            {"code": "FL-6.2.1", "k_level": "K1", "en": "Recall the benefits and risks of test automation", "vi": "Nhớ các lợi ích và rủi ro của tự động hóa kiểm thử"},
        ],
        "sections": [
            {
                "section": "6.1",
                "title": "Phân loại Công cụ Hỗ trợ Kiểm thử",
                "title_en": "6.1. Tool Support for Testing",
                "title_vi": "6.1. Phân loại Công cụ Hỗ trợ Kiểm thử",
                "learning_objectives": ["FL-6.1.1", "FL-6.1.2"],
                "key_points": [
                    "Test management tools: quản lý SDLC, yêu cầu, tests, defects, cấu hình.",
                    "Static testing tools: hỗ trợ review và static analysis.",
                    "Test design & implementation tools: hỗ trợ sinh test cases, test data (data preparation tools) và test procedures.",
                    "Test execution & coverage tools: chạy test tự động và đo độ phủ.",
                    "Non-functional testing tools: kiểm thử phi chức năng khó hoặc không thể làm bằng tay.",
                    "DevOps tools: hỗ trợ delivery pipeline, theo dõi workflow, build tự động, CI/CD.",
                    "Collaboration tools: hỗ trợ giao tiếp; Scalability & deployment standardization tools (máy ảo, container Docker) chuẩn hóa và mở rộng môi trường; và mọi công cụ phụ trợ khác (kể cả spreadsheet)."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "en": [
                            "Test management tools: facilitate management of SDLC, requirements, tests, defects, configuration.",
                            "Static testing tools: support reviews and static analysis.",
                            "Test design and test implementation tools: facilitate generation of test cases, test data, and test procedures.",
                            "Test execution and test coverage tools: facilitate automated test execution and coverage measurement.",
                            "Non-functional testing tools: perform non-functional testing difficult or impossible manually.",
                            "DevOps tools: support DevOps delivery pipeline, workflow tracking, automated builds, CI/CD.",
                            "Collaboration tools: facilitate communication.",
                            "Tools supporting scalability and deployment standardization: e.g., virtual machines, containerization tools.",
                            "Any other tool that assists in testing (e.g., a spreadsheet in a testing context)."
                        ],
                        "vi": [
                            "Công cụ quản lý kiểm thử: tăng hiệu quả quản lý SDLC, yêu cầu, test cases, defects và cấu hình.",
                            "Công cụ kiểm thử tĩnh: hỗ trợ quy trình review và phân tích tĩnh (static analysis).",
                            "Công cụ thiết kế & cài đặt kiểm thử: hỗ trợ sinh test cases, dữ liệu test (test data) và test procedures.",
                            "Công cụ thực thi & đo độ phủ: hỗ trợ chạy test tự động và đo lường coverage.",
                            "Công cụ kiểm thử phi chức năng: thực hiện các bài test hiệu năng/tải/bảo mật khó làm thủ công.",
                            "Công cụ DevOps: hỗ trợ pipeline bàn giao, theo dõi luồng việc, build tự động, CI/CD.",
                            "Công cụ cộng tác (Collaboration tools): hỗ trợ giao tiếp trong nhóm.",
                            "Công cụ mở rộng & chuẩn hóa triển khai: máy ảo (VM), container (Docker).",
                            "Bất kỳ công cụ nào hỗ trợ kiểm thử (kể cả bảng tính spreadsheet dùng trong bối cảnh kiểm thử)."
                        ]
                    }
                ]
            },
            {
                "section": "6.2",
                "title": "Lợi ích và Rủi ro của Tự động hóa Kiểm thử",
                "title_en": "6.2. Benefits and Risks of Test Automation",
                "title_vi": "6.2. Lợi ích và Rủi ro của Test Automation",
                "learning_objectives": ["FL-6.2.1", "FL-6.2.2", "FL-6.2.3"],
                "key_points": [
                    "Mua công cụ chưa đảm bảo thành công; luôn cần nỗ lực triển khai, bảo trì và đào tạo.",
                    "Lợi ích: (1) Tiết kiệm thời gian giảm việc thủ công lặp lại; (2) Ngăn lỗi con người nhờ tính nhất quán & lặp lại; (3) Đánh giá khách quan hơn & đo chỉ số quá phức tạp với người; (4) Truy cập số liệu báo cáo dễ hơn (thống kê, biểu đồ, failure rates, duration); (5) Giảm thời gian chạy -> phát hiện lỗi sớm, phản hồi nhanh, time-to-market nhanh hơn; (6) Có thêm thời gian thiết kế test mới sâu và hiệu quả hơn.",
                    "Rủi ro: (1) Kỳ vọng phi thực tế về lợi ích công cụ; (2) Ước lượng sai thời gian/chi phí/công sức triển khai và BẢO TRÌ test script; (3) Dùng công cụ khi test thủ công phù hợp hơn; (4) Quá phụ thuộc vào công cụ (quên tư duy phản biện của con người); (5) Phụ thuộc nhà cung cấp (phá sản, ngừng hỗ trợ, hỗ trợ kém); (6) Dùng mã nguồn mở bị bỏ rơi hoặc cập nhật liên tục gây gãy; (7) Công cụ không tương thích nền tảng phát triển; (8) Không tuân thủ yêu cầu pháp lý/tiêu chuẩn an toàn."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "heading_en": "Potential Benefits of Test Automation",
                        "heading_vi": "Lợi ích tiềm năng của Test Automation",
                        "en": [
                            "Time saved by reducing repetitive manual work (regression tests, re-entering data, comparing results, coding standards).",
                            "Prevention of simple human errors through greater consistency and repeatability.",
                            "More objective assessment (e.g., coverage) and measures too complicated for humans to determine.",
                            "Easier access to testing information (statistics, graphs, failure rates, test execution duration).",
                            "Reduced test execution times providing earlier defect detection, faster feedback, and faster time to market.",
                            "More time for testers to design new, deeper, and more effective tests."
                        ],
                        "vi": [
                            "Tiết kiệm thời gian nhờ giảm việc thủ công lặp lại (chạy regression, nhập lại dữ liệu, so sánh kết quả, kiểm tra chuẩn code).",
                            "Ngăn ngừa sai sót đơn giản của con người nhờ tính nhất quán và khả năng lặp lại chính xác.",
                            "Đánh giá khách quan hơn (như độ phủ) và cung cấp các phép đo quá phức tạp để con người tự tính.",
                            "Dễ dàng truy cập dữ liệu phục vụ quản lý & báo cáo (thống kê, biểu đồ, tỷ lệ fail, thời gian chạy).",
                            "Giảm thời gian thực thi giúp phát hiện lỗi sớm hơn, phản hồi nhanh hơn và ra thị trường nhanh hơn.",
                            "Giúp tester có thêm thời gian thiết kế các bài test mới, sâu sắc và hiệu quả hơn."
                        ]
                    },
                    {
                        "type": "bullets",
                        "heading_en": "Potential Risks of Test Automation",
                        "heading_vi": "Rủi ro tiềm ẩn của Test Automation",
                        "en": [
                            "Unrealistic expectations about tool benefits (functionality and ease of use).",
                            "Inaccurate estimations of time, costs, and effort to introduce the tool, maintain test scripts, and change manual processes.",
                            "Using a test tool when manual testing is more appropriate.",
                            "Relying on a tool too much, e.g., ignoring human critical thinking.",
                            "Dependency on tool vendor (going out of business, retiring/selling tool, poor support).",
                            "Using open-source software that may be abandoned or require frequent internal component updates.",
                            "Automation tool incompatible with the development platform.",
                            "Choosing an unsuitable tool that fails to comply with regulatory requirements or safety standards."
                        ],
                        "vi": [
                            "Kỳ vọng phi thực tế về tính năng và sự dễ dùng của công cụ.",
                            "Ước lượng thiếu chính xác thời gian, chi phí, công sức triển khai, bảo trì test script và thay đổi quy trình thủ công.",
                            "Lạm dụng công cụ trong khi kiểm thử thủ công phù hợp hơn.",
                            "Quá phụ thuộc vào công cụ, xem nhẹ tư duy phản biện của con người.",
                            "Phụ thuộc nhà cung cấp (phá sản, khai tử/bán công cụ, hỗ trợ chậm).",
                            "Phần mềm mã nguồn mở có nguy cơ bị ngừng phát triển hoặc phải cập nhật thành phần quá thường xuyên.",
                            "Công cụ tự động hóa không tương thích với nền tảng phát triển.",
                            "Chọn công cụ không tuân thủ các quy định pháp lý hoặc tiêu chuẩn an toàn."
                        ]
                    }
                ]
            }
        ]
    }
]

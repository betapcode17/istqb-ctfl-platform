"""Full bilingual (EN + VI) content for ISTQB CTFL v4.0.1 Chapters 1, 2, and 3."""

CHAPTERS_1_TO_3 = [
    {
        "chapter": "Chapter 1",
        "order": 1,
        "title_vi": "Chương 1: Cơ sở của Kiểm thử",
        "title_en": "Chapter 1: Fundamentals of Testing (180 minutes)",
        "keywords": [
            {"en": "coverage", "vi": "độ phủ"},
            {"en": "debugging", "vi": "gỡ lỗi"},
            {"en": "defect", "vi": "khuyết tật / lỗi trong sản phẩm"},
            {"en": "error", "vi": "sai sót (của con người)"},
            {"en": "failure", "vi": "sự cố / lỗi biểu hiện khi chạy"},
            {"en": "quality", "vi": "chất lượng"},
            {"en": "quality assurance", "vi": "đảm bảo chất lượng (QA)"},
            {"en": "root cause", "vi": "nguyên nhân gốc"},
            {"en": "test analysis", "vi": "phân tích kiểm thử"},
            {"en": "test basis", "vi": "cơ sở kiểm thử"},
            {"en": "test case", "vi": "ca kiểm thử"},
            {"en": "test completion", "vi": "kết thúc kiểm thử"},
            {"en": "test condition", "vi": "điều kiện kiểm thử"},
            {"en": "test control", "vi": "kiểm soát kiểm thử"},
            {"en": "test data", "vi": "dữ liệu kiểm thử"},
            {"en": "test design", "vi": "thiết kế kiểm thử"},
            {"en": "test execution", "vi": "thực thi kiểm thử"},
            {"en": "test implementation", "vi": "cài đặt / chuẩn bị thực thi kiểm thử"},
            {"en": "test monitoring", "vi": "giám sát kiểm thử"},
            {"en": "test object", "vi": "đối tượng kiểm thử"},
            {"en": "test objective", "vi": "mục tiêu kiểm thử"},
            {"en": "test planning", "vi": "lập kế hoạch kiểm thử"},
            {"en": "test procedure", "vi": "thủ tục kiểm thử"},
            {"en": "test process", "vi": "quy trình kiểm thử"},
            {"en": "test result", "vi": "kết quả kiểm thử"},
            {"en": "testing", "vi": "kiểm thử"},
            {"en": "testware", "vi": "sản phẩm công việc kiểm thử"},
            {"en": "traceability", "vi": "khả năng truy vết"},
            {"en": "validation", "vi": "xác nhận (đáp ứng nhu cầu người dùng)"},
            {"en": "verification", "vi": "xác minh (đáp ứng đặc tả yêu cầu)"},
        ],
        "learning_objectives_list": [
            {"code": "FL-1.1.1", "k_level": "K1", "en": "Identify typical test objectives", "vi": "Nhận diện các mục tiêu kiểm thử điển hình"},
            {"code": "FL-1.1.2", "k_level": "K2", "en": "Differentiate testing from debugging", "vi": "Phân biệt kiểm thử (testing) và gỡ lỗi (debugging)"},
            {"code": "FL-1.2.1", "k_level": "K2", "en": "Exemplify why testing is necessary", "vi": "Nêu ví dụ vì sao kiểm thử là cần thiết"},
            {"code": "FL-1.2.2", "k_level": "K1", "en": "Recall the relation between testing and quality assurance", "vi": "Nhớ lại mối quan hệ giữa kiểm thử và đảm bảo chất lượng (QA)"},
            {"code": "FL-1.2.3", "k_level": "K2", "en": "Distinguish between root cause, error, defect, and failure", "vi": "Phân biệt nguyên nhân gốc, sai sót, khuyết tật và sự cố"},
            {"code": "FL-1.3.1", "k_level": "K2", "en": "Explain the seven testing principles", "vi": "Giải thích bảy nguyên lý kiểm thử"},
            {"code": "FL-1.4.1", "k_level": "K2", "en": "Explain the different test activities and related tasks", "vi": "Giải thích các hoạt động kiểm thử và nhiệm vụ liên quan"},
            {"code": "FL-1.4.2", "k_level": "K2", "en": "Explain the impact of context on the test process", "vi": "Giải thích tác động của ngữ cảnh lên quy trình kiểm thử"},
            {"code": "FL-1.4.3", "k_level": "K2", "en": "Differentiate the testware that supports the test activities", "vi": "Phân biệt các loại testware hỗ trợ từng hoạt động kiểm thử"},
            {"code": "FL-1.4.4", "k_level": "K2", "en": "Explain the value of maintaining traceability", "vi": "Giải thích giá trị của việc duy trì truy vết"},
            {"code": "FL-1.4.5", "k_level": "K2", "en": "Compare the different roles in testing", "vi": "So sánh các vai trò khác nhau trong kiểm thử"},
            {"code": "FL-1.5.1", "k_level": "K2", "en": "Give examples of the generic skills required for testing", "vi": "Đưa ví dụ về các kỹ năng chung cần thiết cho kiểm thử"},
            {"code": "FL-1.5.2", "k_level": "K1", "en": "Recall the advantages of the whole team approach", "vi": "Nhớ lại lợi ích của cách tiếp cận toàn đội (whole team)"},
            {"code": "FL-1.5.3", "k_level": "K2", "en": "Distinguish the benefits and drawbacks of independence of testing", "vi": "Phân biệt ưu điểm và nhược điểm của tính độc lập trong kiểm thử"},
        ],
        "sections": [
            {
                "section": "1.1",
                "title": "Kiểm thử là gì? (What is Testing?)",
                "title_en": "1.1. What is Testing?",
                "title_vi": "1.1. Kiểm thử là gì?",
                "learning_objectives": ["FL-1.1.1", "FL-1.1.2"],
                "key_points": [
                    "Software testing là tập hợp các hoạt động nhằm phát hiện khuyết tật (defects) và đánh giá chất lượng các sản phẩm công việc phần mềm (test objects).",
                    "Hiểu lầm phổ biến: kiểm thử KHÔNG chỉ là chạy test (test execution) mà còn gồm lập kế hoạch, quản lý, ước lượng, giám sát, kiểm soát và kết thúc; kiểm thử bao gồm cả Verification (xác minh theo đặc tả) và Validation (xác nhận đáp ứng nhu cầu người dùng trong môi trường vận hành).",
                    "Kiểm thử gồm kiểm thử động (dynamic testing — có thực thi phần mềm) và kiểm thử tĩnh (static testing — không thực thi phần mềm, gồm reviews và static analysis).",
                    "Mục tiêu kiểm thử (FL-1.1.1): đánh giá work products, gây ra failure và tìm defect, đảm bảo độ phủ yêu cầu, giảm mức rủi ro chất lượng, xác minh yêu cầu/tuân thủ pháp lý, cung cấp thông tin ra quyết định, tạo niềm tin chất lượng, xác nhận hoàn chỉnh đúng kỳ vọng.",
                    "Testing vs Debugging (FL-1.1.2): Testing phát hiện failures (dynamic) hoặc tìm trực tiếp defects (static). Debugging tìm nguyên nhân gây failure, chẩn đoán (diagnosis) và sửa defect (với static testing không cần tái lập hay chẩn đoán vì lỗi thấy trực tiếp). Sau khi sửa, cần chạy confirmation testing (ưu tiên do chính người test ban đầu thực hiện) và có thể chạy regression testing."
                ],
                "blocks": [
                    {
                        "type": "paragraph",
                        "en": "Software testing is a set of activities to discover defects and evaluate the quality of software work products (known as test objects). A common misconception is that testing only consists of executing tests. It also includes planning, managing, estimating, monitoring and controlling, and must be aligned with the SDLC.",
                        "vi": "Kiểm thử phần mềm là tập hợp các hoạt động nhằm phát hiện khuyết tật và đánh giá chất lượng các sản phẩm công việc phần mềm (được gọi là đối tượng kiểm thử — test objects). Một hiểu lầm phổ biến là kiểm thử chỉ gồm chạy test; thực tế nó còn bao gồm lập kế hoạch, quản lý, ước lượng, giám sát, kiểm soát và phải đồng bộ với vòng đời phát triển phần mềm (SDLC)."
                    },
                    {
                        "type": "paragraph",
                        "en": "Testing involves both verification (checking whether the system meets specified requirements) and validation (checking whether the system meets users' and stakeholders' needs in its operational environment). Testing may be dynamic (involving execution of software) or static (reviews and static analysis without executing software). Testing is largely an intellectual activity requiring specialized knowledge, analytical skills, critical thinking, and systems thinking (ISO/IEC/IEEE 29119-1).",
                        "vi": "Kiểm thử bao gồm cả xác minh — verification (kiểm tra hệ thống có đáp ứng yêu cầu đã đặc tả không) lẫn xác nhận — validation (kiểm tra hệ thống có đáp ứng nhu cầu người dùng và các bên liên quan trong môi trường vận hành không). Kiểm thử có thể là động (chạy phần mềm) hoặc tĩnh (review và phân tích tĩnh không chạy code). Đây là hoạt động trí tuệ đòi hỏi kiến thức chuyên môn, kỹ năng phân tích, tư duy phản biện và tư duy hệ thống (chuẩn ISO/IEC/IEEE 29119-1)."
                    },
                    {
                        "type": "bullets",
                        "heading_en": "1.1.1. Typical Test Objectives",
                        "heading_vi": "1.1.1. Các mục tiêu kiểm thử điển hình (FL-1.1.1)",
                        "en": [
                            "Evaluating work products such as requirements, user stories, designs, and code",
                            "Causing failures and finding defects",
                            "Ensuring required coverage of a test object",
                            "Reducing the risk level of inadequate software quality",
                            "Verifying whether specified requirements have been fulfilled",
                            "Verifying that a test object complies with contractual, legal, and regulatory requirements",
                            "Providing information to stakeholders to allow them to make informed decisions",
                            "Building confidence in the quality of the test object",
                            "Validating whether the test object is complete and works as expected by the stakeholders"
                        ],
                        "vi": [
                            "Đánh giá các sản phẩm công việc như tài liệu yêu cầu, user stories, thiết kế và mã nguồn",
                            "Gây ra sự cố (failures) và phát hiện khuyết tật (defects)",
                            "Đảm bảo mức độ bao phủ (coverage) yêu cầu của đối tượng kiểm thử",
                            "Giảm mức rủi ro về chất lượng phần mềm chưa đạt",
                            "Xác minh xem các yêu cầu đã chỉ định có được thỏa mãn hay không",
                            "Xác minh đối tượng kiểm thử tuân thủ yêu cầu hợp đồng, pháp luật và quy định",
                            "Cung cấp thông tin để các bên liên quan đưa ra quyết định sáng suốt",
                            "Xây dựng niềm tin vào chất lượng của đối tượng kiểm thử",
                            "Xác nhận đối tượng kiểm thử đã hoàn chỉnh và hoạt động đúng kỳ vọng của các bên liên quan"
                        ]
                    },
                    {
                        "type": "bullets",
                        "heading_en": "1.1.2. Testing and Debugging",
                        "heading_vi": "1.1.2. Kiểm thử và Gỡ lỗi (FL-1.1.2)",
                        "en": [
                            "Testing and debugging are separate activities. Dynamic testing triggers failures caused by defects; static testing finds defects directly.",
                            "When dynamic testing triggers a failure, debugging involves: (1) Reproduction of a failure, (2) Diagnosis (finding the defect), and (3) Fixing the defect.",
                            "Subsequent confirmation testing (preferably by the same person who ran the initial test) checks whether the fixes resolved the problem; regression testing may also check for side effects.",
                            "When static testing identifies a defect, debugging is only concerned with removing it — no reproduction or diagnosis is needed since static testing directly finds defects and cannot cause failures."
                        ],
                        "vi": [
                            "Kiểm thử (testing) và gỡ lỗi (debugging) là hai hoạt động tách biệt. Kiểm thử động kích hoạt failures do defects gây ra; kiểm thử tĩnh phát hiện trực tiếp defects.",
                            "Khi kiểm thử động gây ra một failure, quy trình debugging gồm: (1) Tái lập failure (Reproduction), (2) Chẩn đoán tìm defect (Diagnosis), và (3) Sửa defect (Fixing).",
                            "Sau khi sửa, cần chạy confirmation testing (ưu tiên do chính người đã chạy test ban đầu thực hiện) để xác nhận lỗi đã được xử lý; có thể chạy thêm regression testing để kiểm tra tác dụng phụ.",
                            "Khi kiểm thử tĩnh phát hiện defect, debugging chỉ tập trung vào loại bỏ defect đó — không cần tái lập hay chẩn đoán vì kiểm thử tĩnh tìm lỗi trực tiếp và không gây ra failure."
                        ]
                    }
                ]
            },
            {
                "section": "1.2",
                "title": "Tại sao Kiểm thử lại cần thiết? (Why is Testing Necessary?)",
                "title_en": "1.2. Why is Testing Necessary?",
                "title_vi": "1.2. Tại sao Kiểm thử lại cần thiết?",
                "learning_objectives": ["FL-1.2.1", "FL-1.2.2", "FL-1.2.3"],
                "key_points": [
                    "1.2.1 Đóng góp vào thành công: phát hiện defect tiết kiệm chi phí (rồi loại bỏ qua debugging); đánh giá trực tiếp chất lượng xuyên suốt SDLC hỗ trợ quyết định release; đại diện gián tiếp cho nhu cầu người dùng cuối trong dự án; đáp ứng hợp đồng/pháp lý.",
                    "1.2.2 Testing vs Quality Assurance (QA): Testing (hình thức Quality Control) hướng sản phẩm, mang tính khắc phục (product-oriented, corrective); QA hướng quy trình, mang tính phòng ngừa (process-oriented, preventive) — áp dụng cho cả quy trình phát triển và quy trình kiểm thử, là trách nhiệm của mọi người. Kết quả test giúp sửa defect (trong testing) và cung cấp phản hồi hiệu quả quy trình (cho QA).",
                    "1.2.3 Chuỗi nhân quả: Root cause (nguyên nhân gốc) -> Error/Mistake (sai sót con người do áp lực, mệt mỏi, thiếu đào tạo, phức tạp...) -> Defect/Fault/Bug (lỗi trong tài liệu, code, build file) -> Failure (khi chạy). Lưu ý: failure còn có thể do điều kiện môi trường (bức xạ, điện từ) chứ không chỉ do defect phần mềm."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "heading_en": "1.2.1. Testing's Contributions to Success",
                        "heading_vi": "1.2.1. Đóng góp của Kiểm thử vào Thành công (FL-1.2.1)",
                        "en": [
                            "Provides a cost-effective means of detecting defects (which are then removed by debugging, a non-testing activity).",
                            "Directly evaluates the quality of a test object at various phases in the SDLC, supporting management decisions such as the release decision.",
                            "Provides users with indirect representation on the development project, ensuring users' needs are considered without the high cost/unavailability of involving real users full-time.",
                            "Helps meet contractual, legal, or regulatory compliance requirements."
                        ],
                        "vi": [
                            "Cung cấp phương thức phát hiện defect hiệu quả về chi phí (sau đó được loại bỏ bằng debugging — một hoạt động phi kiểm thử).",
                            "Đánh giá trực tiếp chất lượng đối tượng kiểm thử tại nhiều giai đoạn SDLC, hỗ trợ các quyết định quản lý như quyết định release.",
                            "Đóng vai trò đại diện gián tiếp cho người dùng trong dự án, đảm bảo nhu cầu người dùng được xem xét suốt vòng đời mà không tốn chi phí mời người dùng thật tham gia toàn thời gian.",
                            "Đáp ứng các yêu cầu hợp đồng, pháp lý hoặc tiêu chuẩn quy định."
                        ]
                    },
                    {
                        "type": "paragraph",
                        "heading_en": "1.2.2. Testing and Quality Assurance (QA)",
                        "heading_vi": "1.2.2. Kiểm thử và Đảm bảo Chất lượng QA (FL-1.2.2)",
                        "en": "Testing and QA are not the same. Testing is a product-oriented, corrective approach (a major form of quality control alongside formal methods, simulation, and prototyping) focused on achieving appropriate levels of quality. QA is a process-oriented, preventive approach focused on implementing and improving processes (both development and testing) under the premise that following a good process yields a good product, and is everyone's responsibility. Test results are used in testing to fix defects, and in QA to provide feedback on how well development and test processes are performing.",
                        "vi": "Testing và QA không đồng nghĩa với nhau. Testing là cách tiếp cận hướng sản phẩm, mang tính khắc phục (là hình thức chính của kiểm soát chất lượng — QC, bên cạnh formal methods, mô phỏng và prototyping). QA là cách tiếp cận hướng quy trình, mang tính phòng ngừa, tập trung thiết lập và cải tiến cả quy trình phát triển lẫn quy trình kiểm thử dựa trên nguyên tắc 'quy trình tốt tạo ra sản phẩm tốt' và là trách nhiệm của tất cả mọi người. Kết quả test được dùng trong testing để sửa lỗi, còn trong QA để phản hồi mức độ hiệu quả của quy trình."
                    },
                    {
                        "type": "paragraph",
                        "heading_en": "1.2.3. Errors, Defects, Failures, and Root Causes",
                        "heading_vi": "1.2.3. Sai sót, Khuyết tật, Sự cố và Nguyên nhân gốc (FL-1.2.3)",
                        "en": "Human beings make errors (mistakes) due to time pressure, complexity, fatigue, or lack of training, which produce defects (faults, bugs) in documentation, source code, or supporting work products (e.g., build files). When a defect in code is executed, the system may fail to do what it should or do what it shouldn't, causing a failure (some defects always fail when executed, some only under specific conditions, and some never). Failures can also be caused by environmental conditions (e.g., radiation or electromagnetic fields). A root cause is the fundamental reason a problem occurs, identified through root cause analysis to prevent or reduce future similar defects.",
                        "vi": "Con người mắc sai sót (errors/mistakes) do áp lực thời gian, độ phức tạp, mệt mỏi hoặc thiếu đào tạo; điều này tạo ra khuyết tật (defects/faults/bugs) trong tài liệu, mã nguồn hoặc sản phẩm phụ trợ (như build file). Khi defect trong mã được thực thi, hệ thống có thể gây ra sự cố (failure) — có defect luôn gây lỗi khi chạy, có defect chỉ lỗi trong điều kiện cụ thể, và có defect không bao giờ gây failure. Sự cố cũng có thể do môi trường (bức xạ, trường điện từ). Nguyên nhân gốc (root cause) là lý do nền tảng dẫn đến vấn đề, được tìm qua phân tích nguyên nhân gốc để ngăn ngừa lỗi lặp lại."
                    }
                ]
            },
            {
                "section": "1.3",
                "title": "Bảy nguyên lý Kiểm thử (Testing Principles)",
                "title_en": "1.3. Testing Principles",
                "title_vi": "1.3. Bảy nguyên lý Kiểm thử",
                "learning_objectives": ["FL-1.3.1"],
                "key_points": [
                    "1. Testing shows the presence, not the absence of defects (chỉ chứng minh có lỗi, không chứng minh hết lỗi).",
                    "2. Exhaustive testing is impossible (không thể test vét cạn trừ trường hợp cực đơn giản; thay bằng kỹ thuật test, ưu tiên và kiểm thử dựa trên rủi ro).",
                    "3. Early testing saves time and money (bắt đầu cả static và dynamic testing sớm để giảm chi phí sửa).",
                    "4. Defects cluster together (một số ít module chứa đa số lỗi — nguyên lý Pareto).",
                    "5. Tests wear out (chạy lặp lại cùng test cũ ngày càng kém hiệu quả tìm lỗi mới; ngoại lệ: automated regression testing vẫn có ích).",
                    "6. Testing is context dependent (không có cách kiểm thử chung cho mọi ngữ cảnh).",
                    "7. Absence-of-defects fallacy (sai lầm khi nghĩ hết lỗi là thành công; cần Validation bên cạnh Verification)."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "en": [
                            "1. Testing shows the presence, not the absence of defects: Testing reduces the probability of undiscovered defects, but even if no defects are found, it cannot prove correctness.",
                            "2. Exhaustive testing is impossible: Testing everything is infeasible except in trivial cases. Focus efforts using test techniques, test case prioritization, and risk-based testing.",
                            "3. Early testing saves time and money: Defects removed early prevent defects in derived work products and reduce the cost of quality; start both static and dynamic testing early.",
                            "4. Defects cluster together: A small number of components usually contain most defects or cause most operational failures (Pareto principle), informing risk-based testing.",
                            "5. Tests wear out: Repeating the same tests becomes ineffective at finding new defects. Modify tests/data and write new tests (exception: repeating tests works well in automated regression testing).",
                            "6. Testing is context dependent: There is no single universally applicable approach to testing.",
                            "7. Absence-of-defects fallacy: Verification alone does not ensure system success if the system fails to meet users' needs and business goals; validation must also be performed."
                        ],
                        "vi": [
                            "1. Kiểm thử cho thấy sự hiện diện, không chứng minh sự vắng mặt của lỗi: Kiểm thử làm giảm xác suất còn lỗi ẩn, nhưng dù không tìm thấy lỗi nào cũng không thể chứng minh phần mềm đúng tuyệt đối.",
                            "2. Kiểm thử vét cạn là bất khả thi: Không thể kiểm thử mọi tổ hợp trừ trường hợp cực đơn giản. Cần dùng kỹ thuật thiết kế test, ưu tiên test case và kiểm thử dựa trên rủi ro.",
                            "3. Kiểm thử sớm tiết kiệm thời gian và tiền bạc: Loại bỏ lỗi sớm giúp ngăn lỗi lan sang các sản phẩm kế tiếp và giảm chi phí chất lượng; nên khởi động cả static và dynamic testing sớm nhất có thể.",
                            "4. Lỗi tập trung thành cụm: Một số ít thành phần thường chứa phần lớn khuyết tật hoặc gây đa số sự cố vận hành (nguyên lý Pareto), là đầu vào quan trọng cho risk-based testing.",
                            "5. Các bài kiểm thử bị 'mòn' (Tests wear out): Chạy mãi cùng một bộ test sẽ dần mất khả năng tìm lỗi mới. Cần cập nhật test/dữ liệu và viết test mới (ngoại lệ: chạy lặp lại rất hữu ích trong regression testing tự động).",
                            "6. Kiểm thử phụ thuộc ngữ cảnh: Không tồn tại một phương pháp kiểm thử áp dụng chung cho mọi dự án.",
                            "7. Ngụy biện vắng bóng lỗi: Chỉ xác minh (verification) và sửa hết lỗi tìm được vẫn có thể tạo ra hệ thống không đáp ứng nhu cầu người dùng hay mục tiêu kinh doanh; cần thực hiện cả xác nhận (validation)."
                        ]
                    }
                ]
            },
            {
                "section": "1.4",
                "title": "Hoạt động Kiểm thử, Testware, Truy vết & Vai trò",
                "title_en": "1.4. Test Activities, Testware and Test Roles",
                "title_vi": "1.4. Hoạt động Kiểm thử, Testware, Truy vết & Vai trò",
                "learning_objectives": ["FL-1.4.1", "FL-1.4.2", "FL-1.4.3", "FL-1.4.4", "FL-1.4.5"],
                "key_points": [
                    "1.4.1 Quy trình (ISO/IEC/IEEE 29119-2) có thể lặp hoặc song song: Test planning -> Test monitoring & control (liên tục) -> Test analysis ('what to test?') -> Test design ('how to test?') -> Test implementation -> Test execution -> Test completion.",
                    "1.4.2 Yếu tố ngữ cảnh ảnh hưởng quy trình: Stakeholders, Team members, Business domain, Technical factors, Project constraints, Organizational factors, SDLC, Tools.",
                    "1.4.3 Testware đầu ra từng hoạt động (Planning: test plan/schedule/risk register/entry-exit; Monitoring & Control: progress reports/control directives; Analysis: test conditions/defect reports trong test basis; Design: test cases/test charters/coverage items/test data & env requirements; Implementation: test procedures/scripts/suites/test data/execution schedule/stubs-drivers-simulators-service virtualizations; Execution: test logs/defect reports; Completion: completion report/action items/lessons learned/archived testware).",
                    "1.4.4 Traceability (test basis <-> testware <-> test results <-> defects): đánh giá coverage, phân tích tác động thay đổi, hỗ trợ audit & IT governance, giúp báo cáo tiến độ/kết thúc dễ hiểu theo trạng thái test basis.",
                    "1.4.5 Hai vai trò chính: Test management role (planning, monitoring, control, completion) và Testing role (analysis, design, implementation, execution). Một người có thể đảm nhiệm cả hai."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "heading_en": "1.4.1. Test Activities and Tasks (ISO/IEC/IEEE 29119-2)",
                        "heading_vi": "1.4.1. Các hoạt động và nhiệm vụ kiểm thử (FL-1.4.1)",
                        "en": [
                            "Test planning: Defines test objectives and selects an approach within context constraints.",
                            "Test monitoring and test control: Monitoring compares actual progress against plan; control takes corrective actions to meet test objectives.",
                            "Test analysis ('What to test?'): Analyzes test basis to identify testable features, defines/prioritizes test conditions considering risks, evaluates testability and finds defects in the test basis in terms of measurable coverage criteria.",
                            "Test design ('How to test?'): Elaborates test conditions into test cases and test charters, identifies coverage items, defines test data requirements, designs test environment, and identifies tools/infrastructure.",
                            "Test implementation: Creates/acquires testware for execution (test data), organizes test cases into test procedures and test suites, writes manual/automated test scripts, builds test execution schedule, and verifies test environment setup.",
                            "Test execution: Runs tests per execution schedule (manual/automated, continuous/pair testing), compares actual vs expected results, logs results, analyzes anomalies to report failures.",
                            "Test completion: Occurs at milestones (release, end of iteration, level completion); handles unresolved defects (CRs/backlog), archives reusable testware, shuts down test environment, captures lessons learned, and issues the test completion report."
                        ],
                        "vi": [
                            "Lập kế hoạch (Test planning): Xác định mục tiêu kiểm thử và chọn cách tiếp cận phù hợp trong các ràng buộc bối cảnh.",
                            "Giám sát & Kiểm soát (Monitoring & Control): Giám sát là đối chiếu tiến độ thực tế với kế hoạch; kiểm soát là đưa ra hành động điều chỉnh để đạt mục tiêu.",
                            "Phân tích (Test analysis — 'Kiểm thử cái gì?'): Phân tích test basis để tìm tính năng cần test, định nghĩa & ưu tiên test conditions theo rủi ro, đánh giá testability và tìm lỗi ngay trong test basis theo tiêu chí độ phủ đo được.",
                            "Thiết kế (Test design — 'Kiểm thử như thế nào?'): Cụ thể hóa test conditions thành test cases và test charters, xác định coverage items, yêu cầu test data, thiết kế môi trường và công cụ/hạ tầng.",
                            "Cài đặt (Test implementation): Tạo/thu thập test data, sắp xếp test cases thành test procedures và test suites, tạo script thủ công/tự động, lập lịch thực thi (test execution schedule), dựng và kiểm tra môi trường test.",
                            "Thực thi (Test execution): Chạy test theo lịch (thủ công/tự động, continuous/pair testing), so sánh kết quả thực tế với mong đợi, ghi test logs, phân tích bất thường (anomalies) để báo cáo lỗi.",
                            "Kết thúc (Test completion): Diễn ra tại các mốc (release, hết iteration, xong cấp độ test); chuyển lỗi tồn đọng sang CR/backlog, lưu trữ testware tái sử dụng, thu hồi môi trường, tổng kết bài học kinh nghiệm và phát hành Test Completion Report."
                        ]
                    },
                    {
                        "type": "bullets",
                        "heading_en": "1.4.2. Test Process in Context",
                        "heading_vi": "1.4.2. Quy trình kiểm thử theo Ngữ cảnh (FL-1.4.2)",
                        "en": [
                            "Stakeholders (needs, expectations, requirements, willingness to cooperate)",
                            "Team members (skills, knowledge, experience, availability, training needs)",
                            "Business domain (criticality, risks, market needs, legal regulations)",
                            "Technical factors (type of software, product architecture, technology used)",
                            "Project constraints (scope, time, budget, resources)",
                            "Organizational factors (structure, existing policies, practices)",
                            "Software development lifecycle (engineering practices, development methods)",
                            "Tools (availability, usability, compliance)"
                        ],
                        "vi": [
                            "Các bên liên quan — Stakeholders (nhu cầu, kỳ vọng, yêu cầu, mức độ sẵn sàng hợp tác)",
                            "Thành viên nhóm — Team members (kỹ năng, kiến thức, kinh nghiệm, thời gian sẵn có, nhu cầu đào tạo)",
                            "Lĩnh vực nghiệp vụ — Business domain (mức độ trọng yếu, rủi ro, nhu cầu thị trường, quy định pháp lý)",
                            "Yếu tố kỹ thuật (loại phần mềm, kiến trúc sản phẩm, công nghệ sử dụng)",
                            "Ràng buộc dự án (phạm vi, thời gian, ngân sách, nguồn lực)",
                            "Yếu tố tổ chức (cơ cấu, chính sách hiện hành, thông lệ)",
                            "Vòng đời phát triển phần mềm — SDLC (thực hành kỹ thuật, phương pháp phát triển)",
                            "Công cụ — Tools (tính sẵn có, khả năng sử dụng, tính tuân thủ)"
                        ]
                    },
                    {
                        "type": "bullets",
                        "heading_en": "1.4.3. Testware",
                        "heading_vi": "1.4.3. Sản phẩm công việc kiểm thử — Testware (FL-1.4.3)",
                        "en": [
                            "Test planning: test plan, test schedule, risk register, entry criteria, exit criteria.",
                            "Test monitoring & control: test progress reports, documentation of control directives, risk information.",
                            "Test analysis: (prioritized) test conditions (e.g., acceptance criteria), defect reports on test basis.",
                            "Test design: (prioritized) test cases, test charters, coverage items, test data requirements, test environment requirements.",
                            "Test implementation: test procedures, manual & automated test scripts, test suites, test data, test execution schedule, test environment items (stubs, drivers, simulators, service virtualizations).",
                            "Test execution: test logs, defect reports.",
                            "Test completion: test completion report, action items for improvement, documented lessons learned, change requests (e.g., product backlog items)."
                        ],
                        "vi": [
                            "Test planning: kế hoạch test (test plan), lịch trình (test schedule), sổ đăng ký rủi ro (risk register), tiêu chí vào/ra (entry/exit criteria).",
                            "Test monitoring & control: báo cáo tiến độ (test progress reports), văn bản chỉ đạo điều chỉnh (control directives), thông tin rủi ro.",
                            "Test analysis: test conditions đã ưu tiên (vd acceptance criteria), báo cáo lỗi phát hiện trong test basis.",
                            "Test design: test cases đã ưu tiên, test charters, coverage items, yêu cầu dữ liệu test, yêu cầu môi trường test.",
                            "Test implementation: test procedures, script thủ công & tự động, test suites, test data, lịch chạy test (test execution schedule), thành phần môi trường (stubs, drivers, simulators, service virtualizations).",
                            "Test execution: test logs, báo cáo lỗi (defect reports).",
                            "Test completion: test completion report, các mục hành động cải tiến, bài học kinh nghiệm, yêu cầu thay đổi (CR / product backlog items)."
                        ]
                    },
                    {
                        "type": "paragraph",
                        "heading_en": "1.4.4. Traceability & 1.4.5. Roles in Testing",
                        "heading_vi": "1.4.4. Truy vết & 1.4.5. Vai trò trong Kiểm thử (FL-1.4.4, FL-1.4.5)",
                        "en": "Traceability between test basis elements, testware, test results, and defects supports coverage evaluation (via measurable coverage criteria as KPIs), impact analysis of changes, audits, IT governance, and clearer progress/completion reporting. Two principal roles exist: the test management role (responsible for planning, monitoring, control, completion) and the testing role (responsible for engineering tasks: analysis, design, implementation, execution). Depending on context (e.g., Agile), one person may take both roles or share management tasks within the team.",
                        "vi": "Truy vết (Traceability) giữa test basis, testware, kết quả test và defects giúp đánh giá độ phủ (qua tiêu chí độ phủ như KPI), phân tích tác động thay đổi, hỗ trợ kiểm toán (audits), quản trị CNTT và làm báo cáo tiến độ/kết thúc dễ hiểu hơn. Có 2 vai trò chính: Vai trò quản lý kiểm thử (planning, monitoring, control, completion) và Vai trò kiểm thử kỹ thuật (analysis, design, implementation, execution). Tùy ngữ cảnh (như Agile), một người có thể kiêm cả hai hoặc đội tự quản lý."
                    }
                ]
            },
            {
                "section": "1.5",
                "title": "Kỹ năng thiết yếu & Thực hành tốt (Skills, Whole Team, Independence)",
                "title_en": "1.5. Essential Skills and Good Practices in Testing",
                "title_vi": "1.5. Kỹ năng thiết yếu & Thực hành tốt",
                "learning_objectives": ["FL-1.5.1", "FL-1.5.2", "FL-1.5.3"],
                "key_points": [
                    "1.5.1 Kỹ năng chung của tester: kiến thức kiểm thử, tỉ mỉ/tò mò/có phương pháp, giao tiếp tốt & lắng nghe (vì tester thường mang 'tin xấu', dễ gặp confirmation bias của tác giả nên cần truyền đạt mang tính xây dựng), tư duy phân tích/phản biện/sáng tạo, kiến thức kỹ thuật, kiến thức nghiệp vụ (domain knowledge).",
                    "1.5.2 Whole Team Approach (từ Extreme Programming): mọi thành viên có kỹ năng phù hợp đều có thể làm mọi việc, cùng chịu trách nhiệm chất lượng, làm việc chung không gian, tester hỗ trợ business viết acceptance test và bàn với dev về chiến lược/tự động hóa. Tuy nhiên không phù hợp ở nơi đòi hỏi độc lập cao như safety-critical.",
                    "1.5.3 Độ độc lập của kiểm thử: (0) Tự tác giả -> (1) Đồng nghiệp cùng nhóm -> (2) Tester ngoài nhóm trong cùng tổ chức -> (3) Ngoài tổ chức. Lợi ích: khác góc nhìn/thiên kiến nhận thức (cognitive biases), phản biện giả định sai. Nhược điểm: cô lập, thiếu hợp tác/giao tiếp, dev ỷ lại trách nhiệm chất lượng, bị coi là nút cổ chai (bottleneck)."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "heading_en": "1.5.1. Generic Skills Required for Testing",
                        "heading_vi": "1.5.1. Kỹ năng chung cần có của Tester (FL-1.5.1)",
                        "en": [
                            "Testing knowledge (to increase effectiveness, e.g., using test techniques)",
                            "Thoroughness, carefulness, curiosity, attention to details, being methodical",
                            "Good communication skills, active listening, being a team player (communicating defect news constructively to overcome confirmation bias)",
                            "Analytical thinking, critical thinking, creativity",
                            "Technical knowledge (to increase efficiency, e.g., using test tools)",
                            "Domain knowledge (to understand and communicate with end users/business representatives)"
                        ],
                        "vi": [
                            "Kiến thức kiểm thử (nâng cao hiệu quả, vd áp dụng kỹ thuật thiết kế test)",
                            "Sự kỹ lưỡng, cẩn trọng, tò mò, chú ý chi tiết và làm việc có phương pháp",
                            "Kỹ năng giao tiếp tốt, lắng nghe tích cực, tinh thần đồng đội (truyền đạt tin lỗi mang tính xây dựng để vượt qua thiên kiến xác nhận)",
                            "Tư duy phân tích, tư duy phản biện, óc sáng tạo",
                            "Kiến thức kỹ thuật (nâng cao năng suất, vd dùng công cụ kiểm thử)",
                            "Kiến thức nghiệp vụ — Domain knowledge (hiểu và giao tiếp tốt với người dùng cuối/đại diện nghiệp vụ)"
                        ]
                    },
                    {
                        "type": "paragraph",
                        "heading_en": "1.5.2. Whole Team Approach & 1.5.3. Independence of Testing",
                        "heading_vi": "1.5.2. Tiếp cận Toàn đội & 1.5.3. Tính độc lập của Kiểm thử (FL-1.5.2, FL-1.5.3)",
                        "en": "In the whole team approach (from XP), any team member with the necessary skills can perform any task, and everyone is responsible for quality; testers collaborate with business representatives on acceptance tests and with developers on test strategy and automation (though high independence may still be needed in safety-critical systems). Independence of testing ranges from none (author), some (peers in same team), high (testers outside team in organization), to very high (external organization). Most projects combine multiple levels. Benefits: different cognitive biases uncover different defects and challenge assumptions. Drawbacks: isolation, communication issues, adversarial relationships, developers losing quality ownership, or testers seen as a bottleneck.",
                        "vi": "Trong cách tiếp cận toàn đội (Whole Team — xuất phát từ XP), bất kỳ thành viên nào có kỹ năng đều có thể đảm nhận công việc và mọi người cùng chịu trách nhiệm chất lượng; tester phối hợp với business viết acceptance tests và với dev về chiến lược/tự động hóa (dù hệ thống an toàn safety-critical vẫn cần độ độc lập cao). Thang độc lập tăng dần: không độc lập (tác giả tự test) → một phần (đồng nghiệp cùng nhóm) → cao (tester ngoài nhóm trong tổ chức) → rất cao (tổ chức bên ngoài); đa số dự án kết hợp nhiều mức. Lợi ích: khác thiên kiến nhận thức nên tìm lỗi khác loại và phản biện giả định. Nhược điểm: dễ bị cô lập, rào cản giao tiếp/đối đầu, dev giảm ý thức trách nhiệm chất lượng hoặc coi tester là nút cổ chai gây trễ release."
                    }
                ]
            }
        ]
    },
    {
        "chapter": "Chapter 2",
        "order": 2,
        "title_vi": "Chương 2: Kiểm thử trong Vòng đời Phát triển Phần mềm (SDLC)",
        "title_en": "Chapter 2: Testing Throughout the Software Development Lifecycle (130 minutes)",
        "keywords": [
            {"en": "acceptance testing", "vi": "kiểm thử chấp nhận"},
            {"en": "black-box testing", "vi": "kiểm thử hộp đen"},
            {"en": "component integration testing", "vi": "kiểm thử tích hợp thành phần"},
            {"en": "component testing", "vi": "kiểm thử thành phần (unit testing)"},
            {"en": "confirmation testing", "vi": "kiểm thử xác nhận (sửa lỗi)"},
            {"en": "functional testing", "vi": "kiểm thử chức năng"},
            {"en": "integration testing", "vi": "kiểm thử tích hợp"},
            {"en": "maintenance testing", "vi": "kiểm thử bảo trì"},
            {"en": "non-functional testing", "vi": "kiểm thử phi chức năng"},
            {"en": "regression testing", "vi": "kiểm thử hồi quy"},
            {"en": "shift left", "vi": "dịch chuyển sớm (shift left)"},
            {"en": "system integration testing", "vi": "kiểm thử tích hợp hệ thống"},
            {"en": "system testing", "vi": "kiểm thử hệ thống"},
            {"en": "test level", "vi": "cấp độ kiểm thử"},
            {"en": "test object", "vi": "đối tượng kiểm thử"},
            {"en": "test type", "vi": "loại hình kiểm thử"},
            {"en": "white-box testing", "vi": "kiểm thử hộp trắng"},
        ],
        "learning_objectives_list": [
            {"code": "FL-2.1.1", "k_level": "K2", "en": "Explain the impact of the chosen software development lifecycle on testing", "vi": "Giải thích tác động của mô hình SDLC đã chọn lên kiểm thử"},
            {"code": "FL-2.1.2", "k_level": "K1", "en": "Recall good testing practices that apply to all software development lifecycles", "vi": "Nhớ lại các thực hành kiểm thử tốt áp dụng cho mọi SDLC"},
            {"code": "FL-2.1.3", "k_level": "K1", "en": "Recall the examples of test-first approaches to development", "vi": "Nhớ lại các ví dụ tiếp cận phát triển ưu tiên kiểm thử (test-first)"},
            {"code": "FL-2.1.4", "k_level": "K2", "en": "Summarize how DevOps might have an impact on testing", "vi": "Tóm tắt tác động của DevOps đối với kiểm thử"},
            {"code": "FL-2.1.5", "k_level": "K2", "en": "Explain shift left", "vi": "Giải thích khái niệm dịch chuyển sớm (shift left)"},
            {"code": "FL-2.1.6", "k_level": "K2", "en": "Explain how retrospectives can be used as a mechanism for process improvement", "vi": "Giải thích cách dùng họp nhìn lại (retrospectives) để cải tiến quy trình"},
            {"code": "FL-2.2.1", "k_level": "K2", "en": "Distinguish the different test levels", "vi": "Phân biệt các cấp độ kiểm thử khác nhau"},
            {"code": "FL-2.2.2", "k_level": "K2", "en": "Distinguish the different test types", "vi": "Phân biệt các loại hình kiểm thử khác nhau"},
            {"code": "FL-2.2.3", "k_level": "K2", "en": "Distinguish confirmation testing from regression testing", "vi": "Phân biệt kiểm thử xác nhận (confirmation) và hồi quy (regression)"},
            {"code": "FL-2.2.4", "k_level": "K2", "en": "Summarize the different forms of acceptance testing (UAT, OAT, Contractual/Regulatory, Alpha & Beta)", "vi": "Tóm tắt các hình thức kiểm thử chấp nhận (UAT, OAT, Hợp đồng/Pháp lý, Alpha & Beta)"},
            {"code": "FL-2.3.1", "k_level": "K2", "en": "Summarize maintenance testing and its triggers", "vi": "Tóm tắt kiểm thử bảo trì và các tác nhân kích hoạt"},
            {"code": "FL-2.3.2", "k_level": "K1", "en": "Recognize that non-functional tests evaluate 'how well' the system behaves across test levels (v3.1)", "vi": "Nhận biết các loại kiểm thử phi chức năng đánh giá 'hệ thống hoạt động tốt thế nào' (v3.1)"},
            {"code": "FL-2.3.4", "k_level": "K2", "en": "Compare change-related confirmation and regression testing purposes (v3.1)", "vi": "Đối chiếu mục đích của kiểm thử xác nhận và hồi quy liên quan đến thay đổi (v3.1)"},
            {"code": "FL-2.3.5", "k_level": "K2", "en": "Explain why functional, non-functional, and white-box test types apply at any test level (v3.1)", "vi": "Giải thích vì sao các loại hình kiểm thử áp dụng được ở mọi cấp độ kiểm thử (v3.1)"},
            {"code": "FL-2.4.1", "k_level": "K2", "en": "Summarize triggers and scope factors for maintenance testing (v3.1)", "vi": "Tóm tắt tác nhân kích hoạt và yếu tố quyết định phạm vi kiểm thử bảo trì (v3.1)"},
            {"code": "FL-2.4.2", "k_level": "K2", "en": "Describe the role of impact analysis in maintenance testing (v3.1)", "vi": "Mô tả vai trò của phân tích tác động (impact analysis) trong kiểm thử bảo trì (v3.1)"},
        ],
        "sections": [
            {
                "section": "2.1",
                "title": "Kiểm thử theo SDLC, Test-First, DevOps, Shift-Left & Retrospectives",
                "title_en": "2.1. Testing in the Context of a Software Development Lifecycle (SDLC)",
                "title_vi": "2.1. Kiểm thử trong ngữ cảnh SDLC",
                "learning_objectives": ["FL-2.1.1", "FL-2.1.2", "FL-2.1.3", "FL-2.1.4", "FL-2.1.5", "FL-2.1.6"],
                "key_points": [
                    "2.1.1 Tác động của SDLC lên kiểm thử: Phạm vi/thời điểm các hoạt động test; độ chi tiết tài liệu test; lựa chọn kỹ thuật/cách tiếp cận; mức độ tự động hóa; vai trò trách nhiệm tester. (Tuần tự: đầu chỉ review/analysis/design, cuối mới chạy dynamic; Lặp/tăng trưởng: mỗi vòng đều có thể test tĩnh & động mọi cấp độ, cần regression mạnh; Agile: tài liệu gọn nhẹ, tự động hóa regression cao, test thủ công thiên về experience-based).",
                    "2.1.2 Thực hành tốt cho mọi SDLC: (1) Mọi hoạt động phát triển đều có hoạt động kiểm thử tương ứng; (2) Mỗi cấp độ test có mục tiêu riêng để bao phủ đầy đủ tránh trùng lặp; (3) Phân tích & thiết kế test cho cấp độ nào bắt đầu ngay trong pha phát triển tương ứng; (4) Tester review work products ngay khi có bản nháp đọc được.",
                    "2.1.3 Test-First Approaches: TDD (viết unit test trước -> viết code pass -> refactor); ATDD (lấy test từ acceptance criteria trước khi code phần tính năng); BDD (viết kịch bản hành vi bằng ngôn ngữ tự nhiên Given/When/Then rồi dịch tự động thành test thực thi được).",
                    "2.1.4 DevOps & Testing: Lợi ích gồm phản hồi nhanh sau mỗi commit, CI thúc đẩy shift-left (component test + static analysis), môi trường ổn định tự động, tăng độ nhìn thấy chỉ số phi chức năng, giảm test hồi quy thủ công lặp lại. Rủi ro: phải dựng & bảo trì pipeline CI/CD và tốn nguồn lực duy trì test automation; vẫn cần manual testing từ góc độ người dùng.",
                    "2.1.5 Shift Left: Kiểm thử sớm hơn (review đặc tả, viết test case trước code, chạy CI/CD + component test + static analysis liên tục, chạy non-functional từ mức component nếu được) — KHÔNG bỏ bê kiểm thử giai đoạn sau. Có thể tăng chi phí/đào tạo ban đầu nhưng tiết kiệm về sau.",
                    "2.1.6 Retrospectives: Họp cuối iteration/mốc release để thảo luận (1) Gì tốt cần giữ, (2) Gì chưa tốt cần cải tiến, (3) Cách đưa cải tiến vào tương lai. Kết quả thường đưa vào Test Completion Report và giúp tăng hiệu quả test, chất lượng testware/test basis, gắn kết Dev–Test."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "heading_en": "2.1.1. Impact of the SDLC & 2.1.2. Good Testing Practices",
                        "heading_vi": "2.1.1. Tác động của SDLC & 2.1.2. Thực hành tốt cho mọi SDLC (FL-2.1.1, FL-2.1.2)",
                        "en": [
                            "SDLC impacts: scope and timing of test activities, level of detail of test documentation, choice of test techniques/approach, extent of test automation, and tester roles/responsibilities.",
                            "Sequential models (Waterfall, V-model): early phases focus on reviews, analysis, and design; dynamic testing waits for executable code later.",
                            "Iterative/incremental models: each iteration delivers a working prototype/increment enabling both static and dynamic testing across levels, requiring fast feedback and extensive regression testing.",
                            "Agile: favors lightweight documentation, extensive test automation for regression, and experience-based manual testing.",
                            "Good practices in ALL SDLCs: (1) For every development activity there is a corresponding test activity; (2) Different test levels have specific, distinct objectives; (3) Test analysis and design start during the corresponding development phase; (4) Testers review drafts as soon as readable drafts are available."
                        ],
                        "vi": [
                            "SDLC ảnh hưởng tới: phạm vi & thời điểm hoạt động kiểm thử, độ chi tiết tài liệu, kỹ thuật & cách tiếp cận, mức độ tự động hóa, và vai trò của tester.",
                            "Mô hình tuần tự (Waterfall, V-model): đầu dự án làm review, phân tích, thiết kế test; chỉ chạy dynamic testing ở các pha sau khi có code.",
                            "Mô hình lặp/tăng trưởng: mỗi vòng giao một bản chạy được nên có thể làm cả static & dynamic ở nhiều cấp độ, đòi hỏi phản hồi nhanh và regression testing sâu rộng.",
                            "Agile: ưu tiên tài liệu gọn nhẹ, tự động hóa regression rộng rãi và dùng kỹ thuật dựa trên kinh nghiệm cho phần test thủ công.",
                            "Thực hành tốt bất kể SDLC: (1) Mọi hoạt động phát triển đều có hoạt động test tương ứng; (2) Mỗi test level có mục tiêu riêng tránh trùng lặp; (3) Phân tích & thiết kế test cho cấp độ nào bắt đầu ngay trong pha phát triển đó; (4) Tester tham gia review ngay khi có bản nháp."
                        ]
                    },
                    {
                        "type": "bullets",
                        "heading_en": "2.1.3. Test-First Approaches & 2.1.4. DevOps & 2.1.5. Shift Left & 2.1.6. Retrospectives",
                        "heading_vi": "2.1.3. Test-First, 2.1.4. DevOps, 2.1.5. Shift Left & 2.1.6. Retrospectives (FL-2.1.3 – FL-2.1.6)",
                        "en": [
                            "TDD: Directs coding via test cases (tests written first -> code written to pass -> tests and code refactored).",
                            "ATDD: Derives tests from acceptance criteria as part of system design before the feature is developed.",
                            "BDD: Expresses desired behavior in simple natural language (usually Given/When/Then) understandable by stakeholders and translated into executable tests.",
                            "DevOps benefits: fast feedback on code quality, CI promotes shift left with component tests & static analysis, automated CI/CD builds stable environments, increases visibility of non-functional characteristics, reduces repetitive manual regression. Challenges: defining/maintaining pipeline & CI/CD tools, automation maintenance cost; manual user-perspective testing is still needed.",
                            "Shift left practices: reviewing specs from testers' perspective, writing tests before code (test harness), CI/CD on commits, static analysis prior to dynamic testing, starting non-functional testing at component level where possible. Does not neglect later testing.",
                            "Retrospectives: Ask what succeeded, what failed, and how to improve; record outcomes (often in Test Completion Report) and follow up to boost test effectiveness, testware/test basis quality, and Dev–Test collaboration."
                        ],
                        "vi": [
                            "TDD: Định hướng viết code qua test case (viết test trước → viết code vừa đủ pass → refactor cả code lẫn test).",
                            "ATDD: Tạo test từ tiêu chí chấp nhận (acceptance criteria) trong quá trình thiết kế trước khi lập trình tính năng.",
                            "BDD: Diễn tả hành vi mong muốn bằng ngôn ngữ tự nhiên đơn giản (thường theo mẫu Given/When/Then) để mọi bên hiểu và tự động chuyển thành test thực thi được.",
                            "DevOps: Lợi ích gồm phản hồi nhanh, CI thúc đẩy shift-left qua component test & static analysis, môi trường test ổn định, tăng minh bạch chỉ số phi chức năng, giảm regression thủ công lặp lại. Thách thức: tốn công xây dựng và bảo trì pipeline, công cụ CI/CD và test tự động; vẫn cần kiểm thử thủ công từ góc độ người dùng.",
                            "Shift Left: Đưa kiểm thử lên sớm (review đặc tả từ góc độ tester, viết test trước code, CI/CD, static analysis trước test động, kiểm thử phi chức năng từ mức component nếu khả thi) mà không bỏ sót kiểm thử cuối vòng đời.",
                            "Retrospectives: Họp đánh giá điều làm tốt, điều chưa tốt và cách cải tiến; ghi nhận (thường vào Test Completion Report) và theo dõi thực hiện để nâng cao hiệu quả test, chất lượng testware/test basis và phối hợp Dev–Test."
                        ]
                    }
                ]
            },
            {
                "section": "2.2",
                "title": "Cấp độ Kiểm thử, Loại hình Kiểm thử, Confirmation & Regression",
                "title_en": "2.2. Test Levels and Test Types",
                "title_vi": "2.2. Cấp độ Kiểm thử, Loại hình Kiểm thử, Confirmation & Regression",
                "learning_objectives": ["FL-2.2.1", "FL-2.2.2", "FL-2.2.3", "FL-2.2.4"],
                "key_points": [
                    "2.2.1 Năm cấp độ kiểm thử (Test Levels): (1) Component testing / Unit testing (kiểm tra cô lập từng thành phần, thường do dev làm bằng harness/unit test framework); (2) Component integration testing (giao diện & tương tác giữa các component: bottom-up, top-down, big-bang); (3) System testing (toàn bộ hệ thống end-to-end cả chức năng lẫn phi chức năng, thường do đội test độc lập làm); (4) System integration testing (giao tiếp với hệ thống/dịch vụ ngoài trên môi trường giống thật); (5) Acceptance testing (xác nhận sẵn sàng triển khai bởi người dùng: UAT, OAT, Contractual & Regulatory, Alpha & Beta).",
                    "Phân biệt các cấp độ dựa trên: Test object, Test objectives, Test basis, Defects & failures, Approach & responsibilities.",
                    "2.2.2 Bốn loại hình kiểm thử (Test Types — đều có thể áp dụng ở MỌI test level): (1) Functional ('WHAT': completeness, correctness, appropriateness); (2) Non-functional ('HOW WELL' theo ISO/IEC 25010: Performance efficiency, Compatibility, Usability/Interaction capability, Reliability, Security, Maintainability, Portability/Flexibility, Safety); (3) Black-box (dựa trên đặc tả không nhìn cấu trúc trong); (4) White-box (dựa trên cấu trúc nội tại: code, kiến trúc, luồng dữ liệu).",
                    "2.2.3 Confirmation testing (xác nhận lỗi gốc đã được sửa bằng cách chạy lại test đã fail hoặc thêm test cho phần sửa; khi thiếu thời gian chỉ chạy bước tái lập) vs Regression testing (xác nhận thay đổi/bản sửa không gây hậu quả phụ ở chỗ khác; nên tự động hóa sớm và chọn phạm vi bằng impact analysis)."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "heading_en": "2.2.1. Five Test Levels",
                        "heading_vi": "2.2.1. Năm Cấp độ Kiểm thử (FL-2.2.1)",
                        "en": [
                            "Component testing (unit testing): Tests components in isolation using test harnesses/unit test frameworks; usually performed by developers.",
                            "Component integration testing: Tests interfaces and interactions between components (bottom-up, top-down, big-bang).",
                            "System testing: Focuses on overall behavior and capabilities of an entire system/product (functional end-to-end tasks + non-functional quality characteristics); may use an independent test team.",
                            "System integration testing: Tests interfaces between the system under test and other systems/external services.",
                            "Acceptance testing: Validates readiness for deployment and business needs, ideally by intended users (UAT, Operational Acceptance Testing, Contractual & Regulatory Acceptance Testing, Alpha & Beta testing).",
                            "Test levels are distinguished by: test object, test objectives, test basis, defects and failures, and approach and responsibilities."
                        ],
                        "vi": [
                            "Component testing (unit testing): Kiểm thử từng thành phần cô lập bằng test harness/unit test framework, thường do lập trình viên thực hiện.",
                            "Component integration testing: Kiểm thử giao diện và tương tác giữa các thành phần (chiến lược bottom-up, top-down, big-bang).",
                            "System testing: Kiểm thử hành vi tổng thể của toàn hệ thống (cả tác vụ chức năng end-to-end lẫn đặc tính phi chức năng); thường do nhóm kiểm thử độc lập thực hiện.",
                            "System integration testing: Kiểm thử giao tiếp giữa hệ thống với các hệ thống và dịch vụ bên ngoài.",
                            "Acceptance testing: Xác nhận tính sẵn sàng triển khai và đáp ứng nhu cầu nghiệp vụ, lý tưởng nhất do người dùng dự kiến thực hiện (gồm UAT, OAT — kiểm thử chấp nhận vận hành, Contractual/Regulatory, Alpha — nội bộ & Beta — người dùng ngoài).",
                            "Các cấp độ được phân biệt dựa trên: đối tượng test, mục tiêu test, test basis, loại lỗi/sự cố, cách tiếp cận & trách nhiệm."
                        ]
                    },
                    {
                        "type": "bullets",
                        "heading_en": "2.2.2. Four Test Types (Applicable at ALL Test Levels)",
                        "heading_vi": "2.2.2. Bốn Loại hình Kiểm thử — áp dụng ở mọi cấp độ (FL-2.2.2)",
                        "en": [
                            "Functional testing: Evaluates 'what' the test object should do (functional completeness, correctness, appropriateness).",
                            "Non-functional testing: Evaluates 'how well' the system behaves per ISO/IEC 25010: Performance efficiency, Compatibility, Usability (interaction capability), Reliability, Security, Maintainability, Portability (flexibility), and Safety.",
                            "Black-box testing: Specification-based; derives tests from documentation not related to internal structure.",
                            "White-box testing: Structure-based; derives tests from internal structure (code, architecture, work flows, data flows)."
                        ],
                        "vi": [
                            "Functional testing (Kiểm thử chức năng): Đánh giá hệ thống làm CÁI GÌ (tính đầy đủ, đúng đắn, phù hợp chức năng).",
                            "Non-functional testing (Kiểm thử phi chức năng): Đánh giá hệ thống hoạt động TỐT NHƯ THẾ NÀO theo chuẩn ISO/IEC 25010: Hiệu năng (Performance efficiency), Tương thích (Compatibility), Khả năng dùng (Usability / Interaction capability), Tin cậy (Reliability), Bảo mật (Security), Bảo trì (Maintainability), Khả chuyển (Portability / Flexibility), và An toàn (Safety).",
                            "Black-box testing: Dựa trên đặc tả hành vi bên ngoài, không phụ thuộc cấu trúc bên trong.",
                            "White-box testing: Dựa trên cấu trúc nội tại (mã nguồn, kiến trúc, luồng công việc, luồng dữ liệu)."
                        ]
                    },
                    {
                        "type": "paragraph",
                        "heading_en": "2.2.3. Confirmation Testing and Regression Testing",
                        "heading_vi": "2.2.3. Kiểm thử Xác nhận & Kiểm thử Hồi quy (FL-2.2.3)",
                        "en": "Confirmation testing confirms that an original defect has been successfully fixed (by re-running previously failed tests and adding new tests for fix changes; under tight constraints, by re-executing the failure reproduction steps). Regression testing confirms that no adverse consequences were caused by a change (including a confirmed fix) in the same component, other components, or connected systems/environment. Impact analysis helps determine regression scope, and regression suites are strong candidates for automation across all test levels.",
                        "vi": "Confirmation testing xác nhận khuyết tật ban đầu đã được sửa thành công (chạy lại các test từng fail và bổ sung test cho phần code sửa; khi thiếu thời gian/ngân sách có thể chỉ chạy các bước tái lập lỗi). Regression testing xác nhận thay đổi (kể cả bản sửa lỗi đã xác nhận) không gây hậu quả bất lợi ở cùng thành phần, thành phần khác hoặc hệ thống/môi trường liên kết. Phân tích tác động (impact analysis) giúp xác định phạm vi regression, và regression suite là ứng viên hàng đầu cho tự động hóa ở mọi cấp độ."
                    }
                ]
            },
            {
                "section": "2.3",
                "title": "Kiểm thử Bảo trì (Maintenance Testing)",
                "title_en": "2.3. Maintenance Testing",
                "title_vi": "2.3. Kiểm thử Bảo trì",
                "learning_objectives": ["FL-2.3.1", "FL-2.3.2", "FL-2.3.4", "FL-2.3.5", "FL-2.4.1", "FL-2.4.2"],
                "key_points": [
                    "Bảo trì (ISO/IEC/IEEE 14764) gồm corrective, adaptive, cải thiện hiệu năng/maintainability; bao gồm cả planned releases và unplanned hot fixes.",
                    "Impact analysis có thể thực hiện TRƯỚC khi thay đổi để quyết định có đáng thực hiện thay đổi không dựa trên hệ quả tiềm ẩn ở vùng khác.",
                    "Phạm vi maintenance testing phụ thuộc 3 yếu tố: (1) Mức độ rủi ro của thay đổi, (2) Kích thước hệ thống hiện tại, (3) Kích thước của thay đổi.",
                    "3 tác nhân kích hoạt (Triggers): (1) Modifications (cải tiến theo kế hoạch, sửa lỗi, hot fixes); (2) Upgrades / Migrations môi trường vận hành (đổi nền tảng, kiểm thử chuyển đổi dữ liệu data conversion); (3) Retirement (ngừng dùng hệ thống — kiểm tra lưu trữ dữ liệu archiving và quy trình khôi phục/truy xuất restore & retrieval)."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "en": [
                            "Maintenance testing checks both the success of changes to an operational system and possible regressions in unchanged parts. Impact analysis may be done before a change to decide whether the change is worthwhile.",
                            "Scope depends on: (1) Degree of risk of the change, (2) Size of the existing system, (3) Size of the change.",
                            "Triggers: (1) Modifications (planned enhancements, corrective changes, hot fixes); (2) Upgrades or migrations of the operational environment (platform changes, data conversion tests); (3) Retirement (end of life — testing data archiving and restore/retrieval procedures)."
                        ],
                        "vi": [
                            "Kiểm thử bảo trì đánh giá cả sự thành công của thay đổi trên hệ thống đang chạy lẫn khả năng gây hồi quy ở phần không đổi. Phân tích tác động (Impact analysis) có thể làm trước khi sửa để quyết định xem thay đổi có đáng thực hiện hay không.",
                            "Phạm vi phụ thuộc 3 yếu tố: (1) Mức độ rủi ro của thay đổi, (2) Quy mô hệ thống hiện tại, (3) Quy mô của thay đổi.",
                            "3 nhóm tác nhân kích hoạt: (1) Sửa đổi — Modifications (nâng cấp theo kế hoạch, sửa lỗi, hot fixes); (2) Nâng cấp/Di trú — Upgrades/Migrations (chuyển nền tảng, kiểm thử chuyển đổi dữ liệu); (3) Ngừng hoạt động — Retirement (kiểm thử lưu trữ dữ liệu archiving và quy trình khôi phục/truy xuất lại dữ liệu)."
                        ]
                    }
                ]
            }
        ]
    },
    {
        "chapter": "Chapter 3",
        "order": 3,
        "title_vi": "Chương 3: Kiểm thử Tĩnh",
        "title_en": "Chapter 3: Static Testing (80 minutes)",
        "keywords": [
            {"en": "anomaly", "vi": "điểm bất thường"},
            {"en": "dynamic testing", "vi": "kiểm thử động"},
            {"en": "formal review", "vi": "rá soát chính thức"},
            {"en": "informal review", "vi": "rá soát không chính thức"},
            {"en": "inspection", "vi": "kiểm tra kỹ / thanh tra (inspection)"},
            {"en": "review", "vi": "rá soát / đánh giá tài liệu"},
            {"en": "static analysis", "vi": "phân tích tĩnh (bằng công cụ)"},
            {"en": "static testing", "vi": "kiểm thử tĩnh"},
            {"en": "technical review", "vi": "rá soát kỹ thuật"},
            {"en": "walkthrough", "vi": "điểm duyệt hướng dẫn (walkthrough)"},
        ],
        "learning_objectives_list": [
            {"code": "FL-3.1.1", "k_level": "K1", "en": "Recognize types of work products that can be examined by static testing", "vi": "Nhận biết các loại sản phẩm công việc có thể kiểm tra bằng kiểm thử tĩnh"},
            {"code": "FL-3.1.2", "k_level": "K2", "en": "Explain the value of static testing", "vi": "Giải thích giá trị của kiểm thử tĩnh"},
            {"code": "FL-3.1.3", "k_level": "K2", "en": "Compare and contrast static testing and dynamic testing", "vi": "So sánh đối chiếu kiểm thử tĩnh và kiểm thử động"},
            {"code": "FL-3.2.1", "k_level": "K1", "en": "Identify the benefits of early and frequent stakeholder feedback", "vi": "Nhận diện lợi ích của phản hồi sớm và thường xuyên từ các bên liên quan"},
            {"code": "FL-3.2.2", "k_level": "K2", "en": "Summarize the activities of the review process", "vi": "Tóm tắt các hoạt động trong quy trình review"},
            {"code": "FL-3.2.3", "k_level": "K1", "en": "Recall which responsibilities are assigned to the principal roles when performing reviews", "vi": "Nhớ trách nhiệm của từng vai trò chính khi thực hiện review"},
            {"code": "FL-3.2.4", "k_level": "K2", "en": "Compare and contrast the different review types", "vi": "So sánh đối chiếu các loại hình review khác nhau"},
            {"code": "FL-3.2.5", "k_level": "K1", "en": "Recall the factors that contribute to a successful review", "vi": "Nhớ các yếu tố góp phần tạo nên buổi review thành công"},
        ],
        "sections": [
            {
                "section": "3.1",
                "title": "Cơ bản về Kiểm thử Tĩnh vs. Kiểm thử Động",
                "title_en": "3.1. Static Testing Basics",
                "title_vi": "3.1. Cơ bản về Kiểm thử Tĩnh",
                "learning_objectives": ["FL-3.1.1", "FL-3.1.2", "FL-3.1.3"],
                "key_points": [
                    "3.1.1 Sản phẩm kiểm tra được: Hầu hết mọi work product đọc hiểu được (requirements, code, test plans, test cases, backlog items, test charters, hợp đồng, models) đều review được. Riêng static analysis cần cấu trúc hình thức (code, models, văn bản đúng cú pháp). KHÔNG phù hợp: tài liệu quá khó hiểu với con người hoặc mã thực thi bên thứ 3 bị cấm phân tích vì lý do pháp lý.",
                    "3.1.2 Giá trị: Tìm defect sớm nhất trong SDLC (theo nguyên lý Early Testing), tìm được lỗi mà dynamic testing không tìm được (unreachable code, design pattern sai, lỗi trong tài liệu không chạy được), xây dựng sự hiểu biết chung và cải thiện giao tiếp, giảm tổng chi phí dự án.",
                    "3.1.3 Static vs Dynamic: Bổ trợ lẫn nhau. Static tìm defect TRỰC TIẾP trên cả sản phẩm không chạy được, đo đặc tính tĩnh (maintainability), dễ chạm tới nhánh code hiếm chạy. Dynamic gây ra FAILURE rồi mới suy ra defect, chỉ chạy trên phần mềm thực thi được, đo đặc tính runtime (performance efficiency). Lỗi rẻ/dễ tìm bằng Static: lỗi yêu cầu (mâu thuẫn, thiếu sót, mơ hồ), lỗi thiết kế, biến chưa khai báo/khởi tạo, unreachable code, sai chuẩn coding, sai giao diện hàm (thứ tự/kiểu tham số), lỗ hổng bảo mật như buffer overflow, thiếu phủ test basis."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "heading_en": "3.1.1. Examinable Work Products & 3.1.2. Value of Static Testing",
                        "heading_vi": "3.1.1. Sản phẩm kiểm tra được & 3.1.2. Giá trị Kiểm thử Tĩnh (FL-3.1.1, FL-3.1.2)",
                        "en": [
                            "Any readable work product can be reviewed (requirements specs, source code, test plans/cases, backlog items, test charters, contracts, models). Static analysis requires formal structure (code, models, formal syntax).",
                            "Not appropriate: work products hard for humans to interpret or not legally allowed for tool analysis (e.g., 3rd party executable code).",
                            "Value: Detects defects in the earliest SDLC phases; finds defects dynamic testing cannot (unreachable code, unimplemented design patterns, defects in non-executable work products); builds shared understanding and improves stakeholder communication; lowers overall project cost."
                        ],
                        "vi": [
                            "Mọi sản phẩm đọc hiểu được đều có thể review (tài liệu yêu cầu, source code, test plan/case, backlog item, test charter, hợp đồng, mô hình). Riêng phân tích tĩnh (static analysis) đòi hỏi cấu trúc cú pháp chặt chẽ.",
                            "Không phù hợp cho static testing: sản phẩm con người khó đọc hiểu hoặc không được phép dùng công cụ phân tích vì pháp lý (vd mã thực thi của bên thứ 3).",
                            "Giá trị: Phát hiện lỗi ở pha sớm nhất của SDLC; tìm lỗi mà kiểm thử động không thấy (code chết/unreachable code, sai mẫu thiết kế, lỗi trong tài liệu); tạo nhận thức chung giữa các bên và giảm tổng chi phí dự án."
                        ]
                    },
                    {
                        "type": "bullets",
                        "heading_en": "3.1.3. Static vs. Dynamic Testing & Typical Static Defects",
                        "heading_vi": "3.1.3. So sánh Static vs. Dynamic & Các lỗi dễ tìm bằng Static (FL-3.1.3)",
                        "en": [
                            "Static testing finds defects directly (even on non-executable work products and rarely executed code paths) and measures non-execution metrics (e.g., maintainability); dynamic testing triggers failures on executable products and measures runtime metrics (e.g., performance efficiency).",
                            "Defects easier/cheaper via static testing: requirement defects (inconsistencies, ambiguities, contradictions, omissions, duplications), design defects (poor modularization, inefficient DB structure), coding defects (undefined/undeclared variables, unreachable/duplicated code, high complexity), standard deviations, interface parameter mismatches, security vulnerabilities (buffer overflows), and gaps in test basis coverage."
                        ],
                        "vi": [
                            "Static testing tìm defect trực tiếp (áp dụng cho cả tài liệu không thực thi được và nhánh code ít chạy), đo được chỉ số tĩnh (maintainability); Dynamic testing gây ra failure để suy ra defect trên phần mềm chạy được, đo chỉ số runtime (hiệu năng).",
                            "Lỗi dễ/rẻ tìm hơn bằng static testing: lỗi yêu cầu (thiếu nhất quán, mơ hồ, mâu thuẫn, thiếu sót, trùng lặp), lỗi thiết kế (phân rã kém, CSDL kém hiệu quả), lỗi code (biến chưa khai báo/gán trị, code chết/lặp, độ phức tạp cao), vi phạm chuẩn coding, lệch tham số giao diện, lỗ hổng bảo mật (buffer overflow), và thiếu phủ test basis."
                        ]
                    }
                ]
            },
            {
                "section": "3.2",
                "title": "Phản hồi Sớm, Quy trình Review, Vai trò & 4 Loại Review",
                "title_en": "3.2. Feedback and Review Process",
                "title_vi": "3.2. Phản hồi sớm & Quy trình Review",
                "learning_objectives": ["FL-3.2.1", "FL-3.2.2", "FL-3.2.3", "FL-3.2.4", "FL-3.2.5"],
                "key_points": [
                    "3.2.1 Phản hồi sớm & thường xuyên từ stakeholders: tránh làm sai tầm nhìn, giảm làm lại tốn kém (rework), trễ hạn, đổ lỗi, giúp tập trung vào tính năng giá trị nhất và rủi ro lớn nhất.",
                    "3.2.2 Quy trình Review (ISO/IEC 20246) gồm 5 hoạt động: (1) Planning -> (2) Review initiation -> (3) Individual review -> (4) Communication and analysis -> (5) Fixing and reporting.",
                    "3.2.3 Sáu vai trò chính: Manager (quyết định review cái gì & cấp nguồn lực/thời gian), Author (tạo & sửa work product), Moderator/Facilitator (điều phối họp, giữ thời gian & môi trường an toàn cởi mở), Scribe/Recorder (ghi chép anomalies & quyết định), Reviewer (đọc tìm anomalies), Review leader (chịu trách nhiệm tổng thể tổ chức: ai tham gia, khi nào, ở đâu).",
                    "3.2.4 Bốn loại Review: Informal review (không quy trình/biên bản cứng, tìm lỗi nhanh); Walkthrough (Author dẫn dắt — đào tạo, đồng thuận, ý tưởng, tìm lỗi; không bắt buộc individual review trước); Technical review (chuyên gia kỹ thuật thực hiện, Moderator dẫn dắt — đạt đồng thuận & quyết định kỹ thuật); Inspection (trang trọng nhất theo đủ 5 bước, mục tiêu tìm tối đa anomalies & thu thập metrics cải tiến quy trình; Author KHÔNG được làm review leader hay scribe).",
                    "3.2.5 Yếu tố thành công: mục tiêu & exit criteria rõ (không dùng review để đánh giá cá nhân người tham gia!), chọn đúng loại review, chia tài liệu thành phần nhỏ (small chunks), đủ thời gian chuẩn bị, ban lãnh đạo ủng hộ, văn hóa học hỏi, đào tạo vai trò, điều phối tốt."
                ],
                "blocks": [
                    {
                        "type": "bullets",
                        "heading_en": "3.2.1. Early Feedback & 3.2.2. Review Process Activities (ISO/IEC 20246)",
                        "heading_vi": "3.2.1. Phản hồi sớm & 3.2.2. 5 Hoạt động Quy trình Review (FL-3.2.1, FL-3.2.2)",
                        "en": [
                            "Early/frequent stakeholder feedback prevents misunderstandings, costly rework, missed deadlines, blame games, and keeps focus on highest-value features and risks.",
                            "1. Planning: Define scope (purpose, work product, quality characteristics, focus areas), exit criteria, standards, effort, and timeframes.",
                            "2. Review initiation: Ensure everyone has access to the work product, understands their roles/responsibilities, and receives all materials.",
                            "3. Individual review: Each reviewer evaluates the work product using review techniques (e.g., checklist-based, scenario-based) and logs anomalies, recommendations, and questions.",
                            "4. Communication and analysis: Analyze/discuss logged anomalies (usually in a review meeting), decide status, ownership, required actions, and product quality level.",
                            "5. Fixing and reporting: Create defect reports for confirmed defects, track corrective actions until exit criteria are met, accept work product, and report results."
                        ],
                        "vi": [
                            "Phản hồi sớm và thường xuyên giúp ngăn hiểu nhầm yêu cầu, tránh sửa lại tốn kém, trễ tiến độ, đổ lỗi, và giúp nhóm tập trung vào tính năng giá trị nhất.",
                            "1. Planning (Lập kế hoạch): Xác định phạm vi, mục đích, tài liệu cần review, tiêu chí chất lượng, exit criteria, tiêu chuẩn, nỗ lực và thời gian.",
                            "2. Review initiation (Khởi động): Đảm bảo mọi người tiếp cận được tài liệu, hiểu rõ vai trò trách nhiệm và nhận đủ công cụ/tài liệu hỗ trợ.",
                            "3. Individual review (Rà soát cá nhân): Từng reviewer tự đánh giá độc lập theo kỹ thuật (checklist, scenario...) và ghi nhận anomalies, đề xuất, câu hỏi.",
                            "4. Communication & analysis (Trao đổi & Phân tích): Họp phân tích các anomalies đã ghi, xác định cái nào là defect thật, người chịu trách nhiệm sửa và đánh giá chất lượng tài liệu.",
                            "5. Fixing & reporting (Sửa lỗi & Báo cáo): Tạo defect report cho các lỗi xác nhận, tác giả sửa đến khi đạt exit criteria, nghiệm thu tài liệu và báo cáo kết quả."
                        ]
                    },
                    {
                        "type": "bullets",
                        "heading_en": "3.2.3. Principal Roles & 3.2.4. Review Types & 3.2.5. Success Factors",
                        "heading_vi": "3.2.3. Vai trò, 3.2.4. Bốn Loại Review & 3.2.5. Yếu tố Thành công (FL-3.2.3 – FL-3.2.5)",
                        "en": [
                            "Roles: Manager (decides what to review, provides resources/time); Author (creates & fixes work product); Moderator/Facilitator (runs meeting, time management, safe environment); Scribe/Recorder (records anomalies & decisions); Reviewer (performs review); Review leader (overall responsibility: who, when, where).",
                            "Review types: (1) Informal review (no defined process/formal output, finds anomalies); (2) Walkthrough (led by author: educate, consensus, ideas, detect anomalies; individual review optional); (3) Technical review (technically qualified reviewers, led by moderator: technical consensus & decisions); (4) Inspection (most formal, follows full process, collects metrics to improve SDLC; author CANNOT act as review leader or scribe).",
                            "Success factors: clear objectives & measurable exit criteria (never evaluate participants), suitable review type, small chunks, stakeholder feedback, adequate preparation time, management support, learning culture, participant training, good facilitation."
                        ],
                        "vi": [
                            "Vai trò: Manager (chọn tài liệu review & cấp nguồn lực/thời gian); Author (tạo & sửa work product); Moderator/Facilitator (điều phối họp, quản lý thời gian, giữ không khí an toàn); Scribe/Recorder (ghi chép anomalies & quyết định); Reviewer (người kiểm tra); Review leader (chịu trách nhiệm chung ai tham gia, khi nào, ở đâu).",
                            "4 loại Review: (1) Informal review (không quy trình cứng, tìm lỗi nhanh); (2) Walkthrough (do Author dẫn dắt — chia sẻ kiến thức, đạt đồng thuận, nảy ý tưởng, tìm lỗi; không bắt buộc đọc trước); (3) Technical review (chuyên gia kỹ thuật tham gia, Moderator điều phối — thống nhất quyết định kỹ thuật); (4) Inspection (trang trọng nhất theo đủ quy trình, thu thập metrics cải tiến SDLC; Author KHÔNG được làm review leader hoặc scribe).",
                            "Yếu tố thành công: mục tiêu & exit criteria rõ ràng (tuyệt đối không dùng review để đánh giá năng lực người tham gia), chọn đúng loại review, chia nhỏ tài liệu (small chunks), đủ thời gian chuẩn bị, lãnh đạo ủng hộ, văn hóa cải tiến, đào tạo vai trò và điều phối họp tốt."
                        ]
                    }
                ]
            }
        ]
    }
]

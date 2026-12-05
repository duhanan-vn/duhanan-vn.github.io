/* Du Hàn An — Học tiếng Hàn: lộ trình TOPIK, tài liệu chính thức miễn phí, câu hỏi luyện tập (v3 · 2026-12-06: khóa học từng bước Hangul + TOPIK 1, đăng ký học viên)
   Câu hỏi do Du Hàn An biên soạn, KHÔNG phải đề thi TOPIK chính thức.
   Mỗi câu: [đề, [4 lựa chọn], vị trí đáp án đúng, giải thích tiếng Việt, giải thích tiếng Hàn] */
(() => {
"use strict";
const SETS = [
{ id: "v1", vi: "Từ vựng sơ cấp", ko: "초급 어휘", lv: "TOPIK 1", askVi: "Từ này nghĩa là gì?", askKo: "이 단어의 뜻은?", q: [
 ["학교", ["trường học", "bệnh viện", "nhà hàng", "cửa hàng"], 0, "학교 = trường học. 병원 = bệnh viện, 식당 = nhà hàng, 가게 = cửa hàng.", "학교 = trường học(학교). 병원은 bệnh viện, 식당은 nhà hàng."],
 ["물", ["sữa", "nước", "cơm", "trà"], 1, "물 = nước. 우유 = sữa, 밥 = cơm, 차 = trà.", "물 = nước. 우유는 sữa, 밥은 cơm, 차는 trà."],
 ["친구", ["gia đình", "giáo viên", "bạn bè", "hàng xóm"], 2, "친구 = bạn bè. 가족 = gia đình, 선생님 = giáo viên.", "친구 = bạn bè. 가족은 gia đình, 선생님은 giáo viên."],
 ["오늘", ["hôm qua", "ngày mai", "bây giờ", "hôm nay"], 3, "오늘 = hôm nay. 어제 = hôm qua, 내일 = ngày mai, 지금 = bây giờ.", "오늘 = hôm nay. 어제는 hôm qua, 내일은 ngày mai, 지금은 bây giờ."],
 ["먹다", ["ăn", "uống", "ngủ", "đi"], 0, "먹다 = ăn. 마시다 = uống, 자다 = ngủ, 가다 = đi.", "먹다 = ăn. 마시다는 uống, 자다는 ngủ, 가다는 đi."],
 ["크다", ["nhỏ", "to, lớn", "dài", "nặng"], 1, "크다 = to, lớn. 작다 = nhỏ, 길다 = dài, 무겁다 = nặng.", "크다 = to, lớn. 작다는 nhỏ, 길다는 dài, 무겁다는 nặng."],
 ["비싸다", ["rẻ", "ngon", "đắt", "đẹp"], 2, "비싸다 = đắt. 싸다 = rẻ, 맛있다 = ngon, 예쁘다 = đẹp.", "비싸다 = đắt. 싸다는 rẻ, 맛있다는 ngon, 예쁘다는 đẹp."],
 ["도서관", ["ngân hàng", "bưu điện", "hiệu sách", "thư viện"], 3, "도서관 = thư viện. 은행 = ngân hàng, 우체국 = bưu điện, 서점 = hiệu sách.", "도서관 = thư viện. 은행은 ngân hàng, 우체국은 bưu điện, 서점은 hiệu sách."],
 ["어머니", ["mẹ", "bố", "chị gái", "bà"], 0, "어머니 = mẹ. 아버지 = bố, 언니/누나 = chị gái, 할머니 = bà.", "어머니 = mẹ. 아버지는 bố, 언니·누나는 chị gái, 할머니는 bà."],
 ["공부하다", ["làm việc", "học", "nghỉ ngơi", "tập thể dục"], 1, "공부하다 = học. 일하다 = làm việc, 쉬다 = nghỉ ngơi, 운동하다 = tập thể dục.", "공부하다 = học. 일하다는 làm việc, 쉬다는 nghỉ ngơi, 운동하다는 tập thể dục."],
 ["월요일", ["thứ Ba", "Chủ nhật", "thứ Hai", "thứ Bảy"], 2, "월요일 = thứ Hai. 화요일 = thứ Ba, 토요일 = thứ Bảy, 일요일 = Chủ nhật.", "월요일 = thứ Hai. 화요일은 thứ Ba, 토요일은 thứ Bảy, 일요일은 Chủ nhật."],
 ["춥다", ["nóng", "mát", "ấm", "lạnh"], 3, "춥다 = lạnh. 덥다 = nóng, 시원하다 = mát, 따뜻하다 = ấm.", "춥다 = lạnh. 덥다는 nóng, 시원하다는 mát, 따뜻하다는 ấm."]
]},
{ id: "g2", vi: "Ngữ pháp sơ cấp", ko: "초급 문법", lv: "TOPIK 1–2", askVi: "Chọn đáp án đúng để điền vào chỗ trống.", askKo: "빈칸에 알맞은 것을 고르세요.", q: [
 ["저는 학생___.", ["입니다", "있습니다", "합니다", "갑니다"], 0, "Danh từ + 입니다 = “là …”. 저는 학생입니다 = Tôi là học sinh.", "명사 + 입니다. ‘저는 학생입니다.’"],
 ["저는 밥___ 먹어요.", ["이", "을", "를", "에"], 1, "Tân ngữ có patchim – phụ âm cuối (밥) dùng 을; không có patchim dùng 를.", "받침이 있는 목적어 뒤에는 ‘을’, 받침이 없으면 ‘를’."],
 ["도서관___ 공부해요.", ["에", "를", "에서", "이"], 2, "Nơi diễn ra hành động dùng 에서. 에 dùng cho nơi đến hoặc nơi tồn tại (가요, 있어요).", "행동이 일어나는 장소에는 ‘에서’. ‘에’는 도착점·존재 장소."],
 ["어제 친구를 ___.", ["만나요", "만날 거예요", "만나고 있어요", "만났어요"], 3, "어제 (hôm qua) → thì quá khứ -았/었어요: 만났어요.", "‘어제’이므로 과거 ‘-았/었어요’ → 만났어요."],
 ["내일 영화를 ___.", ["볼 거예요", "봤어요", "보고 있었어요", "봤습니다"], 0, "내일 (ngày mai) → thì tương lai -(으)ㄹ 거예요: 볼 거예요.", "‘내일’이므로 미래 ‘-(으)ㄹ 거예요’ → 볼 거예요."],
 ["저는 사과___ 바나나를 좋아해요.", ["과", "와", "을", "에서"], 1, "“Và” giữa hai danh từ: không patchim (사과) dùng 와, có patchim dùng 과.", "명사를 이을 때 받침이 없으면 ‘와’, 있으면 ‘과’."],
 ["사과 세 ___ 주세요.", ["명", "권", "개", "마리"], 2, "개 đếm đồ vật. 명 đếm người, 권 đếm sách, 마리 đếm con vật.", "물건은 ‘개’. 사람은 ‘명’, 책은 ‘권’, 동물은 ‘마리’."],
 ["책 두 ___ 샀어요.", ["명", "마리", "잔", "권"], 3, "권 đếm sách, vở. 잔 đếm ly/cốc.", "책은 ‘권’으로 셉니다. ‘잔’은 컵에 담긴 음료."],
 ["지금 몇 ___예요?", ["시", "살", "번", "층"], 0, "지금 몇 시예요? = Bây giờ là mấy giờ?", "‘지금 몇 시예요?’ 시간을 묻는 표현."],
 ["한국어를 ___ 싶어요.", ["배워서", "배우고", "배우면", "배우지"], 1, "Động từ + 고 싶어요 = “muốn …”. 배우고 싶어요 = muốn học.", "동사 + ‘-고 싶어요’ = 희망 표현."],
 ["여기에 ___ 마세요.", ["앉고", "앉아", "앉지", "앉게"], 2, "Động từ + 지 마세요 = “xin đừng …”. 앉지 마세요 = xin đừng ngồi.", "동사 + ‘-지 마세요’ = 금지 표현."],
 ["비가 ___ 우산을 가져가세요.", ["와서", "오지만", "오고", "오니까"], 3, "Khi vế sau là câu mệnh lệnh/đề nghị, lý do dùng -(으)니까, không dùng -아/어서.", "뒤에 명령·권유가 오면 이유는 ‘-(으)니까’. ‘-아/어서’는 쓸 수 없습니다."]
]},
{ id: "m3", vi: "Trung cấp – du học", ko: "중급 · 유학 표현", lv: "TOPIK 3–4", askVi: "Chọn đáp án đúng.", askKo: "알맞은 것을 고르세요.", q: [
 ["‘등록금’ nghĩa là gì?", ["học phí", "học bổng", "ký túc xá", "bảng điểm"], 0, "등록금 = học phí. 장학금 = học bổng, 기숙사 = ký túc xá, 성적표 = bảng điểm.", "등록금 = học phí. 장학금은 học bổng, 기숙사는 ký túc xá, 성적표는 bảng điểm."],
 ["‘장학금’ nghĩa là gì?", ["tiền lương", "học bổng", "tiền thuê nhà", "học phí"], 1, "장학금 = học bổng. 월급 = tiền lương, 월세 = tiền thuê nhà.", "장학금 = học bổng. 월급은 tiền lương, 월세는 tiền thuê nhà."],
 ["‘대학교에 지원하다’ nghĩa là gì?", ["tốt nghiệp đại học", "nghỉ học đại học", "nộp hồ sơ vào đại học", "chuyển trường đại học"], 2, "지원하다 (trong tuyển sinh) = nộp hồ sơ, đăng ký xét tuyển. 졸업하다 = tốt nghiệp, 편입하다 = chuyển tiếp.", "입시에서 ‘지원하다’ = nộp hồ sơ. 졸업하다는 tốt nghiệp, 편입하다는 chuyển tiếp."],
 ["‘졸업’ nghĩa là gì?", ["nhập học", "bảo lưu", "chuyển trường", "tốt nghiệp"], 3, "졸업 = tốt nghiệp. 입학 = nhập học, 휴학 = bảo lưu.", "졸업 = tốt nghiệp. 입학은 nhập học, 휴학은 bảo lưu."],
 ["‘제출 서류’ nghĩa là gì?", ["hồ sơ cần nộp", "kết quả thi", "thư mời", "giấy phép lao động"], 0, "제출 = nộp, 서류 = giấy tờ, hồ sơ → hồ sơ cần nộp.", "제출(nộp) + 서류(hồ sơ) = hồ sơ cần nộp."],
 ["한국에 ___ 지 1년이 됐어요.", ["오는", "온", "올", "왔던"], 1, "Động từ + (으)ㄴ 지 + thời gian = “đã … được (bao lâu)”. 온 지 1년 = đến được 1 năm.", "동사 + ‘-(으)ㄴ 지’ + 시간 = 경과 시간. ‘온 지 1년’."],
 ["열심히 공부했___ 시험에 떨어졌어요.", ["으니까", "기 때문에", "는데도", "어서"], 2, "-는데도 = “mặc dù … vẫn …” (kết quả trái với mong đợi).", "‘-는데도’ = 기대와 다른 결과를 나타냅니다."],
 ["___ 와 주셔서 감사합니다.", ["바쁘시니까", "바쁘셔서", "바쁘시면", "바쁘신데도"], 3, "바쁘신데도 = “dù bận”. Cảm ơn vì đã đến dù bận.", "‘바쁘신데도’ = 바쁜 상황임에도. 감사 인사에 자주 씁니다."],
 ["내일 비가 ___ 것 같아요.", ["올", "온", "왔던", "오던"], 0, "Phỏng đoán về tương lai: -(으)ㄹ 것 같아요. 올 것 같아요 = có vẻ sẽ mưa.", "미래 추측은 ‘-(으)ㄹ 것 같아요’ → 올 것 같아요."],
 ["이 책은 읽___ 재미있어요.", ["자마자", "을수록", "는 대신에", "기 위해서"], 1, "-(으)ㄹ수록 = “càng … càng …”. 읽을수록 재미있어요 = càng đọc càng hay.", "‘-(으)ㄹ수록’ = 정도가 더해짐. ‘읽을수록 재미있어요.’"],
 ["수업이 끝나___ 집에 갔어요.", ["을수록", "기 위해서", "자마자", "는 대신에"], 2, "-자마자 = “ngay sau khi …”. 끝나자마자 = ngay khi tan học.", "‘-자마자’ = 어떤 일이 끝난 바로 뒤."],
 ["한국 문화를 이해하___ 한국어를 배워요.", ["자마자", "는데도", "을수록", "기 위해서"], 3, "-기 위해서 = “để …” (mục đích). Học tiếng Hàn để hiểu văn hóa Hàn.", "‘-기 위해서’ = 목적. 문화를 이해하려는 목적."]
]}
];

const TX = {
vi: { nav: "Học tiếng Hàn", h: "Học tiếng Hàn – lộ trình TOPIK", sub: "TOPIK càng cao thì càng nhiều trường nhận và học phí càng giảm. Bắt đầu với khóa học từng bước, sau đó xem lộ trình, tài liệu chính thức miễn phí và câu hỏi luyện tập.",
  rH: "🧭 Lộ trình 4 chặng",
  r: [["Bắt đầu", "Học bảng chữ Hangul và hội thoại cơ bản. Dùng khóa tự học “Sejong Korean Introduction” và “Korean 1” của Học viện Sejong trực tuyến."],
      ["TOPIK 1–2 (TOPIK I)", "Thi Nghe 30 câu + Đọc 40 câu, tổng 200 điểm. Cấp 1 từ 80 điểm, cấp 2 từ 140 điểm. Vốn từ khoảng 800 từ (cấp 1) đến 1.500–2.000 từ (cấp 2). Một số trường đã nhận hồ sơ từ TOPIK 2."],
      ["TOPIK 3–4 (TOPIK II)", "Thi Nghe 50 câu + Viết 4 câu + Đọc 50 câu, tổng 300 điểm. Cấp 3 từ 120 điểm, cấp 4 từ 150 điểm. Phần lớn trường đại học yêu cầu TOPIK 3 để nhập học và nhiều trường yêu cầu TOPIK 4 trước khi tốt nghiệp."],
      ["TOPIK 5–6", "Cùng đề TOPIK II: cấp 5 từ 190 điểm, cấp 6 từ 230 điểm. Mức học bổng cao nhất thường dành cho TOPIK 5–6."]],
  rLink1: "Xem trường phù hợp với TOPIK của bạn", rLink2: "Xem học bổng theo TOPIK",
  sH: "📚 Tài liệu chính thức, miễn phí",
  s: [["Học viện Sejong trực tuyến", "Khóa tự học Korean 1–6 của Quỹ Học viện Sejong (cần đăng ký tài khoản)."],
      ["Trang TOPIK chính thức", "Lịch thi, đăng ký thi và đề thi các kỳ đã công bố."],
      ["Từ điển Hàn–Việt của Viện Ngôn ngữ Quốc gia Hàn Quốc", "Tra từ, ví dụ và phát âm bằng tiếng Việt."]],
  qH: "✏️ Luyện tập nhanh", qSub: "Chọn bộ câu hỏi. Mỗi bộ 12 câu, có giải thích sau mỗi câu.",
  qNote: "Câu hỏi luyện tập do Du Hàn An biên soạn, không phải đề thi TOPIK chính thức.",
  n: "Câu", ok: "✓ Đúng", no: "✗ Chưa đúng. Đáp án:", next: "Câu tiếp theo", fin: "Xem kết quả", res: "Kết quả", again: "Làm lại", other: "Chọn bộ khác",
  m0: "Hãy ôn lại rồi thử lần nữa nhé.", m1: "Khá tốt! Ôn lại các câu sai rồi làm lại.", m2: "Rất tốt! Hãy thử bộ tiếp theo.", apply: "Đăng ký tư vấn du học" },
ko: { nav: "한국어 공부", h: "한국어 공부 — TOPIK 로드맵", sub: "TOPIK 급수가 높을수록 지원 가능한 학교가 늘고 등록금 감면도 커집니다. 단계별 학습 과정으로 시작하고, 로드맵·무료 공식 자료·연습 문제도 함께 활용하세요.",
  rH: "🧭 4단계 로드맵",
  r: [["시작", "한글과 기초 회화부터. 온라인 세종학당의 자가 학습 과정 ‘Sejong Korean Introduction’과 ‘Korean 1’을 활용합니다."],
      ["TOPIK 1~2급 (TOPIK I)", "듣기 30문항 + 읽기 40문항, 200점 만점. 1급 80점 이상, 2급 140점 이상. 어휘는 약 800개(1급)에서 1,500~2,000개(2급). 일부 학교는 TOPIK 2급부터 지원할 수 있습니다."],
      ["TOPIK 3~4급 (TOPIK II)", "듣기 50문항 + 쓰기 4문항 + 읽기 50문항, 300점 만점. 3급 120점 이상, 4급 150점 이상. 대부분의 대학이 입학에 3급을, 많은 대학이 졸업 전 4급을 요구합니다."],
      ["TOPIK 5~6급", "같은 TOPIK II 시험에서 5급 190점 이상, 6급 230점 이상. 가장 높은 장학 혜택은 보통 5~6급에 주어집니다."]],
  rLink1: "내 TOPIK으로 지원 가능한 학교 보기", rLink2: "TOPIK별 장학금 보기",
  sH: "📚 무료 공식 자료",
  s: [["온라인 세종학당", "세종학당재단의 자가 학습 과정 한국어 1~6 (회원 가입 필요)."],
      ["TOPIK 공식 사이트", "시험 일정, 접수, 공개된 기출문제."],
      ["국립국어원 한국어-베트남어 학습사전", "베트남어 뜻풀이와 예문, 발음."]],
  qH: "✏️ 빠른 연습", qSub: "문제 세트를 고르세요. 세트당 12문항이며 문항마다 해설이 나옵니다.",
  qNote: "Du Hàn An이 만든 연습 문제이며 TOPIK 공식 기출문제가 아닙니다.",
  n: "문항", ok: "✓ 정답", no: "✗ 오답. 정답:", next: "다음 문제", fin: "결과 보기", res: "결과", again: "다시 풀기", other: "다른 세트 고르기",
  m0: "복습한 뒤 다시 도전해 보세요.", m1: "좋아요! 틀린 문제를 복습하고 다시 풀어 보세요.", m2: "아주 좋아요! 다음 세트에 도전해 보세요.", apply: "유학 상담 신청" }
};
const LINKS = ["https://www.iksi.or.kr/lms/main/main.do", "https://www.topik.go.kr/", "https://krdict.korean.go.kr/vie/mainAction"];

const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const lg = () => document.documentElement.lang === "ko" ? "ko" : "vi";
const x = k => TX[lg()][k];
let cur = null, idx = 0, score = 0, picked = -1;

/* ---------- Khóa học từng bước (v2 · 2026-12-06): chặng Hangul 6 bài + chặng TOPIK 1 8 bài; lưu tiến độ – điểm – chuỗi ngày học trên máy (localStorage "dhaHoc").
   Chặng TOPIK 1 cần đăng ký học viên (họ tên + số Zalo, lưu bảng "leads" với term = "hoc" qua window.DHA của leads.js; không có đăng nhập).
   Mỗi câu: [loại, đề, đáp án đúng, [3 đáp án sai], giải thích Việt?, giải thích Hàn?] – đáp án được xáo trộn khi làm bài.
   Loại: r = đọc chữ, w = chọn chữ theo âm, m = nghĩa của từ, v = chọn tiếng Hàn theo nghĩa, g = điền vào chỗ trống, t = câu hỏi kiến thức (đề dạng [Việt, Hàn]). Dấu ’ = âm bật hơi. */
const PASS = 6, SKEY = "dhaHoc";
const UNITS_H = [
{ id: "h1", vi: "Nguyên âm cơ bản", ko: "기본 모음",
  tip: [["Mỗi âm tiết tiếng Hàn được viết thành một khối. Khi âm tiết bắt đầu bằng nguyên âm, phải viết thêm ㅇ (không đọc) ở phía trước: ㅏ → 아.", "한국어는 한 음절을 한 덩어리로 씁니다. 모음으로 시작하는 음절은 앞에 소리 없는 ㅇ을 붙입니다: ㅏ → 아."],
        ["Nguyên âm đứng (ㅏ ㅓ ㅣ) viết bên phải ㅇ, nguyên âm nằm (ㅗ ㅜ ㅡ) viết bên dưới.", "세로 모음(ㅏ ㅓ ㅣ)은 ㅇ의 오른쪽에, 가로 모음(ㅗ ㅜ ㅡ)은 아래에 씁니다."],
        ["ㅓ mở miệng rộng hơn ㅗ: 어 nằm giữa “o” và “ơ”, còn 오 gần với “ô”.", "ㅓ는 ㅗ보다 입을 더 벌립니다. 베트남어로 어는 o와 ơ의 중간, 오는 ô에 가깝습니다."]],
  cards: [["아", "a"], ["어", "o / ơ"], ["오", "ô"], ["우", "u"], ["으", "ư"], ["이", "i"]],
  words: [["아이", "em bé, trẻ em"], ["오이", "dưa chuột"], ["이", "răng; số hai"], ["오", "số năm"]],
  q: [
   ["r", "아", "a", ["ô", "u", "i"]],
   ["r", "오", "ô", ["o / ơ", "u", "ư"]],
   ["r", "우", "u", ["ư", "ô", "i"]],
   ["r", "으", "ư", ["u", "i", "a"]],
   ["w", "i", "이", ["아", "으", "어"]],
   ["w", "o / ơ", "어", ["오", "우", "아"]],
   ["m", "아이", "em bé, trẻ em", ["dưa chuột", "sữa", "răng"]],
   ["m", "오이", "dưa chuột", ["em bé, trẻ em", "số năm", "cái cây"]]
  ]},
{ id: "h2", vi: "Nguyên âm có “y” và ㅐ ㅔ", ko: "ㅑ ㅕ ㅛ ㅠ와 ㅐ ㅔ",
  tip: [["Thêm một nét vào ㅏ ㅓ ㅗ ㅜ thì có thêm âm “y” ở phía trước: ㅏ (a) → ㅑ (ya).", "ㅏ ㅓ ㅗ ㅜ에 획을 하나 더하면 앞에 y 소리가 붙습니다: ㅏ(a) → ㅑ(ya)."],
        ["ㅐ và ㅔ ngày nay người Hàn đọc gần như giống nhau (khoảng “e” – “ê”). Cần nhớ cách viết theo từng từ.", "ㅐ와 ㅔ는 요즘 거의 같은 소리로 읽습니다(베트남어 e~ê 사이). 단어별로 표기를 외워야 합니다."]],
  cards: [["야", "ya"], ["여", "yo / yơ"], ["요", "yô"], ["유", "yu"], ["애", "e"], ["에", "ê"]],
  words: [["우유", "sữa"], ["여우", "con cáo"], ["이유", "lý do"]],
  q: [
   ["r", "야", "ya", ["yô", "yu", "a"]],
   ["r", "요", "yô", ["yo / yơ", "yu", "ô"]],
   ["r", "유", "yu", ["yô", "u", "ya"]],
   ["w", "yo / yơ", "여", ["요", "야", "어"]],
   ["r", "애", "e", ["a", "i", "ya"]],
   ["t", ["Thêm một nét vào ㅏ để thành ㅑ thì cách đọc thay đổi thế nào?", "ㅏ에 획을 하나 더해 ㅑ가 되면 소리가 어떻게 바뀌나요?"], ["Có thêm âm “y” ở trước (a → ya)", "앞에 y 소리가 붙는다 (a → ya)"],
     [["Đọc kéo dài hơn", "길게 읽는다"], ["Đọc căng hơn", "세게 읽는다"], ["Không thay đổi", "바뀌지 않는다"]],
     "ㅏ (a) → ㅑ (ya), ㅓ → ㅕ, ㅗ → ㅛ, ㅜ → ㅠ: thêm một nét là thêm âm “y”.", "ㅏ(a) → ㅑ(ya), ㅓ → ㅕ, ㅗ → ㅛ, ㅜ → ㅠ: 획을 더하면 y 소리가 붙습니다."],
   ["m", "우유", "sữa", ["nước", "con cáo", "lý do"]],
   ["m", "여우", "con cáo", ["sữa", "em bé, trẻ em", "dưa chuột"]]
  ]},
{ id: "h3", vi: "Phụ âm cơ bản (1)", ko: "기본 자음 (1)",
  tip: [["Phụ âm luôn đi cùng nguyên âm: ㄴ + ㅏ = 나 (na), ㅁ + ㅗ = 모 (mô).", "자음은 항상 모음과 함께 씁니다: ㄴ + ㅏ = 나, ㅁ + ㅗ = 모."],
        ["ㄱ ㄷ ㅂ đọc nhẹ, không bật hơi: ở đầu từ nghe gần k, t, p; ở giữa từ nghe gần g, đ, b.", "ㄱ ㄷ ㅂ은 숨을 세게 내지 않습니다. 단어 첫머리에서는 k, t, p에, 단어 중간에서는 g, đ, b에 가깝게 들립니다."],
        ["ㄹ ở đầu âm tiết gần “r” (lưỡi chạm nhẹ), ở cuối âm tiết gần “l”.", "ㄹ은 음절 첫소리에서는 r에, 받침에서는 l에 가깝습니다."]],
  cards: [["가", "ka / ga"], ["나", "na"], ["다", "ta / đa"], ["라", "ra / la"], ["마", "ma"], ["바", "pa / ba"], ["사", "sa"]],
  words: [["나무", "cái cây"], ["바다", "biển"], ["어머니", "mẹ"], ["머리", "đầu; tóc"], ["나라", "đất nước"], ["고기", "thịt"]],
  q: [
   ["r", "나", "na", ["ma", "ra / la", "sa"]],
   ["r", "마", "ma", ["na", "pa / ba", "sa"]],
   ["w", "sa", "사", ["바", "다", "가"]],
   ["w", "ra / la", "라", ["나", "다", "마"]],
   ["r", "모", "mô", ["mo / mơ", "mu", "nô"], "ㅁ (m) + ㅗ (ô) = 모 (mô). 머 = mo / mơ, 무 = mu, 노 = nô.", "ㅁ(m) + ㅗ(ô) = 모(mô). 머는 mo / mơ, 무는 mu, 노는 nô."],
   ["m", "나무", "cái cây", ["biển", "đầu; tóc", "thịt"]],
   ["m", "바다", "biển", ["đất nước", "cái cây", "thịt"]],
   ["m", "어머니", "mẹ", ["bố", "chị gái", "bà"]]
  ]},
{ id: "h4", vi: "Phụ âm cơ bản (2) và âm bật hơi", ko: "기본 자음 (2)와 거센소리",
  tip: [["ㅈ đọc gần “ch” nhẹ (ở giữa từ gần “j”). ㅎ đọc là “h”.", "ㅈ은 약한 ch에 가깝고(단어 중간에서는 j), ㅎ은 h입니다."],
        ["ㅊ ㅋ ㅌ ㅍ là âm bật hơi: đọc như ㅈ ㄱ ㄷ ㅂ nhưng đẩy hơi ra thật mạnh. Trong bài, dấu ’ cho biết âm bật hơi: ch’a, k’a, t’a, p’a.", "ㅊ ㅋ ㅌ ㅍ은 거센소리입니다. ㅈ ㄱ ㄷ ㅂ처럼 발음하되 숨을 세게 내보냅니다. 여기서는 ’ 표시로 거센소리를 나타냅니다: ch’a, k’a, t’a, p’a."],
        ["ㅌ gần giống “th” của tiếng Việt. ㅍ là “p” bật hơi, không phải “ph” (f).", "ㅌ은 베트남어 th와 비슷합니다. ㅍ은 숨을 세게 내는 p이며, 베트남어 ph(f)가 아닙니다."]],
  cards: [["자", "cha / ja"], ["하", "ha"], ["차", "ch’a"], ["카", "k’a"], ["타", "t’a"], ["파", "p’a"]],
  words: [["커피", "cà phê"], ["포도", "nho"], ["치마", "váy"], ["하나", "một"], ["차", "trà; xe"], ["코", "mũi"]],
  q: [
   ["r", "하", "ha", ["k’a", "sa", "a"]],
   ["r", "타", "t’a", ["ta / đa", "k’a", "p’a"]],
   ["w", "k’a", "카", ["가", "타", "하"]],
   ["w", "p’a", "파", ["바", "타", "차"]],
   ["t", ["ㅋ khác ㄱ ở điểm nào?", "ㅋ은 ㄱ과 무엇이 다른가요?"], ["ㅋ bật hơi mạnh hơn", "ㅋ은 숨을 세게 내보낸다"],
     [["ㅋ đọc kéo dài hơn", "ㅋ은 길게 읽는다"], ["ㅋ là nguyên âm", "ㅋ은 모음이다"], ["Hai chữ đọc giống hệt nhau", "두 글자는 소리가 같다"]],
     "ㅋ ㅌ ㅍ ㅊ là âm bật hơi của ㄱ ㄷ ㅂ ㅈ.", "ㅋ ㅌ ㅍ ㅊ은 ㄱ ㄷ ㅂ ㅈ의 거센소리입니다."],
   ["m", "커피", "cà phê", ["trà", "sữa", "nước"]],
   ["m", "포도", "nho", ["cà chua", "dưa chuột", "táo"]],
   ["m", "치마", "váy", ["áo", "mũ", "giày"]]
  ]},
{ id: "h5", vi: "Phụ âm căng và nguyên âm ghép", ko: "된소리와 이중 모음",
  tip: [["Phụ âm căng ㄲ ㄸ ㅃ ㅆ ㅉ: đọc căng cổ họng, không bật hơi. ㄲ ㄸ ㅃ gần với c/k, t, p của tiếng Việt.", "된소리 ㄲ ㄸ ㅃ ㅆ ㅉ: 목에 힘을 주고 숨은 내보내지 않습니다. ㄲ ㄸ ㅃ은 베트남어의 c/k, t, p와 가깝습니다."],
        ["Nguyên âm ghép là hai nguyên âm đọc liền nhau: ㅗ + ㅏ = ㅘ (oa), ㅜ + ㅓ = ㅝ (uơ), ㅜ + ㅣ = ㅟ (uy), ㅡ + ㅣ = ㅢ (ưi).", "이중 모음은 두 모음을 이어서 읽습니다: ㅗ + ㅏ = ㅘ(oa), ㅜ + ㅓ = ㅝ(uơ), ㅜ + ㅣ = ㅟ(uy), ㅡ + ㅣ = ㅢ(ưi)."],
        ["ㅚ, ㅙ, ㅞ ngày nay đọc gần giống nhau: “uê”.", "ㅚ, ㅙ, ㅞ는 요즘 거의 같은 소리(uê)로 읽습니다."]],
  cards: [["까", "kka"], ["따", "tta"], ["빠", "ppa"], ["싸", "ssa"], ["짜", "jja"], ["와", "oa"], ["워", "uơ"], ["외", "uê"], ["위", "uy"], ["의", "ưi"]],
  words: [["사과", "táo"], ["의사", "bác sĩ"], ["아빠", "bố (cách gọi thân mật)"], ["회사", "công ty"], ["귀", "tai"], ["토끼", "con thỏ"]],
  q: [
   ["r", "와", "oa", ["uơ", "uy", "ô"]],
   ["r", "위", "uy", ["uê", "ưi", "u"]],
   ["w", "uơ", "워", ["와", "외", "우"]],
   ["w", "ưi", "의", ["위", "이", "으"]],
   ["t", ["ㄲ ㄸ ㅃ ㅆ ㅉ được gọi là gì?", "ㄲ ㄸ ㅃ ㅆ ㅉ를 무엇이라고 하나요?"], ["Phụ âm căng", "된소리(경음)"],
     [["Phụ âm bật hơi", "거센소리(격음)"], ["Nguyên âm ghép", "이중 모음"], ["Phụ âm cuối (patchim)", "받침"]],
     "ㄲ ㄸ ㅃ ㅆ ㅉ là phụ âm căng. Phụ âm bật hơi là ㅊ ㅋ ㅌ ㅍ.", "ㄲ ㄸ ㅃ ㅆ ㅉ는 된소리입니다. 거센소리는 ㅊ ㅋ ㅌ ㅍ입니다."],
   ["m", "사과", "táo", ["nho", "con thỏ", "cà chua"]],
   ["m", "의사", "bác sĩ", ["giáo viên", "công ty", "học sinh"]],
   ["m", "아빠", "bố (cách gọi thân mật)", ["mẹ", "anh trai", "em bé, trẻ em"]]
  ]},
{ id: "h6", vi: "Patchim (phụ âm cuối) và đọc từ", ko: "받침과 단어 읽기",
  tip: [["Patchim là phụ âm viết ở dưới cùng của khối chữ: 한 = ㅎ + ㅏ + ㄴ (han).", "받침은 글자 맨 아래에 쓰는 자음입니다: 한 = ㅎ + ㅏ + ㄴ."],
        ["Viết bằng nhiều chữ khác nhau nhưng patchim chỉ có 7 cách đọc: k, n, t, l, m, p, ng.", "받침은 여러 글자로 쓰지만 소리는 7가지뿐입니다: k, n, t, l, m, p, ng."],
        ["ㅅ ㅈ ㅊ ㅌ ㅎ ở vị trí patchim đều đọc là “t”: 옷 = ôt.", "받침 ㅅ ㅈ ㅊ ㅌ ㅎ은 모두 t로 읽습니다: 옷 = ôt."],
        ["ㅇ ở đầu âm tiết không đọc, ở cuối âm tiết đọc là “ng”: 강 = kang.", "ㅇ은 첫소리에서는 소리가 없고 받침에서는 ng로 읽습니다: 강 = kang."]],
  cards: [["악", "ak"], ["안", "an"], ["앋", "at"], ["알", "al"], ["암", "am"], ["압", "ap"], ["앙", "ang"]],
  words: [["한국", "Hàn Quốc"], ["학생", "học sinh"], ["선생님", "giáo viên"], ["사람", "người"], ["밥", "cơm"], ["물", "nước"], ["안녕하세요", "Xin chào"], ["감사합니다", "Cảm ơn"]],
  q: [
   ["r", "안", "an", ["am", "ang", "al"]],
   ["r", "강", "kang", ["kan", "kam", "kak"]],
   ["r", "밥", "pap", ["pam", "pan", "pang"]],
   ["t", ["ㅇ ở cuối âm tiết (patchim) đọc thế nào?", "받침 ㅇ은 어떻게 읽나요?"], ["ng", "ng"],
     [["Không đọc", "읽지 않는다"], ["n", "n"], ["m", "m"]],
     "ㅇ ở đầu âm tiết không đọc, ở cuối đọc là “ng”: 강 = kang.", "ㅇ은 첫소리에서는 소리가 없고 받침에서는 ng입니다: 강 = kang."],
   ["r", "옷", "ôt", ["ôs", "ô", "ôn"], "Patchim ㅅ đọc là “t”: 옷 = ôt (áo, quần áo).", "받침 ㅅ은 t로 읽습니다: 옷 = ôt."],
   ["m", "한국", "Hàn Quốc", ["Việt Nam", "Nhật Bản", "Trung Quốc"]],
   ["m", "학생", "học sinh", ["giáo viên", "bạn bè", "bác sĩ"]],
   ["m", "감사합니다", "Cảm ơn", ["Xin chào", "Xin lỗi", "Tạm biệt"]]
  ]}
];
const UNITS_T = [
{ id: "t1", vi: "Chào hỏi và giới thiệu bản thân", ko: "인사와 자기소개",
  tip: [["Danh từ + 입니다 = “là …” (trang trọng), câu hỏi là 입니까? Cách nói lịch sự thân mật: 이에요 (sau patchim) / 예요 (không có patchim).", "명사 + 입니다(격식), 의문문은 입니까? 부드러운 말투는 이에요(받침 있음) / 예요(받침 없음)."],
        ["은/는 đánh dấu chủ đề của câu: có patchim dùng 은, không có patchim dùng 는. 저는 = tôi thì…, 이름은 = tên thì…", "은/는은 문장의 주제를 나타냅니다. 받침이 있으면 은, 없으면 는."],
        ["Phủ định: 이/가 아니에요 = “không phải là …”. 학생이 아니에요 = không phải là học sinh.", "부정은 ‘이/가 아니에요’: 학생이 아니에요."]],
  words: [["저", "tôi (khiêm tốn)"], ["이름", "tên"], ["학생", "học sinh, sinh viên"], ["선생님", "giáo viên"], ["회사원", "nhân viên công ty"], ["친구", "bạn"], ["베트남 사람", "người Việt Nam"], ["한국 사람", "người Hàn Quốc"], ["네 / 아니요", "vâng / không"], ["반갑습니다", "rất vui được gặp"]],
  ex: [["저는 란입니다. 베트남 사람입니다.", "Tôi là Lan. Tôi là người Việt Nam."], ["이름이 뭐예요?", "Bạn tên là gì?"], ["만나서 반갑습니다.", "Rất vui được gặp bạn."]],
  q: [
   ["g", "저는 학생___.", "입니다", ["있습니다", "합니다", "갑니다"], "Danh từ + 입니다 = “là …”. 저는 학생입니다 = Tôi là học sinh.", "명사 + 입니다. ‘저는 학생입니다.’"],
   ["g", "저___ 베트남 사람입니다.", "는", ["은", "을", "에"], "저 không có patchim → 는.", "‘저’는 받침이 없으므로 ‘는’."],
   ["g", "제 이름___ 란입니다.", "은", ["는", "를", "에서"], "이름 có patchim (ㅁ) → 은.", "‘이름’은 받침이 있으므로 ‘은’."],
   ["g", "저는 의사___ 아니에요.", "가", ["이", "를", "에"], "의사 không có patchim → 가 아니에요 (không phải là bác sĩ).", "‘의사’는 받침이 없으므로 ‘가 아니에요’."],
   ["g", "제 친구는 선생님___.", "이에요", ["예요", "있어요", "해요"], "선생님 có patchim → 이에요. Không có patchim thì dùng 예요.", "‘선생님’은 받침이 있으므로 ‘이에요’. 받침이 없으면 ‘예요’."],
   ["m", "이름", "tên", ["tuổi", "quê", "nghề nghiệp"]],
   ["m", "회사원", "nhân viên công ty", ["học sinh, sinh viên", "giáo viên", "bác sĩ"]],
   ["v", "Rất vui được gặp bạn.", "만나서 반갑습니다.", ["감사합니다.", "죄송합니다.", "안녕히 가세요."]]
  ]},
{ id: "t2", vi: "Đồ vật và vị trí", ko: "물건과 위치",
  tip: [["이/가 đánh dấu chủ ngữ: có patchim dùng 이, không có patchim dùng 가. 책이 있어요 = Có quyển sách.", "이/가는 주어를 나타냅니다. 받침이 있으면 이, 없으면 가: 책이 있어요."],
        ["있어요 = có, ở; 없어요 = không có. Nơi tồn tại dùng 에: 집에 있어요 = ở nhà.", "있어요 / 없어요. 존재하는 장소에는 ‘에’: 집에 있어요."],
        ["이것 / 그것 / 저것 = cái này / cái đó / cái kia. 여기 / 거기 / 저기 = ở đây / ở đó / ở kia. 어디 = ở đâu.", "이것 / 그것 / 저것, 여기 / 거기 / 저기, 어디."]],
  words: [["책", "sách"], ["가방", "cặp, túi"], ["의자", "ghế"], ["책상", "bàn học"], ["집", "nhà"], ["학교", "trường học"], ["화장실", "nhà vệ sinh"], ["위", "trên"], ["아래", "dưới"], ["앞", "trước"], ["뒤", "sau"], ["옆", "bên cạnh"], ["안", "trong"], ["밖", "ngoài"]],
  ex: [["가방이 책상 위에 있어요.", "Cái cặp ở trên bàn."], ["화장실이 어디에 있어요?", "Nhà vệ sinh ở đâu?"], ["돈이 없어요.", "Tôi không có tiền."]],
  q: [
   ["g", "가방___ 있어요.", "이", ["가", "을", "에서"], "가방 có patchim → 이.", "‘가방’은 받침이 있으므로 ‘이’."],
   ["g", "의자___ 없어요.", "가", ["이", "를", "에서"], "의자 không có patchim → 가.", "‘의자’는 받침이 없으므로 ‘가’."],
   ["g", "책이 책상 위___ 있어요.", "에", ["에서", "를", "이"], "Nơi tồn tại (있어요 / 없어요) dùng 에.", "존재하는 장소(있어요 / 없어요)에는 ‘에’를 씁니다."],
   ["m", "옆", "bên cạnh", ["trên", "sau", "trong"]],
   ["m", "뒤", "sau", ["trước", "dưới", "ngoài"]],
   ["v", "ở đây", "여기", ["거기", "저기", "어디"]],
   ["m", "화장실", "nhà vệ sinh", ["phòng học", "thư viện", "nhà bếp"]],
   ["g", "학교가 어디___ 있어요?", "에", ["를", "가", "와"], "어디에 있어요? = ở đâu?", "‘어디에 있어요?’ 위치를 묻는 표현."]
  ]},
{ id: "t3", vi: "Số đếm, giờ và ngày", ko: "숫자·시간·날짜",
  tip: [["Tiếng Hàn có hai hệ số. Số Hán Hàn: 일, 이, 삼, 사, 오, 육, 칠, 팔, 구, 십 – dùng cho ngày tháng, phút, tiền, số điện thoại.", "한자어 수: 일, 이, 삼, 사, 오, 육, 칠, 팔, 구, 십 – 날짜, 분, 돈, 전화번호에 씁니다."],
        ["Số thuần Hàn: 하나, 둘, 셋, 넷, 다섯, 여섯, 일곱, 여덟, 아홉, 열 – dùng cho giờ, tuổi, đếm đồ vật. Trước danh từ đơn vị: 한, 두, 세, 네.", "고유어 수: 하나, 둘, 셋, 넷, 다섯, 여섯, 일곱, 여덟, 아홉, 열 – 시, 나이, 개수에 씁니다. 단위 앞에서는 한, 두, 세, 네."],
        ["Giờ dùng số thuần Hàn, phút dùng số Hán Hàn: 세 시 십 분 = 3 giờ 10 phút.", "시는 고유어 수, 분은 한자어 수: 세 시 십 분."],
        ["Thời điểm + 에: 세 시에 = lúc 3 giờ, 월요일에 = vào thứ Hai. Riêng 오늘, 내일, 어제, 지금 không dùng 에.", "시간 + 에: 세 시에, 월요일에. 오늘, 내일, 어제, 지금에는 ‘에’를 붙이지 않습니다."]],
  words: [["시", "giờ"], ["분", "phút"], ["오전", "buổi sáng (a.m.)"], ["오후", "buổi chiều (p.m.)"], ["오늘", "hôm nay"], ["내일", "ngày mai"], ["어제", "hôm qua"], ["지금", "bây giờ"], ["월요일", "thứ Hai"], ["토요일", "thứ Bảy"], ["일요일", "Chủ nhật"], ["몇", "mấy"], ["살", "tuổi"]],
  ex: [["지금 몇 시예요?", "Bây giờ là mấy giờ?"], ["오후 두 시 삼십 분이에요.", "2 giờ 30 phút chiều."], ["저는 열여덟 살이에요.", "Tôi 18 tuổi."]],
  q: [
   ["m", "삼", "3", ["2", "4", "5"]],
   ["m", "다섯", "5", ["4", "6", "7"]],
   ["t", ["“3 giờ” tiếng Hàn nói thế nào?", "‘3시’를 한국어로 어떻게 말하나요?"], "세 시", ["삼 시", "셋 시", "세 분"], "Giờ dùng số thuần Hàn, và 셋 → 세 trước 시.", "시는 고유어 수로 말하고, 셋은 ‘시’ 앞에서 ‘세’가 됩니다."],
   ["t", ["“10 phút” tiếng Hàn nói thế nào?", "‘10분’을 한국어로 어떻게 말하나요?"], "십 분", ["열 분", "십 시", "열 시"], "Phút dùng số Hán Hàn: 십 분.", "분은 한자어 수로 말합니다: 십 분."],
   ["g", "지금 몇 ___예요?", "시", ["살", "번", "층"], "지금 몇 시예요? = Bây giờ là mấy giờ?", "‘지금 몇 시예요?’ 시간을 묻는 표현."],
   ["m", "내일", "ngày mai", ["hôm qua", "hôm nay", "bây giờ"]],
   ["m", "토요일", "thứ Bảy", ["thứ Hai", "Chủ nhật", "thứ Sáu"]],
   ["g", "월요일___ 학교에 가요.", "에", ["을", "이", "에서"], "Thời điểm + 에: 월요일에 = vào thứ Hai.", "시간 + 에: 월요일에."]
  ]},
{ id: "t4", vi: "Sinh hoạt hằng ngày", ko: "일상생활",
  tip: [["Đuôi lịch sự thân mật -아요/-어요: gốc có nguyên âm ㅏ, ㅗ thì + 아요 (가다 → 가요, 보다 → 봐요); các gốc khác + 어요 (먹다 → 먹어요); 하다 → 해요.", "-아요/-어요: 어간 모음이 ㅏ, ㅗ이면 아요(가다 → 가요, 보다 → 봐요), 그 밖에는 어요(먹다 → 먹어요), 하다 → 해요."],
        ["을/를 đánh dấu tân ngữ: có patchim dùng 을, không có patchim dùng 를. 밥을 먹어요 = ăn cơm.", "을/를은 목적어를 나타냅니다. 받침이 있으면 을, 없으면 를: 밥을 먹어요."],
        ["에서 = nơi diễn ra hành động: 도서관에서 공부해요. 에 = nơi đến: 학교에 가요.", "에서는 행동이 일어나는 장소(도서관에서 공부해요), 에는 도착점(학교에 가요)."]],
  words: [["가다", "đi"], ["오다", "đến"], ["먹다", "ăn"], ["마시다", "uống"], ["보다", "xem, nhìn"], ["읽다", "đọc"], ["자다", "ngủ"], ["공부하다", "học"], ["일하다", "làm việc"], ["만나다", "gặp"], ["도서관", "thư viện"], ["영화", "phim"]],
  ex: [["저는 도서관에서 한국어를 공부해요.", "Tôi học tiếng Hàn ở thư viện."], ["친구를 만나요.", "Tôi gặp bạn."], ["아침에 커피를 마셔요.", "Buổi sáng tôi uống cà phê."]],
  q: [
   ["g", "저는 밥___ 먹어요.", "을", ["를", "이", "에"], "Tân ngữ có patchim (밥) dùng 을.", "받침이 있는 목적어 뒤에는 ‘을’."],
   ["g", "커피___ 마셔요.", "를", ["을", "에", "에서"], "Tân ngữ không có patchim (커피) dùng 를.", "받침이 없는 목적어 뒤에는 ‘를’."],
   ["g", "도서관___ 공부해요.", "에서", ["에", "를", "이"], "Nơi diễn ra hành động dùng 에서.", "행동이 일어나는 장소에는 ‘에서’."],
   ["g", "저는 학교___ 가요.", "에", ["이", "는", "와"], "Nơi đến + 에 가요: 학교에 가요 = đi đến trường.", "도착점 + 에 가요: 학교에 가요."],
   ["t", ["“먹다” chia đuôi -아요/-어요 thành gì?", "‘먹다’를 -아요/-어요로 바꾸면?"], "먹어요", ["먹아요", "먹해요", "먹요"], "Gốc 먹 không có ㅏ, ㅗ → + 어요 = 먹어요.", "어간 ‘먹’의 모음이 ㅏ, ㅗ가 아니므로 ‘어요’ → 먹어요."],
   ["t", ["“공부하다” chia đuôi -아요/-어요 thành gì?", "‘공부하다’를 -아요/-어요로 바꾸면?"], "공부해요", ["공부하요", "공부하아요", "공부헤요"], "하다 → 해요.", "하다 → 해요."],
   ["m", "마시다", "uống", ["ăn", "ngủ", "đọc"]],
   ["m", "만나다", "gặp", ["đi", "đến", "xem, nhìn"]]
  ]},
{ id: "t5", vi: "Mua sắm và gọi món", ko: "쇼핑과 주문",
  tip: [["Đơn vị đếm (dùng với số thuần Hàn): 개 (đồ vật), 명 (người), 병 (chai), 잔 (ly, cốc), 권 (quyển), 마리 (con vật). 사과 세 개 = ba quả táo.", "단위 명사(고유어 수와 함께): 개(물건), 명(사람), 병, 잔, 권(책), 마리(동물). 사과 세 개."],
        ["Danh từ + 주세요 = “cho tôi …”. 물 한 병 주세요 = Cho tôi một chai nước.", "명사 + 주세요: 물 한 병 주세요."],
        ["Hỏi giá: 얼마예요? Tiền dùng số Hán Hàn: 백 = 100, 천 = 1.000, 만 = 10.000. 오천 원 = 5.000 won.", "가격은 ‘얼마예요?’로 묻습니다. 돈은 한자어 수: 백, 천, 만. 오천 원."],
        ["하고 = “và” giữa hai danh từ: 빵하고 우유 = bánh mì và sữa.", "하고는 명사와 명사를 잇습니다: 빵하고 우유."]],
  words: [["얼마", "bao nhiêu"], ["원", "won"], ["물", "nước"], ["빵", "bánh mì"], ["사과", "táo"], ["김치", "kim chi"], ["비싸다", "đắt"], ["싸다", "rẻ"], ["맛있다", "ngon"], ["사다", "mua"], ["식당", "quán ăn, nhà hàng"], ["가게", "cửa hàng"]],
  ex: [["이거 얼마예요?", "Cái này bao nhiêu tiền?"], ["커피 두 잔 주세요.", "Cho tôi hai ly cà phê."], ["김치가 맛있어요.", "Kim chi ngon."]],
  q: [
   ["g", "사과 세 ___ 주세요.", "개", ["명", "권", "마리"], "개 đếm đồ vật. 명 đếm người, 권 đếm sách, 마리 đếm con vật.", "물건은 ‘개’. 사람은 ‘명’, 책은 ‘권’, 동물은 ‘마리’."],
   ["g", "커피 한 ___ 주세요.", "잔", ["권", "명", "마리"], "잔 đếm ly, cốc đồ uống.", "컵에 담긴 음료는 ‘잔’으로 셉니다."],
   ["g", "학생이 두 ___ 있어요.", "명", ["개", "병", "권"], "명 đếm người.", "사람은 ‘명’으로 셉니다."],
   ["t", ["“5.000 won” tiếng Hàn nói thế nào?", "‘5,000원’을 한국어로 어떻게 말하나요?"], "오천 원", ["다섯천 원", "오백 원", "오만 원"], "Tiền dùng số Hán Hàn: 오 (5) + 천 (1.000) = 오천 원.", "돈은 한자어 수로 말합니다: 오 + 천 = 오천 원."],
   ["v", "Cái này bao nhiêu tiền?", "이거 얼마예요?", ["이거 뭐예요?", "이거 주세요.", "어디에 있어요?"]],
   ["m", "비싸다", "đắt", ["rẻ", "ngon", "to, lớn"]],
   ["m", "맛있다", "ngon", ["đắt", "rẻ", "nhiều"]],
   ["g", "빵___ 우유를 사요.", "하고", ["을", "에서", "이"], "하고 = “và” giữa hai danh từ: 빵하고 우유.", "명사와 명사를 이을 때 ‘하고’: 빵하고 우유."]
  ]},
{ id: "t6", vi: "Quá khứ và tương lai", ko: "과거와 미래",
  tip: [["Quá khứ -았어요/-었어요: 가다 → 갔어요, 먹다 → 먹었어요, 하다 → 했어요.", "과거 -았어요/-었어요: 가다 → 갔어요, 먹다 → 먹었어요, 하다 → 했어요."],
        ["Tương lai, dự định -(으)ㄹ 거예요: gốc không có patchim + ㄹ 거예요 (가다 → 갈 거예요), có patchim + 을 거예요 (먹다 → 먹을 거예요).", "미래·계획 -(으)ㄹ 거예요: 받침이 없으면 ㄹ 거예요(갈 거예요), 있으면 을 거예요(먹을 거예요)."],
        ["Từ chỉ thời gian giúp chọn thì: 어제, 지난주, 작년 → quá khứ; 내일, 다음 주, 내년 → tương lai.", "시간 표현으로 시제를 고릅니다: 어제, 지난주, 작년 → 과거 / 내일, 다음 주, 내년 → 미래."]],
  words: [["지난주", "tuần trước"], ["다음 주", "tuần sau"], ["주말", "cuối tuần"], ["작년", "năm ngoái"], ["내년", "năm sau"], ["여행", "du lịch"], ["시험", "kỳ thi"], ["숙제", "bài tập về nhà"], ["배우다", "học (một kỹ năng)"], ["쉬다", "nghỉ ngơi"]],
  ex: [["어제 친구를 만났어요.", "Hôm qua tôi đã gặp bạn."], ["내년에 한국에 갈 거예요.", "Năm sau tôi sẽ đi Hàn Quốc."], ["주말에 뭐 했어요?", "Cuối tuần bạn đã làm gì?"]],
  q: [
   ["g", "어제 친구를 ___.", "만났어요", ["만나요", "만날 거예요", "만나고 있어요"], "어제 (hôm qua) → thì quá khứ: 만났어요.", "‘어제’이므로 과거 → 만났어요."],
   ["g", "내일 영화를 ___.", "볼 거예요", ["봤어요", "봤습니다", "보고 있었어요"], "내일 (ngày mai) → thì tương lai: 볼 거예요.", "‘내일’이므로 미래 → 볼 거예요."],
   ["t", ["“먹다” ở thì quá khứ là gì?", "‘먹다’의 과거형은?"], "먹었어요", ["먹았어요", "먹했어요", "먹을 거예요"], "Gốc 먹 không có ㅏ, ㅗ → 먹었어요.", "어간 ‘먹’의 모음이 ㅏ, ㅗ가 아니므로 ‘었어요’ → 먹었어요."],
   ["t", ["“하다” ở thì quá khứ là gì?", "‘하다’의 과거형은?"], "했어요", ["하었어요", "핬어요", "할 거예요"], "하다 → 했어요.", "하다 → 했어요."],
   ["g", "주말에 책을 ___ 거예요.", "읽을", ["읽를", "읽어", "읽고"], "읽다 có patchim → 읽을 거예요.", "‘읽다’는 받침이 있으므로 ‘읽을 거예요’."],
   ["m", "지난주", "tuần trước", ["tuần sau", "cuối tuần", "năm ngoái"]],
   ["m", "내년", "năm sau", ["năm ngoái", "tuần sau", "ngày mai"]],
   ["m", "시험", "kỳ thi", ["bài tập về nhà", "du lịch", "lớp học"]]
  ]},
{ id: "t7", vi: "Mong muốn và phủ định", ko: "희망과 부정",
  tip: [["Động từ + 고 싶어요 = “muốn …”: 한국에 가고 싶어요 = Tôi muốn đi Hàn Quốc.", "동사 + 고 싶어요: 한국에 가고 싶어요."],
        ["Phủ định ngắn: 안 + động từ/tính từ = “không …” (안 가요). 못 + động từ = “không thể …” (못 가요). Với động từ 하다: 공부 안 해요, 공부 못 해요.", "짧은 부정: 안 + 동사/형용사(안 가요), 못 + 동사(못 가요). ‘하다’ 동사는 공부 안 해요, 공부 못 해요."],
        ["Phủ định dài: gốc + 지 않아요 = “không …”: 먹지 않아요.", "긴 부정: 어간 + 지 않아요(먹지 않아요)."],
        ["Gốc + 지 마세요 = “xin đừng …”: 여기에 앉지 마세요.", "어간 + 지 마세요: 여기에 앉지 마세요."]],
  words: [["좋아하다", "thích"], ["싫어하다", "ghét, không thích"], ["알다", "biết"], ["모르다", "không biết"], ["바쁘다", "bận"], ["아프다", "đau, ốm"], ["피곤하다", "mệt"], ["시간", "thời gian"], ["돈", "tiền"], ["한국어", "tiếng Hàn"], ["운동하다", "tập thể dục"], ["수영하다", "bơi"]],
  ex: [["한국어를 배우고 싶어요.", "Tôi muốn học tiếng Hàn."], ["저는 수영을 못 해요.", "Tôi không biết bơi."], ["고기를 안 먹어요.", "Tôi không ăn thịt."]],
  q: [
   ["g", "한국어를 ___ 싶어요.", "배우고", ["배워서", "배우면", "배우지"], "Động từ + 고 싶어요 = “muốn …”.", "동사 + ‘-고 싶어요’ = 희망 표현."],
   ["g", "여기에 ___ 마세요.", "앉지", ["앉고", "앉아", "앉게"], "Gốc + 지 마세요 = “xin đừng …”.", "어간 + ‘-지 마세요’ = 금지 표현."],
   ["g", "저는 고기를 ___ 먹어요.", "안", ["않", "아니", "없"], "안 + động từ = “không …”. 않 chỉ dùng trong -지 않아요.", "안 + 동사. ‘않’은 ‘-지 않아요’에서만 씁니다."],
   ["g", "오늘은 학교에 가지 ___.", "않아요", ["안아요", "아니에요", "없어요"], "Gốc + 지 않아요 = “không …”: 가지 않아요.", "어간 + ‘-지 않아요’: 가지 않아요."],
   ["t", ["“못 가요” nghĩa là gì?", "‘못 가요’는 무슨 뜻인가요?"], ["Không thể đi", "갈 수 없다"],
     [["Không muốn đi", "가고 싶지 않다"], ["Xin đừng đi", "가지 마세요"], ["Đã đi rồi", "이미 갔다"]],
     "못 = không thể (không có khả năng hoặc hoàn cảnh không cho phép). 안 = không (theo ý muốn).", "‘못’은 능력이나 상황 때문에 할 수 없음을, ‘안’은 의지에 따른 부정을 나타냅니다."],
   ["m", "좋아하다", "thích", ["ghét, không thích", "biết", "mệt"]],
   ["m", "모르다", "không biết", ["biết", "bận", "quên"]],
   ["m", "피곤하다", "mệt", ["bận", "đau, ốm", "đói"]]
  ]},
{ id: "t8", vi: "Nối câu và nêu lý do", ko: "문장 연결과 이유",
  tip: [["-고 = “và, rồi” (liệt kê hoặc việc nối tiếp): 밥을 먹고 학교에 가요.", "-고: 나열하거나 이어지는 일(밥을 먹고 학교에 가요)."],
        ["-지만 = “nhưng”: 한국어는 어렵지만 재미있어요.", "-지만: 대조(한국어는 어렵지만 재미있어요)."],
        ["-아서/-어서 = “vì … nên …”: 비가 와서 집에 있어요. Không dùng trước câu mệnh lệnh, đề nghị.", "-아서/-어서: 이유(비가 와서 집에 있어요). 명령·권유 앞에는 쓰지 않습니다."],
        ["-(으)니까 = “vì …”, dùng được trước câu mệnh lệnh, đề nghị: 비가 오니까 우산을 가져가세요.", "-(으)니까: 이유. 명령·권유 앞에 쓸 수 있습니다(비가 오니까 우산을 가져가세요)."],
        ["그리고 (và), 그래서 (vì vậy), 하지만 (nhưng) dùng để nối hai câu.", "그리고, 그래서, 하지만은 두 문장을 잇습니다."]],
  words: [["그리고", "và"], ["그래서", "vì vậy"], ["하지만", "nhưng"], ["왜", "tại sao"], ["비", "mưa"], ["우산", "ô, dù"], ["날씨", "thời tiết"], ["어렵다", "khó"], ["쉽다", "dễ"], ["재미있다", "thú vị, hay"], ["덥다", "nóng"], ["춥다", "lạnh"], ["병원", "bệnh viện"]],
  ex: [["한국어는 어렵지만 재미있어요.", "Tiếng Hàn khó nhưng thú vị."], ["비가 와서 집에 있어요.", "Vì trời mưa nên tôi ở nhà."], ["날씨가 추우니까 옷을 많이 입으세요.", "Trời lạnh nên hãy mặc nhiều áo."]],
  q: [
   ["g", "밥을 먹___ 학교에 가요.", "고", ["지", "을", "에"], "-고 = “rồi”: ăn cơm rồi đi học.", "-고: 밥을 먹은 다음 학교에 갑니다."],
   ["g", "한국어는 어렵___ 재미있어요.", "지만", ["어서", "으니까", "을"], "-지만 = “nhưng”: khó nhưng thú vị.", "-지만: 어렵다 ↔ 재미있다(대조)."],
   ["g", "비가 ___ 우산을 가져가세요.", "오니까", ["와서", "오지만", "오고"], "Khi vế sau là câu mệnh lệnh, đề nghị, lý do dùng -(으)니까, không dùng -아서/-어서.", "뒤에 명령·권유가 오면 이유는 ‘-(으)니까’. ‘-아서/-어서’는 쓸 수 없습니다."],
   ["g", "머리가 ___ 병원에 갔어요.", "아파서", ["아프지만", "아프면", "아프지"], "-아서/-어서 = “vì … nên …”: 아프다 → 아파서.", "-아서/-어서(이유): 아프다 → 아파서."],
   ["v", "vì vậy", "그래서", ["그리고", "하지만", "왜"]],
   ["m", "어렵다", "khó", ["dễ", "thú vị, hay", "lạnh"]],
   ["m", "날씨", "thời tiết", ["mưa", "ô, dù", "mùa"]],
   ["m", "우산", "ô, dù", ["mưa", "áo", "giày"]]
  ]}
];
const STAGES = [{ id: "h", t: "st1", units: UNITS_H }, { id: "t", t: "st2", units: UNITS_T, reg: true }];
const CX = {
vi: { cH: "🎓 Khóa học từng bước", cSub: "Học theo thứ tự: qua bài kiểm tra thì mở bài tiếp theo. Tiến độ và điểm được lưu trên máy này.",
  st1: "Chặng 1 · Bảng chữ Hangul", st2: "Chặng 2 · TOPIK 1", st3: "Chặng 3 · TOPIK 2", soon: "Sắp mở", unitN: "bài",
  sToday: n => `🔥 ${n} ngày học liên tiếp`, sKeep: n => `🔥 ${n} ngày liên tiếp – học một bài hôm nay để giữ chuỗi!`, sNone: "Học một bài hôm nay để bắt đầu chuỗi ngày học.",
  best: "Điểm cao nhất", need: "cần 6/8", start: "Bắt đầu học", locked: "Qua bài trước để mở", regLock: "Đăng ký học viên (miễn phí) để mở",
  lesson: "Bài", hear: "Chạm vào chữ để nghe phát âm.", words: "Từ vựng trong bài", ex: "Câu mẫu", toQuiz: "Làm bài kiểm tra (8 câu)", back: "← Danh sách bài",
  askR: "Chữ này đọc thế nào?", askW: "Chữ nào đọc là âm này?", askM: "Từ này nghĩa là gì?", askG: "Chọn đáp án đúng để điền vào chỗ trống.", askV: "Câu hoặc từ tiếng Hàn nào có nghĩa này?",
  pass: "Đạt! Bài tiếp theo đã được mở.", passLast: "Chúc mừng! Bạn đã hoàn thành chặng này.", fail: "Chưa đạt (cần 6/8). Xem lại bài rồi thử lại nhé.",
  nextU: "Bài tiếp theo", retry: "Làm lại", review: "Xem lại bài",
  doneH: "🎉 Bạn đã đọc được chữ Hàn!", doneS: "Tiếp tục với chặng TOPIK 1: từ vựng và ngữ pháp sơ cấp.", goT: "Bắt đầu chặng TOPIK 1",
  done2H: "🎉 Bạn đã hoàn thành chặng TOPIK 1!", done2S: "Chặng TOPIK 2 đang được chuẩn bị. Trong lúc chờ, hãy thử phần Luyện tập nhanh ở bên dưới.",
  invH: "Bạn đang học rất đều!", invS: "Đăng ký học viên miễn phí để mở sẵn chặng TOPIK 1 và nhận thông báo qua Zalo khi có bài mới.", invYes: "Đăng ký học viên", invNo: "Để sau",
  reged: "✓ Đã đăng ký học viên",
  regH: "Đăng ký học viên (miễn phí)", regS: "Chặng TOPIK 1 dành cho học viên đã đăng ký. Chỉ cần họ tên và số Zalo, không cần mật khẩu. Tiến độ học vẫn được lưu trên máy này.",
  regNm: "Họ và tên", regPh: "Số Zalo",
  regAgree: "Tôi đồng ý để Du Hàn An (đơn vị vận hành: Công ty TNHH NUTERRA VIETNAM) dùng họ tên và số Zalo của tôi để ghi nhận đăng ký học viên và nhắn thông báo về khóa học tiếng Hàn, và lưu thông tin trên máy chủ đặt tại Singapore. Tôi có thể yêu cầu dừng hoặc xóa bất cứ lúc nào.",
  regNews: "Tôi cũng muốn nhận tin học bổng và lịch tuyển sinh qua Zalo (không bắt buộc).",
  pol: "Chính sách bảo vệ dữ liệu cá nhân", u16: "Nếu bạn dưới 16 tuổi, vui lòng nhờ cha mẹ hoặc người giám hộ đăng ký thay.",
  regSend: "Đăng ký và bắt đầu học", regErr: "Vui lòng điền họ tên, số Zalo hợp lệ và đồng ý điều khoản.", regFail: "Gửi không thành công. Vui lòng thử lại.", regBusy: "Đang gửi…" },
ko: { cH: "🎓 단계별 학습 과정", cSub: "순서대로 공부합니다. 확인 문제를 통과하면 다음 단원이 열립니다. 진도와 점수는 이 기기에 저장됩니다.",
  st1: "1단계 · 한글", st2: "2단계 · TOPIK 1급", st3: "3단계 · TOPIK 2급", soon: "준비 중", unitN: "단원",
  sToday: n => `🔥 ${n}일 연속 학습`, sKeep: n => `🔥 ${n}일 연속 – 오늘 한 단원을 풀면 이어집니다!`, sNone: "오늘 한 단원을 풀고 연속 학습을 시작해 보세요.",
  best: "최고 점수", need: "6/8 이상 통과", start: "공부 시작", locked: "앞 단원을 통과하면 열립니다", regLock: "학습자 등록(무료) 후 열립니다",
  lesson: "단원", hear: "글자를 누르면 발음을 들을 수 있습니다.", words: "이 단원의 단어", ex: "예문", toQuiz: "확인 문제 풀기 (8문제)", back: "← 단원 목록",
  askR: "이 글자는 어떻게 읽나요?", askW: "이 소리로 읽는 글자는?", askM: "이 단어의 뜻은?", askG: "빈칸에 알맞은 것을 고르세요.", askV: "이 뜻에 맞는 한국어는?",
  pass: "통과! 다음 단원이 열렸습니다.", passLast: "축하합니다! 이 단계를 모두 마쳤습니다.", fail: "아직 통과하지 못했습니다(6/8 이상). 단원을 다시 보고 도전해 보세요.",
  nextU: "다음 단원", retry: "다시 풀기", review: "단원 다시 보기",
  doneH: "🎉 이제 한글을 읽을 수 있습니다!", doneS: "TOPIK 1급 단계에서 초급 어휘와 문법을 이어서 공부하세요.", goT: "TOPIK 1급 단계 시작",
  done2H: "🎉 TOPIK 1급 단계를 모두 마쳤습니다!", done2S: "TOPIK 2급 단계를 준비하고 있습니다. 그동안 아래 ‘빠른 연습’을 풀어 보세요.",
  invH: "꾸준히 잘하고 있어요!", invS: "무료 학습자 등록을 하면 TOPIK 1급 단계가 미리 열리고, 새 단원이 나올 때 Zalo로 알려 드립니다.", invYes: "학습자 등록", invNo: "나중에",
  reged: "✓ 학습자 등록 완료",
  regH: "학습자 등록 (무료)", regS: "TOPIK 1급 단계는 등록한 학습자에게 열립니다. 이름과 Zalo 번호만 있으면 되고 비밀번호는 없습니다. 학습 진도는 계속 이 기기에 저장됩니다.",
  regNm: "이름", regPh: "Zalo 번호",
  regAgree: "학습자 등록을 기록하고 한국어 학습 과정 안내를 보내기 위해 Du Hàn An(운영: NUTERRA VIETNAM 유한회사)이 내 이름과 Zalo 번호를 이용하고, 싱가포르에 있는 서버에 보관하는 데 동의합니다. 언제든 중단이나 삭제를 요청할 수 있습니다.",
  regNews: "장학금·모집 일정 소식도 Zalo로 받고 싶습니다 (선택).",
  pol: "개인정보 처리방침", u16: "16세 미만은 부모나 보호자가 대신 등록해 주십시오.",
  regSend: "등록하고 공부 시작", regErr: "이름과 올바른 Zalo 번호를 넣고 동의에 체크하세요.", regFail: "전송 실패. 다시 시도해 주세요.", regBusy: "전송 중…" }
};

let mem = null;
const load = () => {
  if (mem) return mem;
  let d = null;
  try { d = JSON.parse(localStorage.getItem(SKEY)) } catch (e) {}
  mem = d && typeof d === "object" && d.u && typeof d.u === "object" ? d : { u: {}, last: "", n: 0 };
  return mem;
};
const save = () => { try { localStorage.setItem(SKEY, JSON.stringify(mem)) } catch (e) {} };
const day = off => { const d = new Date(); d.setDate(d.getDate() - (off || 0)); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0") };
const touch = () => { const m = load(), t = day(); if (m.last === t) return; m.n = m.last === day(1) ? (+m.n || 0) + 1 : 1; m.last = t };
const bestOf = id => { const r = load().u[id]; return r && typeof r.b === "number" ? r.b : -1 };
const passed = id => bestOf(id) >= PASS;
const doneIn = s => STAGES[s].units.filter(u => passed(u.id)).length;
const isReg = () => load().reg === 1;
const isOpen = (s, i) => i === 0 || passed(STAGES[s].units[i - 1].id);
const tr = v => Array.isArray(v) ? v[lg() === "ko" ? 1 : 0] : v;

let cv = { view: "list", s: 0, u: 0, i: 0, score: 0, picked: -1, ord: [], after: null, msg: "", busy: false };
const unit = () => STAGES[cv.s].units[cv.u];
let voice = null;
const pickVoice = () => { try { voice = (speechSynthesis.getVoices() || []).find(v => /^ko/i.test(v.lang)) || null } catch (e) { voice = null } };
const speak = s => { if (!voice) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s); u.lang = "ko-KR"; u.voice = voice; u.rate = .8; speechSynthesis.speak(u) } catch (e) {} };
const shuffle = () => { const a = [0, 1, 2, 3]; for (let i = 3; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
const startQuiz = () => { cv.view = "quiz"; cv.i = 0; cv.score = 0; cv.picked = -1; cv.ord = unit().q.map(shuffle) };
const openUnit = (s, i) => {
  if (!STAGES[s] || !STAGES[s].units[i] || !isOpen(s, i)) return;
  if (STAGES[s].reg && !isReg()) { cv.after = { s, u: i }; cv.msg = ""; cv.view = "reg"; return }
  cv.s = s; cv.u = i; cv.view = "lesson";
};

function course() {
  const box = document.getElementById("hocC"); if (!box) return;
  const L = lg(), c = CX[L], t = TX[L];
  if (cv.view === "list") {
    const m = load(), reg = isReg(), hN = STAGES[0].units.length, hDone = doneIn(0), tN = STAGES[1].units.length, tDone = doneIn(1);
    const n = +m.n || 0, st = m.last === day() && n > 0 ? c.sToday(n) : m.last === day(1) && n > 0 ? c.sKeep(n) : c.sNone;
    const stage = s => {
      const S = STAGES[s], N = S.units.length, done = doneIn(s), gate = S.reg && !reg;
      return `<div class="hst"><div class="hsth"><b>${esc(c[S.t])}</b><span>${done}/${N} ${esc(c.unitN)}</span></div>` +
        `<div class="hpb" role="progressbar" aria-label="${esc(c[S.t])}" aria-valuemin="0" aria-valuemax="${N}" aria-valuenow="${done}"><i style="width:${Math.round(done / N * 100)}%"></i></div>` +
        `<div class="hul">${S.units.map((u, i) => {
          const b = bestOf(u.id), ok = b >= PASS, op = isOpen(s, i);
          const sub = ok ? `${c.best} ${b}/${u.q.length}` : !op ? c.locked : gate ? c.regLock : b >= 0 ? `${c.best} ${b}/${u.q.length} · ${c.need}` : c.start;
          return `<button type="button" data-st="${s}" data-u="${i}"${op ? "" : " disabled"} class="${ok ? "dn" : ""}"><span class="hn">${ok ? "✓" : op && !gate ? i + 1 : "🔒"}</span><span class="ht"><b>${esc(u[L])}</b><small>${esc(sub)}</small></span></button>`;
        }).join("")}</div></div>`;
    };
    box.innerHTML = `<p class="hstk">${esc(st)}</p>` +
      (!reg && hDone >= 3 && hDone < hN && m.inv !== 1 ? `<div class="out hinv"><b>${esc(c.invH)}</b><div>${esc(c.invS)}</div><div class="hbar"><button type="button" class="btn" data-ca="reg">${esc(c.invYes)}</button><button type="button" class="btn2" data-ca="later">${esc(c.invNo)}</button></div></div>` : "") +
      stage(0) +
      (hDone === hN && tDone === 0 ? `<div class="out"><b>${esc(c.doneH)}</b><div>${esc(c.doneS)}</div><div class="hbar"><button type="button" class="btn" data-ca="goT">${esc(c.goT)}</button></div></div>` : "") +
      stage(1) +
      (tDone === tN ? `<div class="out"><b>${esc(c.done2H)}</b><div>${esc(c.done2S)}</div></div>` : "") +
      `<div class="hst hsoon"><div class="hsth"><b>${esc(c.st3)}</b><span>${esc(c.soon)}</span></div></div>` +
      (reg ? `<p class="note" style="margin:10px 0 0">${esc(c.reged)}</p>` : "");
    return;
  }
  if (cv.view === "reg") {
    box.innerHTML = `<div class="hlt">${esc(c.regH)}</div><p class="sub">${esc(c.regS)}</p>` +
      `<form id="hocReg" novalidate><div class="hrg"><div><label for="hocNm">${esc(c.regNm)}</label><input id="hocNm" autocomplete="name" required></div>` +
      `<div><label for="hocPh">${esc(c.regPh)}</label><input id="hocPh" inputmode="tel" autocomplete="tel" required></div></div>` +
      `<label class="hck"><input type="checkbox" id="hocAgree"><span>${esc(c.regAgree)} <a href="chinh-sach.html">${esc(c.pol)}</a></span></label>` +
      `<label class="hck"><input type="checkbox" id="hocNews"><span>${esc(c.regNews)}</span></label>` +
      `<p class="note">${esc(c.u16)}</p>` +
      `<div class="hbar"><button class="btn">${esc(c.regSend)}</button><button type="button" class="btn2" data-ca="list">${esc(c.back)}</button></div>` +
      `<p id="hocRegMsg" role="status" style="color:var(--red);margin:10px 0 0">${esc(cv.msg ? c[cv.msg] : "")}</p></form>`;
    return;
  }
  const S = STAGES[cv.s], U = unit(), N = S.units.length;
  const head = `<div class="note">${esc(c[S.t])} · ${esc(c.lesson)} ${cv.u + 1}/${N}</div>`;
  if (cv.view === "lesson") {
    const tile = (h, s) => voice ? `<button type="button" class="hc" data-say="${esc(h)}"><b lang="ko">${esc(h)}</b><small>${esc(s)}</small></button>` : `<div class="hc"><b lang="ko">${esc(h)}</b><small>${esc(s)}</small></div>`;
    box.innerHTML = head + `<div class="hlt">${esc(U[L])}</div>` +
      `<ul class="hs">${U.tip.map(p => `<li>${esc(tr(p))}</li>`).join("")}</ul>` +
      (voice ? `<p class="note">🔊 ${esc(c.hear)}</p>` : "") +
      (U.cards ? `<div class="hcards">${U.cards.map(k => tile(k[0], k[1])).join("")}</div>` : "") +
      `<h3>${esc(c.words)}</h3><div class="hcards hwd">${U.words.map(k => tile(k[0], k[1])).join("")}</div>` +
      (U.ex ? `<h3>${esc(c.ex)}</h3><div class="hcards hex">${U.ex.map(k => tile(k[0], k[1])).join("")}</div>` : "") +
      `<div class="hbar"><button type="button" class="btn" data-ca="quiz">${esc(c.toQuiz)}</button><button type="button" class="btn2" data-ca="list">${esc(c.back)}</button></div>`;
    return;
  }
  const n = U.q.length;
  if (cv.view === "result") {
    const ok = cv.score >= PASS, last = cv.u === N - 1;
    box.innerHTML = head + `<div class="out"><div>${esc(t.res)} · ${esc(U[L])}</div><div class="hres">${cv.score} / ${n}</div><div>${esc(ok ? (last ? c.passLast : c.pass) : c.fail)}</div></div>` +
      `<div class="hbar">${ok && !last ? `<button type="button" class="btn" data-ca="nextu">${esc(c.nextU)}</button>` : ""}` +
      (ok ? "" : `<button type="button" class="btn" data-ca="lesson">${esc(c.review)}</button>`) +
      `<button type="button" class="btn2" data-ca="quiz">${esc(c.retry)}</button><button type="button" class="btn2" data-ca="list">${esc(c.back)}</button></div>`;
    return;
  }
  const q = U.q[cv.i], k = q[0], opts = [q[2]].concat(q[3]), done = cv.picked >= 0, hit = done && cv.ord[cv.i][cv.picked] === 0;
  const ask = { r: c.askR, w: c.askW, m: c.askM, g: c.askG, v: c.askV }[k] || "";
  const ex = q[4] ? tr([q[4], q[5]]) : k === "w" || k === "v" ? `${q[2]} = ${q[1]}` : `${q[1]} = ${q[2]}`;
  const koP = k === "r" || k === "m" || k === "g", koO = k === "w" || k === "g" || k === "v" || (k === "t" && !Array.isArray(q[2]));
  box.innerHTML = head + `<div class="note">${esc(t.n)} ${cv.i + 1}/${n}</div>` + (ask ? `<div class="sub" style="margin:6px 0 0">${esc(ask)}</div>` : "") +
    `<div class="hq${k === "t" || k === "v" || k === "g" ? " hqt" : ""}"${koP ? ' lang="ko"' : ""}>${esc(tr(q[1]))}</div>` +
    `<div class="hopt${k === "w" ? " hko" : ""}">${cv.ord[cv.i].map((o, p) => `<button type="button" data-co="${p}"${done ? " disabled" : ""}${koO ? ' lang="ko"' : ""} class="${done ? (o === 0 ? "ok" : p === cv.picked ? "no" : "") : ""}">${esc(tr(opts[o]))}</button>`).join("")}</div>` +
    (done ? `<div class="hfb">${hit ? `<b class="ok">${esc(t.ok)}</b>` : `<b class="no">${esc(t.no)} ${esc(tr(q[2]))}</b>`}<div>${esc(ex)}</div></div>` +
      `<div class="hbar"><button type="button" class="btn" data-ca="next">${esc(cv.i + 1 < n ? t.next : t.fin)}</button></div>` : "");
}

const toTop = () => { const h = document.getElementById("hocCH"); if (h) h.scrollIntoView({ block: "start" }) };
function courseClick(e) {
  const box = document.getElementById("hocC"), b = box && e.target.closest("#hocC button");
  if (!b) return;
  if (b.dataset.say) return speak(b.dataset.say);
  if (b.dataset.u != null) openUnit(+b.dataset.st, +b.dataset.u);
  else if (b.dataset.co != null) {
    if (cv.view !== "quiz" || cv.picked >= 0) return;
    cv.picked = +b.dataset.co; if (cv.ord[cv.i][cv.picked] === 0) cv.score++;
    course(); const nx = box.querySelector('[data-ca="next"]'); if (nx) nx.focus({ preventScroll: true });
    return;
  }
  else if (b.dataset.ca === "next") {
    const U = unit();
    if (cv.i + 1 < U.q.length) { cv.i++; cv.picked = -1 }
    else {
      const m = load(), r = m.u[U.id] && typeof m.u[U.id] === "object" ? m.u[U.id] : (m.u[U.id] = {});
      r.b = Math.max(typeof r.b === "number" ? r.b : 0, cv.score); r.n = (+r.n || 0) + 1;
      touch(); save(); cv.view = "result";
    }
  }
  else if (b.dataset.ca === "quiz") startQuiz();
  else if (b.dataset.ca === "lesson") cv.view = "lesson";
  else if (b.dataset.ca === "list") cv.view = "list";
  else if (b.dataset.ca === "nextu") { if (cv.u + 1 < STAGES[cv.s].units.length && isOpen(cv.s, cv.u + 1)) { cv.u++; cv.view = "lesson" } else cv.view = "list" }
  else if (b.dataset.ca === "goT") openUnit(1, 0);
  else if (b.dataset.ca === "reg") { cv.after = null; cv.msg = ""; cv.view = "reg" }
  else if (b.dataset.ca === "later") { load().inv = 1; save() }
  else return;
  course();
  if (b.dataset.ca !== "next" && b.dataset.ca !== "later") toTop();
  const f = box.querySelector(cv.view === "reg" ? "input" : "button:not([disabled])"); if (f) f.focus({ preventScroll: true });
}
async function regSubmit(e) {
  e.preventDefault();
  if (cv.busy) return;
  const g = id => document.getElementById(id), c = CX[lg()], out = g("hocRegMsg");
  const name = g("hocNm").value.trim(), phone = g("hocPh").value.trim(), news = g("hocNews").checked;
  if (!name || !g("hocAgree").checked || phone.replace(/\D/g, "").length < 9) { cv.msg = "regErr"; out.textContent = c.regErr; return }
  cv.busy = true; cv.msg = ""; out.style.color = "var(--mute)"; out.textContent = c.regBusy;
  try {
    if (!window.DHA || !window.DHA.add) throw new Error("no store");
    await window.DHA.add({ name, phone, term: "hoc", lang: lg() });
    if (news) { try { await window.DHA.add({ name, phone, term: "news", lang: lg() }) } catch (er) {} }
    load().reg = 1; save();
    const a = cv.after; cv.after = null; cv.view = "list";
    if (a) openUnit(a.s, a.u);
  } catch (er) { cv.busy = false; cv.msg = "regFail"; out.style.color = "var(--red)"; out.textContent = c.regFail; return }
  cv.busy = false;
  course(); toTop();
}
const COURSE_CSS = "#hocCH{scroll-margin-top:12px}#hoc .hstk{margin:0 0 10px;font-weight:700}#hoc .hst{border:2px solid var(--line,#e4e8f1);border-radius:18px;padding:14px;margin-top:10px}#hoc .hsth{display:flex;justify-content:space-between;align-items:baseline;gap:10px}#hoc .hsth span{font-size:14px;color:var(--mute,#47506b);white-space:nowrap}#hoc .hsoon{opacity:.7}#hoc .hpb{height:10px;border-radius:999px;background:var(--pale,#e3f1ff);overflow:hidden;margin:10px 0 12px}#hoc .hpb i{display:block;height:100%;border-radius:999px;background:var(--coral,#ff6b4a)}#hoc .hul{display:grid;gap:8px}#hoc .hul button{font:inherit;display:flex;align-items:center;gap:12px;text-align:left;border:1px solid var(--line,#d5d9e6);background:var(--card,#fff);color:var(--ink,#111);border-radius:14px;padding:10px 12px;min-height:56px;cursor:pointer}#hoc .hul button[disabled]{cursor:default;opacity:.6}#hoc .hn{flex:none;width:34px;height:34px;border-radius:50%;background:var(--pale,#e3f1ff);display:grid;place-items:center;font-weight:700}#hoc .hul button.dn .hn{background:var(--green,#087443);color:#fff}#hoc .ht b{display:block}#hoc .ht small{color:var(--mute,#47506b);font-size:13.5px}#hoc .hlt{font-size:20px;font-weight:700;margin:6px 0 10px}#hoc .hcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px;margin-top:12px}#hoc .hcards.hwd{grid-template-columns:repeat(auto-fill,minmax(132px,1fr))}#hoc .hcards.hex{grid-template-columns:1fr}#hoc .hc{font:inherit;border:0;background:var(--pale,#e3f1ff);color:var(--ink,#111);border-radius:14px;padding:12px 6px;text-align:center;min-height:76px;display:grid;align-content:center;gap:2px}#hoc button.hc{cursor:pointer}#hoc .hc b{font-size:28px;line-height:1.2}#hoc .hwd .hc b{font-size:20px}#hoc .hex .hc{text-align:left;padding:12px 14px;min-height:0}#hoc .hex .hc b{font-size:17px;line-height:1.4}#hoc .hc small{font-size:14px;color:var(--mute,#47506b)}#hoc .hq.hqt{font-size:18px}#hoc .hopt.hko{grid-template-columns:1fr 1fr}#hoc .hopt.hko button{font-size:24px;text-align:center}#hoc .hinv{margin:0 0 10px}#hoc .hrg{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}#hoc .hrg label{display:block;font-weight:600;font-size:14px;margin-bottom:4px}#hoc .hrg input{width:100%;font:inherit;padding:11px 12px;min-height:44px;border:1px solid var(--line,#d5d9e6);border-radius:10px;background:var(--card,#fff);color:var(--ink,#111);box-sizing:border-box}#hoc .hck{display:flex;gap:10px;align-items:flex-start;margin-top:12px;font-size:14px}#hoc .hck input{flex:none;width:20px;height:20px;margin-top:2px}";
if ("speechSynthesis" in window) {
  pickVoice();
  try { speechSynthesis.addEventListener("voiceschanged", () => { const had = !!voice; pickVoice(); if (!!voice !== had && cv.view === "lesson") course() }) } catch (e) {}
}

function css() {
  const s = document.createElement("style");
  s.textContent = "#hoc h3{font-size:17px;margin:22px 0 8px}#hoc ol.hr{margin:0;padding:0;list-style:none;counter-reset:s}#hoc ol.hr li{counter-increment:s;position:relative;padding:10px 0 10px 40px;border-top:1px solid var(--line,#e3e6f0)}#hoc ol.hr li:first-child{border-top:0}#hoc ol.hr li::before{content:counter(s);position:absolute;left:0;top:10px;width:28px;height:28px;border-radius:50%;background:var(--pale,#eef2ff);display:grid;place-items:center;font-weight:700;font-size:14px}#hoc ol.hr b{display:block}#hoc .hl{display:flex;flex-wrap:wrap;gap:8px 16px;margin-top:10px;font-size:14px}#hoc ul.hs{margin:0;padding-left:20px}#hoc ul.hs li{margin:6px 0}#hoc .hsets{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}#hoc .hsets button,#hoc .hopt button{font:inherit;text-align:left;border:1px solid var(--line,#d5d9e6);background:var(--card,#fff);color:var(--ink,#111);border-radius:12px;padding:10px 14px;min-height:44px;cursor:pointer}#hoc .hsets small{display:block;color:var(--mute,#667)}#hoc .hq{font-size:22px;font-weight:700;margin:10px 0 4px;word-break:keep-all}#hoc .hopt{display:grid;gap:8px;margin-top:12px}#hoc .hopt button[disabled]{cursor:default;color:var(--mute,#555)}#hoc .hopt button.ok,#hoc .hopt button.no{color:#111}#hoc .hopt button.ok{border-color:var(--green,#1a7f4b);background:#eaf7ef;opacity:1;font-weight:700}#hoc .hopt button.no{border-color:var(--red,#c0392b);background:#fdeeee;opacity:1}#hoc .hfb{margin-top:12px}#hoc .hfb b.ok{color:var(--green,#1a7f4b)}#hoc .hfb b.no{color:var(--red,#c0392b)}#hoc .hbar{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}#hoc .hres{font-size:28px;font-weight:700;margin:6px 0}" + COURSE_CSS;
  document.head.appendChild(s);
}

function shell() {
  const t = TX[lg()];
  const nav = document.getElementById("hocNav"); if (nav) nav.textContent = t.nav;
  const el = document.getElementById("hoc"); if (!el) return;
  el.innerHTML =
    `<h2>${esc(t.h)}</h2><p class="sub">${esc(t.sub)}</p>` +
    `<h3 id="hocCH">${esc(CX[lg()].cH)}</h3><p class="sub" style="margin-bottom:10px">${esc(CX[lg()].cSub)}</p><div id="hocC" aria-live="polite"></div>` +
    `<h3>${esc(t.rH)}</h3><ol class="hr">${t.r.map(r => `<li><b>${esc(r[0])}</b>${esc(r[1])}</li>`).join("")}</ol>` +
    `<div class="hl"><a href="#check">${esc(t.rLink1)}</a><a href="#loi">${esc(t.rLink2)}</a></div>` +
    `<h3>${esc(t.sH)}</h3><ul class="hs">${t.s.map((r, i) => `<li><a href="${LINKS[i]}">${esc(r[0])}</a> – ${esc(r[1])}</li>`).join("")}</ul>` +
    `<h3>${esc(t.qH)}</h3><div id="hocQ" aria-live="polite"></div><p class="note" style="margin-top:12px">${esc(t.qNote)}</p>`;
  course();
  quiz();
}

function quiz() {
  const box = document.getElementById("hocQ"); if (!box) return;
  const L = lg(), t = TX[L];
  if (!cur) {
    box.innerHTML = `<p class="sub" style="margin:0">${esc(t.qSub)}</p><div class="hsets">${SETS.map(s => `<button type="button" data-set="${s.id}"><b>${esc(s[L])}</b><small>${esc(s.lv)}</small></button>`).join("")}</div>`;
    return;
  }
  const n = cur.q.length;
  if (idx >= n) {
    const p = score / n, m = p >= .85 ? t.m2 : p >= .6 ? t.m1 : t.m0;
    box.innerHTML = `<div class="out"><div>${esc(t.res)} · ${esc(cur[L])}</div><div class="hres">${score} / ${n}</div><div>${esc(m)}</div></div>` +
      `<div class="hbar"><button type="button" class="btn" data-act="again">${esc(t.again)}</button><button type="button" class="btn2" data-act="other">${esc(t.other)}</button><a class="btn2" href="#apply">${esc(t.apply)}</a></div>`;
    return;
  }
  const q = cur.q[idx], done = picked >= 0;
  box.innerHTML = `<div class="note">${esc(cur[L])} · ${esc(t.n)} ${idx + 1}/${n}</div><div class="sub" style="margin:6px 0 0">${esc(L === "ko" ? cur.askKo : cur.askVi)}</div>` +
    `<div class="hq" lang="ko">${esc(q[0])}</div>` +
    `<div class="hopt">${q[1].map((o, i) => `<button type="button" data-opt="${i}"${done ? " disabled" : ""} class="${done ? (i === q[2] ? "ok" : i === picked ? "no" : "") : ""}">${esc(o)}</button>`).join("")}</div>` +
    (done ? `<div class="hfb">${picked === q[2] ? `<b class="ok">${esc(t.ok)}</b>` : `<b class="no">${esc(t.no)} ${esc(q[1][q[2]])}</b>`}<div>${esc(q[L === "ko" ? 4 : 3])}</div></div>` +
      `<div class="hbar"><button type="button" class="btn" data-act="next">${esc(idx + 1 < n ? t.next : t.fin)}</button></div>` : "");
}

function init() {
  const apply = document.getElementById("apply");
  if (!apply || document.getElementById("hoc")) return;
  css();
  const sec = document.createElement("section");
  sec.className = "card"; sec.id = "hoc";
  apply.parentNode.insertBefore(sec, apply);
  const nav = document.querySelector("nav.scroll");
  if (nav) {
    const a = document.createElement("a"); a.href = "#hoc"; a.id = "hocNav";
    const before = nav.querySelector('a[href="#apply"]');
    nav.insertBefore(a, before || null);
  }
  sec.addEventListener("click", e => {
    if (e.target.closest("#hocC")) return courseClick(e);
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.set) { cur = SETS.find(s => s.id === b.dataset.set); idx = 0; score = 0; picked = -1; }
    else if (b.dataset.opt != null && picked < 0) { picked = +b.dataset.opt; if (picked === cur.q[idx][2]) score++; }
    else if (b.dataset.act === "next") { idx++; picked = -1; }
    else if (b.dataset.act === "again") { idx = 0; score = 0; picked = -1; }
    else if (b.dataset.act === "other") { cur = null; }
    else return;
    quiz();
    const f = sec.querySelector("#hocQ button:not([disabled])"); if (f && !b.dataset.opt) f.focus({ preventScroll: true });
  });
  sec.addEventListener("submit", e => { if (e.target.id === "hocReg") regSubmit(e) });
  new MutationObserver(shell).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  shell();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

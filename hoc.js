/* Du Hàn An — Học tiếng Hàn: lộ trình TOPIK, tài liệu chính thức miễn phí, câu hỏi luyện tập (v1 · 2026-12-05)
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
vi: { nav: "Học tiếng Hàn", h: "Học tiếng Hàn – lộ trình TOPIK", sub: "TOPIK càng cao thì càng nhiều trường nhận và học phí càng giảm. Đây là lộ trình, tài liệu chính thức miễn phí và câu hỏi luyện tập.",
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
ko: { nav: "한국어 공부", h: "한국어 공부 — TOPIK 로드맵", sub: "TOPIK 급수가 높을수록 지원 가능한 학교가 늘고 등록금 감면도 커집니다. 로드맵, 무료 공식 자료, 연습 문제를 모았습니다.",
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

function css() {
  const s = document.createElement("style");
  s.textContent = "#hoc h3{font-size:17px;margin:22px 0 8px}#hoc ol.hr{margin:0;padding:0;list-style:none;counter-reset:s}#hoc ol.hr li{counter-increment:s;position:relative;padding:10px 0 10px 40px;border-top:1px solid var(--line,#e3e6f0)}#hoc ol.hr li:first-child{border-top:0}#hoc ol.hr li::before{content:counter(s);position:absolute;left:0;top:10px;width:28px;height:28px;border-radius:50%;background:var(--pale,#eef2ff);display:grid;place-items:center;font-weight:700;font-size:14px}#hoc ol.hr b{display:block}#hoc .hl{display:flex;flex-wrap:wrap;gap:8px 16px;margin-top:10px;font-size:14px}#hoc ul.hs{margin:0;padding-left:20px}#hoc ul.hs li{margin:6px 0}#hoc .hsets{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}#hoc .hsets button,#hoc .hopt button{font:inherit;text-align:left;border:1px solid var(--line,#d5d9e6);background:var(--card,#fff);color:var(--ink,#111);border-radius:12px;padding:10px 14px;min-height:44px;cursor:pointer}#hoc .hsets small{display:block;color:var(--mute,#667)}#hoc .hq{font-size:22px;font-weight:700;margin:10px 0 4px;word-break:keep-all}#hoc .hopt{display:grid;gap:8px;margin-top:12px}#hoc .hopt button[disabled]{cursor:default;color:var(--mute,#555)}#hoc .hopt button.ok,#hoc .hopt button.no{color:#111}#hoc .hopt button.ok{border-color:var(--green,#1a7f4b);background:#eaf7ef;opacity:1;font-weight:700}#hoc .hopt button.no{border-color:var(--red,#c0392b);background:#fdeeee;opacity:1}#hoc .hfb{margin-top:12px}#hoc .hfb b.ok{color:var(--green,#1a7f4b)}#hoc .hfb b.no{color:var(--red,#c0392b)}#hoc .hbar{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}#hoc .hres{font-size:28px;font-weight:700;margin:6px 0}";
  document.head.appendChild(s);
}

function shell() {
  const t = TX[lg()];
  const nav = document.getElementById("hocNav"); if (nav) nav.textContent = t.nav;
  const el = document.getElementById("hoc"); if (!el) return;
  el.innerHTML =
    `<h2>${esc(t.h)}</h2><p class="sub">${esc(t.sub)}</p>` +
    `<h3>${esc(t.rH)}</h3><ol class="hr">${t.r.map(r => `<li><b>${esc(r[0])}</b>${esc(r[1])}</li>`).join("")}</ol>` +
    `<div class="hl"><a href="#check">${esc(t.rLink1)}</a><a href="#loi">${esc(t.rLink2)}</a></div>` +
    `<h3>${esc(t.sH)}</h3><ul class="hs">${t.s.map((r, i) => `<li><a href="${LINKS[i]}">${esc(r[0])}</a> – ${esc(r[1])}</li>`).join("")}</ul>` +
    `<h3>${esc(t.qH)}</h3><div id="hocQ" aria-live="polite"></div><p class="note" style="margin-top:12px">${esc(t.qNote)}</p>`;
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
  new MutationObserver(shell).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  shell();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

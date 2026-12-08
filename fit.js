/* Du Hàn An – fit.js (2026-12-06)
   1) "Trường hợp với bạn": lọc trường theo TOPIK + ngân sách, tính học phí năm đầu sau học bổng TOPIK
   2) Khối "chi phí thực tế" + ngày đối chiếu + nút chia sẻ trong phần kiểm tra trường
   3) Lịch tuyển sinh, trang dành cho phụ huynh, thanh menu cho màn hình máy tính
   Dữ liệu lấy từ window.DX (index.html). Không gửi dữ liệu nào ra ngoài. */
(() => {
"use strict";
const D = window.DX; if (!D) return;
const { R, SCH, esc } = D;
const $ = id => document.getElementById(id);
const lg = () => document.documentElement.lang === "ko" ? "ko" : "vi";
const CHECKED = "08/12/2026";          // lần đối chiếu dữ liệu gần nhất (cập nhật khi kiểm tra hằng tuần)
/* Trường công bố học phí bằng USD: quy đổi theo tỷ giá bình quân của năm trường cập nhật số liệu (ước tính) */
const USD_Y = { 2023: 1305, 2024: 1365, 2025: 1420, 2026: 1480 }, usdOf = h => { const y = +String(h[14] || "").slice(0, 4); return USD_Y[y] || (y && y < 2023 ? 1250 : 1480) };
const SITE = "https://duhanan.com/";

/* TOPIK tối thiểu để nộp hồ sơ hệ tiếng Hàn (ngành thông thường), theo tài liệu tuyển sinh từng trường.
   [cấp tối thiểu, 1 = có đường khác khi chưa đủ: thi riêng / khóa tiếng của trường / Sejong / phỏng vấn] */
const MIN = {
"가천대학교": [0], "가톨릭대학교": [3, 1], "경북대학교": [3, 1], "경상국립대학교": [3, 1], "경성대학교": [4, 1], "경희대학교": [3, 1], "계명대학교": [3, 1],
"고려대학교": [1, 1], "국민대학교": [1, 1], "남서울대학교": [3, 1], "동국대학교": [3, 1], "동아대학교": [3, 1], "배재대학교": [3, 1], "부산대학교": [3, 1],
"삼육대학교": [3, 1], "서강대학교": [3, 1], "서울대학교": [3, 1], "서울시립대학교": [3, 1], "서정대학교": [3, 1], "선문대학교": [3, 1],
"성균관대학교": [0], "세종대학교": [3, 1], "숭실대학교": [3, 1], "연세대학교(미래)": [3], "우송대학교": [3, 1], "이화여자대학교": [0],
"인천대학교": [3], "전북대학교": [2, 1], "중앙대학교": [0], "청주대학교": [0], "한동대학교": [0], "한림대학교": [2, 1],
"한성대학교": [3, 1], "한양대학교": [4], "한양대학교(ERICA)": [3, 1], "홍익대학교": [1, 1]
};
/* Hạn nộp đã đối chiếu với thông báo tuyển sinh của trường */
const DL = [
 { n: "청주대학교", vi: "Nộp hồ sơ trực tuyến – kỳ tháng 3/2027", ko: "서류제출(온라인 접수) – 2027학년도 전기", a: "2026-12-01", b: "2026-12-24", u: "https://www.cju.ac.kr/intl/selectBbsNttView.do?bbsNo=901&nttNo=153025" },
 { n: "계명대학교", vi: "Nộp hồ sơ đợt 2 – kỳ xuân 2027", ko: "2차 원서접수 – 2027학년도 봄학기", a: "2026-11-30", b: "2027-01-04", u: "https://www1.kmu.ac.kr/uni/eng/file/2027AdmissionGuidelines.pdf" },
 { n: "국민대학교", vi: "Tân sinh viên đợt 3 – kỳ 1 năm 2027", ko: "신입학 3차 – 2027학년도 1학기", a: "2026-12-07", b: "2026-12-29", u: "https://iat.kookmin.ac.kr/admission/community/notice/666" },
 { n: "동국대학교", vi: "Đăng ký trực tuyến đợt 2 – kỳ 1 năm 2027", ko: "2차 원서접수(인터넷) – 2027학년도 1학기", a: "2026-12-10", b: "2026-12-28", u: "https://www.dongguk.edu/article/INTSTUNOTICE/detail/26767141" },
 { n: "숭실대학교", vi: "Đăng ký trực tuyến đợt 3 – kỳ 1 năm 2027", ko: "인터넷 원서접수 3차 – 2027학년도 1학기", a: "2026-12-28", b: "2026-12-30", u: "https://iphak.ssu.ac.kr/mojip/req.asp?flag=7&page_no=1_6_2" }
];

const TX = {
vi: {
 nav: "Trường hợp với bạn", navL: "Lịch tuyển sinh", navP: "Phụ huynh",
 h: "Trường nào hợp với bạn?", sub: "Chọn TOPIK và ngân sách của bạn. Chúng tôi lọc các trường đã đối chiếu điều kiện tuyển sinh và tính học phí năm đầu sau học bổng TOPIK.",
 k: "TOPIK của bạn", k0: "Chưa có", b: "Học phí năm đầu tối đa", bAny: "Không giới hạn", bN: n => `Đến ${n} triệu ₫`,
 r: "Khu vực", rAny: "Tất cả", rS: "Seoul và lân cận", rO: "Các tỉnh, thành khác",
 sum: (n, a, q, all) => `Nộp được ngay: ${n} trường${a ? ` · Vẫn có cách nộp: ${a} trường` : ""}${q ? ` · Đang cập nhật: ${q} trường` : ""} (trong ${all} trường đã đối chiếu).`,
 altH: "“Vẫn có cách nộp” nghĩa là gì?", altL: ["Trường yêu cầu TOPIK cao hơn mức bạn chọn, nhưng nhận thêm cách chứng minh tiếng Hàn khác. Bạn vẫn có cơ hội.", "Các cách thường gặp: thi tiếng Hàn riêng của trường; học xong khóa tiếng Hàn của trường (visa D-4) rồi chuyển lên đại học; chứng chỉ Sejong hoặc KIIP; phỏng vấn.", "Mỗi trường nhận cách khác nhau. Hãy bấm vào tên trường để xem điều kiện đã đối chiếu, hoặc hỏi tư vấn viên."],
 qTag: "Điều kiện TOPIK: đang cập nhật tài liệu mới nhất", est: "ước tính", usd: "quy đổi từ USD",
 howH: "Cách tính và lưu ý", how: ["Số tiền hiển thị là ước tính để so sánh, chưa phải thông báo học phí của trường.", "Cách tính: học phí kỳ 1 đã trừ học bổng TOPIK + học phí kỳ 2 tính đủ. Từ kỳ 2, nhiều trường xét học bổng theo điểm học tập nên số thực tế có thể thấp hơn.", "Chưa gồm ký túc xá, sinh hoạt phí, phí hồ sơ và vé máy bay.", "Trường công bố học phí bằng USD được quy đổi sang KRW rồi sang đồng nên có sai số. Tỷ giá KRW lấy ở phần “Tính chi phí”.", "Khi bạn làm hồ sơ thật, chúng tôi kiểm tra lại học phí và học bổng thực tế với trường trước khi bạn nộp học phí cho trường."],
 real: "Khi làm hồ sơ thật, chúng tôi kiểm tra lại số tiền thực tế với trường.", low: v => ` Học phí năm đầu thấp nhất ${v}.`,
 none: "Chưa có trường phù hợp với lựa chọn này. Hãy thử nới ngân sách hoặc khu vực.",
 ok: "Đủ điều kiện TOPIK", ok0: "Nộp được khi chưa có TOPIK", alt: n => `Trường cần TOPIK ${n} – vẫn có cách nộp`, no: n => `Cần TOPIK ${n}`,
 yr: "học phí năm đầu sau học bổng", yr0: "học phí năm đầu", noT: "Học phí: đang cập nhật tài liệu mới nhất",
 sch: (p, f) => `Học bổng TOPIK: giảm ${p}${f ? " kỳ đầu" : ""}`, star: "Học bổng theo điểm xét tuyển",
 more: n => `Xem thêm ${n} trường`, need: (k, n) => `Đạt TOPIK ${k} sẽ mở thêm ${n} trường:`, learn: "Học tiếng Hàn miễn phí",
 cta: "Nhờ tư vấn viên kiểm tra miễn phí", share: "Gửi kết quả cho bạn bè", shareS: "Gửi trường này cho bạn bè", shareP: "Gửi trang này cho bố mẹ",
 copied: "Đã sao chép. Hãy dán vào Zalo để gửi.", sT: (k, n, v) => `${k}, mình nộp được ${n} trường đại học Hàn Quốc được chứng nhận${v ? `, học phí năm đầu từ ${v}` : ""}. Xem trên Du Hàn An:`,
 sS: n => `Xem thông tin trường ${n} (chứng nhận, điều kiện TOPIK, học phí) trên Du Hàn An:`, sP: "Bố mẹ xem giúp con: thông tin du học Hàn Quốc an toàn, chi phí và những điều cần tránh.",
 note: "Học phí theo số liệu trường đăng trên Study in Korea. Hãy xem thông báo tuyển sinh của trường trước khi nộp.",
 vH: "Chi phí thực tế năm đầu", vSem: (p) => `Học phí 2 kỳ, đã trừ học bổng kỳ đầu (giảm ${p})`, vFull: "Học phí 2 kỳ (chưa có học bổng TOPIK ở mức này)", vLive: v => `Cộng sinh hoạt phí 12 tháng: ${v}`,
 vChk: d => `✔ Điều kiện TOPIK: đã đối chiếu tài liệu của trường (${d})`, vUpd: d => ` · Số liệu Study in Korea: trường cập nhật ${d}`, vNoT: "Học phí: đang cập nhật tài liệu mới nhất. Khi làm hồ sơ thật, chúng tôi kiểm tra số tiền thực tế với trường.",
 chk: d => `Dữ liệu được đối chiếu lần cuối: ${d}`, tr: n => `${n} triệu ₫`,
 lH: "Lịch tuyển sinh", lSub: "Hạn nộp đã đối chiếu với thông báo của trường và lịch nhận hồ sơ theo tháng.",
 lD: "Hạn nộp sắp tới (đã đối chiếu)", lOpen: n => n > 0 ? `Đang nhận – còn ${n} ngày` : "Đang nhận – hôm nay là hạn cuối", lSoon: n => `Mở sau ${n} ngày`, lSrc: "thông báo của trường", lNoD: "Hiện chưa có hạn nộp nào đã đối chiếu. Hãy xem lịch theo tháng bên dưới.",
 lM: "Trường thường nhận hồ sơ theo tháng", lMo: n => `Th${n}`, lMn: (m, n) => `Tháng ${m}: ${n} trường thường nhận hồ sơ`, lNo: "Chưa có trường nào ghi nhận trong tháng này.",
 lNote: "Lịch theo tháng lấy từ Study in Korea, chỉ để tham khảo. Ngày chính xác thay đổi theo từng kỳ.", lTin: "Nhận tin khi trường mở đợt tuyển sinh",
 pH: "Dành cho phụ huynh", pSub: "Những điều bố mẹ cần biết trước khi cho con du học Hàn Quốc.",
 p: (a, b) => [
  ["Trường có an toàn không?", `Chính phủ Hàn Quốc công bố danh sách trường được chứng nhận và trường bị hạn chế cấp visa. Năm nay có ${a} trường bị hạn chế visa hệ đại học và ${b} trường bị hạn chế hệ học tiếng. Trước khi nộp tiền, bố mẹ hãy nhập tên trường vào ô kiểm tra ở đầu trang.`],
  ["Chi phí thật sự là bao nhiêu?", "Gồm học phí 2 kỳ, ký túc xá hoặc tiền nhà, sinh hoạt phí và phí hồ sơ, vé máy bay. Trang này tính học phí năm đầu của từng trường sau học bổng TOPIK. Bố mẹ nên yêu cầu mọi khoản thu đều có hóa đơn, chứng từ."],
  ["Con có được làm thêm không?", "Được, nhưng có giới hạn. Sau 6 tháng nhập cảnh và đủ điều kiện chuyên cần, sinh viên xin phép làm thêm. Sinh viên đại học năm 1–2 có TOPIK 3 được làm 25 giờ mỗi tuần trong học kỳ. Làm thêm không phép có thể bị hủy visa."],
  ["Điều gì khiến hồ sơ visa bị từ chối?", "Lý do phổ biến nhất là chứng minh tài chính không minh bạch. Tiền phải thật sự của gia đình, rõ nguồn gốc. Không ai có thể “bao đậu visa”: quyết định thuộc về cơ quan lãnh sự Hàn Quốc."],
  ["Du Hàn An làm gì và không làm gì?", "Chúng tôi cung cấp thông tin miễn phí cho học sinh và kết nối trực tiếp với trường đại học Hàn Quốc mà học sinh chọn. Chúng tôi không thu phí của học sinh, không hứa bao đậu visa và không giữ giấy tờ gốc. Khi xác minh, chúng tôi chỉ xem và đối chiếu bản gốc tại buổi gặp."]
 ],
 pUnit: "Đơn vị vận hành: Công ty TNHH NUTERRA VIETNAM (đang thành lập), Hà Nội.", pCta: "Đăng ký tư vấn miễn phí", pChk: "Kiểm tra trường ngay",
 bar: [["#check", "Kiểm tra trường"], ["#fit", "Trường hợp với bạn"], ["#loi", "Học bổng"], ["#lich", "Lịch tuyển sinh"], ["#hoc", "Học tiếng Hàn"], ["#phu", "Phụ huynh"]], barCta: "Tư vấn miễn phí"
},
ko: {
 nav: "내게 맞는 학교", navL: "모집 일정", navP: "학부모",
 h: "내게 맞는 학교는?", sub: "TOPIK과 예산을 고르면, 모집요강을 대조한 학교 가운데 지원 가능한 곳과 TOPIK 장학금을 뺀 첫해 학비를 보여 줍니다.",
 k: "내 TOPIK", k0: "없음", b: "첫해 학비 상한", bAny: "제한 없음", bN: n => `${n * 100}만 동 이하`,
 r: "지역", rAny: "전체", rS: "서울·수도권", rO: "그 외 지역",
 sum: (n, a, q, all) => `바로 지원 가능: ${n}곳${a ? ` · 지원할 방법 있음: ${a}곳` : ""}${q ? ` · 자료 업데이트 중: ${q}곳` : ""} (대조를 마친 ${all}곳 중).`,
 altH: "「지원할 방법 있음」이란?", altL: ["대학이 요구하는 TOPIK 급수는 더 높지만, 한국어 능력을 증명하는 다른 방법도 받는 학교입니다. 기회가 있습니다.", "흔한 방법: 대학 자체 한국어시험, 대학 한국어과정(D-4 비자) 수료 후 학부 진학, 세종학당·사회통합프로그램 수료, 면접.", "받는 방법은 학교마다 다릅니다. 학교 이름을 눌러 대조한 기준을 보거나 담당자에게 문의하세요."],
 qTag: "TOPIK 기준: 최신 자료 업데이트 중", est: "추정", usd: "달러 환산",
 howH: "계산 방법과 유의사항", how: ["표시 금액은 비교를 위한 추정치이며, 대학이 고지한 학비가 아닙니다.", "계산: 1학기 학비(TOPIK 장학금 반영) + 2학기 학비(전액). 2학기부터는 많은 대학이 성적에 따라 장학금을 주므로 실제 금액은 더 낮을 수 있습니다.", "기숙사비, 생활비, 서류 비용, 항공권은 포함되지 않았습니다.", "달러로 공개된 학비는 원화로 환산한 뒤 동으로 바꿔 오차가 있습니다. 원화 환율은 「비용 계산」 칸의 값을 씁니다.", "실제 지원을 진행할 때는 대학에 학비를 내기 전에 담당자가 대학에 학비와 장학금 실제 금액을 다시 확인합니다."],
 real: "실제 지원을 진행할 때 대학에 실제 금액을 다시 확인합니다.", low: v => ` 첫해 학비 최저 ${v}.`,
 none: "이 조건에 맞는 학교가 아직 없습니다. 예산이나 지역을 넓혀 보세요.",
 ok: "TOPIK 요건 충족", ok0: "TOPIK 없이 지원 가능", alt: n => `대학 기준 TOPIK ${n}급 – 지원할 방법 있음`, no: n => `TOPIK ${n}급 필요`,
 yr: "장학금 반영 첫해 학비", yr0: "첫해 학비", noT: "학비: 최신 자료 업데이트 중",
 sch: (p, f) => `TOPIK 장학금: ${f ? "첫 학기 " : ""}${p} 감면`, star: "입학성적 기준 장학금",
 more: n => `${n}곳 더 보기`, need: (k, n) => `TOPIK ${k}급을 따면 ${n}곳이 더 열립니다:`, learn: "무료 한국어 학습",
 cta: "담당자에게 무료 확인 받기", share: "결과를 친구에게 보내기", shareS: "이 학교를 친구에게 보내기", shareP: "이 페이지를 부모님께 보내기",
 copied: "복사했습니다. Zalo에 붙여넣어 보내세요.", sT: (k, n, v) => `${k} 한국 인증대학 ${n}곳에 지원할 수 있습니다${v ? `. 첫해 학비 ${v}부터` : ""}. Du Hàn An에서 보기:`,
 sS: n => `${n} 정보(인증 여부, TOPIK 기준, 학비)를 Du Hàn An에서 보기:`, sP: "부모님께: 안전한 한국 유학 정보, 비용, 피해야 할 것들을 확인해 보세요.",
 note: "학비는 대학이 Study in Korea에 올린 자료입니다. 지원 전 해당 대학 모집요강을 확인하세요.",
 vH: "첫해 실부담 학비", vSem: (p) => `2개 학기 학비, 첫 학기 장학금(${p} 감면) 반영`, vFull: "2개 학기 학비 (이 급수에는 TOPIK 장학금 없음)", vLive: v => `생활비 12개월 포함: ${v}`,
 vChk: d => `✔ TOPIK 기준: 대학 자료와 대조함 (${d})`, vUpd: d => ` · Study in Korea 자료: 대학 수정일 ${d}`, vNoT: "학비: 최신 자료 업데이트 중입니다. 실제 지원을 진행할 때 대학에 실제 금액을 확인합니다.",
 chk: d => `자료 최종 대조일: ${d}`, tr: n => `${(n * 100).toLocaleString("ko-KR")}만 동`,
 lH: "모집 일정", lSub: "대학 공지와 대조한 접수 마감과, 달마다 접수가 열리는 학교를 모았습니다.",
 lD: "다가오는 접수 마감 (대조 완료)", lOpen: n => n > 0 ? `접수 중 – ${n}일 남음` : "접수 중 – 오늘 마감", lSoon: n => `${n}일 뒤 시작`, lSrc: "대학 공지", lNoD: "지금은 대조를 마친 접수 일정이 없습니다. 아래 월별 일정을 참고하세요.",
 lM: "월별로 접수가 열리는 학교", lMo: n => `${n}월`, lMn: (m, n) => `${m}월: 보통 ${n}곳이 접수`, lNo: "이 달에 기록된 학교가 없습니다.",
 lNote: "월별 일정은 Study in Korea 자료로, 참고용입니다. 정확한 날짜는 학기마다 달라집니다.", lTin: "모집이 열리면 소식 받기",
 pH: "학부모님께", pSub: "자녀를 한국에 유학 보내기 전에 부모님이 알아 두실 내용입니다.",
 p: (a, b) => [
  ["학교는 안전한가요?", `한국 정부는 인증대학과 비자 발급 제한 대학 명단을 공개합니다. 올해 학위과정 비자 제한 대학은 ${a}곳, 어학연수 제한 대학은 ${b}곳입니다. 돈을 내기 전에 맨 위 확인 칸에 학교 이름을 넣어 보세요.`],
  ["실제 비용은 얼마인가요?", "학비 2개 학기, 기숙사나 월세, 생활비, 서류 비용과 항공권이 듭니다. 이 사이트는 학교별로 TOPIK 장학금을 뺀 첫해 학비를 계산해 줍니다. 모든 납부에는 영수증과 증빙을 요구하세요."],
  ["아르바이트를 할 수 있나요?", "가능하지만 제한이 있습니다. 입국 6개월 뒤 출석 요건을 채우면 시간제 취업 허가를 신청합니다. 학부 1~2학년은 TOPIK 3급이 있으면 학기 중 주 25시간까지 가능합니다. 허가 없이 일하면 비자가 취소될 수 있습니다."],
  ["비자가 거절되는 이유는?", "가장 흔한 이유는 불투명한 재정 증명입니다. 돈은 실제 가족 돈이어야 하고 출처가 분명해야 합니다. 「비자 보장」은 누구도 할 수 없습니다. 발급은 한국 영사기관이 결정합니다."],
  ["Du Hàn An은 무엇을 하고, 무엇을 하지 않나요?", "학생에게 무료로 정보를 제공하고, 학생이 고른 한국 대학과 직접 연결합니다. 학생에게 비용을 받지 않고, 비자 보장을 약속하지 않으며, 원본 서류를 보관하지 않습니다. 확인할 때는 미팅에서 원본을 보고 대조만 합니다."]
 ],
 pUnit: "운영: NUTERRA VIETNAM 유한회사(설립 중), 하노이.", pCta: "무료 상담 신청", pChk: "학교 확인하기",
 bar: [["#check", "학교 확인"], ["#fit", "내게 맞는 학교"], ["#loi", "장학금"], ["#lich", "모집 일정"], ["#hoc", "한국어 학습"], ["#phu", "학부모"]], barCta: "무료 상담"
}};
const x = k => TX[lg()][k];

/* ---------- tính toán ---------- */
const st = { k: 0, b: 0, r: "", all: false, m: new Date().getMonth() + 1 };
const KS = [0, 2, 3, 4, 5, 6];
const kLead = k => { const n = k === 2 ? "1–2" : k; return lg() === "ko" ? (k === 0 ? "TOPIK 없이도" : `TOPIK ${n}급으로`) : (k === 0 ? "Dù chưa có TOPIK" : `Với TOPIK ${n}`) };
const kOpt = sel => KS.map(k => `<option value="${k}"${k === sel ? " selected" : ""}>${k === 0 ? esc(x("k0")) : k === 2 ? "TOPIK 1–2" : "TOPIK " + k}</option>`).join("");
const tui = h => { const t = h[12]; if (!t) return null; const f = t[2] === "W" ? 1 : usdOf(h); return [t[0] * f, t[1] * f] };
const schOf = (name, k) => {
  const s = SCH.find(v => v[0] === name); if (!s) return null;
  const v = s[1](k); if (!v) return null;
  if (v === "★") return { star: 1 };
  const p = String(v).match(/(\d+)\s*%/), w = String(v).match(/₩([\d,]+)/);
  return { pct: p ? +p[1] : 0, won: w ? +w[1].replace(/,/g, "") : 0, first: /①/.test(v), txt: p ? p[1] + "%" : w ? "₩" + w[1] : "" };
};
const net = (h, k) => {
  const t = tui(h), s = schOf(h[0], k);
  if (!t) return { s, year: null };
  const cut = v => !s || s.star ? v : Math.max(0, s.won ? v - s.won : v * (1 - s.pct / 100));
  return { s, year: [cut(t[0]) + t[0], cut(t[1]) + t[1]], on: !!(s && !s.star && (s.pct || s.won)), usd: h[12][2] !== "W" };
};
const elig = (name, k) => { const m = MIN[name]; if (!m) return { c: "q" }; return k >= m[0] ? { c: "ok", min: m[0] } : { c: m[1] ? "alt" : "no", min: m[0] } };
const tr = krw => Math.round(krw * D.rate() / 1e6);
const money = a => { const lo = tr(a[0]), hi = tr(a[1]); return "≈ " + (lo === hi ? x("tr")(lo) : lg() === "ko" ? `${(lo * 100).toLocaleString("ko-KR")}만 – ${x("tr")(hi)}` : `${lo} – ${x("tr")(hi)}`) };
const pool = () => R.filter(h => h[2] === "c" && h[18]);
const inRegion = h => !st.r || (st.r === "s" ? ["SE", "GG", "IC"].includes(h[9]) : !["SE", "GG", "IC"].includes(h[9]));

function compute() {
  const rowsAll = pool().filter(inRegion).map(h => ({ h, e: elig(h[0], st.k), n: net(h, st.k) }));
  const fits = rowsAll.filter(r => r.e.c !== "no" && (!st.b || (r.n.year && tr(r.n.year[0]) <= st.b)));
  const ord = r => (r.e.c === "ok" ? 0 : r.e.c === "alt" ? 1 : 2) * 1e12 + (r.n.year ? r.n.year[0] : 9e11);
  fits.sort((a, b) => ord(a) - ord(b));
  const next = KS.find(k => k > st.k && k >= 3), locked = next ? rowsAll.filter(r => r.e.c === "no" && r.e.min <= next) : [];
  /* trường chưa rõ mức TOPIK tối thiểu (e.c === "q") vẫn hiện trong danh sách, ghi "đang cập nhật" */
  return { fits, next, locked };
}

/* ---------- chia sẻ ---------- */
async function share(text, url, out) {
  if (window.DHShare) { window.DHShare.open(text, url); return }   /* bảng chọn kênh của share.js */
  try { if (navigator.share) { await navigator.share({ title: "Du Hàn An", text, url }); return } } catch (e) { if (e && e.name === "AbortError") return }
  let ok = false;
  try { await navigator.clipboard.writeText(text + " " + url); ok = true } catch (e) {}
  if (out) out.textContent = ok ? x("copied") : text + " " + url;
}
const link = (q, hash) => SITE + (q ? "?" + q : "") + "#" + hash;

/* ---------- 1) trường hợp với bạn ---------- */
function chipSch(n) {
  const s = n.s; if (!s) return "";
  return `<span>${esc(s.star ? x("star") : x("sch")(s.txt, s.first))}</span>`;
}
function card(r) {
  const { h, e, n } = r, L = lg();
  const tag = e.c === "q" ? x("qTag") : e.c === "ok" ? (e.min === 0 && st.k === 0 ? x("ok0") : x("ok")) : e.c === "alt" ? x("alt")(e.min) : x("no")(e.min);
  const lab = n.year ? (n.on ? x("yr") : x("yr0")) + " · " + x("est") + (n.usd ? " · " + x("usd") : "") : "";
  const reg = (() => { try { return (L === "ko" ? KO_RN : VI_RN)[h[9]] || "" } catch (er) { return "" } })();
  return `<div class="fc"><div class="fh"><a href="#check" data-s="${esc(h[0])}">${esc(h[0])}</a><small>${esc(L === "ko" ? reg : (h[6] ? titleCase(h[6]) + (reg ? " · " + reg : "") : reg))}</small></div>` +
    `<div class="chips"><span class="f${e.c}">${esc(tag)}</span>${chipSch(n)}</div>` +
    (n.year ? `<div class="fp"><b>${esc(money(n.year))}</b><small>${esc(lab)}</small></div>` : `<div class="fp"><small>${esc(x("noT"))}</small></div>`) + `</div>`;
}
const VI_RN = { SE: "Seoul", BS: "Busan", DG: "Daegu", IC: "Incheon", GJ: "Gwangju", DJ: "Daejeon", US: "Ulsan", SJ: "Sejong", JJ: "Jeju", GG: "Gyeonggi", GW: "Gangwon", CB: "Chungbuk", CN: "Chungnam", JB: "Jeonbuk", JN: "Jeonnam", GB: "Gyeongbuk", GN: "Gyeongnam" };
const KO_RN = { SE: "서울", BS: "부산", DG: "대구", IC: "인천", GJ: "광주", DJ: "대전", US: "울산", SJ: "세종", JJ: "제주", GG: "경기", GW: "강원", CB: "충북", CN: "충남", JB: "전북", JN: "전남", GB: "경북", GN: "경남" };
const titleCase = s => String(s).toLowerCase().replace(/(^|[\s(-])([a-z])/g, (m, a, b) => a + b.toUpperCase()).replace(/\bOf\b/g, "of").replace(/\bAnd\b/g, "and").replace(/\bErica\b/g, "ERICA");

function fit() {
  const el = $("fit"); if (!el) return;
  const { fits, next, locked } = compute(), all = pool().length, show = st.all ? fits : fits.slice(0, 8);
  const okN = fits.filter(r => r.e.c === "ok").length, altC = fits.filter(r => r.e.c === "alt").length, qC = fits.length - okN - altC, lowRow = fits.filter(r => r.n.year && r.e.c === "ok")[0];
  $("fitNav").textContent = x("nav");
  el.innerHTML = `<h2>${esc(x("h"))}</h2><p class="sub">${esc(x("sub"))}</p>` +
    `<div class="grid"><div><label for="fitK">${esc(x("k"))}</label><select id="fitK">${kOpt(st.k)}</select></div>` +
    `<div><label for="fitB">${esc(x("b"))}</label><select id="fitB">${[0, 80, 120, 160, 200].map(v => `<option value="${v}"${v === st.b ? " selected" : ""}>${esc(v ? x("bN")(v) : x("bAny"))}</option>`).join("")}</select></div>` +
    `<div><label for="fitR">${esc(x("r"))}</label><select id="fitR">${[["", "rAny"], ["s", "rS"], ["o", "rO"]].map(v => `<option value="${v[0]}"${v[0] === st.r ? " selected" : ""}>${esc(x(v[1]))}</option>`).join("")}</select></div></div>` +
    `<div class="out fsum" aria-live="polite"><b>${esc(x("sum")(okN, altC, qC, all))}</b>${lowRow ? esc(x("low")(money(lowRow.n.year)).replace(/\.$/, "") + " (" + x("est") + ").") : ""}</div>` +
    (altC ? `<details class="fwhy"><summary>${esc(x("altH"))}</summary><ul>${x("altL").map(v => `<li>${esc(v)}</li>`).join("")}</ul></details>` : "") + `` +
    (fits.length ? `<div class="fl">${show.map(card).join("")}</div>` : `<p class="note" style="margin-top:12px">${esc(x("none"))}</p>`) +
    (fits.length > show.length ? `<button type="button" class="btn2" data-fa="more">${esc(x("more")(fits.length - show.length))}</button>` : "") +
    (locked.length ? `<div class="out fneed"><b>${esc(x("need")(next, locked.length))}</b><div class="chips">${locked.slice(0, 14).map(r => `<span><a href="#check" data-s="${esc(r.h[0])}">${esc(r.h[0])}</a></span>`).join("")}</div><a class="btn alt" href="#hoc" style="margin-top:12px">${esc(x("learn"))}</a></div>` : "") +
    `<div class="cta after"><a class="btn" href="#apply" data-go="fit">${esc(x("cta"))}</a><button type="button" class="btn alt" data-fa="share">${esc(x("share"))}</button></div>` +
    `<p class="note fmsg" role="status"></p><div class="out fhow"><b>${esc(x("howH"))}</b><ul>${x("how").map(v => `<li>${esc(v)}</li>`).join("")}</ul></div><p class="note" style="margin-top:10px">${esc(x("note"))}</p>`;
}
function fitEvents(el) {
  el.addEventListener("change", e => {
    const t = e.target;
    if (t.id === "fitK") st.k = +t.value; else if (t.id === "fitB") st.b = +t.value; else if (t.id === "fitR") st.r = t.value; else return;
    st.all = false; fit(); extra();
    const f = $(t.id); if (f) f.focus({ preventScroll: true });
  });
  el.addEventListener("click", e => {
    const b = e.target.closest("[data-fa]"); if (!b) return;
    if (b.dataset.fa === "more") { st.all = true; fit(); return }
    const oks = compute().fits.filter(r => r.e.c === "ok"), low = oks.filter(r => r.n.year)[0];
    const q = "t=" + st.k + (st.b ? "&b=" + st.b : "") + (st.r ? "&r=" + st.r : "");
    share(x("sT")(kLead(st.k), oks.length, low ? money(low.n.year) : ""), link(q, "fit"), el.querySelector(".fmsg"));
  });
}

/* ---------- 2) khối trong phần kiểm tra trường ---------- */
function extra() {
  document.querySelectorAll("#verdict .vx").forEach(box => {
    const h = R.find(r => r[0] === box.dataset.n); if (!h) { box.innerHTML = ""; return }
    const n = net(h, st.k), live = D.live() * 12;
    let o = "";
    if (h[2] === "c") {
      o += `<div class="out vxo"><b>${esc(x("vH"))}</b><div class="vxs"><label for="vxK">${esc(x("k"))}</label><select id="vxK">${kOpt(st.k)}</select></div>`;
      if (n.year) o += `<div class="big">${esc(money(n.year))}</div><div class="note"><b>${esc(x("est"))}${n.usd ? " · " + esc(x("usd")) : ""}</b> · ${esc(n.on ? x("vSem")(n.s.txt) : x("vFull"))} · ≈ ${Math.round(n.year[0]).toLocaleString("ko-KR")}${n.year[0] !== n.year[1] ? " – " + Math.round(n.year[1]).toLocaleString("ko-KR") : ""} KRW</div>` +
        (live ? `<div class="note">${esc(x("vLive")(money([n.year[0] + live, n.year[1] + live])))}</div>` : "") + (n.s && n.s.star ? `<div class="note">${esc(x("star"))}</div>` : "") + `<div class="note">${esc(x("real"))}</div>`;
      else o += `<div class="note" style="margin-top:8px">${esc(x("vNoT"))}${n.s && !n.s.star ? " " + esc(x("sch")(n.s.txt, n.s.first)) + "." : ""}</div>`;
      o += `</div>`;
    }
    o += `<p class="note vxd">${h[18] ? esc(MIN[h[0]] ? x("vChk")("12/2026") : x("qTag")) : ""}${h[14] ? esc((h[18] && MIN[h[0]] ? "" : h[18] ? "" : "✔") + x("vUpd")(h[14])) : ""}</p>` +
      `<button type="button" class="btn2" data-vs="1">${esc(x("shareS"))}</button><p class="note vmsg" role="status"></p>`;
    box.innerHTML = o;
  });
}
function extraEvents() {
  const v = $("verdict"); if (!v) return;
  new MutationObserver(() => { if (v.querySelector(".vx:empty")) extra() }).observe(v, { childList: true });
  v.addEventListener("change", e => { if (e.target.id === "vxK") { st.k = +e.target.value; extra(); fit(); const f = $("vxK"); if (f) f.focus({ preventScroll: true }) } });
  v.addEventListener("click", e => {
    const b = e.target.closest("[data-vs]"); if (!b) return;
    const box = b.closest(".vx"), n = box.dataset.n;
    share(x("sS")(n), link("s=" + encodeURIComponent(n), "check"), box.querySelector(".vmsg"));
  });
}

/* ---------- 3) lịch tuyển sinh ---------- */
const MOS = [["jan(uary)?", 1], ["feb(ruary)?", 2], ["mar(ch)?", 3], ["apr(il)?", 4], ["may", 5], ["june?", 6], ["july?", 7], ["aug(ust)?", 8], ["sep(t|tember|temer)?", 9], ["oct(ober)?", 10], ["nov(ember|ermber)?", 11], ["dec(ember)?", 12]];
const monthsOf = s => {
  if (!s) return [];
  const hits = [], re = new RegExp("\\b(?<e>" + MOS.map(m => m[0].replace(/\(/g, "(?:")).join("|") + ")\\b\\.?|(?<k>\\d{1,2})\\s*월", "gi");
  let m;
  while ((m = re.exec(s))) {
    const n = m.groups.k ? +m.groups.k : MOS.find(v => new RegExp("^" + v[0] + "$", "i").test(m.groups.e))[1];
    if (n >= 1 && n <= 12) hits.push({ n, a: m.index, b: re.lastIndex });
  }
  const set = new Set(hits.map(v => v.n));
  for (let i = 0; i + 1 < hits.length; i++) {
    if (/^\s*([-~–]|to)\s*$/i.test(s.slice(hits[i].b, hits[i + 1].a))) { let c = hits[i].n; while (c !== hits[i + 1].n) { c = c % 12 + 1; set.add(c) } }
  }
  return [...set];
};
let CAL = null;
const cal = () => CAL || (CAL = R.filter(h => h[2] === "c" && h[16]).map(h => ({ h, m: monthsOf(h[16]) })).filter(v => v.m.length));
const days = d => { const t = new Date(); t.setHours(0, 0, 0, 0); const p = d.split("-").map(Number); return Math.round((new Date(p[0], p[1] - 1, p[2]) - t) / 864e5) };
const dm = d => { const p = d.split("-"); return p[2] + "/" + p[1] + "/" + p[0] };
function lich() {
  const el = $("lich"); if (!el) return;
  $("lichNav").textContent = x("navL");
  const live = DL.filter(d => days(d.b) >= 0).sort((a, b) => a.b < b.b ? -1 : 1);
  const list = cal().filter(v => v.m.includes(st.m)).sort((a, b) => (b.h[10] || 0) - (a.h[10] || 0));
  el.innerHTML = `<h2>${esc(x("lH"))}</h2><p class="sub">${esc(x("lSub"))}</p><h3>${esc(x("lD"))}</h3>` +
    (live.length ? `<div class="ld">${live.map(d => { const a = days(d.a), b = days(d.b); return `<div class="lr"><div><a href="#check" data-s="${esc(d.n)}">${esc(d.n)}</a><small>${esc(d[lg()])}</small><small>${dm(d.a)} – ${dm(d.b)} · <a href="${esc(d.u)}">${esc(x("lSrc"))}</a></small></div><span class="${a > 0 ? "falt" : "fok"}">${esc(a > 0 ? x("lSoon")(a) : x("lOpen")(b))}</span></div>` }).join("")}</div>` : `<p class="note">${esc(x("lNoD"))}</p>`) +
    `<h3>${esc(x("lM"))}</h3><div class="lm" role="group">${Array.from({ length: 12 }, (v, i) => `<button type="button" data-m="${i + 1}" aria-pressed="${st.m === i + 1}">${esc(x("lMo")(i + 1))}</button>`).join("")}</div>` +
    `<p class="lc"><b>${esc(x("lMn")(st.m, list.length))}</b></p>` +
    (list.length ? `<div class="ll">${list.slice(0, 40).map(v => `<div><a href="#check" data-s="${esc(v.h[0])}">${esc(v.h[0])}</a><small>${D.loc(v.h[16])}</small></div>`).join("")}</div>` : `<p class="note">${esc(x("lNo"))}</p>`) +
    `<p class="note" style="margin-top:12px">${esc(x("lNote"))}</p><a class="btn alt" href="#tin">${esc(x("lTin"))}</a>`;
}

/* ---------- 4) phụ huynh ---------- */
function phu() {
  const el = $("phu"); if (!el) return;
  $("phuNav").textContent = x("navP");
  const a = R.filter(h => h[2] === "r").length, b = R.filter(h => h[3] === "r").length;
  el.innerHTML = `<h2>${esc(x("pH"))}</h2><p class="sub">${esc(x("pSub"))}</p>` +
    `<div class="pq">${x("p")(a, b).map((v, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(v[0])}</summary><p>${esc(v[1])}</p></details>`).join("")}</div>` +
    `<p class="note" style="margin-top:12px">${esc(x("pUnit"))} ${esc(x("chk")(CHECKED))}</p>` +
    `<div class="cta after"><a class="btn" href="#apply">${esc(x("pCta"))}</a><a class="btn alt" href="#check">${esc(x("pChk"))}</a><button type="button" class="btn alt" data-ps="1">${esc(x("shareP"))}</button></div><p class="note pmsg" role="status"></p>`;
}

/* ---------- 5) thanh menu máy tính + ngày đối chiếu ---------- */
function bar() {
  const el = $("pcbar"); if (!el) return;
  el.innerHTML = `<div class="in"><a class="pb" href="#top"><img src="icons/icon-192.png?v=20261205f" alt="" width="32" height="32">Du Hàn An</a><nav aria-label="Menu">${x("bar").map(v => `<a href="${v[0]}">${esc(v[1])}</a>`).join("")}</nav>${window.DHShare ? `<button type="button" class="btn alt" data-shr="1">${esc(window.DHShare.label())}</button>` : ""}<a class="btn" href="#apply">${esc(x("barCta"))}</a></div>`;
  const c = $("fchk"); if (c) c.textContent = x("chk")(CHECKED);
}

const CSS = "#fit h3,#lich h3{font-size:17px;margin:20px 0 8px}.fsum{margin-top:14px}.fl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr));gap:10px;margin-top:12px}" +
".fc{border:2px solid var(--line);border-radius:18px;padding:14px;display:grid;gap:8px;align-content:start}.fh a{font-weight:700;font-size:16px}.fh small,.fp small,.lr small,.ll small{display:block;font-size:12.5px;color:var(--mute);line-height:1.4}" +
".fc .chips{margin:0}.chips .fok,.lr .fok{background:var(--t4)}.chips .falt,.lr .falt{background:var(--t1)}.chips .fno{background:var(--t3)}.chips .fq{background:var(--pale)}.fwhy{margin-top:10px;border:2px solid var(--line);border-radius:16px;padding:4px 14px}.fwhy summary{cursor:pointer;font-weight:700;padding:8px 0;min-height:44px;display:flex;align-items:center}.fwhy ul,.fhow ul{margin:6px 0 8px;padding-left:20px;font-size:14px}.fwhy li,.fhow li{margin:5px 0}.fhow{margin-top:16px}.fp b{font-family:\"Baloo 2\",\"Be Vietnam Pro\",\"Noto Sans KR\",sans-serif;font-size:22px;line-height:1.2;color:light-dark(#14213D,#FFD84D)}" +
".fneed{margin-top:14px}.fneed .chips span{background:var(--card)}.fmsg:empty,.vmsg:empty,.pmsg:empty{display:none}.fmsg,.vmsg,.pmsg{margin:10px 0 0;overflow-wrap:anywhere}" +
".vx{margin-top:4px}.vxo .big{white-space:normal;font-size:clamp(24px,5vw,34px);line-height:1.2;margin:6px 0 2px}.vxs{display:flex;gap:10px;align-items:center;margin:8px 0 4px}.vxs label{margin:0;flex:none}.vxs select{max-width:190px}.vxd{margin:10px 0 0}" +
".ld{display:grid;gap:8px}.lr{display:flex;gap:10px;justify-content:space-between;align-items:center;border:2px solid var(--line);border-radius:16px;padding:12px}.lr>div>a{font-weight:700}.lr>span{flex:none;border-radius:999px;padding:6px 10px;font-size:12.5px;font-weight:700;text-align:center;max-width:46%}" +
".lm{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}.lm button{font:inherit;font-size:13px;font-weight:600;min-height:44px;border-radius:999px;border:2px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;padding:0 2px}.lm button[aria-pressed=true]{background:var(--blue);border-color:var(--blue);color:#fff}" +
".lc{margin:12px 0 8px}.ll{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));gap:0 18px;max-height:340px;overflow:auto;border-top:1px solid var(--line)}.ll>div{padding:8px 0;border-bottom:1px solid var(--line)}.ll a{font-weight:600}#lich>.btn{margin-top:12px}" +
".pq details{border-top:1px solid var(--line);padding:4px 0}.pq details:last-child{border-bottom:1px solid var(--line)}.pq summary{cursor:pointer;font-weight:700;padding:10px 0;min-height:44px}.pq p{margin:0 0 12px;color:var(--mute)}" +
"#fchk{margin:-10px 4px 18px;text-align:center}#pcbar{display:none}" +
"@media(min-width:760px){.tiles{grid-template-columns:repeat(6,minmax(0,1fr))}}" +
"@media(min-width:1000px){#pcbar{display:block;position:sticky;top:0;z-index:20;background:var(--bg);border-bottom:2px solid var(--line)}#pcbar .in{max-width:calc(1180px + 2*max(5vw,16px));margin:auto;padding:8px max(5vw,16px);display:flex;align-items:center;gap:18px}" +
"#pcbar .pb{display:flex;align-items:center;gap:8px;font-family:\"Baloo 2\",\"Be Vietnam Pro\",\"Noto Sans KR\",sans-serif;font-weight:800;font-size:20px;color:var(--ink);text-decoration:none;flex:none}#pcbar img{border-radius:9px}" +
"#pcbar nav{display:flex;gap:4px;flex:1;flex-wrap:wrap}#pcbar nav a{padding:8px 12px;border-radius:999px;background:none;color:var(--ink);font-size:14px;font-weight:600;text-decoration:none}#pcbar nav a:hover{background:var(--pale)}#pcbar .btn{flex:none;min-height:40px;padding:8px 16px;font-size:14px}" +
"header .brand{visibility:hidden}.top,.hero{max-width:1180px}footer{max-width:calc(1180px + 2*max(5vw,16px))}main{max-width:calc(1180px + 2*max(5vw,16px));display:grid;grid-template-columns:1fr 1fr;gap:0 20px;align-items:start}main>*{grid-column:1/-1}main>#vz,main>#rec,main>#visa,main>#cost,main>#lich,main>#phu{grid-column:auto;align-self:stretch}" +
"main>section,main .tin{scroll-margin-top:72px}}";

function restore() {
  let q; try { q = new URLSearchParams(location.search) } catch (e) { return }
  if (q.has("t")) { const k = +q.get("t"); if (KS.includes(k)) st.k = k }
  if (q.has("b")) { const b = +q.get("b"); if ([80, 120, 160, 200].includes(b)) st.b = b }
  if (q.has("r") && /^[so]$/.test(q.get("r"))) st.r = q.get("r");
  const s = q.get("s");
  if (s && R.some(r => r[0] === s)) setTimeout(() => D.goS(s), 0);
}
function draw() { fit(); lich(); phu(); bar(); extra() }
function init() {
  const home = document.querySelector("main .home"), apply = $("apply"); if (!home || !apply || $("fit")) return;
  const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s);
  const mk = (id, before) => { const e = document.createElement("section"); e.className = "card"; e.id = id; before.parentNode.insertBefore(e, before); return e };
  const f = mk("fit", home), l = mk("lich", apply), p = mk("phu", apply);
  const stats = home.querySelector(".stats"); if (stats) { const c = document.createElement("p"); c.className = "note"; c.id = "fchk"; stats.after(c) }
  const b = document.createElement("div"); b.id = "pcbar"; document.body.insertBefore(b, document.body.firstChild);
  document.body.id = document.body.id || "top";
  restore();
  fitEvents(f); extraEvents();
  l.addEventListener("click", e => { const m = e.target.closest("[data-m]"); if (m) { st.m = +m.dataset.m; lich(); const n = l.querySelector(`[data-m="${st.m}"]`); if (n) n.focus({ preventScroll: true }) } });
  p.addEventListener("click", e => { if (e.target.closest("[data-ps]")) share(x("sP"), link("", "phu"), p.querySelector(".pmsg")) });
  const rate = $("rate"), liv = $("live"); [rate, liv].forEach(i => i && i.addEventListener("input", () => { fit(); extra() }));
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  draw();
  if (location.hash && /^#(fit|lich|phu)$/.test(location.hash)) { const t = $(location.hash.slice(1)); if (t && t.scrollIntoView) t.scrollIntoView() }
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

/* Du Hàn An — lưu đăng ký tư vấn + đăng ký nhận tin + trang quản lý (v2 · 2026-12-05)

   Đăng ký nhận tin (mẫu #tinForm) lưu chung bảng "leads" với term = "news" (không cần đổi bảng).

   BACKEND để trống → chế độ thử: dữ liệu chỉ nằm trong trình duyệt của máy này.
   Điền BACKEND     → lưu vào Supabase (bảng "leads"). Đã kết nối Supabase (dự án Du-Han-An, 2026-12-05): bảng, quyền truy cập và tắt đăng ký công khai đã kiểm thử. Khóa ở dưới là khóa công khai (publishable).

   SQL tạo bảng (chạy một lần trong Supabase, và TẮT đăng ký tài khoản công khai):
     create table leads(
       id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
       name text not null, phone text not null, term text, who text, topik text, school text, lang text,
       status text default 'new', note text default '', agency text default '');
     alter table leads enable row level security;
     create policy "apply"  on leads for insert to anon with check (status = 'new' and note = '' and agency = '');
     create policy "read"   on leads for select to authenticated using (true);
     create policy "update" on leads for update to authenticated using (true);
     create policy "delete" on leads for delete to authenticated using (true);
*/
(() => {
"use strict";
const BACKEND = { url: "https://vbvuokqpjdanwhqpkxfn.supabase.co", key: "sb_publishable_7bKX7Q3AldkRTaW5EQbVBw_dhiKjBFr" };
const CFG = !!(BACKEND.url && BACKEND.key), KEY = "dhaLeads", HASH = "#quan-ly";
let LIVE = CFG;
const ST = ["new", "talk", "ok", "docs", "sent", "done", "drop"];
const WHO = ["g12", "grad", "uni", "bach", "par"];
const TPK = ["0", "1-2", "3", "4", "5-6"];

const TX = {
vi: { who: "Bạn hiện là", w_g12: "Học sinh lớp 12", w_grad: "Đã tốt nghiệp THPT", w_uni: "Sinh viên đại học", w_bach: "Đã tốt nghiệp đại học", w_par: "Phụ huynh",
  none: "Chưa có", sch: "Trường quan tâm (nếu có)",
  fErr: "Vui lòng điền họ tên, số điện thoại hợp lệ và đồng ý điều khoản.", fSent: "Đã gửi! Tư vấn viên sẽ liên hệ với bạn sớm.",
  fDemo: "Chế độ xem trước: đã lưu trên máy này, chưa gửi về máy chủ.", fFail: "Gửi không thành công. Vui lòng thử lại.",
  tErr: "Vui lòng điền họ tên, số Zalo hợp lệ và đồng ý điều khoản.", tSent: "Đã đăng ký! Khi có tin mới, chúng tôi sẽ nhắn cho bạn qua Zalo.",
  k_all: "Tất cả", k_lead: "Đăng ký tư vấn", k_news: "Nhận tin", k_hoc: "Học viên tiếng Hàn", kind: "Loại đăng ký",
  staff: "Dành cho nhân viên", title: "Quản lý đăng ký tư vấn", back: "← Trang học sinh",
  mDemo: "Chế độ thử: dữ liệu chỉ lưu trong trình duyệt của máy này, chưa kết nối máy chủ và chưa có đăng nhập.",
  mLive: "Đã kết nối máy chủ. Chỉ nhân viên đã đăng nhập mới xem được dữ liệu.",
  mPrev: "Bản xem trước: màn hình này không gửi được về máy chủ nên dữ liệu chỉ lưu trên máy này. Ở địa chỉ chính thức, dữ liệu sẽ được lưu về máy chủ.",
  s_all: "Tất cả", s_new: "Mới", s_talk: "Đang tư vấn", s_ok: "Đạt vòng online", s_docs: "Đã xem hồ sơ gốc", s_sent: "Đã liên hệ trường", s_done: "Đã nhập học", s_drop: "Dừng",
  find: "Tìm tên, số điện thoại, trường", csv: "Sao chép CSV", copied: "Đã sao chép", eCopy: "Không sao chép được",
  sample: "Thêm 3 dữ liệu mẫu", sampleNote: "Dữ liệu mẫu để xem thử – không phải học sinh thật.",
  out: "Đăng xuất", pw: "Mật khẩu", in: "Đăng nhập", eLogin: "Đăng nhập không thành công.", eLoad: "Không tải được dữ liệu.", eSave: "Lưu không thành công.",
  status: "Trạng thái", agency: "Trường / đầu mối liên hệ", note: "Ghi chú", saved: "Đã lưu ✓", del: "Xóa", sure: "Bấm lần nữa để xóa",
  empty: "Chưa có đăng ký nào.", noHit: "Không có kết quả phù hợp.", noTopik: "Chưa có TOPIK",
  gT: "Hướng dẫn xác minh học sinh", gFlow: "Quy trình: Mới → Đang tư vấn (trao đổi trực tuyến, 8 câu hỏi) → Đạt vòng online → Đã xem hồ sơ gốc (gặp trực tiếp) → Đã liên hệ trường. Giấy tờ chỉ xem và đối chiếu, không chụp, không lưu.",
  gRule: "Đạt: câu 1–5 trả lời cụ thể và khớp nhau. Tạm dừng: không giải thích được vì sao chọn trường/ngành, hoặc không rõ ai chi trả chi phí. Không phù hợp: kế hoạch chính là “sang đó đi làm kiếm tiền”, tốt nghiệp đã nhiều năm mà chưa học tiếng Hàn, hoặc câu trả lời trước sau không khớp. Luôn ghi người chi trả chi phí vào ô Ghi chú. Học sinh ở tỉnh xa: xem giấy tờ gốc qua cuộc gọi video và ghi “xem qua video”.",
  gInv: "Tin nhắn mời gặp (gửi cho học sinh đạt vòng online)", gCopy: "Sao chép tin nhắn", notePh: "Người chi trả chi phí (quan hệ, nghề nghiệp), kết quả trao đổi…" },
ko: { who: "현재 상황", w_g12: "고3 재학", w_grad: "고교 졸업", w_uni: "대학 재학", w_bach: "대학 졸업", w_par: "학부모",
  none: "없음", sch: "관심 학교 (있으면)",
  fErr: "이름과 올바른 전화번호를 넣고 동의에 체크하세요.", fSent: "신청 완료! 담당자가 곧 연락드립니다.",
  fDemo: "미리보기 모드: 이 기기에만 저장됐고 서버로는 전송되지 않았습니다.", fFail: "전송 실패. 다시 시도해 주세요.",
  tErr: "이름과 올바른 Zalo 번호를 넣고 동의에 체크하세요.", tSent: "등록 완료! 새 소식이 나오면 Zalo로 알려 드립니다.",
  k_all: "전체", k_lead: "상담 신청", k_news: "소식 받기", k_hoc: "한국어 학습자", kind: "신청 종류",
  staff: "운영자 전용", title: "상담 신청 관리", back: "← 학생 화면",
  mDemo: "시험 모드: 신청 내용이 이 기기의 브라우저에만 저장됩니다. 서버 연결과 로그인은 아직 없습니다.",
  mLive: "서버에 연결됨. 로그인한 운영자만 볼 수 있습니다.",
  mPrev: "미리보기 화면: 여기서는 서버 전송이 막혀 있어 이 기기에만 저장됩니다. 실제 배포 주소에서는 서버에 저장됩니다.",
  s_all: "전체", s_new: "신규", s_talk: "상담 중", s_ok: "온라인 확인 OK", s_docs: "서류 확인 완료", s_sent: "대학 연결", s_done: "입학 확정", s_drop: "중단",
  find: "이름·전화번호·학교 검색", csv: "CSV 복사", copied: "복사됨", eCopy: "복사 실패",
  sample: "샘플 3건 넣기", sampleNote: "화면 확인용 샘플입니다. 실제 학생이 아닙니다.",
  out: "로그아웃", pw: "비밀번호", in: "로그인", eLogin: "로그인에 실패했습니다.", eLoad: "목록을 불러오지 못했습니다.", eSave: "저장하지 못했습니다.",
  status: "진행 상태", agency: "연결 대학·창구", note: "메모", saved: "저장됨 ✓", del: "삭제", sure: "한 번 더 누르면 삭제",
  empty: "아직 신청이 없습니다.", noHit: "조건에 맞는 신청이 없습니다.", noTopik: "TOPIK 없음",
  gT: "학생 확인 안내 (면담 질문·미팅 안내문)", gFlow: "흐름: 신규 → 상담 중(온라인 면담, 질문 8개) → 온라인 확인 OK → 서류 확인 완료(대면 미팅) → 대학 연결. 서류는 보고 대조만 하고 촬영·보관하지 않습니다.",
  gRule: "OK: 1~5번 답이 구체적이고 서로 맞음. 보류: 학교·전공 선택 이유를 설명하지 못하거나 비용 부담 주체가 불분명. 부적합: “가서 일하면서 벌겠다”가 주된 계획, 졸업 후 여러 해 공백인데 한국어 준비가 없음, 답이 앞뒤로 바뀜. 비용 부담 주체는 반드시 메모에 적습니다. 지방 학생은 영상통화로 원본을 확인하고 “영상 확인”이라고 적습니다.",
  gInv: "미팅 안내문 (온라인 확인 OK 학생에게 발송)", gCopy: "안내문 복사", notePh: "비용 부담 주체(관계·직업), 면담 결과…" }
};

const QS = [
  ["Em đang học lớp mấy, trường nào? Hoặc em đã tốt nghiệp năm nào?", "몇 학년·어느 학교인지, 또는 졸업 연도"],
  ["Vì sao em chọn trường này và ngành này?", "학교·전공을 고른 이유"],
  ["Em học tiếng Hàn từ khi nào, ở đâu? Em đã thi TOPIK chưa, được cấp mấy?", "한국어 학습 경위, TOPIK 급수"],
  ["Sau khi tốt nghiệp em dự định làm gì?", "졸업 후 계획"],
  ["Ai sẽ chi trả học phí và sinh hoạt phí cho em? Người đó là gì của em và đang làm công việc gì? Gia đình em đã biết chi phí năm đầu khoảng bao nhiêu chưa?", "비용 부담 주체, 관계와 직업, 첫해 비용 인지 여부 — 메모에 반드시 기록"],
  ["Em có người thân hoặc bạn bè đang ở Hàn Quốc không? Họ đang học hay đang đi làm?", "한국에 있는 가족·지인과 그들의 상황"],
  ["Em đã từng xin visa Hàn Quốc hoặc nước khác chưa? Có lần nào bị từ chối không?", "비자 신청·거절 이력"],
  ["Bố mẹ em có đồng ý cho em đi du học không?", "부모 동의 (미성년자는 보호자와 통화)"]
];
const INVITE = "Chào bạn [Tên],\n\nBạn đã qua vòng trao đổi trực tuyến của Du Hàn An. Bước tiếp theo là một buổi gặp trực tiếp để chúng tôi xem hồ sơ gốc của bạn.\n\nThời gian: [...]\nĐịa điểm: Văn phòng Du Hàn An tại Hà Nội. Nếu bạn không tiện đến, chúng ta có thể hẹn ở một địa điểm khác thuận tiện cho cả hai bên.\n\nKhi đến, bạn vui lòng mang theo bản gốc các giấy tờ sau:\n1. Căn cước công dân\n2. Giấy xác nhận đang học (nếu còn đi học) hoặc bằng tốt nghiệp\n3. Học bạ hoặc bảng điểm\n4. Bảng điểm TOPIK (nếu đã thi)\n\nLưu ý:\n- Chúng tôi chỉ xem và đối chiếu, không giữ lại và không sao chụp giấy tờ của bạn.\n- Buổi gặp hoàn toàn miễn phí. Du Hàn An không thu bất kỳ khoản phí nào của học sinh.\n- Nếu bạn dưới 18 tuổi, vui lòng đi cùng bố mẹ hoặc người giám hộ.\n\nNếu cần đổi lịch, bạn hãy nhắn lại cho chúng tôi trước một ngày.";
const guide = () => `<details class="admGuide"><summary>${x("gT")}</summary><p class="note">${x("gFlow")}</p>` +
  `<ol>${QS.map(q => `<li>${esc(q[0])}${lg() === "ko" ? `<small>${esc(q[1])}</small>` : ""}</li>`).join("")}</ol>` +
  `<p class="note">${x("gRule")}</p><p><b>${x("gInv")}</b></p><pre id="admInv">${esc(INVITE)}</pre>` +
  `<button class="btn2" id="admInvCopy" type="button">${x("gCopy")}</button></details>`;

const $ = id => document.getElementById(id);
const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const lg = () => document.documentElement.lang === "ko" ? "ko" : "vi";
const x = k => TX[lg()][k] || "";

/* ---------- storage ---------- */
let mem = [], token = "";
const ls = {
  get() { try { return JSON.parse(localStorage.getItem(KEY) || "[]") } catch (e) { return mem } },
  set(a) { mem = a; try { localStorage.setItem(KEY, JSON.stringify(a)) } catch (e) {} }
};
const hd = extra => Object.assign({ apikey: BACKEND.key, Authorization: "Bearer " + (token || BACKEND.key), "Content-Type": "application/json" }, extra || {});
const api = async (path, opt) => {
  const r = await fetch(BACKEND.url + path, opt);
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json().catch(() => null);
};
const row = id => "/rest/v1/leads?id=eq." + encodeURIComponent(id);
const liveStore = {
  add: l => api("/rest/v1/leads", { method: "POST", headers: hd({ Prefer: "return=minimal" }), body: JSON.stringify(l) }),
  list: () => api("/rest/v1/leads?select=*&order=created_at.desc", { headers: hd() }),
  update: (id, p) => api(row(id), { method: "PATCH", headers: hd({ Prefer: "return=minimal" }), body: JSON.stringify(p) }),
  remove: id => api(row(id), { method: "DELETE", headers: hd() }),
  login: async (email, password) => {
    const d = await api("/auth/v1/token?grant_type=password", { method: "POST", headers: hd(), body: JSON.stringify({ email, password }) });
    token = (d && d.access_token) || "";
    if (!token) throw new Error("login");
  },
  logout: () => { token = "" }, authed: () => !!token
};
const demoStore = {
  add: async l => {
    const a = ls.get();
    a.unshift(Object.assign({ id: "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), created_at: new Date().toISOString(), status: "new", note: "", agency: "" }, l));
    ls.set(a);
  },
  list: async () => ls.get(),
  update: async (id, p) => { ls.set(ls.get().map(l => l.id === id ? Object.assign({}, l, p) : l)) },
  remove: async id => { ls.set(ls.get().filter(l => l.id !== id)) },
  login: async () => {}, logout: () => {}, authed: () => true
};
let store = CFG ? liveStore : demoStore;
window.DHA = { add: l => store.add(l), live: () => LIVE };
/* Trang xem trước trên Claude chặn mọi kết nối ra ngoài (CSP) → tự chuyển về chế độ thử. Mất mạng thông thường thì vẫn giữ chế độ máy chủ. */
const probe = () => new Promise(res => {
  if (!CFG) return res(false);
  let csp = false, done = false;
  const on = e => { if (e.effectiveDirective === "connect-src" || String(e.blockedURI).indexOf("supabase.co") >= 0) csp = true };
  const end = () => { if (done) return; done = true; document.removeEventListener("securitypolicyviolation", on); res(!csp) };
  document.addEventListener("securitypolicyviolation", on);
  fetch(BACKEND.url + "/auth/v1/settings", { headers: { apikey: BACKEND.key } }).catch(() => {}).then(() => setTimeout(end, 50));
  setTimeout(end, 5000);
});

/* ---------- student form: extra fields + save ---------- */
function formFields() {
  const g = document.querySelector("#form .grid");
  if (!g) return;
  const keep = id => $(id) ? $(id).value : "";
  const v = { w: keep("aWho"), t: keep("aTopik"), s: keep("aSch") };
  let box = $("aMore");
  if (!box) { box = document.createElement("div"); box.id = "aMore"; box.style.display = "contents"; g.appendChild(box) }
  box.innerHTML =
    `<div><label for="aWho">${x("who")}</label><select id="aWho">${WHO.map(k => `<option value="${k}">${x("w_" + k)}</option>`).join("")}</select></div>` +
    `<div><label for="aTopik">TOPIK</label><select id="aTopik">${TPK.map(k => `<option value="${k}">${k === "0" ? x("none") : k}</option>`).join("")}</select></div>` +
    `<div><label for="aSch">${x("sch")}</label><input id="aSch" autocomplete="off"></div>`;
  if (v.w) $("aWho").value = v.w;
  if (v.t) $("aTopik").value = v.t;
  $("aSch").value = v.s;
}

let busy = false;
async function submit(e) {
  e.preventDefault(); e.stopImmediatePropagation();
  const m = $("fMsg"), say = (k, ok) => { m.textContent = x(k); m.style.color = ok ? "var(--green)" : "var(--red)" };
  const name = $("nm").value.trim(), phone = $("ph").value.trim();
  if (!name || !$("agree").checked || phone.replace(/\D/g, "").length < 9) return say("fErr");
  if (busy) return;
  busy = true;
  try {
    await store.add({ name, phone, term: $("term").value, who: $("aWho").value, topik: $("aTopik").value,
      school: $("aSch").value.trim() || (($("q") || {}).value || "").trim(), lang: lg() });
    $("form").reset();
    say(LIVE ? "fSent" : "fDemo", true);
  } catch (err) { say("fFail") }
  busy = false;
}

/* ---------- đăng ký nhận tin: chỉ họ tên + số Zalo ---------- */
const NEWS = "news", isNews = l => l.term === NEWS;
/* đăng ký học viên tiếng Hàn (hoc.js gửi qua window.DHA): term = "hoc" */
const HOC = "hoc", isHoc = l => l.term === HOC, kindOf = l => isNews(l) ? NEWS : isHoc(l) ? HOC : "lead";
async function submitNews(e) {
  e.preventDefault();
  const m = $("tinMsg"), say = (k, ok) => { m.textContent = x(k); m.style.color = ok ? "var(--green)" : "var(--red)" };
  const name = $("tinNm").value.trim(), phone = $("tinPh").value.trim();
  if (!name || !$("tinAgree").checked || phone.replace(/\D/g, "").length < 9) return say("tErr");
  if (busy) return;
  busy = true;
  try {
    await store.add({ name, phone, term: NEWS, lang: lg() });
    $("tinForm").reset();
    say(LIVE ? "tSent" : "fDemo", true);
  } catch (err) { say("fFail") }
  busy = false;
}
/* ---------- nút tư vấn sau kết quả: điền sẵn TOPIK vào mẫu đăng ký ---------- */
function prefill(e) {
  const a = e.target.closest("a[data-go]"), sel = $("aTopik");
  if (!a || !sel) return;
  const src = { rec: "topik", loi: "lTopik", fit: "fitK" }[a.dataset.go], k = src && $(src) ? +$(src).value : -1;
  if (k < 0) return;
  sel.value = k >= 5 ? "5-6" : k === 4 ? "4" : k === 3 ? "3" : k > 0 ? "1-2" : "0";
}

/* ---------- admin view ---------- */
let leads = [], flt = "all", kind = "all", qs = "", err = "";
const inKind = l => kind === "all" || kindOf(l) === kind;
const stOf = l => ST.includes(l.status) ? l.status : "new";
const msg = k => { const m = $("admMsg"); if (m) m.textContent = x(k) };

function render() {
  const a = $("admLink"); if (a) a.textContent = x("staff");
  const el = $("adm");
  if (!el || el.hidden) return;
  el.innerHTML =
    `<div class="admTop"><h2>${x("title")}</h2><a class="btn2" href="#check">${x("back")}</a></div>` +
    `<p class="admMode${LIVE ? "" : " demo"}">${x(LIVE ? "mLive" : CFG ? "mPrev" : "mDemo")}</p>` +
    (store.authed()
      ? `<div class="admKind" id="admKind" role="group" aria-label="${esc(x("kind"))}"></div><div class="admStats" id="admStats"></div>` +
        `<div class="admBar"><input id="admQ" type="search" placeholder="${esc(x("find"))}" aria-label="${esc(x("find"))}" value="${esc(qs)}">` +
        `<button class="btn2" id="admCsv" type="button">${x("csv")}</button>` +
        (LIVE ? `<button class="btn2" id="admOut" type="button">${x("out")}</button>` : `<button class="btn2" id="admDemo" type="button">${x("sample")}</button>`) + `</div>` +
        guide() + `<p class="note" id="admMsg" aria-live="polite">${esc(err)}</p><div id="admList"></div>`
      : `<form class="card" id="admLogin" novalidate><label for="admE">Email</label><input id="admE" type="email" autocomplete="username">` +
        `<label for="admP" style="margin-top:10px">${x("pw")}</label><input id="admP" type="password" autocomplete="current-password">` +
        `<button class="btn" style="margin-top:14px">${x("in")}</button><p class="note" id="admMsg" aria-live="polite"></p></form>`);
  if (store.authed()) { stats(); list() }
}
function stats() {
  const pool = leads.filter(inKind), n = { all: leads.length, news: leads.filter(isNews).length, hoc: leads.filter(isHoc).length };
  n.lead = n.all - n.news - n.hoc;
  $("admKind").innerHTML = ["all", "lead", NEWS, HOC].map(k =>
    `<button type="button" data-kind="${k}" aria-pressed="${kind === k}">${x("k_" + k)} <b>${n[k]}</b></button>`).join("");
  const c = k => k === "all" ? pool.length : pool.filter(l => stOf(l) === k).length;
  $("admStats").innerHTML = ["all"].concat(ST).map(k =>
    `<button type="button" data-f="${k}" aria-pressed="${flt === k}"><b>${c(k)}</b><span>${x("s_" + k)}</span></button>`).join("");
}
function list() {
  const sh = leads.filter(l => inKind(l) && (flt === "all" || stOf(l) === flt) && (!qs || [l.name, l.phone, l.school].join(" ").toLowerCase().includes(qs)));
  $("admList").innerHTML = sh.length ? sh.map(card).join("") : `<p class="note admEmpty">${x(leads.length ? "noHit" : "empty")}</p>`;
}
function card(l) {
  const st = stOf(l), tel = String(l.phone || "").replace(/\D/g, "");
  const d = new Date(l.created_at), when = isNaN(d) ? "" : d.toLocaleString(lg() === "ko" ? "ko-KR" : "vi-VN", { dateStyle: "short", timeStyle: "short" });
  const chips = (isNews(l) ? [x("k_news")] : isHoc(l) ? [x("k_hoc")] : [x("w_" + l.who), l.topik && l.topik !== "0" ? "TOPIK " + l.topik : x("noTopik"), l.term, l.school]).filter(Boolean);
  return `<article class="card admCard st-${st}${kindOf(l) !== "lead" ? " isNews" : ""}" data-id="${esc(l.id)}">` +
    `<div class="admHead"><strong>${esc(l.name)}</strong><span class="admWhen">${esc(when)}</span></div>` +
    `<p class="admPhone">${esc(l.phone)}${tel ? ` · <a href="https://zalo.me/${tel}">Zalo</a>` : ""}</p>` +
    `<div class="chips">${chips.map(v => `<span>${esc(v)}</span>`).join("")}</div>` +
    `<div class="grid admEdit"><label>${x("status")}<select data-k="status">${ST.map(k => `<option value="${k}"${k === st ? " selected" : ""}>${x("s_" + k)}</option>`).join("")}</select></label>` +
    `<label>${x("agency")}<input data-k="agency" value="${esc(l.agency || "")}"></label></div>` +
    `<label>${x("note")}<textarea data-k="note" rows="2" placeholder="${esc(x("notePh"))}">${esc(l.note || "")}</textarea></label>` +
    `<div class="admFoot"><span class="note" data-saved></span><button type="button" class="admDel" data-del>${x("del")}</button></div></article>`;
}
async function load() {
  err = "";
  if (store.authed()) { try { leads = (await store.list()) || [] } catch (e) { err = x("eLoad"); leads = [] } }
  render();
}
async function csv(b) {
  const q = v => { v = String(v == null ? "" : v); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"' };
  const cols = ["created_at", "name", "phone", "who", "topik", "term", "school", "status", "agency", "note"];
  const txt = ["kind," + cols.join(",")].concat(leads.map(l => q(kindOf(l)) + "," + cols.map(k => q(k === "term" && kindOf(l) !== "lead" ? "" : l[k])).join(","))).join("\n");
  try { await navigator.clipboard.writeText(txt); b.textContent = x("copied") } catch (e) { b.textContent = x("eCopy") }
  setTimeout(() => { if (b.isConnected) b.textContent = x("csv") }, 2500);
}
async function seed() {
  const n = [["Mẫu · Nguyễn Văn A", "0900000001", "g12", "0", "03/2027", ""], ["Mẫu · Trần Thị B", "0900000002", "uni", "4", "09/2027", "부산대학교"], ["Mẫu · Phụ huynh C", "0900000003", "par", "1-2", "03/2028", ""]];
  for (const r of n) await store.add({ name: r[0], phone: r[1], who: r[2], topik: r[3], term: r[4], school: r[5], lang: "vi", note: x("sampleNote") });
}

function build() {
  const d = document.createElement("div");
  d.id = "adm"; d.className = "adm"; d.hidden = true;
  const f = document.querySelector("footer");
  document.body.insertBefore(d, f);
  if (f) { const p = document.createElement("p"); p.innerHTML = `<a href="${HASH}" id="admLink"></a>`; f.appendChild(p) }

  d.addEventListener("click", async e => {
    const f2 = e.target.closest("[data-f]");
    if (f2) { flt = f2.dataset.f; stats(); list(); return }
    const k2 = e.target.closest("[data-kind]");
    if (k2) { kind = k2.dataset.kind; stats(); list(); return }
    if (e.target.id === "admCsv") return csv(e.target);
    if (e.target.id === "admInvCopy") { const b = e.target; try { await navigator.clipboard.writeText(INVITE); b.textContent = x("copied") } catch (er) { b.textContent = x("eCopy") } setTimeout(() => { if (b.isConnected) b.textContent = x("gCopy") }, 2500); return }
    if (e.target.id === "admDemo") { await seed(); return load() }
    if (e.target.id === "admOut") { store.logout(); leads = []; return render() }
    const del = e.target.closest("[data-del]");
    if (!del) return;
    const c = del.closest("[data-id]");
    if (del.dataset.del !== "sure") {
      del.dataset.del = "sure"; del.textContent = x("sure");
      setTimeout(() => { if (del.isConnected) { del.dataset.del = ""; del.textContent = x("del") } }, 4000);
      return;
    }
    try { await store.remove(c.dataset.id); leads = leads.filter(l => String(l.id) !== c.dataset.id); stats(); list() } catch (er) { msg("eSave") }
  });
  d.addEventListener("input", e => { if (e.target.id === "admQ") { qs = e.target.value.trim().toLowerCase(); list() } });
  d.addEventListener("change", async e => {
    const k = e.target.dataset.k, c = e.target.closest("[data-id]");
    if (!k || !c) return;
    const id = c.dataset.id, p = { [k]: e.target.value }, tag = c.querySelector("[data-saved]");
    try {
      await store.update(id, p);
      leads = leads.map(l => String(l.id) === id ? Object.assign({}, l, p) : l);
      if (k === "status") { stats(); list() } else if (tag) tag.textContent = x("saved");
    } catch (er) { if (tag) tag.textContent = x("eSave") }
  });
  d.addEventListener("submit", async e => {
    if (e.target.id !== "admLogin") return;
    e.preventDefault();
    try { await store.login($("admE").value.trim(), $("admP").value); await load() } catch (er) { msg("eLogin") }
  });
}
async function route() {
  const on = location.hash === HASH;
  document.body.classList.toggle("admOn", on);
  $("adm").hidden = !on;
  if (on) { await load(); window.scrollTo(0, 0) } else render();
}
function init() {
  const f = $("form");
  if (f) f.addEventListener("submit", submit, true);
  if ($("tinForm")) $("tinForm").addEventListener("submit", submitNews);
  document.addEventListener("click", prefill);
  build(); formFields();
  new MutationObserver(() => { formFields(); render(); if ($("tinMsg")) $("tinMsg").textContent = "" }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  addEventListener("hashchange", route);
  route();
  probe().then(ok => { if (!ok && CFG) { LIVE = false; store = demoStore; route() } });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

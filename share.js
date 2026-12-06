/* Du Hàn An – share.js (2026-12-06)
   Bảng "Gửi cho bạn bè": Zalo, Messenger, Facebook, TikTok, Instagram, Threads, Telegram, KakaoTalk, WhatsApp, WeChat, LINE, Viber, X, Email,
   sao chép liên kết, mã QR, và bảng chia sẻ của điện thoại (mọi ứng dụng đã cài).
   Lối vào: nút ở đầu trang, ô trong menu, khối ở trang chủ, và lời mời sau khi gửi đăng ký.
   Kênh không có đường dẫn chia sẻ trên web (Zalo, TikTok, Instagram, KakaoTalk, WeChat): sao chép sẵn nội dung, rồi mở bảng chia sẻ của máy (điện thoại) hoặc trang web của kênh (máy tính).
   Không gửi dữ liệu nào ra ngoài. window.DHShare = { open(text, url), label() } */
(() => {
"use strict";
const SITE = "https://duhanan.com/";
const $ = id => document.getElementById(id);
const lg = () => document.documentElement.lang === "ko" ? "ko" : "vi";
const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const enc = encodeURIComponent;
const ua = navigator.userAgent || "";
const MOBILE = /Android|iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);

const TX = {
vi: {
 btn: "Chia sẻ", tile: "Chia sẻ", title: "Gửi cho bạn bè",
 h: "Giới thiệu Du Hàn An cho bạn bè", s: "Bạn bè của bạn cũng đang tìm hiểu du học Hàn Quốc? Gửi Du Hàn An cho các bạn ấy chỉ với một chạm.",
 go: "Gửi cho bạn bè", all: "Xem tất cả các kênh",
 msg: "Du Hàn An – nền tảng du học Hàn Quốc cho học sinh Việt Nam. Chọn trường bạn muốn học và đăng ký ngay, miễn phí:",
 copy: "Sao chép liên kết", more: "Ứng dụng khác", close: "Đóng",
 copied: "Đã sao chép liên kết.", paste: n => `Đã sao chép. Mở ${n} và dán vào tin nhắn để gửi.`, fail: "Không sao chép được. Hãy chép dòng dưới đây:",
 qr: "Quét mã QR để mở duhanan.com", qrN: "Dùng cho WeChat, hoặc khi bạn bè đang ngồi cạnh bạn.",
 doneH: "Bạn bè của bạn cũng muốn du học Hàn Quốc?", doneS: "Gửi Du Hàn An cho các bạn ấy để cùng chuẩn bị.", mail: "Du Hàn An – du học Hàn Quốc"
},
ko: {
 btn: "공유", tile: "공유하기", title: "친구에게 보내기",
 h: "친구에게 Du Hàn An 알려주기", s: "한국 유학을 알아보는 친구가 있나요? 한 번만 누르면 Du Hàn An을 보낼 수 있습니다.",
 go: "친구에게 보내기", all: "모든 채널 보기",
 msg: "Du Hàn An – 베트남 학생을 위한 한국 유학 플랫폼. 원하는 학교를 골라 바로 신청할 수 있습니다. 무료:",
 copy: "링크 복사", more: "다른 앱", close: "닫기",
 copied: "링크를 복사했습니다.", paste: n => `복사했습니다. ${n}을(를) 열어 메시지에 붙여넣어 보내세요.`, fail: "복사하지 못했습니다. 아래 내용을 직접 복사하세요:",
 qr: "QR 코드로 duhanan.com 열기", qrN: "WeChat을 쓰거나, 친구가 옆에 있을 때 편합니다.",
 doneH: "한국 유학을 준비하는 친구가 있나요?", doneS: "Du Hàn An을 보내서 함께 준비하세요.", mail: "Du Hàn An – 한국 유학"
}
};
const x = k => TX[lg()][k];

/* m: "web" = mở trang chia sẻ của kênh · "app" = mở ứng dụng (kèm sao chép) · "paste" = sao chép rồi dán
   Màu nền + chữ viết tắt thay cho logo của từng hãng. */
const CH = [
 { id: "zalo", n: "Zalo", a: "Z", bg: "#0068FF", m: "paste", web: "https://chat.zalo.me/" },
 { id: "msgr", n: "Messenger", a: "M", bg: "#0A7CFF", m: "app", app: (t, u) => "fb-messenger://share/?link=" + enc(u), web: "https://www.messenger.com/" },
 { id: "fb", n: "Facebook", a: "f", bg: "#1877F2", m: "web", url: (t, u) => "https://www.facebook.com/sharer/sharer.php?u=" + enc(u) },
 { id: "tt", n: "TikTok", a: "T", bg: "#111111", m: "paste", web: "https://www.tiktok.com/messages" },
 { id: "ig", n: "Instagram", a: "IG", bg: "#C13584", m: "paste", web: "https://www.instagram.com/direct/inbox/" },
 { id: "th", n: "Threads", a: "@", bg: "#111111", m: "web", url: (t, u) => "https://www.threads.net/intent/post?text=" + enc(t + " " + u) },
 { id: "tg", n: "Telegram", a: "TG", bg: "#229ED9", m: "web", url: (t, u) => "https://t.me/share/url?url=" + enc(u) + "&text=" + enc(t) },
 { id: "kk", n: "KakaoTalk", a: "K", bg: "#FEE500", fg: "#191919", m: "paste" },
 { id: "wa", n: "WhatsApp", a: "W", bg: "#128C7E", m: "web", url: (t, u) => "https://wa.me/?text=" + enc(t + " " + u) },
 { id: "wc", n: "WeChat", a: "We", bg: "#07A84F", m: "paste", qr: 1 },
 { id: "ln", n: "LINE", a: "L", bg: "#05A548", m: "web", url: (t, u) => "https://social-plugins.line.me/lineit/share?url=" + enc(u) + "&text=" + enc(t) },
 { id: "vb", n: "Viber", a: "V", bg: "#7360F2", m: "app", app: (t, u) => "viber://forward?text=" + enc(t + " " + u) },
 { id: "x", n: "X", a: "X", bg: "#111111", m: "web", url: (t, u) => "https://twitter.com/intent/tweet?text=" + enc(t) + "&url=" + enc(u) },
 { id: "em", n: "Email", a: "✉", bg: "#47506B", m: "mail" }
];
const QUICK = ["zalo", "msgr", "fb", "tt", "ig"];

let cur = { text: "", url: SITE };
const full = () => (cur.text ? cur.text + " " : "") + cur.url;

function copy(s) {
  /* gọi đồng bộ trong lúc người dùng bấm, không chờ kết quả, để bước mở ứng dụng ngay sau vẫn được phép */
  try { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(s).then(() => true, () => old(s)) } catch (e) {}
  return Promise.resolve(old(s));
}
function old(s) {
  try {
    const host = ($("shr") && $("shr").open) ? $("shr") : document.body;
    const t = document.createElement("textarea"); t.value = s; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
    host.appendChild(t); t.select(); const ok = document.execCommand("copy"); t.remove(); return !!ok;
  } catch (e) { return false }
}
function say(text, raw) {
  const o = $("shrMsg"); if (!o) return;
  o.textContent = text || "";
  const r = $("shrRaw"); if (r) { r.hidden = !raw; r.value = raw || "" }
}
const pop = u => { try { window.open(u, "_blank", "noopener") } catch (e) {} };
const sys = () => { try { const p = navigator.share({ title: "Du Hàn An", text: cur.text, url: cur.url }); if (p && p.catch) p.catch(() => {}) } catch (e) {} };

function act(id) {
  const c = CH.find(v => v.id === id); if (!c) return;
  const t = cur.text, u = cur.url, done = ok => say(ok ? x("paste")(c.n) : x("fail"), ok ? "" : full());
  if (c.m === "web") { pop(c.url(t, u)); return }
  if (c.m === "mail") { location.href = "mailto:?subject=" + enc(x("mail")) + "&body=" + enc(full()); return }
  const p = copy(full());
  if (c.m === "app") {
    if (MOBILE || !c.web) { try { location.href = c.app(t, u) } catch (e) {} }
    else pop(c.web);
    p.then(done); return;
  }
  /* paste: điện thoại → bảng chia sẻ của máy (chọn đúng ứng dụng); máy tính → mở trang web của kênh */
  if (MOBILE && navigator.share) sys();
  else if (c.web && !MOBILE) pop(c.web);
  p.then(done);
  if (c.qr) { const q = $("shrQr"); if (q && q.scrollIntoView) q.scrollIntoView({ block: "nearest" }) }
}

const badge = c => `<span class="shb" style="background:${c.bg};color:${c.fg || "#fff"}" aria-hidden="true">${esc(c.a)}</span>`;
const ICON = `<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="6" cy="12" r="2.6"/><circle cx="17.5" cy="5.5" r="2.6"/><circle cx="17.5" cy="18.5" r="2.6"/><path d="M8.3 10.7l6.9-3.9M8.3 13.3l6.9 3.9"/></svg>`;

function sheet() {
  let d = $("shr");
  if (!d) {
    d = document.createElement("dialog"); d.id = "shr"; d.setAttribute("aria-labelledby", "shrH");
    document.body.appendChild(d);
    d.addEventListener("click", e => {
      if (e.target === d || e.target.closest("[data-shx]")) { shut(); return }
      const b = e.target.closest("[data-ch]"); if (b) { act(b.dataset.ch); return }
      if (e.target.closest("[data-shc]")) { copy(cur.url).then(ok => say(ok ? x("copied") : x("fail"), ok ? "" : cur.url)); return }
      if (e.target.closest("[data-shm]")) sys();
    });
  }
  d.innerHTML =
    `<div class="shi"><div class="shh"><h2 id="shrH">${esc(x("title"))}</h2><button type="button" class="shx" data-shx="1" aria-label="${esc(x("close"))}">×</button></div>` +
    `<p class="shp">${esc(cur.text)} <b>${esc(cur.url.replace(/^https:\/\//, ""))}</b></p>` +
    `<div class="shg">${CH.map(c => `<button type="button" data-ch="${c.id}">${badge(c)}<span>${esc(c.n)}</span></button>`).join("")}</div>` +
    `<div class="sha"><button type="button" class="btn" data-shc="1">${esc(x("copy"))}</button>${navigator.share ? `<button type="button" class="btn alt" data-shm="1">${esc(x("more"))}</button>` : ""}</div>` +
    `<p class="note" id="shrMsg" role="status"></p><textarea id="shrRaw" readonly hidden rows="3" aria-label="${esc(x("copy"))}"></textarea>` +
    `<div class="shq" id="shrQr"><img src="icons/qr-duhanan.png?v=20261206a" alt="QR duhanan.com" width="116" height="116" loading="lazy"><div><b>${esc(x("qr"))}</b><span>${esc(x("qrN"))}</span></div></div></div>`;
  return d;
}
function shut() { const d = $("shr"); if (!d) return; if (d.close && d.open) d.close(); else d.removeAttribute("open") }
function open(text, url) {
  cur = { text: text == null ? x("msg") : String(text), url: url || SITE };
  const d = sheet();
  if (d.showModal) { if (!d.open) d.showModal() } else d.setAttribute("open", "");
  const f = d.querySelector("[data-ch]"); if (f) f.focus({ preventScroll: true });
}

/* ---------- lối vào ---------- */
function entries() {
  const lang = document.querySelector("header .lang");
  if (lang && !$("shrTop")) { const b = document.createElement("button"); b.type = "button"; b.id = "shrTop"; b.dataset.shr = "1"; lang.insertBefore(b, lang.firstChild) }
  const tiles = document.querySelector(".tiles");
  if (tiles && !$("shrTile")) { const a = document.createElement("a"); a.className = "t"; a.id = "shrTile"; a.href = "#chia-se"; a.dataset.shr = "1"; tiles.appendChild(a) }
  const tin = $("tin");
  if (tin && !$("chia-se")) { const s = document.createElement("section"); s.className = "shc"; s.id = "chia-se"; tin.after(s) }
}
function paint() {
  const top = $("shrTop"); if (top) { top.innerHTML = ICON; top.setAttribute("aria-label", x("btn")); top.title = x("btn") }
  const tile = $("shrTile"); if (tile) tile.innerHTML = ICON + `<span>${esc(x("tile"))}</span>`;
  const card = $("chia-se");
  if (card) card.innerHTML = `<h2>${esc(x("h"))}</h2><p>${esc(x("s"))}</p><div class="shr"><button type="button" class="btn" data-shr="1">${ICON}${esc(x("go"))}</button>` +
    `<div class="shk">${QUICK.map(id => { const c = CH.find(v => v.id === id); return `<button type="button" data-shq="${c.id}" aria-label="${esc(c.n)}" title="${esc(c.n)}">${badge(c)}</button>` }).join("")}<button type="button" class="shm" data-shr="1" aria-label="${esc(x("all"))}" title="${esc(x("all"))}">+${CH.length - QUICK.length}</button></div></div>`;
  document.querySelectorAll(".shd").forEach(b => { b.innerHTML = `<div><b>${esc(x("doneH"))}</b><span>${esc(x("doneS"))}</span></div><button type="button" class="btn" data-shr="1">${ICON}${esc(x("go"))}</button>` });
  const d = $("shr"); if (d && d.open) { const keep = cur; cur = { text: keep.text === TX.vi.msg || keep.text === TX.ko.msg ? x("msg") : keep.text, url: keep.url }; sheet() }
}

/* ---------- lời mời sau khi gửi đăng ký / nhận tin thành công ---------- */
function after(id) {
  const m = $(id); if (!m) return;
  const run = () => {
    const ok = !!m.textContent.trim() && /green/.test(m.style.color || "");
    let b = m.nextElementSibling && m.nextElementSibling.classList.contains("shd") ? m.nextElementSibling : null;
    if (ok && !b) { b = document.createElement("div"); b.className = "shd"; m.after(b); paint() }
    else if (!ok && b) b.remove();
  };
  new MutationObserver(run).observe(m, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ["style"] });
}

const CSS =
"#shrTop{width:44px;min-width:44px;height:44px;padding:0;display:grid;place-items:center}#shrTop svg,.shc .btn svg,.shd .btn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;flex:none}" +
"@media(max-width:479px){header .top{gap:8px}header .lang{gap:4px}header .lang button{padding:0 9px}#shrTop{width:40px;min-width:40px;height:44px}}@media(max-width:409px){header .brand{font-size:19px;gap:6px}header .brand img{width:30px;height:30px}header .lang button{padding:0 7px;font-size:12.5px}#shrTop{width:38px;min-width:38px}}" +
".t#shrTile{background:var(--t1);cursor:pointer}" +
".shc{background:var(--t3);border-radius:28px;padding:20px;margin-bottom:20px}.shc h2{margin:0 0 6px}.shc>p{margin:0 0 14px;font-size:15px}" +
".shr{display:flex;flex-wrap:wrap;gap:12px 16px;align-items:center}.shc .btn,.shd .btn{gap:8px}.shk{display:flex;gap:8px;flex-wrap:wrap}.shk button{border:0;background:none;padding:0;cursor:pointer;border-radius:50%;width:44px;height:44px;display:grid;place-items:center}.shk .shm{background:var(--card);color:var(--ink);border:2px solid var(--ink);font:inherit;font-weight:800;font-size:15px}@media(max-width:409px){.shk{gap:6px;flex-wrap:nowrap}.shk button,.shk .shb{width:40px;height:40px}}" +
".shb{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:16px;line-height:1;font-family:\"Be Vietnam Pro\",\"Noto Sans KR\",system-ui,sans-serif;flex:none;box-shadow:inset 0 0 0 1.5px light-dark(#0000,#ffffff3d)}" +
".shd{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;justify-content:space-between;background:var(--t3);border-radius:18px;padding:14px;margin-top:12px}.shd b{display:block;font-size:15px}.shd span{display:block;font-size:13.5px;color:var(--ink)}.shd>div{flex:1;min-width:200px}" +
"#shr{border:0;padding:0;background:var(--card);color:var(--ink);width:100%;max-width:560px;max-height:min(92dvh,92vh);overflow:auto;border-radius:24px 24px 0 0;margin:auto auto 0;overscroll-behavior:contain}#shr::backdrop{background:#0b0f1fa6}" +
"#shr:not([open]){display:none}#shr[open]:not(:modal){position:fixed;inset:auto 0 0 0;z-index:60;box-shadow:0 0 0 100vmax #0b0f1fa6}" +
"@media(min-width:620px){#shr{border-radius:24px;margin:auto}}" +
".shi{padding:18px 18px calc(18px + env(safe-area-inset-bottom,0px))}.shh{display:flex;justify-content:space-between;align-items:center;gap:10px}.shh h2{margin:0}" +
".shx{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:var(--pale);color:var(--ink);font-size:24px;line-height:1;cursor:pointer}" +
".shp{margin:10px 0 14px;font-size:14px;line-height:1.5;background:var(--pale);border-radius:14px;padding:10px 12px;overflow-wrap:anywhere}" +
".shg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px 4px}@media(min-width:460px){.shg{grid-template-columns:repeat(5,minmax(0,1fr))}}" +
".shg button{border:0;background:none;color:var(--ink);font:inherit;font-size:12px;font-weight:600;line-height:1.25;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 2px;border-radius:14px;min-height:76px;overflow-wrap:anywhere}.shg button:hover{background:var(--pale)}" +
".sha{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}.sha .btn{flex:1 1 150px}#shrMsg{margin:12px 0 0;font-size:14px;font-weight:600;color:var(--ink)}#shrMsg:empty{display:none}" +
"#shrRaw{width:100%;margin-top:8px;font:inherit;font-size:14px;padding:10px;border:2px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);resize:none}#shrRaw[hidden]{display:none}" +
".shq{display:flex;gap:14px;align-items:center;margin-top:16px;border-top:2px solid var(--line);padding-top:16px}.shq img{flex:none;background:#fff;border-radius:12px;padding:6px;box-sizing:content-box}.shq b{display:block;font-size:15px}.shq span{display:block;font-size:13px;color:var(--mute);margin-top:2px}" +
"#shr button:focus-visible,.shk button:focus-visible,#shrTile:focus-visible{outline:3px solid var(--link);outline-offset:2px}";

function init() {
  if ($("shrTop") || $("chia-se")) return;
  const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s);
  entries(); paint();
  document.addEventListener("click", e => {
    const q = e.target.closest("[data-shq]");
    if (q) { cur = { text: x("msg"), url: SITE }; if (CH.find(v => v.id === q.dataset.shq).m === "web") act(q.dataset.shq); else { open(); act(q.dataset.shq) } return }
    const b = e.target.closest("[data-shr]"); if (b) { e.preventDefault(); open() }
  });
  after("fMsg"); after("tinMsg");
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
}
window.DHShare = { open, label: () => x("btn") };
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

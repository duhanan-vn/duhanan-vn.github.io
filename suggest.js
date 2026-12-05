/* Du Hàn An — gợi ý tên trường (v1 · 2026-12-05)
   Thay cho <datalist> của trình duyệt: trên điện thoại datalist chỉ hiện một phần danh sách.
   Lấy dữ liệu từ <datalist id="schools"> (value = tên tiếng Hàn, data-en = tên tiếng Anh). */
(() => {
"use strict";
const IDS = ["q", "aSch"];
const nz = s => String(s).toLowerCase().replace(/\s/g, "");
const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let all = null, box = null, cur = null, act = -1, timer = 0, picking = false;
const data = () => all || (all = Array.from(document.querySelectorAll("#schools option"))
  .map(o => ({ k: o.value, e: o.dataset.en || "", nk: nz(o.value), ne: nz(o.dataset.en || "") })));

function open(inp) {
  clearTimeout(timer);
  if (cur !== inp) {
    close();
    cur = inp;
    inp.removeAttribute("list");
    box = document.createElement("ul");
    box.className = "sug"; box.id = "sug-" + inp.id; box.setAttribute("role", "listbox");
    inp.insertAdjacentElement("afterend", box);
    inp.setAttribute("aria-controls", box.id); inp.setAttribute("aria-autocomplete", "list");
    box.addEventListener("mousedown", e => e.preventDefault());           /* giữ focus ở ô nhập */
    box.addEventListener("click", e => { const li = e.target.closest("li[data-v]"); if (li) pick(li.dataset.v) });
  }
  draw();
}
function draw() {
  const v = nz(cur.value), d = data();
  const hit = v ? d.filter(o => o.nk.includes(v) || o.ne.includes(v)) : d;
  act = -1; cur.removeAttribute("aria-activedescendant");
  if (!hit.length || (hit.length === 1 && hit[0].nk === v)) { box.hidden = true; cur.setAttribute("aria-expanded", "false"); return }
  box.hidden = false; cur.setAttribute("aria-expanded", "true");
  box.innerHTML = hit.map((o, i) => `<li role="option" id="${box.id}-${i}" data-v="${esc(o.k)}"><b>${esc(o.k)}</b>${o.e ? `<small>${esc(o.e)}</small>` : ""}</li>`).join("");
  box.scrollTop = 0;
}
function pick(v) {
  const inp = cur;
  inp.value = v; close();
  picking = true; inp.dispatchEvent(new Event("input", { bubbles: true })); picking = false;
  inp.blur();
}
function close() {
  clearTimeout(timer);
  if (box) box.remove();
  if (cur) { cur.setAttribute("aria-expanded", "false"); cur.removeAttribute("aria-activedescendant") }
  box = cur = null; act = -1;
}
function move(step) {
  const it = box.children, n = it.length;
  if (!n) return;
  if (act >= 0) it[act].removeAttribute("aria-selected");
  act = act < 0 ? (step > 0 ? 0 : n - 1) : (act + step + n) % n;
  it[act].setAttribute("aria-selected", "true");
  it[act].scrollIntoView({ block: "nearest" });
  cur.setAttribute("aria-activedescendant", it[act].id);
}

document.addEventListener("focusin", e => { if (IDS.includes(e.target.id)) open(e.target) });
document.addEventListener("input", e => { if (!picking && IDS.includes(e.target.id)) open(e.target) });
document.addEventListener("focusout", e => { if (e.target === cur) timer = setTimeout(close, 200) });
document.addEventListener("keydown", e => {
  if (e.target !== cur || !box || box.hidden) return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); move(e.key === "ArrowDown" ? 1 : -1) }
  else if (e.key === "Enter" && act >= 0) { e.preventDefault(); pick(box.children[act].dataset.v) }
  else if (e.key === "Escape") { box.hidden = true; cur.setAttribute("aria-expanded", "false") }
});
})();

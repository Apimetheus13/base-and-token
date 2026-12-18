/* 早報（Base）與 AI 專區（Token）的頂部雙主分頁。
   兩頁與活動專欄頁共用。data-zone="base" 或 "token"。
   路徑依這個檔自己的 src 算出，專欄頁用 ../site-nav.js 也能指回站根。 */
(function () {
  var script = document.currentScript;
  if (!script || document.querySelector(".sitenav")) return;

  var src = script.getAttribute("src") || "site-nav.js";
  var root = src.replace(/[^/]*$/, "");
  var zone = script.getAttribute("data-zone");
  if (zone !== "base" && zone !== "token") {
    zone = /token\.html$/.test(location.pathname) ? "token" : "base";
  }

  var css = [
    "header .sitenav{box-sizing:border-box;max-width:780px;margin:14px auto 0;padding:0 20px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;background:transparent;border-radius:0;box-shadow:none}",
    "header .sitenav a.site-tab{box-sizing:border-box;display:flex;align-items:center;justify-content:center;min-width:0;min-height:44px;padding:8px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.55);background:transparent;color:#fff;text-decoration:none;font-weight:700;font-size:clamp(.84rem,3.4vw,1rem);line-height:1.25;text-align:center;letter-spacing:0}",
    "header .sitenav a.site-tab[aria-current=page]{background:#fca311;border-color:#fca311;color:#14213d}",
    "header .sitenav a.site-tab:hover{border-color:#fca311;color:#fff}",
    "header .sitenav a.site-tab[aria-current=page]:hover{color:#14213d}",
    "header .sitenav a.site-tab:focus-visible{outline:2px solid #fca311;outline-offset:2px}",
    "@media(max-width:600px){header .sitenav{margin-top:12px;padding:0 16px}}"
  ].join("");

  var style = document.createElement("style");
  style.setAttribute("data-sitenav", "");
  style.textContent = css;
  document.head.appendChild(style);

  var nav = document.createElement("nav");
  nav.className = "sitenav";
  nav.setAttribute("aria-label", "主分頁");

  var tabs = [
    { zone: "base", href: root + "index.html", label: "早報（Base）" },
    { zone: "token", href: root + "token.html", label: "AI 專區（Token）" }
  ];
  tabs.forEach(function (tab) {
    var a = document.createElement("a");
    a.className = "site-tab";
    a.href = tab.href;
    a.textContent = tab.label;
    if (tab.zone === zone) a.setAttribute("aria-current", "page");
    nav.appendChild(a);
  });

  var header = document.querySelector("header");
  if (!header) {
    document.body.insertBefore(nav, document.body.firstChild);
    return;
  }
  var mast = header.querySelector(".mast");
  if (mast) header.insertBefore(nav, mast.nextSibling);
  else header.appendChild(nav);
})();

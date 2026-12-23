/* Base & Token 獨立深度專欄長文互動。
   進度條、章節導覽、回頂部、閱讀時間與分享。只在引入本檔的專欄頁執行。 */
(function () {
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function articleText() {
    var article = qs(".lf-article") || qs("article") || qs("main");
    return article ? (article.innerText || article.textContent || "") : "";
  }

  function countChars(text) {
    return (text || "").replace(/\s+/g, "").length;
  }

  function fillMeta() {
    var charsEl = qs("[data-lf-chars]");
    var timeEl = qs("[data-lf-readtime]");
    var n = charsEl && charsEl.getAttribute("data-lf-chars");
    var chars = n ? parseInt(n, 10) : countChars(articleText());
    if (charsEl && !charsEl.textContent.trim()) {
      charsEl.textContent = "約 " + chars.toLocaleString("zh-TW") + " 字";
    }
    if (timeEl && !timeEl.textContent.trim()) {
      var minutes = Math.max(1, Math.round(chars / 500));
      timeEl.textContent = "約 " + minutes + " 分鐘";
    }
  }

  function setupProgress() {
    var bar = qs(".lf-progress > span");
    if (!bar) return;
    var ticking = false;
    function update() {
      ticking = false;
      var doc = document.documentElement;
      var max = Math.max(1, doc.scrollHeight - window.innerHeight);
      var ratio = Math.min(1, Math.max(0, window.scrollY / max));
      bar.style.width = (ratio * 100).toFixed(2) + "%";
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
  }

  function headingList() {
    return qsa(".lf-article h2[id]");
  }

  function tocLinks() {
    return qsa(".lf-toc a[href^='#']");
  }

  function setActive(id) {
    tocLinks().forEach(function (a) {
      var on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  function setupToc() {
    var headings = headingList();
    if (!headings.length) return;

    tocLinks().forEach(function (a) {
      a.addEventListener("click", function (ev) {
        var id = (a.getAttribute("href") || "").slice(1);
        var target = id && document.getElementById(id);
        if (!target) return;
        ev.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        if (history.replaceState) history.replaceState(null, "", "#" + id);
        var mobile = qs(".lf-toc-mobile");
        if (mobile) mobile.open = false;
        setActive(id);
      });
    });

    function headingFromScroll() {
      var y = window.scrollY + 110;
      var current = headings[0].id;
      headings.forEach(function (h) {
        var top = h.getBoundingClientRect().top + window.scrollY;
        if (top <= y) current = h.id;
      });
      var last = headings[headings.length - 1];
      if (last.getBoundingClientRect().top < window.innerHeight * 0.62) {
        current = last.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 12) {
        current = last.id;
      }
      return current;
    }

    function syncActive() {
      setActive(headingFromScroll());
    }

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function () {
        syncActive();
      }, { rootMargin: "-8% 0px -55% 0px", threshold: [0, 0.2, 0.5, 1] });
      headings.forEach(function (h) { observer.observe(h); });
    }
    window.addEventListener("scroll", syncActive, { passive: true });
    window.addEventListener("resize", syncActive);
    syncActive();
  }

  function setupBackTop() {
    var btn = qs(".lf-top");
    if (!btn) return;
    function sync() {
      var on = window.scrollY > 480;
      btn.classList.toggle("is-show", on);
      document.body.classList.toggle("lf-fab-on", on);
    }
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
    sync();
    window.addEventListener("scroll", sync, { passive: true });
  }

  function setupShare() {
    var copy = qs(".sharebtn:not(.shareopen)");
    var share = qs(".shareopen");
    var url = (copy && copy.getAttribute("data-share")) || location.href.split("#")[0];
    function flash(btn, text) {
      var prev = btn.textContent;
      btn.textContent = text;
      setTimeout(function () { btn.textContent = prev; }, 1600);
    }
    function legacy() {
      var ta = document.createElement("textarea");
      ta.value = url;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "0";
      ta.style.width = "1px";
      ta.style.height = "1px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var copied = false;
      try { copied = document.execCommand("copy"); } catch (e) { copied = false; }
      document.body.removeChild(ta);
      return copied;
    }
    if (copy) {
      copy.addEventListener("click", function () {
        var done = function () { flash(copy, "已複製"); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done, function () {
            if (!legacy()) window.prompt("複製這個連結", url);
            else done();
          });
        } else if (!legacy()) {
          window.prompt("複製這個連結", url);
        } else done();
      });
    }
    if (share) {
      if (!navigator.share) share.hidden = true;
      else {
        share.hidden = false;
        share.addEventListener("click", function () {
          navigator.share({ title: document.title, text: document.title, url: url }).catch(function () {});
        });
      }
    }
  }

  ready(function () {
    fillMeta();
    setupProgress();
    setupToc();
    setupBackTop();
    setupShare();
  });
})();

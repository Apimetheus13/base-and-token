/* Token 列表、搜尋與篩選。文章只來自 data/token.js 的 items。 */
(function () {
  var data = window.TOKEN_DATA || { vocabulary: [], items: [] };
  var app = document.getElementById("token-app");
  if (!app) return;

  var items = Array.isArray(data.items) ? data.items.slice() : [];
  var vocabulary = Array.isArray(data.vocabulary) ? data.vocabulary.slice() : [];
  var state = { q: "", type: "", tag: "" };
  var weekdays = ["週日", "週一", "週二", "週三", "週四", "週五", "週六"];

  var bar = document.createElement("div");
  bar.className = "searchbar";
  bar.id = "token-searchbar";
  var label = document.createElement("label");
  label.className = "sr";
  label.setAttribute("for", "token-q");
  label.textContent = "搜尋 Token";
  var input = document.createElement("input");
  input.id = "token-q";
  input.type = "search";
  input.placeholder = "搜尋標題、摘要或標籤";
  input.autocomplete = "off";
  input.enterKeyHint = "search";
  var clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.id = "token-clear";
  clearBtn.textContent = "清除";
  var count = document.createElement("p");
  count.id = "token-hitcount";
  count.setAttribute("aria-live", "polite");
  bar.appendChild(label);
  bar.appendChild(input);
  bar.appendChild(clearBtn);
  bar.appendChild(count);

  var typebar = document.createElement("div");
  typebar.className = "typebar";
  typebar.setAttribute("role", "group");
  typebar.setAttribute("aria-label", "內容類型");
  [
    ["", "全部"],
    ["briefing", "AI 早報"],
    ["article", "深度專欄"]
  ].forEach(function (pair) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "typebtn";
    b.setAttribute("data-type", pair[0]);
    b.textContent = pair[1];
    b.addEventListener("click", function () {
      state.type = pair[0];
      apply(true);
    });
    typebar.appendChild(b);
  });

  var cloud = document.createElement("div");
  cloud.className = "tagcloud";
  cloud.setAttribute("aria-label", "標籤");
  vocabulary.forEach(function (tag) {
    cloud.appendChild(tagButton(tag));
  });

  var hits = document.createElement("div");
  hits.id = "token-hits";
  var list = document.createElement("div");
  list.id = "token-list";

  app.appendChild(bar);
  app.appendChild(typebar);
  app.appendChild(cloud);
  app.appendChild(hits);
  app.appendChild(list);

  var welcome = document.getElementById("token-welcome");

  function tagButton(tag) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "tag";
    b.textContent = "#" + tag;
    b.setAttribute("data-tag", tag);
    if (state.tag === tag) b.classList.add("on");
    b.addEventListener("click", function () {
      state.tag = state.tag === tag ? "" : tag;
      apply(true);
    });
    return b;
  }

  function readUrl() {
    var url = new URL(location.href);
    var type = url.searchParams.get("type") || "";
    state.q = url.searchParams.get("q") || "";
    state.tag = url.searchParams.get("tag") || "";
    state.type = type === "briefing" || type === "article" ? type : "";
    input.value = state.q;
  }

  function writeUrl() {
    var url = new URL(location.href);
    if (state.q) url.searchParams.set("q", state.q);
    else url.searchParams.delete("q");
    if (state.type) url.searchParams.set("type", state.type);
    else url.searchParams.delete("type");
    if (state.tag) url.searchParams.set("tag", state.tag);
    else url.searchParams.delete("tag");
    if (history.replaceState) history.replaceState(null, "", url);
  }

  function tokens(q) {
    return q.toLowerCase().split(/\s+/).filter(Boolean);
  }

  function blobOf(item) {
    return [
      item.id || "",
      item.title || "",
      item.summary || "",
      item.source || "",
      (item.tags || []).join(" "),
      (item.paragraphs || []).join("\n")
    ].join("\n").toLowerCase();
  }

  function match(item) {
    if (state.type && item.type !== state.type) return false;
    var tags = item.tags || [];
    if (state.tag && tags.indexOf(state.tag) < 0) return false;
    var parts = tokens(state.q);
    if (!parts.length) return true;
    var blob = blobOf(item);
    return parts.every(function (t) { return blob.indexOf(t) >= 0; });
  }

  function safeHref(href) {
    if (!href) return "";
    var h = String(href).trim();
    if (!h || /[\s<>"']/.test(h) || /^javascript:/i.test(h)) return "";
    if (/^(https?:\/\/|\/|\.\/|\.\.\/|#)/.test(h)) return h;
    if (/^[A-Za-z0-9_./-]+\.html(?:#.*)?$/.test(h)) return h;
    return "";
  }

  function shortDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    if (!m) return iso || "";
    return String(Number(m[2])) + "/" + String(Number(m[3]));
  }

  function weekdayOf(iso, given) {
    if (given) return given;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    if (!m) return "";
    var d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
    return weekdays[d.getUTCDay()] || "";
  }

  function byDateDesc(a, b) {
    var da = a.date || "";
    var db = b.date || "";
    if (da !== db) return da < db ? 1 : -1;
    var ia = a.id || "";
    var ib = b.id || "";
    return ia < ib ? 1 : ia > ib ? -1 : 0;
  }

  function card(item) {
    var article = document.createElement("article");
    article.className = "tcard";
    if (item.id) article.id = item.id;

    var meta = document.createElement("p");
    meta.className = "tmeta";
    var idSpan = document.createElement("span");
    idSpan.className = "tid";
    idSpan.textContent = item.id || "";
    meta.appendChild(idSpan);
    if (item.date) {
      var time = document.createElement("time");
      time.dateTime = item.date;
      var day = weekdayOf(item.date, item.weekday);
      time.textContent = shortDate(item.date) + (day ? "（" + day + "）" : "");
      meta.appendChild(time);
    }
    var kind = document.createElement("span");
    kind.className = "tkind";
    kind.textContent = item.type === "article" ? "深度專欄" : item.type === "briefing" ? "AI 早報" : "";
    if (kind.textContent) meta.appendChild(kind);
    article.appendChild(meta);

    var h = document.createElement("h3");
    var href = safeHref(item.href);
    if (href) {
      var a = document.createElement("a");
      a.href = href;
      a.textContent = item.title || item.id || "";
      if (/^https?:\/\//.test(href)) {
        a.target = "_blank";
        a.rel = "noopener";
      }
      h.appendChild(a);
    } else {
      h.textContent = item.title || item.id || "";
    }
    article.appendChild(h);

    if (item.summary) {
      var sum = document.createElement("p");
      sum.className = "tsum";
      sum.textContent = item.summary;
      article.appendChild(sum);
    }
    if (item.source) {
      var src = document.createElement("p");
      src.className = "tsrc";
      src.textContent = item.source;
      article.appendChild(src);
    }
    if (!href && item.paragraphs && item.paragraphs.length) {
      item.paragraphs.forEach(function (text) {
        var p = document.createElement("p");
        p.textContent = text;
        article.appendChild(p);
      });
    }
    var tags = item.tags || [];
    if (tags.length) {
      var row = document.createElement("p");
      row.className = "tags";
      tags.forEach(function (tag) { row.appendChild(tagButton(tag)); });
      article.appendChild(row);
    }
    return article;
  }

  function sectionHeading(text, countText) {
    var h = document.createElement("h2");
    h.className = "tsec";
    h.textContent = text;
    if (countText) {
      var em = document.createElement("em");
      em.textContent = countText;
      h.appendChild(em);
    }
    return h;
  }

  function renderList(matched) {
    list.textContent = "";
    var briefings = matched.filter(function (item) { return item.type === "briefing"; });
    var articles = matched.filter(function (item) { return item.type === "article"; });
    var others = matched.filter(function (item) {
      return item.type !== "briefing" && item.type !== "article";
    });

    if (!state.type || state.type === "briefing") {
      if (briefings.length) {
        list.appendChild(sectionHeading("AI 早報", briefings.length + " 則"));
        var groups = [];
        var byDate = {};
        briefings.forEach(function (item) {
          var key = item.date || "未標日期";
          if (!byDate[key]) {
            byDate[key] = [];
            groups.push(key);
          }
          byDate[key].push(item);
        });
        groups.sort(function (a, b) { return a < b ? 1 : a > b ? -1 : 0; });
        groups.forEach(function (key) {
          var day = document.createElement("section");
          day.className = "tday";
          var h = document.createElement("h3");
          var sample = byDate[key][0];
          var wd = key === "未標日期" ? "" : weekdayOf(key, "");
          h.textContent = (key === "未標日期" ? key : shortDate(key)) + (wd ? "（" + wd + "）" : "") + " · " + byDate[key].length + " 則";
          day.appendChild(h);
          byDate[key].forEach(function (item) { day.appendChild(card(item)); });
          if (sample) day.id = "day-" + String(key).replace(/-/g, "");
          list.appendChild(day);
        });
      }
    }

    if (!state.type || state.type === "article") {
      if (articles.length) {
        var sorted = articles.slice().sort(byDateDesc);
        list.appendChild(sectionHeading("深度專欄／文章精選", sorted.length + " 篇"));
        sorted.forEach(function (item) { list.appendChild(card(item)); });
      }
    }

    if (!state.type && others.length) {
      list.appendChild(sectionHeading("其他", others.length + " 篇"));
      others.forEach(function (item) { list.appendChild(card(item)); });
    }
  }

  function apply(push) {
    var filtering = !!(state.q || state.type || state.tag);
    var matched = items.filter(match);
    document.querySelectorAll(".typebtn").forEach(function (b) {
      var on = b.getAttribute("data-type") === state.type;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });

    var published = items.length;
    if (!filtering && !published) {
      count.textContent = "尚未發布";
      hits.hidden = true;
      hits.textContent = "";
      if (welcome) welcome.hidden = false;
      list.textContent = "";
    } else if (!matched.length) {
      count.textContent = "命中 0 篇";
      hits.hidden = false;
      hits.textContent = "";
      var empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = published
        ? "沒有符合的內容。"
        : "這個篩選沒有對上已發布的文章。專區尚未發布第一批。";
      hits.appendChild(empty);
      if (welcome) welcome.hidden = published > 0;
      list.textContent = "";
    } else {
      count.textContent = filtering ? "命中 " + matched.length + " 篇" : "已發布 " + matched.length + " 篇";
      hits.hidden = true;
      hits.textContent = "";
      if (welcome) welcome.hidden = true;
      renderList(matched);
    }
    document.querySelectorAll("#token-app .tag").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-tag") === state.tag);
    });
    if (push) writeUrl();
  }

  input.addEventListener("input", function () {
    state.q = input.value.trim();
    apply(true);
  });
  clearBtn.addEventListener("click", function () {
    state.q = "";
    state.type = "";
    state.tag = "";
    input.value = "";
    apply(true);
    input.focus();
  });

  var seek = document.createElement("button");
  seek.type = "button";
  seek.className = "seek";
  seek.id = "token-searchfab";
  seek.textContent = "搜尋";
  seek.setAttribute("aria-label", "打開搜尋");
  seek.addEventListener("click", function () {
    bar.scrollIntoView({ block: "start" });
    input.focus();
  });
  document.body.appendChild(seek);

  readUrl();
  apply(false);
  window.addEventListener("popstate", function () {
    readUrl();
    apply(false);
  });

  window.TOKEN_APP = {
    setItems: function (next) {
      items = Array.isArray(next) ? next.slice() : [];
      apply(false);
    },
    apply: apply
  };
})();

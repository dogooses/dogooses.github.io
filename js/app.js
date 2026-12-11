/* 读取 window.SITE_DATA（来自 data/site.js），渲染首页。第一版只渲染 defaultLocale。 */
(function () {
  "use strict";
  var data = window.SITE_DATA;
  if (!data) {
    console.error("未找到 data/site.js，请运行 python3 scripts/build_data.py");
    return;
  }
  var locale = data.defaultLocale || "zh-Hans";

  function pick(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[locale] || obj[data.defaultLocale] || Object.values(obj)[0] || "";
  }
  function ui(key) {
    var u = (data.ui && (data.ui[locale] || data.ui[data.defaultLocale])) || {};
    return u[key] || "";
  }
  function setText(sel, text) {
    document.querySelectorAll(sel).forEach(function (el) { el.textContent = text; });
  }

  var studio = data.studio || {};
  var studioName = pick(studio.name) || "开发者";
  setText("[data-studio-name]", studioName);
  setText("[data-studio-slogan]", pick(studio.slogan));
  setText("[data-studio-intro]", pick(studio.intro));
  document.title = studioName;
  document.querySelectorAll("[data-ui]").forEach(function (el) {
    var t = ui(el.getAttribute("data-ui"));
    if (t) el.textContent = t;
  });
  setText("[data-year]", String(new Date().getFullYear()));

  // 应用列表
  var apps = (data.apps || []).slice().sort(function (a, b) {
    return (a.order || 0) - (b.order || 0);
  });
  setText("[data-app-count]", String(apps.length));

  var grid = document.querySelector("[data-app-grid]");
  var tpl = document.getElementById("tpl-app-card");
  apps.forEach(function (app, i) {
    var loc = (app.locales && (app.locales[locale] || app.locales[data.defaultLocale])) || {};
    var node = tpl.content.firstElementChild.cloneNode(true);
    node.dataset.appId = app.id || String(i);
    if (app.accent) {
      if (app.accent.from) node.style.setProperty("--card-from", app.accent.from);
      if (app.accent.to) node.style.setProperty("--card-to", app.accent.to);
    }
    var name = loc.name || app.id || "";
    node.querySelector("[data-card-name]").textContent = name;
    if (app.isExample) node.querySelector("[data-card-example]").hidden = false;
    node.querySelector("[data-card-tagline]").textContent = loc.tagline || "";
    node.querySelector("[data-card-blurb]").textContent = loc.blurb || "";

    var chips = node.querySelector("[data-card-chips]");
    (loc.highlights || []).forEach(function (h) {
      var c = document.createElement("span");
      c.className = "chip";
      c.textContent = h;
      chips.appendChild(c);
    });
    node.querySelector("[data-card-platforms]").textContent = (app.platforms || []).join(" · ");

    // 图标：使用 App Store（mzstatic）远程链接；为空或加载失败时显示首字占位
    var iconBox = node.querySelector("[data-card-icon]");
    function fallback() {
      iconBox.innerHTML = "";
      var s = document.createElement("span");
      s.className = "fallback";
      s.setAttribute("aria-hidden", "true");
      s.textContent = name.replace(/^示例[·\s]*/, "").charAt(0) || "A";
      iconBox.appendChild(s);
    }
    if (app.iconUrl) {
      var img = document.createElement("img");
      img.src = app.iconUrl;
      img.alt = name + " 图标";
      img.loading = "lazy";
      img.referrerpolicy = "no-referrer";
      img.addEventListener("error", fallback);
      iconBox.appendChild(img);
    } else {
      fallback();
    }

    // 查看详情：有站内页优先进站内页，否则打开 App Store
    var link = node.querySelector("[data-card-link]");
    link.textContent = ui("cardCta") || "查看详情";
    var detailUrl = (app.siteUrl || "").trim() || (app.appStoreUrl || "").trim();
    if (detailUrl) {
      link.href = detailUrl;
      if (app.isExample) link.title = "示例链接（占位）";
    } else {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
    }

    var toggle = node.querySelector("[data-card-toggle]");
    toggle.setAttribute("aria-label", (ui("showDetails") || "展开简介") + " — " + name);
    toggle.addEventListener("click", function () { setExpanded(node, !node.classList.contains("is-expanded")); });
    grid.appendChild(node);
  });

  function setExpanded(card, on) {
    card.classList.toggle("is-expanded", on);
    var t = card.querySelector("[data-card-toggle]");
    t.setAttribute("aria-expanded", on ? "true" : "false");
  }
  document.querySelector("[data-expand-all]").addEventListener("click", function () {
    grid.querySelectorAll(".app-card").forEach(function (c) { setExpanded(c, true); });
  });
  document.querySelector("[data-collapse-all]").addEventListener("click", function () {
    grid.querySelectorAll(".app-card").forEach(function (c) { setExpanded(c, false); });
  });
  // 便于截图预览：index.html?expand=all 时默认展开全部卡片
  if (new URLSearchParams(location.search).get("expand") === "all") {
    grid.querySelectorAll(".app-card").forEach(function (c) { setExpanded(c, true); });
  }

  // 理念
  var beliefs = document.querySelector("[data-beliefs]");
  (data.beliefs || []).forEach(function (b, i) {
    var card = document.createElement("article");
    card.className = "feature-card";
    var dot = document.createElement("div");
    dot.className = "feature-card__dot";
    dot.textContent = String(i + 1).padStart(2, "0");
    var h = document.createElement("h3");
    h.textContent = pick(b.title);
    var p = document.createElement("p");
    p.textContent = pick(b.desc);
    card.append(dot, h, p);
    beliefs.appendChild(card);
  });

  // 联系
  var contact = document.querySelector("[data-contact]");
  var email = (studio.contactEmail || "").trim();
  var a = document.createElement(email ? "a" : "span");
  a.className = "btn " + (email ? "btn--primary" : "btn--outline btn--pending");
  if (email) a.href = "mailto:" + email;
  a.textContent = email || ui("contactEmailPending") || "联系邮箱待确认";
  contact.appendChild(a);

  // 深浅色
  var root = document.documentElement;
  document.querySelector("[data-theme-toggle]").addEventListener("click", function () {
    var current = root.getAttribute("data-theme");
    if (!current) current = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    var next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
})();

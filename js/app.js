/* 读取 window.SITE_DATA（来自 data/site.js），渲染首页。支持简体中文和英文切换。 */
(function () {
  "use strict";
  var data = window.SITE_DATA;
  if (!data) {
    console.error("未找到 data/site.js，请运行 python3 scripts/build_data.py");
    return;
  }

  var supported = data.supportedLocales && data.supportedLocales.length
    ? data.supportedLocales
    : [data.defaultLocale || "zh-Hans"];
  var locale = data.defaultLocale || "zh-Hans";
  try {
    var saved = localStorage.getItem("siteLocale");
    if (saved && supported.indexOf(saved) !== -1) locale = saved;
  } catch (e) {}

  function pick(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[locale] || obj[data.defaultLocale] || Object.values(obj)[0] || "";
  }
  function ui(key) {
    var u = (data.ui && (data.ui[locale] || data.ui[data.defaultLocale])) || {};
    if (u[key]) return u[key];
    var fallback = (data.ui && data.ui[data.defaultLocale]) || {};
    return fallback[key] || "";
  }
  function setText(sel, text) {
    document.querySelectorAll(sel).forEach(function (el) { el.textContent = text; });
  }
  function appLocale(app) {
    var locales = app.locales || {};
    if (locales[locale]) return locales[locale];
    if (locale === "en" && locales["en-US"]) return locales["en-US"];
    if (locales[data.defaultLocale]) return locales[data.defaultLocale];
    var keys = Object.keys(locales);
    return keys.length ? locales[keys[0]] : {};
  }

  function render() {
    document.documentElement.lang = locale === "en" ? "en" : "zh-Hans";
    var studio = data.studio || {};
    var studioName = pick(studio.name) || (locale === "en" ? "Developer" : "开发者");
    setText("[data-studio-name]", studioName);
    setText("[data-studio-slogan]", pick(studio.slogan));
    setText("[data-studio-intro]", pick(studio.intro));
    document.title = studioName;
    document.querySelectorAll("[data-ui]").forEach(function (el) {
      var t = ui(el.getAttribute("data-ui"));
      if (t) el.textContent = t;
    });
    var themeBtn = document.querySelector("[data-theme-toggle]");
    if (themeBtn) themeBtn.setAttribute("aria-label", ui("themeToggle") || "切换深浅色");
    var langSelect = document.querySelector("[data-lang-switch]");
    if (langSelect) {
      langSelect.value = locale;
      langSelect.setAttribute("aria-label", ui("langLabel") || "语言");
    }
    setText("[data-year]", String(new Date().getFullYear()));

    var apps = (data.apps || []).slice().sort(function (a, b) {
      return (a.order || 0) - (b.order || 0);
    });
    setText("[data-app-count]", String(apps.length));

    var grid = document.querySelector("[data-app-grid]");
    var tpl = document.getElementById("tpl-app-card");
    grid.innerHTML = "";
    apps.forEach(function (app, i) {
      var loc = appLocale(app);
      var node = tpl.content.firstElementChild.cloneNode(true);
      node.dataset.appId = app.id || String(i);
      if (app.accent) {
        if (app.accent.from) node.style.setProperty("--card-from", app.accent.from);
        if (app.accent.to) node.style.setProperty("--card-to", app.accent.to);
      }
      var name = loc.name || app.id || "";
      node.querySelector("[data-card-name]").textContent = name;
      var badge = node.querySelector("[data-card-example]");
    if (app.isExample) {
      badge.hidden = false;
      badge.textContent = ui("exampleBadge") || "示例";
    }
      node.querySelector("[data-card-tagline]").textContent = loc.tagline || "";
      node.querySelector("[data-card-platforms]").textContent = (app.platforms || []).join(" · ");

      var iconBox = node.querySelector("[data-card-icon]");
      function fallback() {
        iconBox.innerHTML = "";
        var s = document.createElement("span");
        s.className = "fallback";
        s.setAttribute("aria-hidden", "true");
        s.textContent = name.replace(/^示例[·\s]*/, "").replace(/^Example\s*[·\s]*/, "").charAt(0) || "A";
        iconBox.appendChild(s);
      }
      if (app.iconUrl) {
        var img = document.createElement("img");
        img.src = app.iconUrl;
        img.alt = name;
        img.loading = "lazy";
        img.referrerPolicy = "no-referrer";
        img.addEventListener("error", fallback);
        iconBox.appendChild(img);
      } else {
        fallback();
      }

      // 查看详情：有站内页优先进站内页，否则打开 App Store
      var link = node.querySelector("[data-card-link]");
      link.textContent = ui("cardCta") || "查看详情";
      var detailUrl = (app.siteUrl || "").trim() || (app.appStoreUrl || "").trim();
      var inSite = !!(app.siteUrl || "").trim();
      if (detailUrl) {
        link.href = detailUrl;
        if (inSite) {
          link.removeAttribute("target");
          link.removeAttribute("rel");
        } else {
          link.target = "_blank";
          link.rel = "noopener";
        }
        if (app.isExample) link.title = locale === "en" ? "Example link" : "示例链接（占位）";
      } else {
        link.removeAttribute("href");
        link.setAttribute("aria-disabled", "true");
      }

      grid.appendChild(node);
    });

    var beliefs = document.querySelector("[data-beliefs]");
    beliefs.innerHTML = "";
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

    var contact = document.querySelector("[data-contact]");
    contact.innerHTML = "";
    var email = (studio.contactEmail || "").trim();
    var a = document.createElement(email ? "a" : "span");
    a.className = "btn " + (email ? "btn--primary" : "btn--outline btn--pending");
    if (email) a.href = "mailto:" + email;
    a.textContent = email || ui("contactEmailPending") || "联系邮箱待确认";
    contact.appendChild(a);
  }

  var langSelect = document.querySelector("[data-lang-switch]");
  if (langSelect) {
    langSelect.addEventListener("change", function () {
      var next = langSelect.value;
      if (supported.indexOf(next) === -1) return;
      locale = next;
      try { localStorage.setItem("siteLocale", locale); } catch (e) {}
      render();
    });
  }

  render();

  var root = document.documentElement;
  document.querySelector("[data-theme-toggle]").addEventListener("click", function () {
    var current = root.getAttribute("data-theme");
    if (!current) current = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    var next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
})();

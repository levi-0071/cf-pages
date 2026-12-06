/* Loads themes.json and applies the chosen theme as CSS variables.
   Choose a theme with ?theme=sakura in the address, or cfTheme.set("sakura").
   The choice is remembered in the browser. */
(function () {
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var data = null, current = null;

  function apply(id) {
    if (!data) return;
    var t = data.themes[id] || data.themes[data["default"]];
    if (!t) return;
    var root = document.documentElement;
    Object.keys(t.vars).forEach(function (k) { root.style.setProperty("--" + k, t.vars[k]); });
    root.style.colorScheme = t.scheme || "dark";
    if (t.fontUrl) {
      var fl = document.getElementById("cf-theme-font");
      if (!fl) { fl = document.createElement("link"); fl.id = "cf-theme-font"; fl.rel = "stylesheet"; document.head.appendChild(fl); }
      if (fl.getAttribute("href") !== t.fontUrl) fl.setAttribute("href", t.fontUrl);
    }
    root.setAttribute("data-theme", data.themes[id] ? id : data["default"]);
    exposeToTailwind(t);
    setBackdrop(t);
    if (t.tileImage) { root.style.setProperty("--tile-img", 'url("' + t.tileImage + '")'); root.setAttribute("data-tile", "img"); }
    else { root.style.removeProperty("--tile-img"); root.removeAttribute("data-tile"); }
  }

  /* Optional rotating background photos: a theme lists them in "bgImages" */
  var slideTimer = null;
  function setBackdrop(t) {
    if (slideTimer) { clearInterval(slideTimer); slideTimer = null; }
    var old = document.getElementById("cf-bg");
    if (old) old.remove();
    if (!t.bgImages || !t.bgImages.length) return;
    if (!document.body) { document.addEventListener("DOMContentLoaded", function () { setBackdrop(t); }, { once: true }); return; }
    var box = document.createElement("div");
    box.id = "cf-bg";
    box.setAttribute("aria-hidden", "true");
    box.style.setProperty("--dim", t.bgDim != null ? t.bgDim : 0.8);
    t.bgImages.forEach(function (src, i) {
      var im = document.createElement("img");
      im.src = src; im.alt = ""; im.decoding = "async";
      if (i === 0) im.className = "on";
      box.appendChild(im);
    });
    document.body.insertBefore(box, document.body.firstChild);
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (t.bgImages.length > 1 && !reduce) {
      var n = 0, imgs = box.querySelectorAll("img");
      slideTimer = setInterval(function () {
        imgs[n].className = ""; n = (n + 1) % imgs.length; imgs[n].className = "on";
      }, 9000);
    }
  }

  /* Lets Tailwind classes use the theme: bg-bg, text-ink, bg-heat-3, border-line, bg-acc ... */
  function exposeToTailwind() {
    if (typeof window.tailwind === "undefined") return;
    var c = {};
    ["bg","ink","muted","line","card","card2","acc"].forEach(function (k) { c[k] = "var(--" + k + ")"; });
    c["heat"] = { 0: "var(--l0)", 1: "var(--l1)", 2: "var(--l2)", 3: "var(--l3)", 4: "var(--l4)" };
    window.tailwind.config = { corePlugins: { preflight: false }, theme: { extend: { colors: c, borderRadius: { theme: "var(--radius)" }, fontFamily: { theme: "var(--font)" } } } };
  }

  var api = {
    id: function () { return current || new URLSearchParams(location.search).get("theme") || ls("cf_theme") || (data && data["default"]) || "default"; },
    list: function () { return data ? Object.keys(data.themes).map(function (k) { return { id: k, name: data.themes[k].name }; }) : []; },
    set: function (id) { current = id; ls("cf_theme", id); apply(id); document.dispatchEvent(new CustomEvent("cf-theme", { detail: id })); },
    ready: null
  };
  window.cfTheme = api;

  api.ready = fetch("themes.json").then(function (r) { return r.json(); }).then(function (j) {
    data = j; apply(api.id()); return api;
  }).catch(function () { return api; });
})();

// The page works without this file. It adds: switching the look, copy buttons, the tabs, the ports
// filter, the wallpaper form, and the daily number. It sends nothing anywhere.
(function () {
  var d = document.documentElement, LOOKS = ["classic", "screen", "samaritan"], KEY = "poi-look";
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var phone = function () { return matchMedia("(max-width: 720px)").matches; };
  var listeners = [];

  function look() { return d.getAttribute("data-look") || "classic"; }
  function setLook(l, keep) {
    if (LOOKS.indexOf(l) < 0) return look();
    d.setAttribute("data-look", l);
    d.setAttribute("data-appearance", l === "classic" ? "light" : "dark");
    if (l === "samaritan") d.setAttribute("data-theme", "samaritan"); else d.removeAttribute("data-theme");
    if (keep !== false) { try { localStorage.setItem(KEY, l); } catch (e) {} }
    $$(".looks [data-look]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-look") === l)); });
    listeners.forEach(function (f) { f(l); });
    return l;
  }
  function nextLook() { return setLook(LOOKS[(LOOKS.indexOf(look()) + 1) % LOOKS.length]); }
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  setLook(look(), false);
  // until the reader picks a look, follow the system as it changes
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) { if (!stored()) setLook(e.matches ? "screen" : "classic", false); });

  function download(url, name) {
    var a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target : e.target.parentNode, b;
    if ((b = t.closest(".looks [data-look]"))) {
      // on a phone only the look in use is shown: a tap moves to the next one
      if (phone() && b.getAttribute("data-look") === look()) nextLook(); else setLook(b.getAttribute("data-look"));
      return;
    }
    if ((b = t.closest("[data-copy]"))) {
      var c = $(".c", b.parentNode), text = c ? c.textContent : "", label = b.textContent;
      var done = function () { b.textContent = b.getAttribute("data-done"); setTimeout(function () { b.textContent = label; }, 1200); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () {});
      else { var r = document.createRange(); r.selectNodeContents(c); var s = getSelection(); s.removeAllRanges(); s.addRange(r); try { if (document.execCommand("copy")) done(); } catch (err) {} }
      return;
    }
    if ((b = t.closest("[data-tab]"))) {
      var root = b.closest("section"), tab = b.getAttribute("data-tab");
      $$("[data-tab]", b.parentNode).forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
      $$("[data-pane]", root).forEach(function (x) { x.hidden = x.getAttribute("data-pane") !== tab; });
      root.setAttribute("data-shown", tab);
      return;
    }
    if ((b = t.closest("[data-os-filter]"))) {
      var os = b.getAttribute("data-os-filter"), list = $("#plist"), band = null, any = false;
      $$("[data-os-filter]", b.parentNode).forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
      $$(".tr", list).forEach(function (row) {
        if (row.classList.contains("head")) return;
        if (row.classList.contains("band")) { if (band) band.hidden = !any; band = row; any = false; return; }
        var show = !os || (" " + row.getAttribute("data-os") + " ").indexOf(" " + os + " ") >= 0;
        row.hidden = !show; if (show) any = true;
      });
      if (band) band.hidden = !any;
      return;
    }
    var menu = $(".bar .menu[open]");
    if (menu && (!t.closest(".menu") || t.closest(".menu-items a"))) menu.removeAttribute("open");
  });
  document.addEventListener("keydown", function (e) { var m = $(".bar .menu[open]"); if (e.key === "Escape" && m) { m.removeAttribute("open"); $("summary", m).focus(); } });
  var filter = $(".filter"); if (filter) filter.hidden = false;

  // ---- wallpaper: drawn by the site for the size and the name given ----
  var form = $("#wform");
  if (form) {
    var img = $("#wimg"), size = $("#wsize"), wh = $(".wh", form), W = form.elements.width, H = form.elements.height, touched = false;
    var mine = Math.round(screen.width * (devicePixelRatio || 1)) + " × " + Math.round(screen.height * (devicePixelRatio || 1));
    var first = document.createElement("option"); first.textContent = form.getAttribute("data-screen") + " · " + mine; first.value = mine; size.insertBefore(first, size.firstChild);
    var last = document.createElement("option"); last.textContent = form.getAttribute("data-custom"); last.value = "custom"; size.appendChild(last);
    size.value = mine; size.hidden = false; $("#wsize-l").hidden = false; $("#wpng").hidden = false;
    var clamp = function (v, lo, hi, def) { v = Math.round(Number(v)); return v >= lo && v <= hi ? v : v > hi ? hi : v > 0 ? lo : def; };
    var state = function () {
      return { theme: form.elements.theme.value, host: form.elements.host.value.trim().slice(0, 40), width: clamp(W.value, 640, 7680, 3840), height: clamp(H.value, 360, 4320, 2160) };
    };
    var url = function (s) { return "/wallpaper.svg?theme=" + s.theme + "&width=" + s.width + "&height=" + s.height + (s.host ? "&host=" + encodeURIComponent(s.host) : ""); };
    var timer = 0;
    var draw = function () {
      var custom = size.value === "custom";
      wh.hidden = !custom; $(".wh-l", form).hidden = !custom;
      if (!custom) { var p = size.value.split(" × "); W.value = p[0]; H.value = p[1]; }
      var s = state(); img.width = s.width; img.height = s.height; img.src = url(s);
    };
    var soon = function () { clearTimeout(timer); timer = setTimeout(draw, 250); };
    form.addEventListener("change", function (e) { if (e.target.name === "theme") touched = true; draw(); });
    form.addEventListener("input", function (e) { if (e.target.name !== "theme") soon(); });
    form.addEventListener("submit", function (e) { e.preventDefault(); var s = state(); download(url(s), "poi-" + s.theme + "-" + s.width + "x" + s.height + ".svg"); });
    $("#wpng").addEventListener("click", function () {
      var s = state();
      fetch(url(s)).then(function (r) { return r.text(); }).then(function (svg) {
        var src = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" })), pic = new Image();
        pic.onload = function () {
          var c = document.createElement("canvas"); c.width = s.width; c.height = s.height; c.getContext("2d").drawImage(pic, 0, 0, s.width, s.height);
          URL.revokeObjectURL(src);
          c.toBlob(function (blob) { var u = URL.createObjectURL(blob); download(u, "poi-" + s.theme + "-" + s.width + "x" + s.height + ".png"); setTimeout(function () { URL.revokeObjectURL(u); }, 2000); }, "image/png");
        };
        pic.src = src;
      });
    });
    // the form starts on the theme of the look in use, and follows it until the reader picks one here
    var follow = function (l) { if (touched) return; var th = l === "samaritan" ? "samaritan" : "machine"; if (form.elements.theme.value !== th) { form.elements.theme.value = th; draw(); } };
    listeners.push(follow);
    form.elements.theme.value = look() === "samaritan" ? "samaritan" : "machine";
    draw();
  }

  // ---- the daily number: the same for everyone today, made from the date and nothing else ----
  function number() {
    var day = new Date().toISOString().slice(0, 10), h = 2166136261;
    for (var i = 0; i < day.length; i++) { h ^= day.charCodeAt(i); h = Math.imul(h, 16777619); }
    return ("000" + ((h >>> 0) % 10000)).slice(-4);
  }
  var egg = $("#egg");
  if (egg) { $("b", egg).textContent = number(); egg.hidden = false; egg.addEventListener("click", nextLook); }
  var HELP = "poi.look(\"classic\" | \"screen\" | \"samaritan\")  switch the look\npoi.next()                                      the next look\npoi.number                                      today's number\npoi.tokens(\"machine\" | \"samaritan\")            the theme's tokens, as a promise";
  window.poi = {
    looks: LOOKS, number: number(), look: function (l) { return l ? setLook(l) : look(); }, next: nextLook,
    tokens: function (theme) { return fetch("/tokens/" + (theme === "samaritan" ? "samaritan" : "machine") + ".json").then(function (r) { return r.json(); }); },
    help: function () { console.log(HELP); }
  };
  try {
    var mark = getComputedStyle(d).getPropertyValue("--mark").trim(), key = getComputedStyle(d).getPropertyValue("--mark-key").trim();
    console.log("%c >#  number:-----  " + number() + " %c\nThis page noticed a console. It keeps nothing about you. poi.help() lists what it answers.", "background:" + key + ";color:" + mark + ";font-family:monospace", "");
  } catch (e) {}
})();

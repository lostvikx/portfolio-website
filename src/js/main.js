(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- live menu-bar clock ---- */
  var clockEl = document.getElementById("clock");
  if (clockEl) {
    var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function tick() {
      var d = new Date();
      var h = d.getHours();
      var ampm = h >= 12 ? "PM" : "AM";
      var h12 = h % 12 === 0 ? 12 : h % 12;
      clockEl.textContent =
        days[d.getDay()] + " " + pad(d.getDate()) + " " + months[d.getMonth()] + " " + d.getFullYear() +
        " | " + h12 + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds()) + " " + ampm;
    }
    tick();
    window.setInterval(tick, 1000);
  }

  /* ---- footer year ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }

  /* ---- collapsible windows (title-bar close button toggles the body) ---- */
  document.querySelectorAll("[data-window-toggle]").forEach(function (btn, idx) {
    var win0 = btn.closest(".window");
    var body0 = win0 && win0.querySelector(".window-body");
    if (body0) {
      if (!body0.id) body0.id = "window-body-" + idx;
      btn.setAttribute("aria-controls", body0.id);
    }
    btn.addEventListener("click", function () {
      var win = btn.closest(".window");
      if (!win) return;
      var body = win.querySelector(".window-body");
      if (!body) return;
      var nowHidden = !body.hidden;
      body.hidden = nowHidden;
      btn.setAttribute("aria-expanded", String(!nowHidden));
      btn.textContent = nowHidden ? "+" : "×";
      btn.setAttribute("aria-label", (nowHidden ? "Reopen" : "Close") + " window");
    });
  });

  /* ---- draggable windows: desktop garnish only, never required for content ---- */
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches && window.innerWidth > 920) {
    document.querySelectorAll("[data-draggable]").forEach(function (win) {
      var bar = win.querySelector(".window-bar");
      if (!bar) return;
      bar.classList.add("draggable");
      var dragging = false, startX = 0, startY = 0, baseX = 0, baseY = 0;
      bar.addEventListener("pointerdown", function (e) {
        if (e.target.closest("button") || e.target.closest("a")) return;
        dragging = true;
        startX = e.clientX; startY = e.clientY;
        var m = /translate\((-?\d+(?:\.\d+)?)px,\s*(-?\d+(?:\.\d+)?)px\)/.exec(win.style.transform || "");
        baseX = m ? parseFloat(m[1]) : 0;
        baseY = m ? parseFloat(m[2]) : 0;
        bar.setPointerCapture(e.pointerId);
      });
      bar.addEventListener("pointermove", function (e) {
        if (!dragging) return;
        var dx = Math.max(-220, Math.min(220, baseX + (e.clientX - startX)));
        var dy = Math.max(-60, Math.min(160, baseY + (e.clientY - startY)));
        win.style.transform = "translate(" + dx + "px, " + dy + "px)";
      });
      bar.addEventListener("pointerup", function () { dragging = false; });
      bar.addEventListener("pointercancel", function () { dragging = false; });
    });
  }

  /* ---- project filters + search (progressive enhancement: everything is visible without JS) ---- */
  document.querySelectorAll("[data-project-explorer]").forEach(function (explorer) {
    var buttons = explorer.querySelectorAll("[data-filter]");
    var search = explorer.querySelector("[data-search-input]");
    var langSelect = explorer.querySelector("[data-language-select]");
    var cards = explorer.querySelectorAll("[data-category]");
    var empty = explorer.querySelector("[data-empty-note]");
    var activeFilter = "all";

    function apply() {
      var q = search ? search.value.trim().toLowerCase() : "";
      var lang = langSelect ? langSelect.value.toLowerCase() : "";
      var visible = 0;
      cards.forEach(function (card) {
        var catOk = activeFilter === "all" || card.getAttribute("data-category") === activeFilter;
        var textOk = !q || (card.getAttribute("data-search") || "").indexOf(q) !== -1;
        var langOk = !lang || (" " + (card.getAttribute("data-languages") || "") + " ").indexOf(" " + lang + " ") !== -1;
        var show = catOk && textOk && langOk;
        card.hidden = !show;
        if (show) visible++;
      });
      if (empty) empty.hidden = visible !== 0;
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        btn.setAttribute("aria-pressed", "true");
        activeFilter = btn.getAttribute("data-filter");
        apply();
      });
    });

    if (search) search.addEventListener("input", apply);
    if (langSelect) langSelect.addEventListener("change", apply);
    apply();
  });
})();

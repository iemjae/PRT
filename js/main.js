/* ajaysohal.com: mobile menu, writing lists from posts.js, contact form. No dependencies. */
(function () {
  "use strict";

  /* ======== YOUR EMAIL: type it between the quotes, e.g. "name@example.com" ========
     Every "Email" link and the contact form on the site use this one setting.
     Keeping it here (not in the HTML) also hides it from spam bots. */
  var EMAIL = "";

  var d = document;

  /* ---------- mobile menu ---------- */
  var hd = d.querySelector(".hd");
  var btn = d.querySelector(".menu-btn");
  function closeMenu() { if (!hd) return; hd.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }
  if (hd && btn) {
    btn.addEventListener("click", function () {
      var open = hd.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && hd.classList.contains("is-open")) { closeMenu(); btn.focus(); }
    });
    hd.querySelectorAll(".nav a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  }

  /* ---------- writing lists, driven by js/posts.js ---------- */
  var POSTS = window.POSTS || [];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmt(s) { if (!s) return ""; var p = s.split("-"); return +p[2] + " " + MONTHS[+p[1] - 1] + " " + p[0]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function row(p, base, full, root) {
    var img = full && p.image ? '<img class="row__img" src="' + (root || "") + p.image + '" alt="" loading="lazy" decoding="async">' : "";
    return '<li class="row"><a href="' + base + p.slug + '.html">' + img +
      '<span class="row__d">' + (p.date ? '<time datetime="' + p.date + '">' + fmt(p.date) + "</time>" : "") + "</span>" +
      '<span class="row__t">' + esc(p.title) + (full ? '<span class="row__s">' + esc(p.summary) + "</span>" : "") + "</span>" +
      '<span class="row__c">' + esc(p.category) + " · " + p.minutes + " min</span></a></li>";
  }
  if (POSTS.length) {
    d.querySelectorAll("[data-posts]").forEach(function (el) {
      var base = el.getAttribute("data-base") || "";
      var limit = parseInt(el.getAttribute("data-limit"), 10) || POSTS.length;
      var ex = el.getAttribute("data-exclude");
      var list = POSTS.filter(function (p) { return p.slug !== ex; }).slice(0, limit);
      el.innerHTML = list.map(function (p) { return row(p, base, el.hasAttribute("data-full"), el.getAttribute("data-root")); }).join("");
      if (!list.length) { var sec = el.closest("[data-posts-section]"); if (sec) sec.hidden = true; }
    });
  }

  /* ---------- email links ---------- */
  if (EMAIL) {
    d.querySelectorAll("a[data-email]").forEach(function (a) {
      a.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(a.getAttribute("data-subject") || "Hello from ajaysohal.com");
    });
  }

  /* ---------- contact form: sent through Web3Forms, no page reload ---------- */
  d.querySelectorAll("form[data-web3forms]").forEach(function (f) {
    var status = f.querySelector(".form__status");
    var btn = f.querySelector("button[type=submit]");
    f.addEventListener("submit", function (e) {
      if (!window.fetch) return;            // very old browsers: normal form post
      e.preventDefault();
      if (!f.reportValidity()) return;
      btn.disabled = true; btn.textContent = "Sending…";
      fetch(f.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(f) })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res.success) { f.reset(); status.textContent = "Thank you. Your message is on its way, and I’ll reply by email."; }
          else { status.textContent = "Something went wrong. Please try again, or reach me on LinkedIn."; }
        })
        .catch(function () { status.textContent = "Couldn’t send just now. Please try again, or reach me on LinkedIn."; })
        .then(function () { btn.disabled = false; btn.textContent = "Send"; });
    });
  });
})();

/* ==========================================================================
   Findimar Ecosystem — interaksi halaman
   - Header berubah putih saat di-scroll
   - Dropdown menu "Mitra Kami"
   - Menu samping (drawer) untuk layar kecil
   - Pencarian isi situs (memakai SEARCH_INDEX dari search-index.js)
   - Tombol info di kiri bawah
   ========================================================================== */
(function () {
  "use strict";

  var body = document.body;
  var header = document.getElementById("siteHeader");

  /* ---------- Header saat scroll ---------- */
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 4);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Dropdown submenu (desktop) ---------- */
  document.querySelectorAll(".main-nav .has-sub").forEach(function (li) {
    var btn = li.querySelector(".sub-toggle");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !li.classList.contains("open");
      closeSubmenus();
      li.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });
  function closeSubmenus() {
    document.querySelectorAll(".main-nav .has-sub.open").forEach(function (li) {
      li.classList.remove("open");
      li.querySelector(".sub-toggle").setAttribute("aria-expanded", "false");
    });
  }

  /* ---------- Drawer (mobile) ---------- */
  var menuToggle = document.querySelector(".menu-toggle");
  var backdrop = document.querySelector(".drawer-backdrop");
  var drawerClose = document.querySelector(".drawer-close");
  function setDrawer(open) {
    body.classList.toggle("drawer-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }
  menuToggle.addEventListener("click", function () { setDrawer(true); });
  backdrop.addEventListener("click", function () { setDrawer(false); });
  if (drawerClose) drawerClose.addEventListener("click", function () { setDrawer(false); });
  document.querySelectorAll(".drawer .sub-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var li = btn.closest("li");
      var open = !li.classList.contains("open");
      li.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  /* ---------- Pencarian ---------- */
  var searchToggle = document.querySelector(".search-toggle");
  var searchInput = document.querySelector(".search-bar input");
  var searchBack = document.querySelector(".search-back");
  var searchClear = document.querySelector(".search-clear");
  var results = document.querySelector(".search-results");
  var index = window.SEARCH_INDEX || [];

  function openSearch() {
    header.classList.add("searching");
    setTimeout(function () { searchInput.focus(); }, 30);
  }
  function closeSearch() {
    header.classList.remove("searching");
    searchInput.value = "";
    results.hidden = true;
  }
  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function escapeRegExp(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function runSearch() {
    var q = searchInput.value.trim();
    if (!q) { results.hidden = true; return; }
    var words = q.toLowerCase().split(/\s+/);
    var re = new RegExp("(" + words.map(escapeRegExp).join("|") + ")", "gi");
    var hits = index.filter(function (p) {
      var hay = (p.title + " " + p.text).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    });
    var html = '<div class="inner"><p class="count">' + hits.length +
      ' hasil untuk "' + escapeHtml(q) + '"</p>';
    hits.forEach(function (p) {
      var low = p.text.toLowerCase();
      var at = low.indexOf(words[0]);
      var start = Math.max(0, at - 60);
      if (start > 0) start = p.text.indexOf(" ", start) + 1;
      var snip = (start > 0 ? "… " : "") + p.text.substr(start, 220) + "…";
      html += '<a href="' + p.url + '"><span class="r-title">' + escapeHtml(p.title) +
        '</span><span class="r-snippet">' + escapeHtml(snip).replace(re, "<mark>$1</mark>") + "</span></a>";
    });
    if (!hits.length) html += '<p class="r-snippet">Tidak ada halaman yang cocok.</p>';
    results.innerHTML = html + "</div>";
    results.hidden = false;
  }

  searchToggle.addEventListener("click", openSearch);
  searchBack.addEventListener("click", closeSearch);
  searchClear.addEventListener("click", function () {
    searchInput.value = "";
    results.hidden = true;
    searchInput.focus();
  });
  searchInput.addEventListener("input", runSearch);
  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      runSearch();
      var first = results.querySelector("a");
      if (first) window.location.href = first.getAttribute("href");
    }
  });

  /* ---------- Tombol info (kiri bawah) ---------- */
  var infoBtn = document.querySelector(".info-btn");
  var infoMenu = document.querySelector(".info-menu");
  var pageDetails = document.querySelector(".page-details");
  infoBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    infoMenu.hidden = !infoMenu.hidden;
  });
  if (pageDetails) {
    pageDetails.addEventListener("click", function () {
      infoMenu.hidden = true;
      var d = new Date(document.lastModified);
      showToast("Page updated: " + d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }));
    });
  }
  function showToast(msg) {
    var t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    body.appendChild(t);
    setTimeout(function () { t.remove(); }, 3000);
  }

  /* ---------- Tutup semua pop-up ---------- */
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-sub")) closeSubmenus();
    if (!e.target.closest(".info-menu")) infoMenu.hidden = true;
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    closeSubmenus();
    setDrawer(false);
    infoMenu.hidden = true;
    if (header.classList.contains("searching")) closeSearch();
  });
})();

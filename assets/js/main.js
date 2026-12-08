/* =========================================================
   Portfolio — Cyprien Vincent
   Menu mobile, apparition au scroll, visionneuse photo
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Menu mobile ---------- */
  var menu = document.querySelector(".menu");
  var openBtn = document.querySelector(".nav__toggle");
  var closeBtn = document.querySelector(".menu__close");

  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    if (openBtn) openBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("no-scroll", open);
  }
  if (openBtn) openBtn.addEventListener("click", function () { setMenu(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setMenu(false); });


  /* ---------- Curseur point blanc (noir au survol d'un lien) ---------- */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var dot = document.createElement("div");
    dot.className = "cursor";
    document.body.appendChild(dot);
    document.documentElement.classList.add("has-cursor");
    var LINKS = "a, button, [data-lightbox], .card, .reel, label, input, select, textarea";
    document.addEventListener("mousemove", function (e) {
      dot.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
      dot.classList.add("is-visible");
      var t = e.target;
      var onLink = !!(t && t.closest && t.closest(LINKS));
      var onBtn = !!(t && t.closest && t.closest(".btn"));   /* bouton survolé = fond foncé → point blanc */
      dot.classList.toggle("is-link", onLink && !onBtn);
    }, { passive: true });
    document.documentElement.addEventListener("mouseleave", function () { dot.classList.remove("is-visible"); });
  }

  /* ---------- Vidéo de fond : on ne charge que celle qui est visible ---------- */
  document.querySelectorAll("video[data-autoplay]").forEach(function (v) {
    if (v.offsetParent === null) { v.removeAttribute("autoplay"); v.preload = "none"; return; }
    v.muted = true;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  });


  /* ---------- Rideau noir au changement de page ---------- */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Monsieur Patoune « qui travaille » au milieu du rideau */
  var pat = document.createElement("div");
  pat.className = "curtain-pat";
  pat.setAttribute("aria-hidden", "true");
  pat.innerHTML = '<span><canvas width="14" height="14"></canvas></span>';
  document.body.appendChild(pat);
  var pctx = pat.querySelector("canvas").getContext("2d");
  var TETE = ["..............", "..............", "....X.........", "...X.X...X....", "...X.X..X.X...", "..X...XX..X...", "..X........X..", "..X........X..", "..X........X..", "..X........X..", "...X......X...", "....XXXXXX....", "..............", ".............."];
  var VAGUE = [[], [4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9]];
  var pt = 0;
  function patFrame() {
    var c = pt++ % 10, haut = c < 8 ? VAGUE[c] : VAGUE[0];
    pctx.clearRect(0, 0, 14, 14);
    pctx.fillStyle = "#0f0f0f";
    for (var y = 0; y < 14; y++) for (var x = 0; x < 14; x++) if (TETE[y][x] === "X") pctx.fillRect(x, y, 1, 1);
    for (var xx = 4; xx <= 9; xx++) pctx.fillRect(xx, haut.indexOf(xx) >= 0 ? 7 : 8, 1, 1);
  }
  patFrame();
  var patTimer = reduce ? null : setInterval(patFrame, 110);
  var EASE = "cubic-bezier(.7, 0, .2, 1)";
  if (!reduce && pat.animate) {
    /* même départ que le rideau CSS (0,1 s après l'ouverture de la page) */
    var arrive = pat.animate([{ transform: "none" }, { transform: "translateY(100%)" }],
      { duration: 800, delay: 100 - performance.now(), easing: EASE, fill: "forwards" });
    arrive.onfinish = function () { if (!document.documentElement.classList.contains("is-leaving")) { clearInterval(patTimer); patTimer = null; pat.style.visibility = "hidden"; } };
  }

  document.addEventListener("click", function (e) {
    if (reduce || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) return;
    e.preventDefault();
    document.documentElement.classList.add("is-leaving");
    pat.style.visibility = "visible";
    if (!patTimer) patTimer = setInterval(patFrame, 110);
    if (pat.animate) pat.animate([{ transform: "translateY(100%)" }, { transform: "none" }], { duration: 550, easing: EASE, fill: "forwards" });
    setTimeout(function () { location.href = url.href; }, 550);
  });
  /* Retour arrière du navigateur : on enlève le rideau */
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) {
      document.documentElement.classList.remove("is-leaving");
      if (pat.animate) pat.animate([{ transform: "translateY(100%)" }], { duration: 0, fill: "forwards" });
    }
  });

  /* ---------- Apparition au scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Visionneuse photo ----------
     - toute image avec [data-lightbox] s'ouvre en grand ;
     - un bouton [data-series="nom"] ouvre la série <template data-series="nom">. */
  var lb = document.createElement("div");
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-hidden", "true");
  lb.innerHTML =
    '<button class="lightbox__btn lightbox__close" aria-label="Fermer">Fermer</button>' +
    '<button class="lightbox__btn lightbox__prev" aria-label="Photo précédente">&#8249;</button>' +
    '<img alt="">' +
    '<button class="lightbox__btn lightbox__next" aria-label="Photo suivante">&#8250;</button>' +
    '<div class="lightbox__count"></div>';
  document.body.appendChild(lb);

  var lbImg = lb.querySelector("img");
  var lbCount = lb.querySelector(".lightbox__count");
  var list = [];
  var index = 0;

  function show(i) {
    index = (i + list.length) % list.length;
    lbImg.src = list[index].src;
    lbImg.alt = list[index].alt || "";
    lbCount.textContent = list.length > 1 ? (index + 1) + " / " + list.length : "";
    var multi = list.length > 1;
    lb.querySelector(".lightbox__prev").style.display = multi ? "" : "none";
    lb.querySelector(".lightbox__next").style.display = multi ? "" : "none";
  }
  function open(items, i) {
    list = items; show(i || 0);
    lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }
  function close() {
    lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  var pageImgs = Array.prototype.slice.call(document.querySelectorAll("img[data-lightbox]"));
  var pageItems = pageImgs.map(function (img) { return { src: img.currentSrc || img.src, alt: img.alt }; });
  pageImgs.forEach(function (img, i) {
    img.addEventListener("click", function () {
      pageItems[i].src = img.currentSrc || img.src;
      open(pageItems, i);
    });
  });

  document.querySelectorAll("[data-series]").forEach(function (btn) {
    if (btn.tagName === "TEMPLATE") return;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var tpl = document.querySelector('template[data-series="' + btn.dataset.series + '"]');
      if (!tpl) return;
      var imgs = tpl.content.querySelectorAll("img");
      var items = Array.prototype.map.call(imgs, function (im) { return { src: im.getAttribute("src"), alt: im.alt }; });
      if (items.length) open(items, 0);
    });
  });

  lb.querySelector(".lightbox__close").addEventListener("click", close);
  lb.querySelector(".lightbox__prev").addEventListener("click", function () { show(index - 1); });
  lb.querySelector(".lightbox__next").addEventListener("click", function () { show(index + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });

  var touchX = null;
  lb.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50 && list.length > 1) show(index + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { close(); setMenu(false); }
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "ArrowRight") show(index + 1);
    if (e.key === "ArrowLeft") show(index - 1);
  });
})();

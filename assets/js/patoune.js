/* =========================================================
   Monsieur Patoune — petit assistant de recherche du site
   Tout est dessiné en code (aucune image).
   Pour ajouter une page : ajoute une ligne dans PAGES ci-dessous.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Les pages du site ----------
     t = titre affiché, u = adresse (depuis la racine du site),
     c = catégorie, k = mots-clés (séparés par des espaces),
     ig = lien Instagram (reel ou post), yt = lien YouTube — facultatifs        */
  var PAGES = [
    { t: "Accueil", u: "index.html", c: "Page", k: "accueil home moi qui suis je presentation cyprien vincent photographe videaste directeur artistique designer clients confiance" },
    { t: "Projets", u: "projets.html", c: "Page", k: "projets direction artistique video clip film photo realisation" },
    { t: "Concerts", u: "concerts.html", c: "Page", k: "concerts live scene musique dj soiree club festival showcase" },
    { t: "Galerie", u: "galerie.html", c: "Page", k: "galerie shootings shooting photos portrait portraits" },
    { t: "Contact", u: "contact.html", c: "Page", k: "contact contacter mail email adresse message devis tarif tarifs prix booking reserver dispo disponibilite collaboration collab travailler ensemble instagram tiktok youtube reseaux" },

    { t: "Alpha Centauri", u: "projets/alpha-centauri.html", c: "Projet", k: "alpha centauri muscu musculation sport fitness salle gym entrainement bodybuilding", ig: "https://www.instagram.com/cyprien.vincent/reel/DcL_k0NDGuv/" },
    { t: "Anton", u: "projets/anton.html", c: "Projet", k: "anton", ig: "https://www.instagram.com/cyprien.vincent/reel/DXcJwkKEv4k/" },
    { t: "éléonore, La petite robe noire", u: "projets/eleonore-la-petite-robe-noire.html", c: "Projet", k: "eleonore petite robe noire guerlain parfum louvre pyramide paris seine pont mode botte", ig: "https://www.instagram.com/cyprien.vincent/reel/DcwCrESj7wt/" },
    { t: "Janane", u: "projets/janane.html", c: "Projet", k: "janane", ig: "https://www.instagram.com/cyprien.vincent/reel/DTLUcF8E-_c/" },
    { t: "King, Bleuenn, Janane", u: "projets/king-bleuenn-janane.html", c: "Projet", k: "king bleuenn janane", ig: "https://www.instagram.com/cyprien.vincent/reel/DVJfWmNCSpO/" },
    { t: "Marcus, bleu de Chanel", u: "projets/marcus-bleu-de-chanel.html", c: "Projet", k: "marcus bleu chanel parfum exclusif flacon coffret portrait pub publicite", ig: "https://www.instagram.com/cyprien.vincent/reel/DfktJTHlG8R/" },
    { t: "Matheus", u: "projets/matheus.html", c: "Projet", k: "matheus defense grande arche cravate cuir costume paris reflet", ig: "https://www.instagram.com/cyprien.vincent/reel/DdCESN9iPzm/" },
    { t: "Néo", u: "projets/neo.html", c: "Projet", k: "neo basket ballon nike canape sweat chemise ecouteurs", ig: "https://www.instagram.com/cyprien.vincent/reel/DceBKUziOyt/" },
    { t: "Otmane", u: "projets/otmane.html", c: "Projet", k: "otmane", ig: "https://www.instagram.com/cyprien.vincent/reel/DRxJIP2kxZW/" },

    { t: "Adam évolution", u: "galerie/adam.html", c: "Shooting", k: "adam evolution", ig: "https://www.instagram.com/cyprien.vincent/p/DecMAmoiJ6K/" },
    { t: "Daniella", u: "galerie/daniella.html", c: "Shooting", k: "daniella", ig: "https://www.instagram.com/cyprien.vincent/p/DfXhKbBjKAP/" },
    { t: "Klervie", u: "galerie/klervie.html", c: "Shooting", k: "klervie", ig: "https://www.instagram.com/cyprien.vincent/p/DfW5-pciGtj/" },
    { t: "Shooting Marcus", u: "galerie/marcus.html", c: "Shooting", k: "marcus basket terrain heure doree polas pola polaroid chaine bracelet debardeur", ig: "https://www.instagram.com/cyprien.vincent/p/DeuNk7rgYH8/" },
    { t: "Matthis Go Muscu", u: "galerie/matthis.html", c: "Shooting", k: "matthis go muscu musculation sport fitness salle", ig: "https://www.instagram.com/cyprien.vincent/p/Df7oBKJIbNW/" },

    { t: "Furi Club", u: "concerts/furi-club.html", c: "Concert", k: "furi club furiclub showcase dj platines lumiere rouge neons foule bar soiree danse", yt: "https://youtu.be/wKOQGRI2BKs" }
  ];

  /* ---------- Réponses toutes faites ---------- */
  var PRESENTATION = "Je suis Monsieur Patoune, que puis-je faire pour vous ?";
  var AU_REVOIR = /\b(au revoir|aurevoir|a plus|a\+|a toute|a bientot|a la prochaine|bye|bye bye|ciao|tchao|bonne journee|bonne soiree|bonne nuit|bonne fin de journee|adieu|je m en vais|je pars)\b/;
  var IDENTITE = /\b(qui es tu|qui etes vous|t es qui|tu es qui|vous etes qui|c est qui|t es quoi|tu es quoi|es tu quoi|c est quoi toi|tu sers a quoi|tu fais quoi|t appelles comment|tu t appelles|comment tu t appelles|comment vous appelez|ton nom|votre nom|t es un robot|tu es un robot|es tu un robot|t es une ia|tu es une ia|es tu une ia|t es un bot|presente toi|presentez vous|qui est patoune|c est qui patoune|monsieur patoune)\b/;
  var CA_VA = /\b(ca va|comment ca va|comment vas tu|comment allez vous|tu vas bien|vous allez bien|la forme)\b/;
  var SALUT = /^(bonjour|bonsoir|salut|slt|hello|hey|coucou|yo|wesh|cc|hi|bjr)\b/;
  var MERCI = /^(merci|thanks|top|super|parfait|cool|ok|okay|d accord|dac|genial|nickel)\b/;
  var AIDE = /^(aide|help|aide moi|aidez moi|comment ca marche|je fais comment|tu peux faire quoi|que sais tu faire)$/;
  var DECOR = "monsieur m mr patoune toi vous a le la mon cher chat beaucoup bien".split(" ");
  /* nombre de vrais mots, sans « monsieur patoune », « toi », etc. */
  function court(n, max) { return n.split(" ").filter(function (w) { return DECOR.indexOf(w) < 0; }).length <= max; }
  var STOP = "le la les un une des de du d l a au aux et ou en dans sur pour par avec je tu il on vous me te se mon ma mes ton ta tes son sa ses est sont as avez ai voir voudrais veux cherche cherches chercher trouver montre montrer moi quoi quel quelle quels quelles ce cet cette ces y t s qu que qui n ne pas plus tes".split(" ");

  /* ---------- Les dessins de Monsieur Patoune (14 × 14) ---------- */
  var TETE = ["..............", "..............", "....X.........", "...X.X...X....", "...X.X..X.X...", "..X...XX..X...", "..X........X..", "..X........X..", "..X........X..", "..X........X..", "...X......X...", "....XXXXXX....", "..............", ".............."];
  var OREILLES_BAS = ["..............", "..............", "..............", "..XXX.........", ".X...X..XXX...", ".X....XX...X.."];
  var TRISTE_HAUT = ["..............", "..............", "..............", "..............", "..XXXX..XXX...", ".X....XX...X..", ".XX........X.."];

  function tete(haut, yeux) {
    var g = TETE.slice();
    if (haut) for (var i = 0; i < haut.length; i++) g[i] = haut[i];
    return { g: g, yeux: yeux || [] };
  }
  var NORMAL = tete(null, [[5, 7], [5, 8], [8, 7], [8, 8]]);
  var CLIGNE = tete(null, [[4, 8], [5, 8], [8, 8], [9, 8]]);
  var VEILLE = tete(OREILLES_BAS, [[4, 8], [5, 8], [8, 8], [9, 8]]);
  var TRISTE = tete(TRISTE_HAUT, [[5, 7], [8, 7], [4, 8], [9, 8]]);
  var VAGUE = [[], [4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9]].map(function (haut) {
    var y = [];
    for (var x = 4; x <= 9; x++) y.push([x, haut.indexOf(x) >= 0 ? 7 : 8]);
    return tete(null, y);
  });

  /* ---------- Chemin vers la racine du site (marche aussi dans les sous-dossiers) ---------- */
  var me = document.currentScript;
  var ROOT = me ? me.src.replace(/assets\/js\/patoune\.js.*$/, "") : "/";

  var reduit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Style ---------- */
  var css = "" +
    ".pat{position:fixed;right:clamp(16px,3vw,40px);bottom:clamp(16px,3vw,40px);z-index:90;display:flex;flex-direction:column;align-items:flex-end;gap:12px;font-family:'JetBrains Mono','SF Mono',ui-monospace,Menlo,Consolas,monospace;}" +
    ".pat__btn{width:64px;height:64px;padding:6px;background:#fff;border:0;cursor:pointer;display:block;transition:transform .2s ease;}" +
    ".pat__btn:hover{transform:translateY(-3px);}" +
    ".pat__btn:focus-visible,.pat__in:focus-visible,.pat__res a:focus-visible,.pat__chip:focus-visible{outline:2px solid #fff;outline-offset:3px;}" +
    ".pat__btn canvas{width:52px;height:52px;transition:transform .4s ease;image-rendering:pixelated;image-rendering:crisp-edges;display:block;}" +
    ".pat__panel{display:none;flex-direction:column;align-items:flex-end;gap:10px;width:min(380px,calc(100vw - 32px));max-height:min(60vh,520px);overflow-y:auto;scrollbar-width:none;}" +
    ".pat__panel::-webkit-scrollbar{display:none;}" +
    ".pat.is-open .pat__panel{display:flex;}" +
    ".pat__msg{background:#fff;color:#0f0f0f;font-size:17px;line-height:1.3;padding:10px 14px;max-width:100%;animation:patIn .25s ease both;}" +
    ".pat__msg--moi{background:#222;color:#fff;}" +
    ".pat__res{display:flex;flex-direction:column;align-items:flex-end;gap:6px;animation:patIn .25s ease both;}" +
    ".pat__res a,.pat__chip{display:block;background:#fff;color:#0f0f0f;font:inherit;font-size:15px;padding:8px 12px;border:0;text-align:right;cursor:pointer;text-decoration:none;transition:background .2s ease,color .2s ease;}" +
    ".pat__soc{display:flex;gap:6px;justify-content:flex-end;margin:-2px 0 4px;}" +
    ".pat__res .pat__soc a{background:#222;color:#fff;font-size:13px;padding:6px 10px;}" +
    ".pat__res .pat__soc a:hover{background:#fff;color:#0f0f0f;}" +
    ".pat__res a small{display:block;font-size:12px;opacity:.55;margin-bottom:2px;}" +
    ".pat__res a:hover,.pat__chip:hover{background:#222;color:#fff;}" +
    ".pat__form{display:none;width:min(380px,calc(100vw - 32px));}" +
    ".pat.is-open .pat__form{display:flex;}" +
    ".pat__in{flex:1;min-width:0;background:#fff;color:#0f0f0f;border:0;border-radius:0;font:inherit;font-size:16px;padding:12px 14px;}" +
    ".pat__in::placeholder{color:#888;}" +
    ".pat__sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;}" +
    "@keyframes patIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}" +
    "@media (prefers-reduced-motion:reduce){.pat__msg,.pat__res{animation:none}.pat__btn{transition:none}}" +
    "body.no-scroll .pat{display:none;}" +
    "@media (max-width:760px){.pat--pas-home{display:none;}}" +
    ".cursor.pat-mini{width:8px;height:8px;margin:-4px 0 0 -4px;}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- HTML ---------- */
  var box = document.createElement("div");
  box.className = "pat";
  /* Sur téléphone, Monsieur Patoune n'apparaît que sur la page Home */
  var ici = location.href.split(/[?#]/)[0];
  var surHome = ici === ROOT || ici === ROOT + "index.html";
  if (!surHome) box.classList.add("pat--pas-home");
  box.innerHTML =
    '<div class="pat__panel" id="pat-panel" aria-live="polite"></div>' +
    '<form class="pat__form" role="search">' +
      '<label class="pat__sr" for="pat-in">Rechercher sur le site</label>' +
      '<input class="pat__in" id="pat-in" type="text" autocomplete="off" placeholder="Un projet, un nom, un lieu…">' +
    "</form>" +
    '<button class="pat__btn" type="button" aria-expanded="false" aria-controls="pat-panel" aria-label="Ouvrir Monsieur Patoune, la recherche du site">' +
      '<canvas width="14" height="14" aria-hidden="true"></canvas>' +
    "</button>";
  document.body.appendChild(box);

  var panel = box.querySelector(".pat__panel");
  var form = box.querySelector(".pat__form");
  var input = box.querySelector(".pat__in");
  var btn = box.querySelector(".pat__btn");
  var canvas = box.querySelector("canvas");
  var ctx = canvas.getContext("2d");

  /* ---------- Animation ---------- */
  var etat = "veille", t = 0, niveau = 0, phase = 0, dernierGeste = Date.now();

  function dessine(f) {
    ctx.clearRect(0, 0, 14, 14);
    ctx.fillStyle = "#0f0f0f";
    for (var y = 0; y < 14; y++) for (var x = 0; x < 14; x++) if (f.g[y][x] === "X") ctx.fillRect(x, y, 1, 1);
    f.yeux.forEach(function (p) { ctx.fillRect(p[0], p[1], 1, 1); });
  }

  function ecoute() {
    niveau *= 0.82;
    phase += 0.5;
    var A = niveau < 0.08 ? 0 : niveau < 0.55 ? 1 : 2;
    var y = [];
    for (var x = 4; x <= 9; x++) y.push([x, 8 - Math.round(A * Math.sin((x - 4) * Math.PI / 2 + phase))]);
    return tete(OREILLES_BAS, y);
  }

  /* Quand personne ne l'utilise : il s'endort (veille).
     De temps en temps (environ une fois par minute), il se réveille triste
     quelques secondes parce que personne ne lui parle, puis se rendort. */
  var finBouderie = 0;
  function tic() {
    t++;
    var maintenant = Date.now();
    var ouvert = box.classList.contains("is-open");
    if (!ouvert && maintenant - dernierGeste > 20000) {
      if (finBouderie) {
        if (maintenant > finBouderie) { finBouderie = 0; etat = "veille"; }
      } else if (etat === "veille" && Math.random() < 1 / 550) {
        finBouderie = maintenant + 3500; etat = "triste";
      } else if (etat !== "veille" && etat !== "triste") {
        etat = "veille";
      }
    }
    canvas.style.transform = etat === "veille" && Math.sin(t / 9) > 0 ? "translateY(1px)" : "";
    var f;
    if (etat === "ecoute") f = ecoute();
    else if (etat === "reflechit") { var c = t % 10; f = c < 8 ? VAGUE[c] : VAGUE[0]; }
    else if (etat === "triste") f = TRISTE;
    else if (etat === "veille") f = VEILLE;
    else f = (t % 35 < 2) ? CLIGNE : NORMAL;
    dessine(f);
  }
  dessine(VEILLE);
  if (!reduit) setInterval(tic, 110);
  function change(e) { etat = e; finBouderie = 0; if (reduit) dessine(e === "triste" ? TRISTE : e === "veille" ? VEILLE : e === "reflechit" ? VAGUE[3] : NORMAL); }

  /* ---------- Messages ---------- */
  function bulle(txt, moi) {
    var p = document.createElement("p");
    p.className = "pat__msg" + (moi ? " pat__msg--moi" : "");
    p.textContent = txt;
    panel.appendChild(p);
    panel.scrollTop = panel.scrollHeight;
  }
  function liens(items) {
    var d = document.createElement("div");
    d.className = "pat__res";
    items.forEach(function (it) {
      var a = document.createElement("a");
      a.href = it.ext ? it.u : ROOT + it.u;
      if (it.ext) { a.target = "_blank"; a.rel = "noopener"; }
      a.innerHTML = "<small></small><span></span>";
      a.firstChild.textContent = it.c;
      a.lastChild.textContent = it.t;
      d.appendChild(a);
      /* liens Instagram / YouTube de la page, juste en dessous */
      var soc = [];
      if (it.ig) soc.push([/\/reel\//.test(it.ig) ? "Voir le reel ↗" : "Voir sur Instagram ↗", it.ig]);
      if (it.yt) soc.push(["Voir sur YouTube ↗", it.yt]);
      if (soc.length) {
        var row = document.createElement("div");
        row.className = "pat__soc";
        soc.forEach(function (l) {
          var b = document.createElement("a");
          b.href = l[1]; b.target = "_blank"; b.rel = "noopener";
          b.textContent = l[0];
          row.appendChild(b);
        });
        d.appendChild(row);
      }
    });
    panel.appendChild(d);
    panel.scrollTop = panel.scrollHeight;
  }
  function puces(mots) {
    var d = document.createElement("div");
    d.className = "pat__res";
    mots.forEach(function (m) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pat__chip";
      b.textContent = m;
      b.addEventListener("click", function () { envoie(m); });
      d.appendChild(b);
    });
    panel.appendChild(d);
    panel.scrollTop = panel.scrollHeight;
  }

  /* ---------- Recherche ---------- */
  function norme(s) {
    return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9' ]+/g, " ").replace(/'/g, " ").trim();
  }
  function proche(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    var i = 0, j = 0, diff = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++diff > 1) return false;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return diff + (a.length - i) + (b.length - j) <= 1;
  }
  var INDEX = PAGES.map(function (p) {
    return { p: p, titre: norme(p.t).split(/\s+/), mots: norme(p.t + " " + p.k).split(/\s+/) };
  });

  function cherche(q) {
    var mots = norme(q).split(/\s+/).filter(function (m) { return m && STOP.indexOf(m) < 0; });
    if (!mots.length) return [];
    return INDEX.map(function (e) {
      var score = 0;
      mots.forEach(function (m) {
        var best = 0;
        e.mots.forEach(function (w) {
          var s = 0;
          if (w === m) s = 3;
          else if (m.length >= 3 && w.indexOf(m) === 0) s = 2;
          else if (m.length >= 5 && proche(m, w)) s = 1.5;
          if (s && e.titre.indexOf(w) >= 0) s += 1;
          if (s > best) best = s;
        });
        score += best;
      });
      if (e.p.c === "Page") score -= 0.5;
      return { p: e.p, s: score };
    }).filter(function (r) { return r.s > 1; })
      .sort(function (a, b) { return b.s - a.s; })
      .slice(0, 4)
      .map(function (r) { return r.p; });
  }

  /* ---------- Conversation ---------- */
  var occupe = false;
  function repond(q) {
    var n = norme(q);
    if (AU_REVOIR.test(n) && court(n, 4)) {
      bulle("Au revoir, à bientôt !");
      setTimeout(function () { change("veille"); }, 1200); return;
    }
    if (SALUT.test(n) && court(n, 2)) {
      bulle(/^bonsoir/.test(n) ? "Bonsoir !" : "Bonjour !"); bulle(PRESENTATION); change("normal"); return;
    }
    if (IDENTITE.test(n)) {
      bulle(PRESENTATION); change("normal"); return;
    }
    if (CA_VA.test(n) && court(n, 4)) {
      bulle("Ça va très bien, merci !"); bulle("Que puis-je faire pour vous ?"); change("normal"); return;
    }
    if (MERCI.test(n) && court(n, 2)) {
      bulle("Avec plaisir. Bonne visite !"); change("normal"); return;
    }
    if (AIDE.test(n)) {
      bulle("Tapez un nom, un lieu ou un thème (parfum, basket, concert…) et je vous trouve la bonne page.");
      puces(["Projets", "Concerts", "Galerie", "Contact"]); change("normal"); return;
    }
    if (/\b(mail|email|e mail|contacter|joindre|ecrire)\b/.test(n)) {
      bulle("Le plus simple, c'est par mail :");
      liens([{ t: "cyprienvincent.photos@gmail.com", u: "mailto:cyprienvincent.photos@gmail.com", c: "Mail", ext: true }, PAGES[4]]);
      change("normal"); return;
    }
    if (/\b(youtube|yt|chaine)\b/.test(n) && court(n, 3)) {
      liens([{ t: "@cyprien.vincent", u: "https://www.youtube.com/@cyprien.vincent", c: "YouTube", ext: true }]);
      change("normal"); return;
    }
    if (/\b(insta|instagram)\b/.test(n)) {
      liens([{ t: "@cyprien.vincent", u: "https://www.instagram.com/cyprien.vincent/", c: "Instagram", ext: true }]);
      change("normal"); return;
    }
    if (/\bwagon\b/.test(n)) {
      bulle("Je vous emmène chez Wagon !");
      liens([{ t: "Wagon", u: "https://cyprienv.github.io/wagon.fr/", c: "Lien", ext: true }]);
      change("normal");
      setTimeout(function () { window.location.href = "https://cyprienv.github.io/wagon.fr/"; }, 900);
      return;
    }
    var r = cherche(q);
    if (r.length) {
      bulle(r.length === 1 ? "J'ai trouvé ça :" : "J'ai trouvé " + r.length + " pages :");
      liens(r);
      change("normal");
    } else {
      bulle("Hmm, je ne trouve rien pour « " + q + " »…");
      bulle("Essayez plutôt :");
      puces(["Projets", "Concerts", "Galerie", "Contact"]);
      change("triste");
      setTimeout(function () { if (etat === "triste") change("normal"); }, 4000);
    }
  }

  function envoie(q) {
    q = q.trim();
    if (!q || occupe) return;
    occupe = true;
    dernierGeste = Date.now();
    bulle(q, true);
    input.value = "";
    change("reflechit");
    setTimeout(function () { repond(q); occupe = false; }, reduit ? 150 : 900);
  }

  form.addEventListener("submit", function (e) { e.preventDefault(); envoie(input.value); });
  input.addEventListener("input", function () {
    dernierGeste = Date.now();
    if (occupe) return;
    niveau = Math.min(1, niveau + 0.35);
    if (input.value) change("ecoute"); else change("normal");
  });

  var premiereFois = true;
  function ouvre(o) {
    box.classList.toggle("is-open", o);
    btn.setAttribute("aria-expanded", o ? "true" : "false");
    btn.setAttribute("aria-label", o ? "Fermer Monsieur Patoune" : "Ouvrir Monsieur Patoune, la recherche du site");
    dernierGeste = Date.now();
    if (o) {
      change("normal");
      if (premiereFois) { premiereFois = false; bulle("Bonjour"); bulle("Vous cherchez ?"); }
      setTimeout(function () { input.focus(); }, 50);
    } else {
      change("normal");
    }
  }
  btn.addEventListener("click", function () { ouvre(!box.classList.contains("is-open")); });
  /* Le point blanc du curseur devient tout petit sur Patoune, pour ne pas cacher son visage */
  function curseur(mini) { var c = document.querySelector(".cursor"); if (c) c.classList.toggle("pat-mini", mini); }
  btn.addEventListener("mouseleave", function () { curseur(false); });
  btn.addEventListener("mouseenter", function () { curseur(true); if (etat === "veille" || finBouderie) change("normal"); dernierGeste = Date.now(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && box.classList.contains("is-open")) { ouvre(false); btn.focus(); }
  });
})();

// Code commun à toutes les pages : menu, pied de page, musique, effets
(function () {
  const pages = [
    ["index", "Accueil"],
    ["education", "Formation"],
    ["skills", "Compétences"],
    ["experience", "Expérience"],
    ["events", "Événements"],
    ["projects", "Projets"],
    ["interests", "Intérêts"],
    ["quiz", "Quiz"],
    ["contact", "Contact"],
  ];
  const page = location.pathname.split("/").pop().replace(".html", "") || "index";
  const social =
    '<div class="social"><a href="https://www.linkedin.com/in/ahmed-dammak-459b4b338/" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a><a href="https://mail.google.com/mail/?view=cm&fs=1&to=ahmed.dammak2004@gmail.com" target="_blank" rel="noopener" aria-label="E-mail"><i class="bi bi-envelope"></i></a><a href="tel:+21625189866" aria-label="Téléphone"><i class="bi bi-telephone"></i></a></div>';
  const links = pages
    .map(function (p) {
      const on = p[0] === page;
      return (
        '<li class="nav-item"><a class="nav-link' +
        (on ? ' active" aria-current="page' : "") +
        '" href="' +
        p[0] +
        '.html">' +
        p[1] +
        "</a></li>"
      );
    })
    .join("");
  document.body.insertAdjacentHTML(
    "afterbegin",
    '<header><nav class="navbar navbar-expand-xl fixed-top"><div class="container"><a class="navbar-brand" href="index.html">Ahmed Dammak</a><button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Ouvrir le menu"><span class="navbar-toggler-icon"></span></button><div class="collapse navbar-collapse" id="menu"><ul class="navbar-nav ms-auto">' +
      links +
      "</ul></div></div></nav></header>",
  );
  document.body.insertAdjacentHTML(
    "beforeend",
    '<footer><div class="container d-flex flex-wrap justify-content-between align-items-center gap-3"><p class="m-0">© ' +
      new Date().getFullYear() +
      " Ahmed Dammak, Sfax</p>" +
      social +
      '</div></footer><dialog class="lightbox"><img alt=""></dialog>',
  );
  const hero = document.getElementById("heroSocial");
  if (hero) hero.innerHTML = social;

  function bouton(classe, texte, nom, action) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "fab " + classe;
    b.textContent = texte;
    b.setAttribute("aria-label", nom);
    b.onclick = action;
    document.body.appendChild(b);
    return b;
  }
  // Musique : une seule icône, lecture ou pause, reprise sur chaque page
  const audio = new Audio("assets/audio/music.mp3");
  audio.loop = true;
  function memo(cle, valeur) {
    try {
      if (valeur === undefined) return localStorage.getItem(cle);
      localStorage.setItem(cle, valeur);
    } catch (e) {}
  }
  function jouer() {
    memo("lecture", "1");
    audio.play().catch(function () {});
  }
  audio.addEventListener("loadedmetadata", function () {
    audio.currentTime = Number(memo("temps")) || 0;
    if (memo("lecture") === "1") jouer();
  });
  document.addEventListener(
    "click",
    function () {
      if (memo("lecture") === "1" && audio.paused) jouer();
    },
    { once: true },
  );
  addEventListener("pagehide", function () {
    if (audio.currentTime) memo("temps", audio.currentTime);
  });
  bouton("", "♪", "Lire ou mettre en pause la musique", function () {
    if (audio.paused) jouer();
    else {
      audio.pause();
      memo("lecture", "0");
    }
  });

  const voile = document.querySelector(".lightbox");
  voile.onclick = function () {
    voile.close();
  };
  document.querySelectorAll("main img:not(.photo-detouree)").forEach(function (img) {
    img.classList.add("zoom");
    img.tabIndex = 0;
    function ouvrir() {
      voile.firstChild.src = img.src;
      voile.firstChild.alt = img.alt;
      voile.showModal();
    }
    img.onclick = ouvrir;
    img.onkeydown = function (e) {
      if (e.key === "Enter") ouvrir();
    };
  });

  // Recherche dans les compétences
  const champ = document.getElementById("search");
  if (champ)
    champ.oninput = function () {
      const q = champ.value.trim().toLowerCase();
      document.querySelectorAll(".skill-row").forEach(function (rang) {
        let trouve = false;
        rang.querySelectorAll("li").forEach(function (li) {
          const ok = q !== "" && li.textContent.toLowerCase().includes(q);
          li.classList.toggle("hit", ok);
          trouve = trouve || ok;
        });
        rang.hidden = q !== "" && !trouve;
      });
    };

  const form = document.getElementById("quizForm");
  if (form)
    form.addEventListener("submit", function () {
      const m = document.getElementById("quizMessage"),
        r = m.textContent.match(/\((\d+)\/(\d+)\)/);
      if (!r || document.querySelector(".ring")) return;
      const pct = Math.round((r[1] / r[2]) * 100);
      m.insertAdjacentHTML(
        "beforebegin",
        '<div class="ring" style="background: radial-gradient(#030a08 62%, transparent 63%), conic-gradient(#2dd4a7 ' +
          pct +
          '%, #1d3a33 0)"><strong>' +
          pct +
          " %</strong></div>",
      );
    });
})();

(function () {
  let points = "";
  for (let i = 0; i < 90; i++) {
    const t = 1 + Math.random() * 3;
    points +=
      '<span style="width:' +
      t +
      "px;height:" +
      t +
      "px;left:" +
      Math.random() * 100 +
      "%;top:" +
      Math.random() * 100 +
      "%;animation-duration:" +
      (4 + Math.random() * 7) +
      "s;animation-delay:-" +
      Math.random() * 8 +
      's"></span>';
  }
  document.body.insertAdjacentHTML(
    "beforeend",
    '<div class="ciel" aria-hidden="true">' + points + "</div>",
  );
})();

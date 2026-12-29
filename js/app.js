
(function () {

  // Lien actif du menu
  const page = location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-link").forEach(function (lien) {
    if (lien.getAttribute("href") === page) {
      lien.classList.add("active");
      lien.setAttribute("aria-current", "page");
    }
  });

  // Réseaux sociaux sur l'accueil
  const social =
    '<div class="social"><a href="https://www.linkedin.com/in/ahmed-dammak-459b4b338/" target="_blank" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a><a href="https://mail.google.com/mail/?view=cm&fs=1&to=ahmed.dammak2004@gmail.com" target="_blank" aria-label="E-mail"><i class="bi bi-envelope"></i></a><a href="tel:+21625189866" aria-label="Téléphone"><i class="bi bi-telephone"></i></a></div>';

  const hero = document.getElementById("heroSocial");
  if (hero) hero.innerHTML = social;

  // Création du bouton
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

  // Musique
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

  document.addEventListener("click", function () {
    if (memo("lecture") === "1" && audio.paused) jouer();
  }, { once: true });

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

  // Lightbox
  const voile = document.querySelector(".lightbox");

  if (voile) {
    voile.onclick = function () {
      voile.close();
    };

    document.querySelectorAll("main img:not(.photo-detouree)").forEach(function (img) {
      img.classList.add("zoom");
      img.tabIndex = 0;

      function ouvrir() {
        const image = voile.querySelector("img");
        image.src = img.src;
        image.alt = img.alt;
        voile.showModal();
      }

      img.onclick = ouvrir;

      img.onkeydown = function (e) {
        if (e.key === "Enter") ouvrir();
      };
    });
  }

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

  // Score du quiz
  const form = document.getElementById("quizForm");

  if (form)
    form.addEventListener("submit", function () {
      const m = document.getElementById("quizMessage");
      const r = m.textContent.match(/\((\d+)\/(\d+)\)/);

      if (!r || document.querySelector(".ring")) return;

      const pct = Math.round((r[1] / r[2]) * 100);

      m.insertAdjacentHTML(
        "beforebegin",
        '<div class="ring" style="background: radial-gradient(#030a08 62%, transparent 63%), conic-gradient(#2dd4a7 ' +
          pct +
          '%, #1d3a33 0)"><strong>' +
          pct +
          " %</strong></div>"
      );
    });

})();

// Animation du ciel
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
    '<div class="ciel" aria-hidden="true">' + points + "</div>"
  );
})();

const events = [
  [
    "AfroTech Intelligence Congress 1.0",
    "Conférence",
    "2.jpeg",
    "Découverte des tendances technologiques.",
    "Une conférence sur les nouvelles technologies et l'intelligence artificielle, pour découvrir les innovations numériques et échanger.",
  ],
  [
    "IEEE Xtreme 18.0",
    "Compétition académique",
    "atic2.jpeg",
    "Résolution de défis algorithmiques en équipe.",
    "Compétition internationale de programmation organisée par IEEE, autour de la logique et des structures de données.",
  ],
  [
    "IIT CrackCode 1.0",
    "Organisation",
    "crackCode.jpg",
    "Participation à l'organisation d'un événement universitaire.",
    "J'ai contribué à la préparation de cet événement de programmation et collaboré avec les autres membres de l'équipe.",
  ],
];
document.getElementById("eventsContainer").innerHTML = events
  .map(function (e) {
    return `<article class="card-x"><img src="assets/images/${e[2]}" alt="${e[0]}"><h3>${e[1]}</h3><h2>${e[0]}</h2><p>${e[3]}</p><details><summary>Lire plus</summary><p>${e[4]}</p></details></article>`;
  })
  .join("");

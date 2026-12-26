// Toutes les infos des projets sont ici : modifiez seulement ce tableau.
const projects = [
  {
    title: "Plateforme Jitney – Automatisation des tests & validation documentaire par IA",
    contexte: "Projet de fin d'études (PFE) – Finlogik",
    description:
      "Solution d'automatisation des tests End-to-End et de validation documentaire par intelligence artificielle pour la plateforme financière Jitney.",
    image: "assets/images/imm.png",
    video: "assets/videos/vd2.mp4",
    github: "https://github.com/AhmedDammak01/security-ecommerce", 
    tech: ["Java", "Selenium", "Cucumber", "Gemini AI", "OpenCV", "Jenkins", "Maven", "Python"],
    details: [
      "Implémentation de trois workflows E2E couvrant les processus d'onboarding et d'activation de comptes.",
      "Extraction et comparaison des données des documents réglementaires PDF avec Gemini AI (précision moyenne de 95 %).",
      "Validation automatisée des signatures électroniques avec OpenCV.",
      "Réduction de 77,8 % du temps de validation et de 95 % de l'effort humain.",
    ],
  },
  {
    title: "Site e-commerce de sécurité",
    contexte: "Stage chez UNILOG, Sfax (07/2025 – 08/2025)",
    description: "Application web de vente de produits, services et équipements de sécurité.",
    image: "assets/images/vbv.png",
    video: "assets/videos/vd1.mp4",
    github: "https://github.com/AhmedDammak01/TestAutomation/", 
    tech: ["Angular", "ASP.NET", "SQL Server", "Swagger"],
    details: [
      "Authentification séparée admin et client",
      "Gestion des produits, commandes et services",
      "Catalogue interactif et panier",
    ],
  },
  {
    title: "Système de gestion de stages",
    contexte: "Projet académique",
    description: "Application MVC ASP.NET pour la gestion complète des stages.",
    image: "assets/images/img2.png",

    github: "https://github.com/AhmedDammak01/Stages",
    tech: ["ASP.NET", "SQL Server", "Swagger"],
    details: [
      "CRUD avec ADO.NET et Entity Framework Core",
      "Authentification par cookies et sessions",
      "Interfaces Razor responsives avec Bootstrap",
    ],
  },{
    title: "Prédiction des maladies par Machine Learning",
    contexte: "Projet académique en équipe",
    description: "Développement de modèles de Machine Learning pour prédire automatiquement les maladies à partir des symptômes des patients.",
    image: "assets/images/analyse.jpg",

    github: "",
    tech: ["Python", "Pandas", "Scikit-Learn", "Matplotlib", "Seaborn"],

    details: [
        "Préparation du dataset : sélection des symptômes, encodage, normalisation et séparation Train/Test",
        "Modèle KNN : validation croisée 5-fold, sélection du meilleur K et matrice de confusion",
        
    ],
}
];

function liste(t) {
  return t
    .map(function (x) {
      return `<li>${x}</li>`;
    })
    .join("");
}

document.getElementById("projectsContainer").innerHTML = projects
  .map(function (p) {
    const lien = p.github
      ? `<a class="btn btn-main" href="${p.github}" target="_blank" rel="noopener"><i class="bi bi-github"></i> Voir sur GitHub</a>`
      : `<span class="btn btn-line disabled"><i class="bi bi-github"></i> </span>`;
    return `<article class="project">
    <div class="cadre"><img src="${p.image}" alt="${p.title}" onerror="this.outerHTML='<p class=&quot;vide&quot;>Capture à ajouter</p>'"></div>
    <div class="corps">
      <h2>${p.title}</h2>
      <h3>${p.contexte}</h3>
      <p>${p.description}</p>
      <ul class="chips">${liste(p.tech)}</ul>
      <ul>${liste(p.details)}</ul>
      ${
        p.video
          ? `<div><h4>Vidéo démo</h4>
      <video class="shot" src="${p.video}" controls preload="metadata" onerror="this.parentNode.remove()"></video></div>`
          : ""
      }
      ${lien}
    </div>
  </article>`;
  })
  .join("");

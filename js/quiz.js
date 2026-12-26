const quiz = [
  [
    "Quelle déclaration indique une page HTML5 ?",
    ["<html5>", "<!doctype html>", "<meta html5>", "<head version=5>"],
    1,
    "<!doctype html> se place en première ligne.",
  ],
  [
    "Quelle balise structure le menu de navigation ?",
    ["<menu-bar>", "<links>", "<nav>", "<aside>"],
    2,
    "<nav> est la balise sémantique de navigation.",
  ],
  [
    "Quelle est la méthode CSS la plus recommandée ?",
    ["Fichier .css externe", "Attribut style", "Balise <style>", "Balise <font>"],
    0,
    "Un seul fichier modifie tout le site.",
  ],
  [
    "En cas de conflit, quel style l’emporte (sans !important) ?",
    ["Feuille externe", "Style du navigateur", "Style interne", "Attribut style de la balise"],
    3,
    "C’est le principe de la cascade.",
  ],
  [
    "Comment sélectionner la classe « titre » ?",
    ["#titre", ".titre", "titre", "*titre"],
    1,
    "Le point désigne une classe, # un identifiant.",
  ],
  [
    "À quoi servent les media queries ?",
    [
      "Lire des vidéos",
      "Envoyer un formulaire",
      "Adapter les styles à l’écran",
      "Créer des variables JS",
    ],
    2,
    "Elles rendent la page responsive.",
  ],
  [
    "Que renvoie confirm() ?",
    ["true ou false", "Le texte saisi", "Un nombre", "Un tableau"],
    0,
    "OK donne true, Annuler donne false.",
  ],
  [
    'Que vaut "123" + "456" ?',
    ["579", "Une erreur", "NaN", '"123456"'],
    3,
    "Avec des chaînes, + concatène.",
  ],
  [
    "Que renvoie typeof [1, 2] ?",
    ['"array"', '"object"', '"list"', '"number"'],
    1,
    "Un tableau est de type object.",
  ],
  [
    "Quelle méthode retrouve un élément par son id ?",
    ["getElement()", "querySelectorAll()", "getElementById()", "getElementsByName()"],
    2,
    'document.getElementById("x") renvoie cet élément.',
  ],
  [
    "Quelle méthode associe un événement à un élément ?",
    ["addEventListener()", "onEvent()", "attachClick()", "listen()"],
    0,
    "Elle sépare le JavaScript du HTML.",
  ],
  [
    "Comment grouper des boutons radio ?",
    ["Même id", "Même value", "Même type seulement", "Même name"],
    3,
    "Un seul choix est possible par name.",
  ],
];
let submitted = false;
const box = document.getElementById("questions");

// Construction des questions (textContent affiche les balises comme du texte)
function add(parent, tag, text) {
  const el = document.createElement(tag);
  el.textContent = text || "";
  parent.appendChild(el);
  return el;
}
quiz.forEach(function (q, i) {
  const set = add(box, "fieldset");
  add(set, "legend", i + 1 + ". " + q[0]);
  q[1].forEach(function (choice, j) {
    const label = add(set, "label");
    const radio = add(label, "input");
    radio.type = "radio";
    radio.name = "q" + i;
    radio.value = j;
    label.appendChild(document.createTextNode(" " + choice));
  });
});

// Validation, score et correction
document.getElementById("quizForm").addEventListener("submit", function (event) {
  event.preventDefault();
  if (submitted) return;
  const message = document.getElementById("quizMessage");
  const answers = quiz.map(function (q, i) {
    return document.querySelector("input[name=q" + i + "]:checked");
  });
  if (answers.indexOf(null) !== -1) {
    message.textContent =
      "Répondez à toutes les questions (la " + (answers.indexOf(null) + 1) + " est vide).";
    return;
  }
  submitted = true;
  let score = 0;
  quiz.forEach(function (q, i) {
    const ok = Number(answers[i].value) === q[2];
    if (ok) score++;
    const result = add(
      box.children[i],
      "p",
      (ok ? "Correct. " : "Incorrect. ") + "Bonne réponse : " + q[1][q[2]] + ". " + q[3],
    );
    result.className = "feedback " + (ok ? "good" : "bad");
    box.children[i].disabled = true;
  });
  message.textContent =
    "Score final : " +
    Math.round((score / quiz.length) * 100) +
    " % (" +
    score +
    "/" +
    quiz.length +
    ")";
  document.getElementById("validate").disabled = true;
});

// Barre de progression
document.getElementById("quizForm").addEventListener("change", function () {
  const n = document.querySelectorAll("#questions input:checked").length;
  document.getElementById("progress").value = n;
  document.getElementById("count").textContent = n + " / " + quiz.length;
});
// Recommencer : on recharge la page
document.getElementById("retry").addEventListener("click", function () {
  document.getElementById("quizForm").reset();
  location.reload();
});

const quiz = [
  // Chapitre 2 : HTML5
  [
    "Quelle balise affiche le titre dans la barre de titre du navigateur ?",
    ["<h1>", "<header>", "<title>", "<head>"],
    2,
    "<title>, placée dans <head>, donne le titre affiché par le navigateur.",
  ],
  [
    "Laquelle de ces balises est une balise orpheline ?",
    ["<br>", "<p>", "<table>", "<strong>"],
    0,
    "<br> n’a pas de contenu, donc pas de balise fermante.",
  ],
  [
    "Comment créer un lien vers un élément ayant id=\"ancre1\" dans la même page ?",
    ['<a href="ancre1">', '<a href="#ancre1">', '<a id="#ancre1">', '<a src="#ancre1">'],
    1,
    "Une ancre se cible avec href suivi de # et de l’id.",
  ],
  [
    "Quel attribut de <a> permet d’ouvrir un lien dans un nouvel onglet ?",
    ['rel="new"', 'open="tab"', 'href="_blank"', 'target="_blank"'],
    3,
    "target indique où doit s’ouvrir la page de destination.",
  ],
  [
    "À quoi sert l’attribut alt de la balise <img> ?",
    ["Ajouter une infobulle", "Indiquer le chemin de l’image", "Afficher un texte si l’image ne peut pas être affichée", "Redimensionner l’image"],
    2,
    "alt donne le texte alternatif ; l’infobulle est gérée par title.",
  ],
  [
    "Quel attribut fusionne plusieurs colonnes d’un tableau ?",
    ["colspan", "rowspan", "cellspan", "colgroup"],
    0,
    "colspan fusionne des colonnes, rowspan fusionne des lignes.",
  ],
  [
    "Quelle balise HTML5 est destinée aux principaux liens de navigation ?",
    ["<aside>", "<nav>", "<section>", "<header>"],
    1,
    "<nav> définit un bloc de liens de navigation.",
  ],
  [
    "Avec la méthode get, où apparaissent les valeurs d’un formulaire ?",
    ["Elles sont cachées", "Dans le titre de la page", "Dans un fichier CSS", "Dans l’URL de la page de destination"],
    3,
    "get place les valeurs dans l’URL, post les cache.",
  ],
  // Chapitre 3 : CSS3
  [
    "Quelle méthode est la plus recommandée pour écrire du CSS ?",
    ["L’attribut style des balises", "La balise <style> dans <body>", "Un fichier .css externe", "La balise <style> dans <head>"],
    2,
    "Un fichier externe sépare le contenu de l’apparence et se réutilise.",
  ],
  [
    "Quel sélecteur cible la balise ayant id=\"menu\" ?",
    ["#menu", ".menu", "menu", "*menu"],
    0,
    "# désigne un id, le point désigne une classe.",
  ],
  [
    "Que sélectionne « p em » ?",
    ["Tous les p et tous les em", "Les em situés à l’intérieur d’un p", "Le premier em après un p", "Les p situés à l’intérieur d’un em"],
    1,
    "L’espace indique une balise contenue dans une autre.",
  ],
  [
    "Quelle pseudo-classe change l’apparence au survol de la souris ?",
    [":active", ":visited", ":focus", ":hover"],
    3,
    ":hover s’applique quand la souris pointe sur l’élément.",
  ],
  [
    "Avec overflow: hidden, que devient le texte qui dépasse du bloc ?",
    ["Il reste visible", "Une barre de défilement apparaît", "Il est coupé", "Le bloc s’agrandit"],
    2,
    "hidden masque tout ce qui dépasse, sans barre de défilement.",
  ],
  [
    "Deux blocs positionnés se chevauchent. Quelle propriété choisit celui du dessus ?",
    ["z-index", "float", "display", "top"],
    0,
    "L’élément avec le z-index le plus élevé passe au-dessus.",
  ],
  // Chapitre 4 : JavaScript
  [
    "Quel attribut de <script> permet d’appeler un fichier JavaScript externe ?",
    ["href", "src", "link", "file"],
    1,
    "L’attribut src indique l’URL du fichier .js.",
  ],
  [
    "Que renvoie typeof sur un tableau ?",
    ['"array"', '"list"', '"undefined"', '"object"'],
    3,
    "En JavaScript, un tableau est de type object.",
  ],
  [
    'Que vaut l’expression 50 + " euro" ?',
    ["NaN", "50", '"50 euro"', "Une erreur"],
    2,
    "Le nombre est converti en chaîne puis concaténé.",
  ],
  [
    "Que fait la méthode pop() sur un tableau ?",
    ["Supprime le dernier élément", "Supprime le premier élément", "Ajoute un élément à la fin", "Vide tout le tableau"],
    0,
    "pop() retire le dernier élément du tableau.",
  ],
  [
    "Quelle méthode retourne l’élément ayant un id donné ?",
    ["getElementsByTagName()", "getElementById()", "getElementByName()", "querySelectorAll()"],
    1,
    "document.getElementById() renvoie l’élément portant cet id.",
  ],
  [
    "Quelle ligne associe correctement la fonction verif au clic sur x ?",
    ['x.addEventListener("onclick", verif)', 'x.addEventListener("click", verif())', 'x.onEvent("click", verif)', 'x.addEventListener("click", verif)'],
    3,
    "On écrit « click » sans « on », et on passe la fonction sans parenthèses.",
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

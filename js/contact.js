// Validation du formulaire. Aucun serveur : rien n'est envoyé par le site.
document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const rules = { name: 2, email: 5, subject: 3, message: 10 }; // longueurs minimales
  let values = {},
    valid = true;
  for (const id in rules) {
    values[id] = document.getElementById(id).value.trim();
    let error = "";
    if (values[id].length < rules[id]) error = "Saisissez au moins " + rules[id] + " caractères.";
    else if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values[id]))
      error = "Saisissez une adresse comme nom@domaine.com.";
    document.getElementById(id + "Error").textContent = error;
    if (error) valid = false;
  }
  const status = document.getElementById("status");
  status.textContent = "";
  status.className = "feedback " + (valid ? "good" : "bad");
  if (!valid) {
    status.textContent = "Corrigez les champs signalés.";
    return;
  }
  // Ouvre Gmail dans un nouvel onglet avec le message déjà rempli
  const sujet = encodeURIComponent(values.subject);
  const texte = encodeURIComponent(values.message + "\n\n" + values.name + " (" + values.email + ")");
  const gmail =
    "https://mail.google.com/mail/?view=cm&fs=1&to=ahmed.dammak2004@gmail.com&su=" +
    sujet +
    "&body=" +
    texte;
  window.open(gmail, "_blank", "noopener");

  status.textContent = "Cliquez sur Envoyer dans Gmail. Pas d’onglet ? ";
  const link = document.createElement("a");
  link.textContent = "Utiliser une autre messagerie";
  link.href = "mailto:ahmed.dammak2004@gmail.com?subject=" + sujet + "&body=" + texte;
  status.appendChild(link);
});

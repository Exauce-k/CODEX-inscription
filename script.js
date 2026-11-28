const form = document.getElementById("registrationForm");
const statusMessage = document.getElementById("formStatus");

document.getElementById("year").textContent = new Date().getFullYear();

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const consent = document.getElementById("consent");
  if (!consent.checked) {
    statusMessage.textContent = "Veuillez accepter les conditions avant de continuer.";
    consent.focus();
    return;
  }

  const data = new FormData(form);
  const fullName = (data.get("fullname") || "").trim();
  const phone = (data.get("phone") || "").trim();
  const email = (data.get("email") || "").trim() || "Non renseigné";
  const age = (data.get("age") || "").trim() || "Non renseigné";
  const level = (data.get("level") || "").trim();
  const device = (data.get("device") || "").trim() || "Non renseigné";
  const location = (data.get("location") || "").trim() || "Non renseigné";
  const motivation = (data.get("motivation") || "").trim() || "Non renseignée";

  const message =
`Bonjour 5G CODEX !
Je souhaite m'inscrire à la formation HTML5, CSS3 et JavaScript.

INFORMATIONS DE L'APPRENANT
Nom complet : ${fullName}
Téléphone / WhatsApp : ${phone}
E-mail : ${email}
Âge : ${age}
Niveau : ${level}
Matériel disponible : ${device}
Commune / quartier : ${location}

Motivation :
${motivation}

Formation : du samedi 5 décembre 2026 au samedi 16 janvier 2027
Horaire : chaque samedi de 13h00 à 16h00, sauf le 19 décembre 2026.

J'accepte de participer à la formation.
Merci !`;

  const whatsappNumber = "243995399849";
  const whatsappUrl = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);

  statusMessage.textContent = "Ouverture de WhatsApp avec ton inscription...";
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

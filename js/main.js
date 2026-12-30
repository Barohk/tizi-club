"use strict";

/* 1. RÉGLAGES : ce qu'on change pour chaque client */
// Numéro au format international, sans + ni espaces (exemple : 212 puis le numéro).
// Vide : WhatsApp laisse choisir le destinataire, pratique pour une démo.
const NUMERO_WHATSAPP = "";

const PLANNING = {
  Lundi:    [["07:00", "Yoga", "Inès"], ["12:30", "Cardio", "Youssef"], ["19:00", "Force", "Salma"]],
  Mardi:    [["07:00", "Force", "Salma"], ["18:30", "Pilates", "Inès"], ["20:00", "Boxe", "Youssef"]],
  Mercredi: [["12:30", "Mobilité", "Inès"], ["19:00", "Boxe", "Youssef"]],
  Jeudi:    [["07:00", "Pilates", "Inès"], ["12:30", "Force", "Salma"], ["19:30", "Cardio", "Youssef"]],
  Vendredi: [["07:00", "Yoga", "Inès"], ["18:30", "Force", "Salma"]],
  Samedi:   [["10:00", "Boxe", "Youssef"], ["11:30", "Pilates", "Inès"]],
  Dimanche: [["10:00", "Yoga", "Inès"]],
};

/* 2. MENU MOBILE */
const boutonMenu = document.querySelector(".menu-bouton");
const menu = document.querySelector("#menu");

function basculerMenu(ouvert) {
  menu.classList.toggle("ouvert", ouvert);
  boutonMenu.setAttribute("aria-expanded", String(ouvert));
}
boutonMenu.addEventListener("click", () => basculerMenu(!menu.classList.contains("ouvert")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) basculerMenu(false); });

/* 3. PLANNING */
const zoneJours = document.querySelector(".jours");
const listeCours = document.querySelector(".cours");

// Crée une balise avec son texte
function creer(balise, texte) {
  const element = document.createElement(balise);
  element.textContent = texte;
  return element;
}

function afficherJour(jour) {
  for (const bouton of zoneJours.children) {
    bouton.setAttribute("aria-pressed", String(bouton.dataset.jour === jour));
  }
  document.querySelector(".jour-choisi").textContent = jour;
  const lignes = PLANNING[jour].map(([heure, cours, coach]) => {
    const ligne = document.createElement("li");
    ligne.append(creer("time", heure), creer("strong", cours), creer("span", `avec ${coach}`));
    return ligne;
  });
  listeCours.replaceChildren(...lignes);
}

const jours = Object.keys(PLANNING);
for (const jour of jours) {
  const bouton = creer("button", jour.slice(0, 3)); // "Lundi" devient "Lun"
  bouton.dataset.jour = jour;
  bouton.setAttribute("aria-label", jour);
  bouton.type = "button";
  bouton.addEventListener("click", () => afficherJour(jour));
  zoneJours.append(bouton);
}
// getDay() compte à partir de dimanche (0) ; notre semaine commence lundi
afficherJour(jours[(new Date().getDay() + 6) % 7]);

/* 4. SÉANCE D'ESSAI : aucune donnée n'est enregistrée par le site */
document.querySelector("#formulaire-essai").addEventListener("submit", (e) => {
  e.preventDefault(); // empêche le rechargement de la page
  const reponses = new FormData(e.target);
  const message = `Bonjour, je m'appelle ${reponses.get("prenom").trim()}. `
    + `Je voudrais une séance d'essai (${reponses.get("activite")}), de préférence ${reponses.get("moment").toLowerCase()}.`;
  window.location.href = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(message)}`;
});

/* 5. VIDÉO D'ACCUEIL : version légère sur mobile, rien si la personne limite les animations ou ses données */
const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const video = document.querySelector("video.fond");
const boutonPause = document.querySelector(".pause");

if (!calme && !navigator.connection?.saveData) {
  const grandEcran = window.matchMedia("(min-width: 800px)").matches;
  video.src = grandEcran ? video.dataset.large : video.dataset.mobile;
  video.addEventListener("playing", () => {
    video.classList.add("prete");
    boutonPause.hidden = false;
  });
  video.play().catch(() => {}); // lecture refusée par le navigateur : la photo reste affichée
}
boutonPause.addEventListener("click", () => {
  if (video.paused) video.play(); else video.pause();
  boutonPause.textContent = video.paused ? "Relancer" : "Mettre en pause";
});

/* 6. BANDE DÉFILANTE : une copie de la liste évite le trou en fin de boucle */
const bande = document.querySelector(".bande");
const copie = bande.firstElementChild.cloneNode(true);
copie.setAttribute("aria-hidden", "true"); // les lecteurs d'écran ne lisent la liste qu'une fois
bande.append(copie);

/* 7. FLÈCHES DE LA GALERIE */
const piste = document.querySelector(".piste");
for (const fleche of document.querySelectorAll(".fleches button")) {
  fleche.addEventListener("click", () => {
    const pas = piste.children[1].offsetLeft - piste.children[0].offsetLeft;
    piste.scrollBy({ left: pas * Number(fleche.dataset.sens), behavior: calme ? "auto" : "smooth" });
  });
}

/* 8. APPARITION AU DÉFILEMENT */
const observateur = new IntersectionObserver((entrees) => {
  for (const entree of entrees) {
    if (!entree.isIntersecting) continue;
    entree.target.classList.add("visible");
    observateur.unobserve(entree.target);
  }
}, { threshold: 0.1 });
for (const element of document.querySelectorAll(".section h2, .intro, .chiffres dl > div, .equipe li, .tarif, blockquote")) {
  element.classList.add("apparait");
  observateur.observe(element);
}

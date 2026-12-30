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

/* LANGUE : choisie dans l'adresse (?lang=ar), sinon celle déjà choisie, sinon français */
const LANGUES = ["fr", "en", "ar"];
function lireChoix() {
  try { return localStorage.getItem("langue"); } catch { return null; } // stockage parfois bloqué
}
const demandee = new URLSearchParams(location.search).get("lang") || lireChoix();
let langue = LANGUES.includes(demandee) ? demandee : "fr";

// Traduit un texte français dans la langue active (le français reste si la clé manque)
function t(texte) {
  if (langue === "fr") return texte;
  return TRADUCTIONS[texte]?.[langue === "en" ? 0 : 1] ?? texte;
}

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
  jourActif = jour;
  document.querySelector(".jour-choisi").textContent = t(jour);
  const lignes = PLANNING[jour].map(([heure, cours, coach]) => {
    const ligne = document.createElement("li");
    ligne.append(creer("time", heure), creer("strong", t(cours)), creer("span", `${t("avec")} ${t(coach)}`));
    return ligne;
  });
  listeCours.replaceChildren(...lignes);
}

let jourActif;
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
  // reponses contient le texte affiché des listes, donc déjà traduit
  const message = t("Bonjour, je m'appelle {prenom}. Je voudrais une séance d'essai ({activite}), de préférence : {moment}.")
    .replace("{prenom}", () => reponses.get("prenom").trim())
    .replace("{activite}", reponses.get("activite"))
    .replace("{moment}", reponses.get("moment"));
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
  boutonPause.textContent = t(video.paused ? "Relancer" : "Mettre en pause");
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

/* 9. TRADUCTION : on mémorise une fois les textes français, puis on les remplace */
const normaliser = (texte) => texte.replace(/\s+/g, " ").trim();
const aTraduire = []; // liste de fonctions, une par texte ou attribut

const parcours = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
while (parcours.nextNode()) {
  const noeud = parcours.currentNode;
  const cle = normaliser(noeud.textContent);
  // Le planning se traduit dans afficherJour() ; le bouton pause change de texte
  if (!TRADUCTIONS[cle] || noeud.parentElement.closest("script, .jours, .jour-choisi, .cours, .pause")) continue;
  const [avant, apres] = [noeud.textContent.match(/^\s*/)[0], noeud.textContent.match(/\s*$/)[0]];
  aTraduire.push(() => { noeud.textContent = avant + t(cle) + apres; });
}
for (const attribut of ["alt", "aria-label", "content"]) {
  for (const element of document.querySelectorAll(`[${attribut}]`)) {
    const cle = element.getAttribute(attribut);
    if (TRADUCTIONS[cle]) aTraduire.push(() => element.setAttribute(attribut, t(cle)));
  }
}

function changerLangue(choix) {
  langue = choix;
  document.documentElement.lang = choix;
  document.documentElement.dir = choix === "ar" ? "rtl" : "ltr"; // l'arabe se lit de droite à gauche
  for (const traduire of aTraduire) traduire();
  for (const bouton of zoneJours.children) {
    const jour = bouton.dataset.jour;
    // Abréviation en français et anglais ; en arabe, le nom sans l'article "ال"
    bouton.textContent = choix === "ar" ? t(jour).slice(2) : t(jour).slice(0, 3);
    bouton.setAttribute("aria-label", t(jour));
  }
  afficherJour(jourActif);
  boutonPause.textContent = t(video.paused && !boutonPause.hidden ? "Relancer" : "Mettre en pause");
  for (const bouton of document.querySelectorAll("[data-langue]")) {
    bouton.setAttribute("aria-pressed", String(bouton.dataset.langue === choix));
  }
}

for (const bouton of document.querySelectorAll("[data-langue]")) {
  bouton.addEventListener("click", () => {
    changerLangue(bouton.dataset.langue);
    try { localStorage.setItem("langue", langue); } catch { /* le choix ne sera pas gardé */ }
  });
}
changerLangue(langue);

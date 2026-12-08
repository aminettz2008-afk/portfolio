// ===== Menu mobile =====
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(lien =>
  lien.addEventListener("click", () => navLinks.classList.remove("open"))
);

// ===== Mode sombre =====
const toggle = document.getElementById("theme-toggle");
const root = document.documentElement;

function appliquerTheme(theme) {
  root.setAttribute("data-theme", theme);
  toggle.textContent = theme === "dark" ? "☀️" : "🌙";
}

const sauvegarde = localStorage.getItem("theme");
const systemeSombre = window.matchMedia("(prefers-color-scheme: dark)").matches;
appliquerTheme(sauvegarde || (systemeSombre ? "dark" : "light"));

toggle.addEventListener("click", () => {
  const suivant = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  appliquerTheme(suivant);
  localStorage.setItem("theme", suivant);
});

// ===== Apparition au scroll =====
const observer = new IntersectionObserver((entrees) => {
  entrees.forEach(entree => {
    if (entree.isIntersecting) {
      entree.target.classList.add("visible");
      observer.unobserve(entree.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// ===== Effet machine à écrire =====
const phrases = [
  "Développeur web",
  "Passionné de code",
  "Curieux",
  "À la recherche d'un stage"
];
const zoneTexte = document.getElementById("typing");
let iPhrase = 0, iLettre = 0, enTrainDEffacer = false;

function taper() {
  const phrase = phrases[iPhrase];

  if (!enTrainDEffacer) {
    iLettre++;                                    // on ajoute une lettre
    if (iLettre === phrase.length) {              // phrase terminée : pause puis effacement
      enTrainDEffacer = true;
      zoneTexte.textContent = phrase;
      return setTimeout(taper, 1500);
    }
  } else {
    iLettre--;                                    // on retire une lettre
    if (iLettre === 0) {                          // tout effacé : phrase suivante
      enTrainDEffacer = false;
      iPhrase = (iPhrase + 1) % phrases.length;
    }
  }

  zoneTexte.textContent = phrase.slice(0, iLettre);
  setTimeout(taper, enTrainDEffacer ? 40 : 80);   // effacer va plus vite que taper
}
taper();

// ===== Compteurs animés =====
document.querySelectorAll(".compteur").forEach(el => {
  const cible = Number(el.dataset.cible);
  let valeur = 0;
  const intervalle = setInterval(() => {
    valeur++;
    el.textContent = valeur;
    if (valeur >= cible) clearInterval(intervalle);
  }, 1000 / cible > 150 ? 150 : 1000 / cible);    // durée totale d'environ 1 seconde
});
// ===== Liste des élèves (modifie-la) =====
const eleves = [
  "Alice Martin",
  "Alexandre Dupont",
  "Amina Benali",
  "Hugo Bernard",
  "Léa Garcia"
];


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
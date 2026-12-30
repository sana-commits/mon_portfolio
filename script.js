
// ===== 1. Menu sur téléphone =====
let menuBtn = document.querySelector("#menu-btn");
let nav = document.querySelector("nav");

if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    nav.classList.toggle("open");
  });
}

// ===== 2. Bonjour ou Bonsoir (page d'accueil) =====
if (document.querySelector("#biographie")) {
  let heure = new Date().getHours();
  let salut = "Bonjour";
  if (heure >= 18 || heure < 5) {
    salut = "Bonsoir";
  }

  let accueil = document.createElement("div");
  accueil.textContent = salut + " ! Bienvenue sur mon portfolio";
  accueil.style.cssText = "position:fixed; inset:0; z-index:30; display:flex; justify-content:center; align-items:center; background:teal; color:white; font-size:2rem; text-align:center;";
  document.body.append(accueil);

  setTimeout(function () {
    accueil.remove();
  }, 3000);
}

// ===== 3. Choix du thème =====
let themes = {
  "Clair": { fond: "floralwhite", carte: "white", texte: "darkslategray", accent: "teal" },
  "Sombre": { fond: "black", carte: "darkslategray", texte: "white", accent: "turquoise" },
  "Bleu ciel": { fond: "aliceblue", carte: "lightblue", texte: "midnightblue", accent: "darkblue" },
  "Rose pastel": { fond: "lavenderblush", carte: "mistyrose", texte: "darkslategray", accent: "mediumvioletred" },
  "Menthe": { fond: "mintcream", carte: "honeydew", texte: "darkslategray", accent: "seagreen" }
};

function appliquerTheme(nom) {
  let t = themes[nom];
  document.body.style.setProperty("--fond", t.fond);
  document.body.style.setProperty("--carte", t.carte);
  document.body.style.setProperty("--texte", t.texte);
  document.body.style.setProperty("--accent", t.accent);
  localStorage.setItem("couleur", nom);
}

let themeBtn = document.querySelector("#theme-btn");
if (themeBtn) {
  let choix = document.createElement("select");
  Object.keys(themes).forEach(function (nom) {
    choix.add(new Option(nom));
  });
  themeBtn.replaceWith(choix);

  let memoire = localStorage.getItem("couleur");
  if (themes[memoire]) {
    choix.value = memoire;
    appliquerTheme(memoire);
  }

  choix.addEventListener("change", function () {
    appliquerTheme(choix.value);
  });
}

// ===== 4. Bouton retour en haut =====
let haut = document.createElement("button");
haut.textContent = "↑ Haut";
haut.className = "btn";
haut.style.cssText = "position:fixed; right:1rem; bottom:1rem; color:white;";
document.body.append(haut);

haut.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== 5. Année automatique =====
let pied = document.querySelector("footer p");
if (pied) {
  pied.innerHTML = pied.innerHTML.replace("2026", new Date().getFullYear());
}

// ===== 6. Copier mon email =====
let contact = document.querySelector("#contact");
if (contact) {
  let copier = document.createElement("button");
  copier.textContent = "Copier mon email";
  copier.className = "btn";
  copier.style.cssText = "color:white; margin-left:0.5rem;";
  contact.append(copier);

  copier.addEventListener("click", function () {
    navigator.clipboard.writeText("gsoumasana05@gmail.com").then(function () {
      copier.textContent = "Copié !";
      setTimeout(function () {
        copier.textContent = "Copier mon email";
      }, 2000);
    });
  });
}

// ===== 7. Barre de progression =====
let barre = document.createElement("div");
barre.style.cssText = "position:fixed; top:0; left:0; height:5px; width:0; background:var(--accent); z-index:20;";
document.body.append(barre);

window.addEventListener("scroll", function () {
  let total = document.documentElement.scrollHeight - window.innerHeight;
  barre.style.width = (window.scrollY / total) * 100 + "%";
});

// ===== 8. Barres des compétences =====
let niveaux = {
  "SQL (PL/pgSQL)": 90,
  "Python": 60,
  "Développement web": 70,
  "Mathématiques et statistiques": 40,
  "R et SAS": 40,
  "Visualisation et BI": 40,
  "Git et Docker": 40
};

document.querySelectorAll("#competences h4").forEach(function (titre) {
  let niveau = niveaux[titre.textContent];
  if (niveau) {
    titre.style.cssText = "display:flex; align-items:center; flex-wrap:wrap; gap:0.5rem;";

    let fond = document.createElement("div");
    fond.style.cssText = "flex:1; min-width:100px; height:10px; background:lightgray; border-radius:5px;";
    fond.title = niveau + " %";

    let trait = document.createElement("div");
    trait.style.cssText = "height:10px; background:var(--accent); border-radius:5px;";
    trait.style.width = niveau + "%";

    fond.append(trait);
    titre.append(fond);
  }
});

// ===== Recherche de compétences =====
let zone = document.querySelector("#competences");
if (zone) {
  let champ = document.createElement("input");
  champ.placeholder = "Rechercher une compétence...";
  champ.style.cssText = "padding:0.5rem; width:100%; max-width:300px;";
  zone.querySelector("h2").after(champ);

  champ.addEventListener("keyup", function () {
    let texte = champ.value.toLowerCase();
    zone.querySelectorAll("h4").forEach(function (titre) {
      let affichage = "none";
      if (titre.textContent.toLowerCase().includes(texte)) {
        affichage = "";
      }
      titre.style.display = affichage;
      if (affichage === "" && titre.querySelector("div")) {
        titre.style.display = "flex";
      }
      titre.nextElementSibling.style.display = affichage;
    });
  });
}

// ===== Lire la suite =====
let paragraphes = document.querySelectorAll("#biographie p");
if (paragraphes.length > 2) {
  let ouvert = false;
  let suite = document.createElement("button");
  suite.className = "btn";
  suite.style.color = "white";

  function afficherBio() {
    paragraphes.forEach(function (p, i) {
      let cache = i >= 2 && !ouvert;
      p.style.display = cache ? "none" : "";
    });
    suite.textContent = ouvert ? "Réduire" : "Lire la suite";
  }

  suite.addEventListener("click", function () {
    ouvert = !ouvert;
    afficherBio();
  });

  document.querySelector("#biographie").append(suite);
  afficherBio();
}

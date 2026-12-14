// Visite guidée du globe (versions 3 et 4), construite avec Driver.js.
// Elle se lance à chaque visite, une fois les points affichés sur le globe.
// Le bouton « ? » permet de la relancer ; « Passer la visite », la croix ou Échap permettent de l'arrêter.
// L'élément mis en lumière reste utilisable (tourner le globe, écrire son hypothèse) ; le reste de la page est inactif.
// Elle s'appuie sur ouvrirPoint(), défini dans js/app2.js et js/app3.js.

(function () {
  if (!window.driver || !window.driver.js) return; // bibliothèque non chargée : le site marche sans visite

  const POINT_EXEMPLE = "ormuz";

  const visite = window.driver.js.driver({
    showProgress: true,
    progressText: "{{current}} / {{total}}",
    nextBtnText: "Suivant",
    prevBtnText: "Retour",
    doneBtnText: "Explorer",
    popoverClass: "visite",
    allowClose: true,
    stagePadding: 8,
    stageRadius: 6,
    disableActiveInteraction: false,
    overlayClickBehavior: "none", // un clic hors de l'élément ne ferme pas la visite par erreur
    onPopoverRender: (popover, { state }) => {
      // Bouton texte « Passer la visite », sauf à la dernière étape (où « Explorer » termine déjà).
      if (!visite.isLastStep() && popover.footer) {
        const passer = document.createElement("button");
        passer.type = "button";
        passer.className = "visite-passer";
        passer.textContent = "Passer la visite";
        passer.addEventListener("click", () => visite.destroy());
        popover.footer.insertBefore(passer, popover.footer.firstChild);
      }
    },
    steps: [
      {
        popover: {
          title: "Bienvenue dans l'atlas",
          description: "Un atlas des lieux qui donnent du pouvoir : détroits, minerais, câbles, data centers… Visite en 4 étapes, 30 secondes.",
          showButtons: ["next", "close"],
        },
      },
      {
        element: "#globe",
        popover: {
          title: "Le globe",
          description: "Essayez : faites glisser pour tourner le globe. Chaque cercle est un point de bascule, un lieu dont dépend une partie du monde. Plus tard, cliquez sur un cercle pour ouvrir sa fiche.",
          side: "left",
          align: "center",
          onNextClick: () => {
            // Sur petit écran, la légende est repliée : on la déplie pour montrer les couleurs.
            if (typeof etat !== "undefined" && typeof dessinerLegende === "function" && !etat.legendeDepliee) {
              etat.legendeDepliee = true;
              dessinerLegende();
            }
            setTimeout(() => visite.moveNext(), 250);
          },
        },
      },
      {
        element: "#legende",
        popover: {
          title: "Les catégories",
          description: "La couleur d'un cercle indique sa catégorie. Le compteur suit les points que vous avez déjà explorés.",
          side: "right",
          align: "end",
          onNextClick: () => {
            // On ouvre une vraie fiche pour la suite, puis on laisse l'animation finir.
            if (typeof ouvrirPoint === "function") ouvrirPoint(POINT_EXEMPLE);
            setTimeout(() => visite.moveNext(), 700);
          },
        },
      },
      {
        element: "#fiche .hypothese",
        popover: {
          title: "Avant de lire, votre hypothèse",
          description: "Avant de lire l'analyse, devinez pourquoi des puissances voudraient contrôler ce lieu. Essayez ici : rien n'est noté, c'est votre point de départ.",
          side: "left",
          align: "start",
        },
      },
      {
        element: "#fiche .action",
        popover: {
          title: "Puis comparez",
          description: "Révélez l'analyse vérifiée, d'un coup ou question par question. Ce qui n'a pas de source fiable est marqué « Non confirmé ».",
          side: "top",
          align: "center",
        },
      },
    ],
  });

  // Lance la visite dès que les points sont sur le globe (en version 4, ils arrivent de Grist).
  function lancerQuandPret() {
    const debut = Date.now();
    const minuteur = setInterval(() => {
      const prets = document.querySelector("#marqueurs") && document.querySelector("#marqueurs").children.length > 0;
      if (prets) {
        clearInterval(minuteur);
        visite.drive();
      } else if (Date.now() - debut > 8000) {
        clearInterval(minuteur); // le globe n'est pas prêt : on ne lance pas la visite
      }
    }, 200);
  }

  // Bouton « ? » pour relancer la visite.
  function creerBouton(classe) {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = classe;
    bouton.textContent = "?";
    bouton.title = "Revoir la visite guidée";
    bouton.setAttribute("aria-label", "Revoir la visite guidée");
    bouton.addEventListener("click", () => {
      if (typeof fermerFiche === "function") fermerFiche();
      visite.drive();
    });
    return bouton;
  }

  const nav = document.querySelector("nav.versions");
  if (nav) nav.appendChild(creerBouton("bouton-visite"));

  // Sur téléphone, la fiche s'ouvre en plein écran et cache la barre des versions :
  // on ajoute un second « ? » dans l'en-tête de la fiche (affiché seulement sur petit écran, voir css/visite.css).
  // La fiche est redessinée à chaque changement, d'où l'observateur qui remet le bouton en place.
  const fiche = document.getElementById("fiche");
  if (fiche) {
    const ajouterDansFiche = () => {
      const entete = fiche.querySelector(".fiche-entete");
      if (entete && !entete.querySelector(".bouton-visite-fiche")) entete.appendChild(creerBouton("bouton-visite-fiche"));
    };
    new MutationObserver(ajouterDansFiche).observe(fiche, { childList: true });
    ajouterDansFiche();
  }

  lancerQuandPret();
})();

# Évolution des versions

Chaque version reste en ligne sous son propre nom de fichier, pour qu'on puisse comparer.

```mermaid
timeline
    title Évolution du projet
    29 sept. 2026 : Version 1 (index0.html)
                  : Carte Leaflet, 19 pays, 5 thèmes filtrables
                  : Flux en pointillés, fiche par pays
    13 oct. 2026 : Version 2 (index1.html)
                 : Frise chronologique (16 événements)
                 : Menu « Aller à un pays », adresses partageables
                 : Premier test de custom view Grist
    20 oct. 2026 : Correctif
                 : Fond de carte CARTO remplacé par OpenStreetMap
    21 oct. 2026 : Version 3 (index2.html)
                 : Globe d3 des 22 points de bascule
                 : Hypothèse avant lecture, 10 questions par fiche
    Nov. 2026 : Version 4 (index3.html)
              : Liste des points lue depuis une table Grist
              : Repli visible sur les données locales
```

## Ce que chaque version apporte

| Version | Page | Nouveautés | Ce qui a motivé le changement |
|---|---|---|---|
| 1 | `index0.html` | Carte des acteurs de l'IA, filtres par thème, flux entre pays, fiches avec faits clés et source. | Montrer que l'IA est aussi une question de puissance. |
| 2 | `index1.html` | Frise chronologique avec curseur d'année, menu de navigation, compteur d'acteurs, liens directs vers un pays. | Faire voir l'évolution dans le temps, pas seulement une photographie. |
| 3 | `index2.html` | Globe tournant, 22 points de bascule en 7 catégories, fiche où l'on écrit son hypothèse avant de lire l'analyse. | Élargir : l'IA n'est qu'un cas de pouvoir tiré d'une position de contrôle (détroit, raffinage, norme). |
| 4 | `index3.html` | Les points sont lus dans Grist ; badge indiquant l'origine des données. | Modifier les données sans coder, comme prévu dans les pistes du README. |

## Commits correspondants

```mermaid
gitGraph
    commit id: "0262924 Initial commit"
    commit id: "4da167f Version 1"
    commit id: "6ddf461 Version 2 + test Grist"
    commit id: "cf715cc Fond OpenStreetMap"
    commit id: "7d0d3e0 Cache app.js"
    commit id: "7792b85 Version 3"
    commit id: "Version 4 + docs"
```

## Ce qui reste à faire

Les pistes ouvertes sont listées dans le README : carte choroplèthe, indicateurs chiffrés, sources précises datées pour chaque fait, formulaire de contribution, documentation des 19 points de bascule restants.

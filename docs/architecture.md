# Architecture du projet

Le projet est un site statique publié sur GitHub Pages. Il n'y a ni serveur, ni base de données, ni étape de compilation : chaque page HTML charge ses bibliothèques depuis un CDN, ses données depuis des fichiers JavaScript du dossier `data/`, puis sa logique depuis un fichier du dossier `js/`.

## Vue d'ensemble

```mermaid
flowchart LR
    subgraph Pages
        I[index.html<br/>= version 1]
        V1[index0.html<br/>version 1]
        V2[index1.html<br/>version 2]
        V3[index2.html<br/>version 3]
        V4[index3.html<br/>version 4]
        G[grist/index.html<br/>custom view Grist]
    end

    subgraph Logique
        A0[js/app.js]
        A1[js/app1.js]
        A2[js/app2.js]
        A3[js/app3.js]
    end

    subgraph Données locales
        P[data/pays.js<br/>THEMES, PAYS, FLUX]
        E[data/evenements.js<br/>EVENEMENTS]
        PT[data/points.js<br/>CATEGORIES, QUESTIONS, POINTS]
        W[data/countries-110m.json<br/>fond de carte]
    end

    subgraph Externe
        L[Leaflet 1.9.4<br/>+ tuiles OpenStreetMap]
        D[d3 7.9.0<br/>+ topojson-client 3.1.0]
        GR[(Grist<br/>table Points)]
    end

    I --> A0
    V1 --> A0
    V2 --> A1
    V3 --> A2
    V4 --> A3

    A0 --> P
    A1 --> P
    A1 --> E
    A2 --> PT
    A2 --> W
    A3 --> PT
    A3 --> W
    A3 -.lecture API.-> GR

    A0 --> L
    A1 --> L
    A2 --> D
    A3 --> D
    G -.widget.-> GR
```

## Rôle de chaque fichier

| Fichier | Rôle |
|---|---|
| `index.html`, `index0.html` | Version 1 : carte Leaflet, filtres par thème, flux, fiches pays. |
| `index1.html` | Version 2 : version 1 + frise chronologique, menu « Aller à un pays », adresses partageables. |
| `index2.html` | Version 3 : globe d3 des 22 points de bascule, fiches « hypothèse avant lecture ». |
| `index3.html` | Version 4 : version 3, mais la liste des points est lue dans une table Grist (avec repli sur les données locales). |
| `css/style.css`, `css/style1.css` | Mise en forme des versions 1 et 2. |
| `css/style2.css` | Mise en forme des versions 3 et 4. |
| `js/app.js`, `js/app1.js` | Carte Leaflet : marqueurs des pays, flux en pointillés, fiches. |
| `js/app2.js`, `js/app3.js` | Globe : projection orthographique, rotation, zoom, légende, fiches. |
| `data/*.js` | Données déclarées comme constantes globales (`const PAYS = [...]`), lues par les scripts `js/`. |
| `data/countries-110m.json` | Contours des pays (world-atlas, Natural Earth), chargés avec `fetch` par le globe. |
| `grist/index.html` | Custom view Grist : affiche n'importe quelle table d'un document Grist dans un widget. |
| `grist/points.csv` | Export des 22 points, utilisé pour créer la table Grist lue par la version 4. |

## Choix techniques

- **Pas de framework ni de compilation** : les pages s'ouvrent telles quelles, ce qui rend le projet facile à cloner, à lire et à publier sur GitHub Pages.
- **Une page et un script par version** : les anciennes versions restent consultables sans être modifiées.
- **Données séparées du code** : les contenus (pays, flux, événements, points) sont dans `data/`. On peut les corriger sans toucher à la logique.
- **Fond de carte** : la version 1 utilisait CARTO, qui demande une clé d'API. Elle est passée à OpenStreetMap (commit `cf715cc`).
- **Globe sans moteur 3D** : la version 3 utilise une projection orthographique de d3-geo, recalculée à chaque mouvement et dessinée en SVG.

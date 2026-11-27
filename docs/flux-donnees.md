# Flux de données

Ce document suit le chemin des données, de leur fichier source jusqu'à l'écran.

## Versions 1 et 2 : carte Leaflet

Les données sont déclarées dans `data/pays.js` (5 thèmes, 19 pays, 8 flux) et `data/evenements.js` (16 événements datés, version 2 seulement). Le navigateur les charge comme scripts : elles deviennent des constantes globales que `js/app.js` ou `js/app1.js` lisent directement.

```mermaid
sequenceDiagram
    participant N as Navigateur
    participant D as data/pays.js<br/>data/evenements.js
    participant A as js/app1.js
    participant OSM as Tuiles OpenStreetMap

    N->>D: chargement des scripts de données
    D-->>N: THEMES, PAYS, FLUX, EVENEMENTS (constantes globales)
    N->>A: chargement de la logique
    A->>OSM: demande des tuiles de la carte
    OSM-->>A: images du fond de carte
    A->>A: filtre par thèmes actifs et année choisie
    A-->>N: marqueurs, flux, fiche du pays, frise
    Note over A,N: l'adresse index1.html#taiwan ouvre directement une fiche
```

## Version 3 : globe des points de bascule

`data/points.js` contient 7 catégories, une grille de 10 questions et 22 points. Le fond de carte (`data/countries-110m.json`) est un fichier JSON : il est chargé avec `fetch`, c'est pourquoi la page doit être servie par un serveur (GitHub Pages ou `python -m http.server`).

Les hypothèses écrites par le visiteur et les points déjà explorés sont gardés dans son navigateur (`localStorage`, clé `atlas-chokepoints-v1`). Rien n'est envoyé à un serveur. Si le stockage est indisponible (navigation privée), la page fonctionne quand même.

```mermaid
sequenceDiagram
    participant N as Navigateur
    participant PT as data/points.js
    participant A as js/app2.js
    participant W as data/countries-110m.json
    participant LS as localStorage

    N->>PT: chargement du script
    PT-->>A: CATEGORIES, QUESTIONS, POINTS
    A->>LS: lecture des hypothèses et points explorés
    A->>W: fetch du fond de carte
    W-->>A: contours des pays (TopoJSON)
    A-->>N: globe, marqueurs, légende
    N->>A: le visiteur ouvre une fiche et écrit son hypothèse
    A->>LS: sauvegarde de l'hypothèse
    A-->>N: révélation de l'analyse, question par question
```

## Version 4 : la liste des points vient de Grist

La version 4 lit la table `Points` d'un document Grist public (colonnes `id`, `nom`, `categorie`, `longitude`, `latitude`) par l'API REST de Grist. Le contenu des fiches (analyses, sources) reste dans `data/points.js` ; les deux sont fusionnés par identifiant.

Si Grist ne répond pas, la page utilise les données locales et l'indique dans un badge visible : la carte n'est jamais vide et l'origine des données n'est jamais cachée.

```mermaid
flowchart TD
    S[Démarrage de index3.html] --> R{Lecture de la table Points<br/>dans Grist}
    R -- réponse valide --> F[Fusion par id :<br/>nom, catégorie, coordonnées depuis Grist<br/>fiches depuis data/points.js]
    R -- erreur, délai dépassé<br/>ou réponse vide --> L[Repli : POINTS de data/points.js]
    F --> B1["Badge : « Données : Grist (en direct) »"]
    L --> B2["Badge : « Données locales : Grist injoignable »"]
    B1 --> G[Dessin du globe]
    B2 --> G
```

Modifier le nom ou la position d'un point dans Grist suffit donc à le changer sur le globe, sans toucher au code.

## Custom view Grist (`grist/index.html`)

Ce widget fonctionne dans l'autre sens : il est affiché à l'intérieur de Grist. Il appelle `grist.ready({ requiredAccess: "read table" })`, puis `grist.onRecords(...)`, qui renvoie toutes les lignes de la table choisie et se relance à chaque modification. Ouvert seul, hors de Grist, il affiche des données fictives.

# Sources et règle de rigueur

## La règle

Aucune information n'est inventée. Une réponse qu'on n'a pas pu vérifier avec une source fiable n'est pas comblée par une estimation : elle est remplacée par la constante `TBC` de `data/points.js` et affichée avec le badge **« Non confirmé — à vérifier »**.

```mermaid
flowchart TD
    I[Information candidate] --> Q{Source fiable<br/>retrouvable ?}
    Q -- oui --> S[Publiée dans la fiche<br/>+ source listée]
    Q -- non --> T[Remplacée par TBC]
    T --> B[Affichée « Non confirmé — à vérifier »]
    B --> R[Liste des points à documenter]
    R -. nouvelle recherche .-> I
```

Cette règle rend visible ce que l'on ne sait pas, au lieu de le cacher derrière une réponse plausible.

## État actuel des sources

### Version 1 et 2 : `data/pays.js`

Chacun des 19 pays a un champ `source` qui renvoie vers un article Wikipédia (par exemple TSMC, ASML, Règlement européen sur l'IA, Travail du clic). Ce sont des points d'entrée, pas des sources primaires : le README prévoit de les remplacer par des sources précises et datées.

Les 16 événements de `data/evenements.js` reprennent des faits déjà présents dans `pays.js` et sont signalés dans le fichier comme « données indicatives : à vérifier et à sourcer précisément ».

### Version 3 et 4 : `data/points.js`

| Point | Questions renseignées | Questions « non confirmé » | Références citées |
|---|---|---|---|
| Terres rares — le raffinage chinois | 6 sur 10 | 4 | Contrôles à l'export chinois 2025-2026 ; déclaration du sommet de l'OTAN de juin 2025 ; analyse du CSIS ; programmes FORGE, Project Vault, Critical Raw Materials Act |
| Taïwan — le goulot des semi-conducteurs | 6 sur 10 | 4 | Règles d'export américaines d'octobre 2024 ; CHIPS and Science Act ; estimation de Bloomberg Economics ; rendements de TSMC Arizona (février 2026) |
| Centrafrique — le glacis français | 4 sur 10 | 6 | Travaux sur la « cellule africaine » de l'Élysée ; procédures de l'affaire Elf ; affaire des diamants (1979) |
| Détroit d'Ormuz | 5 sur 10 | 5 | AIE et EIA (volumes 2025) ; ABN AMRO (prix 2026) ; Scientific American (hélium) ; The Register (drones sur AWS, mars 2026) ; Reuters (13 décembre 2026) |
| Canal de Panama | 4 sur 10 | 6 | Al Jazeera (arrêt du 29 janvier 2026) ; Tico Times ; gCaptain ; Newsroom Panama |
| Cobalt du Katanga | 5 sur 10 | 5 | S&P Global (suspension du 30 novembre 2026) ; Benchmark ; The Variables ; Mining.com, SMM ; South China Morning Post |
| Data centers — Virginie du Nord | 6 sur 10 | 4 | Comté de Loudoun (tableau de bord, mars 2026) ; Broadband Breakfast ; Chip Dispatch, MLQ |
| Talents en IA — Silicon Valley | 3 sur 10 | 7 | Fragomen ; Forbes (1er octobre 2026) ; Startup Fortune d'après Bloomberg ; Rest of World |
| 14 autres points | 0 | — | Placés sur le globe, fiches à documenter |

Les références des trois premières fiches sont citées par leur nom, sans lien ni date de consultation. Les cinq fiches de décembre 2026 citent la source et sa date de publication ; certaines sont des sources secondaires (presse spécialisée) et devront être recoupées avec les sources primaires.

### Fonds de carte

- Versions 1 et 2 : tuiles © contributeurs OpenStreetMap.
- Versions 3 et 4 : contours des pays de world-atlas (`countries-110m.json`), issus de Natural Earth.

## Ce qui reste à sourcer

```mermaid
pie title Questions des fiches de points de bascule (22 × 10)
    "Renseignées et sourcées" : 39
    "Non confirmées (TBC)" : 41
    "Fiches pas encore documentées" : 140
```

1. Ajouter un lien et une date de consultation à chaque référence des trois fiches documentées.
2. Remplacer les liens Wikipédia de `pays.js` par des sources primaires (rapports, textes officiels, articles de presse datés).
3. Documenter les 14 points restants en suivant la même règle.

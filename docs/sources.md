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
| 19 autres points | 0 | — | Placés sur le globe, fiches à documenter |

Les références de ces trois fiches sont citées par leur nom, sans lien ni date de consultation : c'est la prochaine étape de traçabilité.

### Fonds de carte

- Versions 1 et 2 : tuiles © contributeurs OpenStreetMap.
- Versions 3 et 4 : contours des pays de world-atlas (`countries-110m.json`), issus de Natural Earth.

## Ce qui reste à sourcer

```mermaid
pie title Questions des fiches de points de bascule (22 × 10)
    "Renseignées et sourcées" : 16
    "Non confirmées (TBC)" : 14
    "Fiches pas encore documentées" : 190
```

1. Ajouter un lien et une date de consultation à chaque référence des trois fiches documentées.
2. Remplacer les liens Wikipédia de `pays.js` par des sources primaires (rapports, textes officiels, articles de presse datés).
3. Documenter les 19 points restants en suivant la même règle.

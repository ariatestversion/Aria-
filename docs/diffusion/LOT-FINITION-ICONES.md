# Sonique Web — Dernier lot de finition : icônes (candidate 9f5ea02)

4 décembre 2026 · Ingénierie (Claude Code)

**Mandat.** GO du Head of Product, faisant suite à l’autorisation CEO et à l’avis Legal sur l’utilisation privée du symbole.

**Candidate.**
- **Nouvelle candidate : commit applicatif `9f5ea02`** (`9f5ea02ee525c7df6b56a282461f57f398125264`), branche `claude/sonique-finition-icones`, dérivée de `9e3c050`.
- **`9e3c050` est préservée intégralement** jusqu’à la réception formelle de sa remplaçante : branche, artefact et sauvegarde sont inchangés.
- **Aucun déploiement.**
- **La décision esthétique définitive revient à la fondatrice.**

## Master graphique

`avatar-vibration-source.svg`, Drive `1OqjJXqGDjwfyWs6u4ws0107h2tdEew0q` :
- SHA-256 `30eb73b4c66a84682ef2557f3edbdcccd357d7102fd28ee093daa6587c931eec` ;
- carré 1080 × 1080, fond Nuit `#101D35` ;
- onde tracée en cuivre `#F6A274` : 601 points, trait de 62, extrémités arrondies.

## Diff exhaustif `9e3c050` → `9f5ea02`

| Fichier | Modification |
| --- | --- |
| `public/favicon.svg` | Remplacé : l’ancien « a » ARIA laisse place à **l’onde seule** |
| `public/apple-touch-icon.png` | Nouveau : master complet (fond Nuit et onde) rastérisé en **180 × 180**, PNG RGB opaque, 3 356 octets |
| `index.html` | Une ligne : `<link rel="apple-touch-icon" href="./favicon.svg" />` → `<link rel="apple-touch-icon" sizes="180x180" href="./apple-touch-icon.png" />` |

**Le favicon :**
- le tracé de l’onde est **copié à l’identique** du master (même attribut `d`, même trait, même cuivre) ;
- le fond est retiré : c’est l’onde seule ;
- le seul ajustement est le cadre, resserré sur l’onde et son trait (`viewBox="119 119 842 842"`) et toujours centré sur le centre du master (540, 540). À 16 px, le cadre complet de 1080 rend l’onde presque invisible. Voir `03-cadrage-onde-variantes.webp`, qui montre aussi le cadre complet et l’avatar avec fond pour l’arbitrage de la fondatrice.

**Les autres changements visibles dans le diff Git** sont antérieurs au lot et n’en font pas partie :
- `scripts/e2e-sprint04.mjs` : correctif de recette `3dc3bf3`, déjà livré avec `9e3c050` ;
- la documentation.

**Inchangés :**
- tout `src/` : Nuit & cuivre, Fraunces, Manrope, logotype, fonctions ;
- le lien `rel="icon"` ;
- les polices, les photos, le JavaScript et le CSS construits (empreintes identiques à `9e3c050`) ;
- les clés `aria.`.

Aucune modification fonctionnelle.

## Contrôles techniques et non-régression

Exécutés dans Chromium, micro simulé, sur l’artefact `9f5ea02` servi localement.

| Suite | Résultat |
| --- | --- |
| Unitaires | 55/55 |
| Parcours Nuit & cuivre | **405/405** |
| Parcours DA A (`THEME=blanc`) | **383/383** |
| Journal réseau intégral de la recette Nuit | 304 requêtes, **0 requête externe**, 0 requête Google Fonts |
| Contrôles dédiés aux icônes | **16/16** (deux contrôles du script corrigés en cours, voir ci-dessous) |
| Comparatif `compare-candidate.sh 9f5ea02 9e3c050` | Conforme |
| Bienvenue (logotype, Fraunces, Nuit & cuivre), 390 × 844 @2x, comparée pixel à pixel avec `9e3c050` | **0 pixel différent** |

**Détail du comparatif :**
- uniquement les fichiers prévus ; aucune clé `aria.` touchée ; aucun « Aria » visible ;
- l’application construite gagne `apple-touch-icon.png` ;
- `favicon.svg` et `index.html` changent ;
- JavaScript, CSS, polices et photos sont identiques.

**Les contrôles dédiés aux icônes :**
- les deux fichiers sont servis avec le bon type ;
- le tracé est identique au master ;
- le favicon ne contient qu’un tracé, en une seule couleur cuivre, sans fond ni texte ;
- le PNG fait 180 × 180, en RGB opaque, sur fond Nuit `#101D35`, avec l’onde cuivre `#F6A274` et des coins pleins (iOS applique son propre arrondi) ;
- `index.html` contient une seule balise Apple Touch, qui ne vise plus le SVG ;
- `version.json` porte bien `9f5ea02` ;
- le favicon est rendu par Chromium à 16 et 32 px.

**Les deux contrôles du script corrigés :**
- le comptage de la balise Apple Touch comptait aussi le nom de fichier ;
- Chromium sans interface ne télécharge jamais l’icône d’onglet.

Ces deux contrôles ont été remplacés par des vérifications valides, sans modifier l’application.

**Limites.**
- Aucun test sur appareil physique : l’icône d’écran d’accueil iPhone n’a pas été vérifiée sur iPhone. Elle le sera seulement après un déploiement distinctement autorisé.
- Le rendu de l’onglet est simulé : rastérisation par Chromium sur fonds clairs et sombres.

## Preuves de rendu

Dans `docs/screenshots/finition-icones/` :
- `01-favicon-avant-apres.webp` : ancien et nouveau favicon, à 16, 32, 48 et 64 px, sur fonds clair, onglet clair, onglet sombre et Nuit ;
- `02-apple-touch-icon.webp` : PNG livré en taille réelle, et simulation d’écran d’accueil sur fonds clair et sombre ;
- `03-cadrage-onde-variantes.webp` : ancien favicon, avatar complet, onde dans le cadre de 1080, onde dans le cadre resserré (retenue) ;
- `04-bienvenue-inchangee.webp` : la Bienvenue, identique à `9e3c050`.

## Artefact et intégrité

| Élément | SHA-256 |
| --- | --- |
| `public/favicon.svg` | `1f4fc29f4a36cfdf7b856fbb5f393ed5f9a7632b33f8583648234d07a681885e` |
| `public/apple-touch-icon.png` | `3529cd6d721ad470587ac6456466156835b1eb36261a6e600f62f0aa6f6604d6` |

Le ZIP prêt pour Cloudflare, l’archive de l’artefact et le code, le diff et le manifeste SHA-256 sont dans le dossier Drive « SONIQUE — Sauvegarde 9f5ea02, dernier lot de finition icônes (Ingénierie, 4-12-2026) ».

`/version.json` de l’artefact : `9f5ea02`, branche `claude/sonique-finition-icones`.

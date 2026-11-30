# Sonique V2 — Candidate de diffusion (dernier lot de finition)

> **Clos le 30/11/2026** (procès-verbal du Head of Product) : périmètre A1 ratifié, C-DIFF-1 et C-DIFF-2 validés, formulations maintenues. **`4820692` est la référence interne gelée de Sonique V2.** Observations facultatives reportées aux phases d’identité commerciale et éditoriale.

30 novembre 2026 · Ingénierie (Claude Code) · Mission du Head of Product du 30/11 · Base : `bd38ae5` (référence définitive interne), via la branche de préparation `claude/sonique-v2-diffusion-prep`.

- **Commit applicatif : `4820692`** (branche `claude/sonique-v2-diffusion`).
- **Prévisualisation non publiée** : https://6b0cf4ac4619eb17c228d26b--ariafirstversion.netlify.app (déploiement `6b0cf4ac4619eb17c228d26b`). `/version.json` doit indiquer `4820692` et `"name": "Sonique"`.
- La production reste verrouillée sur le Sprint 02. Aucune fusion, aucune publication, aucune dépense.

**Périmètre.** Pour C-DIFF, la mission demande une validation préalable du Product Management et des QA. Aucune validation formelle de la liste de fichiers n’a été trouvée dans Drive. Les fichiers modifiés relèvent tous des interventions autorisées par la mission du Head of Product :
- les mentions ARIA visibles, dont l’écran de connexion ;
- l’écran de chargement ;
- le nom centralisé ;
- la phrase du tempo libre.

Le contrôle A1 de QA-V2-DIFF-01 permet aux QA de confirmer ce périmètre.

## Liste exhaustive des modifications (`bd38ae5` → `4820692`)

| # | Fichier | Modification | Visible | Origine |
| --- | --- | --- | --- | --- |
| 1 | `index.html` | Écran de chargement : le nom « Aria » est remplacé par le nom de marque (`%BRAND_NAME%`), dans l’écran et dans le message « L’app n’a pas démarré » | Oui | C-DIFF-1, N-1, N-2 |
| 2 | `index.html` | Écran de chargement aux couleurs Nuit & cuivre : fond marine #101D35 propre à l’écran, logotype en Fraunces 650 et casse titre, filet cuivre, texte secondaire #E4E9F1. Les jetons ne sont pas encore chargés à ce stade : les valeurs sont recopiées, avec un commentaire | Oui | Mission, M-1 |
| 3 | `index.html` | Couleur de thème du navigateur : crème #F5F0E6 (palette V0.4) remplacée par marine #101D35 | Oui (barre Safari) | Mission, M-2 |
| 4 | `vite.config.ts` | Petit greffon de construction qui remplace `%BRAND_NAME%` par `BRAND_NAME` (`src/v0/brand.ts`) dans `index.html` | Non | Nom centralisé |
| 5 | `scripts/write-version.mjs` | Champ `name` de `/version.json` tiré de `BRAND_NAME` (était « ARIA ») | Fichier public | C-DIFF-1, N-6 |
| 6 | `src/lib/presets.ts` | Les 24 textes « Aria » utilisent `BRAND_NAME` : écran de connexion « Bienvenue sur Sonique » (N-3), conditions d’utilisation (N-4), confirmation par e-mail du mode cloud (N-5), 21 textes hérités inaccessibles. « d’Aria » devient « de Sonique », « qu’Aria » devient « que Sonique » | Oui (N-3, N-4) | C-DIFF-1 |
| 7 | `src/ErrorBoundary.tsx` | Page d’erreur : consigne obsolète « ouvre le lien avec le slash final : /app/ » retirée ; journal de console « Aria crashed » remplacé par le nom de marque | Oui, en cas d’erreur | M-3, M-8 |
| 8 | `src/v0/labels.ts` (nouveau) | `comparisonTempoLabel` : condition de tempo d’un groupe comparable selon son origine | — | C-DIFF-2 |
| 9 | `src/v0/AriaApp.tsx` | Un import et une ligne : « Prises comparables · même séance, même passage, {condition} » | Oui (bilan) | C-DIFF-2 |
| 10 | `src/v0/labels.test.ts` (nouveau) | 2 tests unitaires | — | Tests |
| 11 | `scripts/e2e-sprint04.mjs` | 8 contrôles de parcours (voir plus bas) | — | Tests |
| 12 | `scripts/compare-candidate.sh` (nouveau) | Comparatif technique avec la référence (contrôles A1 et A4) | — | Outillage |

Phrases du bilan (C-DIFF-2), formulation à confirmer par le Product Design :
- tempo libre : « toutes en tempo libre » ;
- tempo de référence : « même tempo de référence (60 BPM, sans métronome) » ;
- métronome : « même tempo au métronome (60 BPM) » ;
- prises antérieures : « même tempo (64 BPM) ».

**Non modifié** : `takes.ts`, `takes.test.ts`, `model.ts`, `pedagogy.ts`, `store.ts`, l’enregistrement, le métronome, le stockage et les clés `aria.`, les couleurs et composants de l’application, les photographies, le nom de travail « Sonique » (`BRAND_NAME`, une seule ligne à modifier après l’arbitrage juridique).

**Hors périmètre, non corrigé** : bouton « Continuer avec Google » de l’écran de connexion, affiché comme un champ vide (décision D6, règle 4.8 de l’App Store) ; icône et favicon (M-6, Product Design).

## Résultats des tests automatisés (Chromium, micro simulé)

| Suite | `bd38ae5` | `4820692` |
| --- | --- | --- |
| Unitaires (Vitest) | 53/53 | **55/55** |
| Parcours Nuit & cuivre | 360/360 | **368/368** |
| Parcours DA A (`THEME=blanc`) | 338/338 | **346/346** |
| Nouveaux contrôles rejoués sur `bd38ae5` (preuve de détection) | 361/368 : les 7 contrôles C-DIFF et chargement échouent | — |

Les 8 contrôles ajoutés :
- C-DIFF-2, tempo de référence ;
- C-DIFF-2, tempo libre ;
- C-DIFF-1, chargement et démarrage échoué sans « Aria » ;
- écran de chargement Nuit & cuivre (source) ;
- écran de chargement affiché (« Sonique », marine, Fraunces 650) ;
- fonds de page inchangés après le chargement ;
- `/version.json` ;
- écran de connexion et conditions sans « Aria ».

Comparatif technique (`bash scripts/compare-candidate.sh 4820692 bd38ae5`) :
- 10 fichiers, tous prévus ; aucun fichier interdit ; aucune clé `aria.` touchée ;
- aucun « Aria » ni « ARIA » dans l’application construite ;
- seuls le JavaScript (+233 octets) et `index.html` changent ; photos, polices et CSS identiques.

Conservation des données (A12) : un profil, un morceau, deux prises et un bilan en brouillon ont été créés avec `bd38ae5`, puis relus par `4820692` à la même adresse. La carte de reprise, les 2 prises et les 5 clés `aria.` sont retrouvées à l’identique.

Aucun test sur appareil physique pour cette candidate.

## Captures avant / après (390 × 844)

`docs/screenshots/v2-diffusion/`, avec les comparaisons dans `comparaison/` :
- écran de chargement ;
- écran de connexion ;
- conditions d’utilisation ;
- bilan avec deux prises en tempo libre.

## Pour la validation ciblée

- **Claude QA** : critères QA-V2-DIFF-01, A1 à A13, puis B1 à B5 sur iPhone (environ 10 minutes avec la fondatrice). B2 : l’écran de chargement doit afficher « Sonique » sur fond marine.
- **ChatGPT QA** : vérification indépendante, mêmes preuves.
- **Product Design** : écran de chargement (logotype, filet cuivre, marine) et formulation de C-DIFF-2.

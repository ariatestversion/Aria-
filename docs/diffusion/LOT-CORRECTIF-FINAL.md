# Sonique V2 — Lot correctif final : polices, contrastes, consigne métronome (candidate 5ecb1b3)

3 décembre 2026 · Ingénierie (Claude Code) · GO du Head of Product, étape 2.5 (3/12), sur arbitrage CEO : Manrope locale, R-8-02, R-C44-1, information sur le mode silencieux.

- **Candidate distincte, dérivée de `c44e113`** : commit applicatif `5ecb1b3` (`5ecb1b3a078bf045d769b76792bda67d7ef8db31`), branche `claude/sonique-lot-correctif-final`.
- **`c44e113` reste la référence** jusqu’à la réception formelle ; le déploiement privé Cloudflare `810c5ca3` est inchangé.
- **Aucun déploiement** : la contre-recette se fait sur l’artefact sauvegardé (Drive), servi localement. Un dépôt protégé sur Cloudflare (alias de branche, sous Access) reste possible sur GO distinct.
- **Fraunces : point signalé avant intervention.** Fraunces est bien utilisée (logotype « Sonique » et titres des écrans de connexion, chargée sur l’écran de Bienvenue). Legal valide son hébergement local (SIL OFL 1.1), mais le mandat CEO ne nomme que Manrope. La candidate garde donc Fraunces sur Google Fonts. L’hébergement local est **préparé à part** (branche `claude/sonique-lot-correctif-final-fraunces`, commit `9e3c050`), testé, **non intégré** à la candidate.

## Périmètre exact des fichiers (diff `c44e113` → `5ecb1b3`)

| Fichier | Modification |
| --- | --- |
| `src/assets/fonts/manrope/manrope-latin-wght-normal.woff2`, `manrope-latin-ext-wght-normal.woff2` | Manrope variable (graisses 200 à 800), sous-ensembles latin et latin étendu, copiés sans modification depuis `@fontsource-variable/manrope` 5.3.0 |
| `src/assets/fonts/manrope/OFL.txt`, `public/fonts/manrope/OFL.txt` | Notice SIL Open Font License 1.1 complète (copyright « The Manrope Project Authors »), dans les sources et publiée avec l’application (`/fonts/manrope/OFL.txt`) |
| `src/design/fonts.css` (nouveau), `src/main.tsx` | Déclarations `@font-face` de Manrope (mêmes plages Unicode que Google Fonts), importées en premier |
| `index.html` | La requête Google Fonts ne demande plus que Fraunces ; Manrope n’y figure plus |
| `src/v0/aria-v0.css` | **R-8-02** : `--section-color: var(--imm-ink)` sur l’écran de séance |
| `src/styles.css` | **R-C44-1** : liens `.linkish` des écrans de connexion en `var(--id-accent-ink)` |
| `src/v0/ui.tsx` | Consigne du métronome (texte seul, `data-testid="metronome-silent-hint"`) |
| `src/lib/presets.ts` | Confidentialité : paragraphe sur les polices aligné sur les flux vérifiés |
| `scripts/e2e-sprint04.mjs` | 13 contrôles dédiés au lot (voir plus bas) |

**Non modifiés :** `metronome.ts`, `media.ts` (aucun changement audio), `auth.ts`, `AriaApp.tsx`, `takes.ts`, `model.ts`, `pedagogy.ts`, `store.ts`, l’enregistrement, le stockage et les clés `aria.`, les photos et le favicon. Aucune fonctionnalité ajoutée ou retirée.

## 1 · Polices

| Contrôle | Résultat |
| --- | --- |
| Provenance | Paquet npm `@fontsource-variable/manrope@5.3.0`, intégrité `sha512-6D5dgokH…LSsV6g==` vérifiée sur l’archive téléchargée ; licence déclarée `OFL-1.1` |
| Fichiers | `manrope-latin-wght-normal.woff2` `a30ddcd3…0972`, `manrope-latin-ext-wght-normal.woff2` `3911b66d…fcfb` : identiques dans le paquet, les sources et l’artefact |
| Notice | `OFL.txt` `d826ab65…1c30` : texte complet (préambule, définitions, conditions 1 à 5, résiliation, exclusion de garantie) |
| Requêtes, mesurées dans Chromium | Manrope chargée depuis l’application ; **aucune requête Google Fonts pour Manrope** ; Google Fonts limité à la feuille Fraunces et à son fichier ; aucune autre requête externe |
| Préconnexions | `fonts.googleapis.com` et `fonts.gstatic.com` conservées : elles servent encore Fraunces (retirées dans l’option Fraunces locale) |

**Information de confidentialité (second paragraphe)**, à soumettre à Legal :
- c44e113 : « Pour afficher les polices Manrope et Fraunces, ton navigateur se connecte à Google Fonts. Google reçoit notamment ton adresse IP lors de ces requêtes. Ton adresse e-mail, ton mot de passe et tes enregistrements ne sont pas transmis à Google Fonts par ces requêtes. »
- 5ecb1b3 : « La police Manrope est fournie par l’application elle-même. Pour afficher la police Fraunces du logotype, ton navigateur se connecte à Google Fonts. Google reçoit notamment ton adresse IP lors de ces requêtes. Ton adresse e-mail, ton mot de passe et tes enregistrements ne sont pas transmis à Google Fonts par ces requêtes. »
- Option Fraunces locale (9e3c050) : « Les polices Manrope et Fraunces sont fournies par l’application elle-même : leur affichage ne fait appel à aucun service tiers. »

Le premier paragraphe (données dans le navigateur, micro, absence de synchronisation) est inchangé.

## 2 · Accessibilité

| Réserve | Élément | Avant (c44e113) | Après (5ecb1b3) | Seuil WCAG 2.2 AA |
| --- | --- | --- | --- | --- |
| R-8-02 | Titre « Prises de la séance (n) », écran de séance, 18 px graisse 800 | `#1B1F2A` sur `#101D35` : **1,02:1** | `#FFFFFF` sur `#101D35` : **16,81:1** | 4,5:1 (texte normal) |
| R-C44-1 | Liens « Mot de passe oublié ? », « Retour », « Continuer sans compte » (écrans de connexion, fond blanc) | `#A8C9EB` sur `#FFFFFF` : **1,72:1** (1,71 dans le rapport QA, arrondi) | `#101D35` sur `#FFFFFF` : **16,81:1** | 4,5:1 |

**Direction artistique inchangée.** Aucune couleur nouvelle : les deux corrections utilisent des jetons existants de la palette.
- **R-8-02 :** l’encre de séance, déjà utilisée par les autres titres de cet écran.
- **R-C44-1 :** l’encre d’accent (marine), déjà appariée au bleu ciel.

**Cause de R-8-02.** `--section-color` vaut `var(--ink)` à la racine du thème : la valeur est figée à ce niveau, avec l’encre sombre. Le bloc de séance redéfinit `--ink`, mais pas `--section-color`.

**Dans les autres palettes**, `--id-accent-ink` reste lisible sur blanc. Le parcours DA A le contrôle : 380/380.

## 3 · Métronome

Une ligne sous les commandes du métronome : « Sur iPhone, le mode silencieux peut couper le métronome : désactive-le si tu n’entends rien. »
- **Formulation prudente :** la cause est très probable (son Web Audio coupé par le mode silencieux iOS) mais n’a pas été démontrée sur appareil.
- **Fonctionnement audio inchangé :** ni `metronome.ts` ni `media.ts` ne sont modifiés.

## 4 · Résultats (Chromium, micro simulé ; aucun test sur appareil physique)

| Suite | c44e113 | 5ecb1b3 | Option Fraunces 9e3c050 |
| --- | --- | --- | --- |
| Unitaires | 55/55 | **55/55** | 55/55 |
| Parcours Nuit & cuivre (palette par défaut) | 390/390 | **402/402**, sur l’artefact sauvegardé | 405/405 |
| Parcours DA A (`THEME=blanc`) | 368/368 | **380/380**, sur l’artefact sauvegardé | — |
| Nouvelle recette rejouée sur c44e113 | **389/402** : exactement les 13 contrôles du lot échouent | — | — |

**Les 13 contrôles dédiés au lot :**
- consigne du métronome ;
- R-8-02 : couleur du titre, puis contraste de tout l’écran de séance avec prises ;
- R-C44-1 : contraste de l’écran de connexion et de l’aide du mot de passe oublié, aux deux tailles (390 × 844 et 320 × 568) ;
- confidentialité : texte exact, aux deux tailles ;
- Manrope locale ;
- aucune requête Google pour Manrope ;
- Google limité à Fraunces ;
- aucune autre requête externe ;
- notice OFL publiée.

L’option Fraunces ajoute trois contrôles : Fraunces locale, notice OFL de Fraunces, aucune préconnexion. Elle remplace aussi « Google limité à Fraunces » par « aucune requête Google Fonts ».

**Comparatif** (`ALLOWED_RE=… bash scripts/compare-candidate.sh 5ecb1b3 c44e113`) :
- tous les fichiers modifiés sont prévus ; aucun fichier interdit ; aucune clé `aria.` touchée ;
- aucun « Aria » dans l’application construite ;
- l’application construite gagne deux fichiers WOFF2 et `fonts/manrope/OFL.txt` ;
- le JavaScript passe de 580 964 à 581 216 octets ; le CSS est modifié.

**Logotype :** rendu identique entre Fraunces servie par Google (candidate) et Fraunces locale (option), comparaison pixel à pixel de la Bienvenue (0 pixel différent au-delà du seuil).

Captures avant/après : `docs/screenshots/lot-final/`.

## Sauvegarde et contre-recette

Dossier Drive « SONIQUE — Sauvegarde 5ecb1b3, lot correctif final (Ingénierie, 3-12-2026) » :
- code, artefact (archive et ZIP prêt pour Cloudflare) et diff `c44e113` → `5ecb1b3` ;
- option Fraunces : diff et artefact ;
- manifeste SHA-256, journaux de recette, captures.

Pour la contre-recette QA :
1. Vérifier l’empreinte de l’artefact et le servir localement.
2. Contrôler les points 1 à 3 ci-dessus, puis la non-régression des fonctions touchées : connexion, séance avec prise, métronome, confidentialité.
3. Comparer les requêtes réseau avec c44e113.

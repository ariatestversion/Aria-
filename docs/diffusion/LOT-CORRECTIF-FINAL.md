# Sonique V2 — Lot correctif final : livraison consolidée définitive (candidate 9e3c050)

3 décembre 2026 · Ingénierie (Claude Code)

- **Étape 2.5, GO initial** du Head of Product sur arbitrage CEO : Manrope locale, R-8-02, R-C44-1, information sur le mode silencieux.
- **Livraison consolidée définitive :** le CEO a ensuite autorisé l’hébergement local complémentaire de Fraunces et la consolidation de la candidate `9e3c050`.

## Candidate

- **Candidate corrective consolidée : commit applicatif `9e3c050`** (`9e3c050e5ef115eb9430a397c5d1967693b87f32`), branche `claude/sonique-lot-correctif-final-fraunces`.
  - Elle contient l’intégralité du lot : `5ecb1b3` (Manrope, contrastes, métronome) puis `9e3c050` (Fraunces locale, confidentialité).
  - Les commits suivants ne touchent que la recette et la documentation, jamais l’application.
- **L’artefact livré annonce** `9e3c050` et cette branche dans `/version.json`.
- **La candidate intermédiaire `5ecb1b3`** (branche `claude/sonique-lot-correctif-final`, Fraunces encore sur Google Fonts) est remplacée par cette livraison. Elle est conservée pour l’historique.
- **`c44e113` reste la référence** jusqu’à la réception formelle. Le déploiement privé Cloudflare `810c5ca3` est inchangé.
- **Aucun déploiement** : la contre-recette se fait sur l’artefact sauvegardé (Drive), servi localement.
- **Aucune modification esthétique ou fonctionnelle** en dehors du lot autorisé.

## Périmètre exact des fichiers (diff `c44e113` → `9e3c050`)

| Fichier | Modification |
| --- | --- |
| `src/assets/fonts/manrope/manrope-latin-wght-normal.woff2`, `manrope-latin-ext-wght-normal.woff2` | Manrope variable (graisses 200 à 800), latin et latin étendu, copiés sans modification depuis `@fontsource-variable/manrope` 5.3.0 |
| `src/assets/fonts/fraunces/fraunces-latin-opsz-normal.woff2`, `fraunces-latin-ext-opsz-normal.woff2` | Fraunces variable (taille optique et graisse), latin et latin étendu, copiés sans modification depuis `@fontsource-variable/fraunces` 5.3.0 |
| `src/assets/fonts/manrope/OFL.txt`, `public/fonts/manrope/OFL.txt` | Notice SIL OFL 1.1 complète de Manrope, dans les sources et publiée (`/fonts/manrope/OFL.txt`) |
| `src/assets/fonts/fraunces/OFL.txt`, `public/fonts/fraunces/OFL.txt` | Notice SIL OFL 1.1 complète de Fraunces, dans les sources et publiée (`/fonts/fraunces/OFL.txt`) |
| `src/design/fonts.css` (nouveau), `src/main.tsx` | Déclarations `@font-face` des deux polices (mêmes plages Unicode que Google Fonts), importées en premier |
| `index.html` | Lien Google Fonts et préconnexions retirés ; aucune ressource externe |
| `src/v0/aria-v0.css` | **R-8-02** : `--section-color: var(--imm-ink)` sur l’écran de séance |
| `src/styles.css` | **R-C44-1** : liens `.linkish` des écrans de connexion en `var(--id-accent-ink)` |
| `src/v0/ui.tsx` | Consigne du métronome (texte seul, `data-testid="metronome-silent-hint"`) |
| `src/lib/presets.ts` | Confidentialité : paragraphe sur les polices aligné sur les flux constatés |
| `scripts/e2e-sprint04.mjs` | 15 contrôles dédiés au lot (voir plus bas) |

**Non modifiés :**
- audio, comptes et données : `metronome.ts`, `media.ts`, `auth.ts`, `AriaApp.tsx`, `takes.ts`, `model.ts`, `pedagogy.ts`, `store.ts` ;
- l’enregistrement, le stockage et les clés `aria.` ;
- les photos et le favicon (empreintes identiques à `c44e113`).

## 1 · Polices et notices

| Contrôle | Résultat |
| --- | --- |
| Provenance | Paquets npm `@fontsource-variable/manrope@5.3.0` et `@fontsource-variable/fraunces@5.3.0` ; intégrité de chaque archive recalculée, identique à celle du registre npm ; licence déclarée `OFL-1.1` |
| Fichiers WOFF2 | Empreintes identiques dans le paquet, les sources et l’artefact, pour les 4 fichiers |
| Notices | Manrope `OFL.txt` `d826ab65…1c30` (© 2019 The Manrope Project Authors), Fraunces `OFL.txt` `cd3384ca…579e` (© 2020 The Fraunces Project Authors) |
| Concordance des notices | Chaque notice est identique au fichier `LICENSE` de son paquet ; elle est présente dans les sources (`src/assets/fonts/…`, `public/fonts/…`) et dans l’artefact (`fonts/…/OFL.txt`) |
| Contenu des notices | Texte complet : préambule, définitions, conditions, résiliation, exclusion de garantie |
| Requêtes réseau | Journal intégral de la recette complète, rejouée sur l’artefact consolidé : **304 requêtes, toutes vers l’application elle-même** (298) ou des objets locaux `blob:` (6, prises audio). **0 requête Google Fonts, 0 requête externe.** Polices chargées : uniquement les deux fichiers WOFF2 de l’application |
| Code livré | Aucune mention `fonts.googleapis.com` ni `fonts.gstatic.com` dans `index.html`, `src/` et l’artefact. Aucune préconnexion |

Les adresses absolues encore présentes dans l’artefact sont des textes, pas des requêtes :
- espaces de noms SVG `w3.org` ;
- liens des notices OFL ;
- messages d’erreur de React ;
- adresses par défaut de la bibliothèque Supabase, inactive : l’application est construite sans service d’authentification et les comptes sont locaux.

### Information de confidentialité

Le second paragraphe, à soumettre à Legal :
- **c44e113 :** « Pour afficher les polices Manrope et Fraunces, ton navigateur se connecte à Google Fonts. Google reçoit notamment ton adresse IP lors de ces requêtes. Ton adresse e-mail, ton mot de passe et tes enregistrements ne sont pas transmis à Google Fonts par ces requêtes. »
- **9e3c050 :** « Les polices Manrope et Fraunces sont fournies par l’application elle-même : leur affichage ne fait appel à aucun service tiers. »

Le premier paragraphe est inchangé. Il couvre les données dans le navigateur, le compte local sans service d’authentification, le micro et l’absence de synchronisation. Il reste conforme aux flux constatés.

**Point laissé à l’appréciation de Legal, sans modification :** l’hébergeur qui sert l’application reçoit, comme pour tout site, l’adresse IP du visiteur. C’est Cloudflare pour la bêta privée, sous Access. Le texte ne le mentionne ni en `c44e113` ni en `9e3c050`.

## 2 · Accessibilité

| Réserve | Élément | Avant (c44e113) | Après (9e3c050) | Seuil WCAG 2.2 AA |
| --- | --- | --- | --- | --- |
| R-8-02 | Titre « Prises de la séance (n) », écran de séance, 18 px graisse 800 | `#1B1F2A` sur `#101D35` : **1,02:1** | `#FFFFFF` sur `#101D35` : **16,81:1** | 4,5:1 (texte normal) |
| R-C44-1 | Liens « Mot de passe oublié ? », « Retour », « Continuer sans compte » (écrans de connexion, fond blanc) | `#A8C9EB` sur `#FFFFFF` : **1,72:1** (1,71 dans le rapport QA, arrondi) | `#101D35` sur `#FFFFFF` : **16,81:1** | 4,5:1 |

**Direction artistique inchangée.** Les deux corrections utilisent des jetons existants de la palette :
- R-8-02 : l’encre de séance, déjà utilisée par les autres titres de cet écran ;
- R-C44-1 : l’encre d’accent (marine), déjà appariée au bleu ciel.

**Cause de R-8-02.** `--section-color` vaut `var(--ink)` à la racine du thème : la valeur est figée à ce niveau, avec l’encre sombre. Le bloc de séance redéfinit `--ink`, mais pas `--section-color`.

**Fraunces locale ne change pas le rendu.** Le logotype de la Bienvenue est identique entre Fraunces servie par Google et Fraunces locale (comparaison pixel à pixel : 0 pixel différent).

## 3 · Métronome

Une ligne s’affiche sous les commandes du métronome : « Sur iPhone, le mode silencieux peut couper le métronome : désactive-le si tu n’entends rien. »
- La formulation reste prudente : la cause est très probable (son Web Audio coupé par le mode silencieux iOS) mais n’a pas été démontrée sur appareil.
- Le fonctionnement audio est inchangé.

## 4 · Résultats (Chromium, micro simulé ; aucun test sur appareil physique)

Les 405 contrôles déjà exécutés sur l’option `9e3c050` sont réutilisés. L’artefact consolidé a été reconstruit sur sa branche pour que `/version.json` porte le bon nom de branche. Il est **identique fichier par fichier** à l’artefact qui a passé ces 405 contrôles, hors `version.json`. Seules les preuves manquantes ont été ajoutées.

| Suite | Résultat |
| --- | --- |
| Unitaires | 55/55 (inchangé) |
| Parcours Nuit & cuivre (palette par défaut) | **405/405**, réutilisé. Rejoué une fois sur l’artefact consolidé pour le journal réseau : 405/405 |
| Parcours DA A (`THEME=blanc`), preuve manquante | **383/383** sur l’artefact consolidé |
| Nouvelle recette du lot rejouée sur c44e113 (candidate 5ecb1b3) | 389/402 : seuls les 13 contrôles du lot échouent |
| Journal réseau intégral, preuve manquante | 0 requête Google Fonts, 0 requête externe (304 requêtes) |
| Notices et provenance, preuve manquante | Conformes (voir § 1) |
| Comparatif `c44e113` → `9e3c050`, preuve manquante | Conforme |

**Les 15 contrôles dédiés au lot :**
- la consigne du métronome ;
- R-8-02 : couleur du titre, puis contraste de tout l’écran de séance avec prises ;
- R-C44-1 : contraste de l’écran de connexion et de l’aide du mot de passe oublié, aux deux tailles (390 × 844 et 320 × 568) ;
- la confidentialité : texte exact, aux deux tailles ;
- Manrope locale ;
- Fraunces locale ;
- aucune requête Google Fonts ;
- aucune autre requête externe ;
- les notices OFL de Manrope et de Fraunces publiées ;
- aucune préconnexion externe.

**Comparatif** (`ALLOWED_RE=… bash scripts/compare-candidate.sh 9e3c050 c44e113`) :
- tous les fichiers modifiés sont prévus ; aucun fichier interdit ; aucune clé `aria.` touchée ;
- aucun « Aria » dans l’application construite ;
- l’application construite gagne quatre fichiers WOFF2 et les deux notices ;
- le JavaScript passe de 580 964 à 581 017 octets ;
- les photos et le favicon sont identiques.

**Captures** (`docs/screenshots/lot-final/`) :
- avant/après pour les connexions, le mot de passe oublié, la séance avec prises et le métronome ;
- `04-confidentialite-consolidee.webp` et `07-bienvenue-consolidee.webp` pour la candidate consolidée.

## Sauvegarde et contre-recette

Le dossier Drive « SONIQUE — Sauvegarde 5ecb1b3, lot correctif final (Ingénierie, 3-12-2026) » est mis à jour avec la livraison consolidée :
- code `9e3c050` ;
- artefact (archive et ZIP prêt pour Cloudflare) ;
- diff `c44e113` → `9e3c050` ;
- manifeste SHA-256 actualisé ;
- preuves complémentaires.

Les fichiers `5ecb1b3` sont conservés.

| Fichier | SHA-256 |
| --- | --- |
| `sonique-9e3c050-cloudflare.zip` (18 fichiers) | `b6813a2d6f002e2e5342d717c5d1db6ad3a779285e6a41d7e3b308f0b3647052` |
| `sonique-9e3c050-artefact.tar.gz` | `b01e5f012879789590a8be5f70ed83f73f7e21e53a0442dd2d7e75618877d17b` |

**Contre-recette ciblée unique des deux QA :**
1. Vérifier l’empreinte du ZIP, le décompresser et le servir localement. Par exemple : `npx vite preview --outDir <dossier> --port 43140`.
2. Contrôler `/version.json` : `9e3c050`, branche `claude/sonique-lot-correctif-final-fraunces`.
3. Contrôler les points 1 à 3 ci-dessus.
4. Vérifier la non-régression des fonctions touchées : connexion, séance avec prise, métronome, confidentialité.
5. Enregistrer les requêtes réseau, à comparer avec `c44e113` : aucune requête vers Google.
6. Optionnel : rejouer la recette avec `node scripts/e2e-sprint04.mjs http://localhost:43140/` depuis la branche.

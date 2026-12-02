# Sonique V2 — Lot correctif Application : écrans de connexion (candidate c44e113)

2 décembre 2026 · Ingénierie (Claude Code) · GO conditionné du Head of Product (2/12) · Formulations : arbitrage juridique ciblé « Écrans de connexion de Sonique V2 » (document LEGAL, 2/12).

- **Candidate unique dérivée de `4820692`** : commit applicatif `c44e113` (`c44e11397aece44e1b04df11f8e91095a83ca71a`), branche `claude/sonique-v2-connexion`.
- Aucune prévisualisation Netlify déployée : le compte est restreint pour impayé (B01) et un déploiement consommerait des crédits de l’offre payante. La contre-recette QA se fait sur l’artefact sauvegardé, servi localement.
- `4820692` reste la référence jusqu’à la réception.

## Périmètre exact des fichiers (diff `4820692` → `c44e113`)

| Fichier | Modification |
| --- | --- |
| `src/components/AuthGate.tsx` | (1) D6 : le bouton « Continuer avec Google » et le séparateur « ou » ne s’affichent que si un service d’authentification est configuré (`isSupabaseConfigured`). Configuration actuelle : jamais. (2) « Mot de passe oublié » en mode local : l’aide validée remplace le formulaire de réinitialisation inopérant ; « Retour » et « Continuer sans compte » sont conservés ; le formulaire e-mail est inchangé en mode cloud. (3) Fenêtres légales : texte affiché en paragraphes (séparateur : ligne vide) |
| `src/lib/presets.ts` | Conditions d’utilisation et confidentialité remplacées par les textes validés par Legal (confidentialité en deux paragraphes) ; nouveau texte `localResetHelp` (aide du mot de passe oublié). Seuls les textes français sont affichés ; l’objet anglais, inutilisé, reçoit la clé correspondante pour le typage |
| `scripts/e2e-sprint04.mjs` | 22 contrôles dédiés (11 par taille d’écran, 390 × 844 et 320 × 568) |
| `scripts/compare-candidate.sh` | Liste de fichiers autorisés paramétrable par lot (`ALLOWED_RE`) |

Diff complet : `diff-4820692-c44e113.patch` (sauvegarde Drive) ou `git diff 4820692 c44e113`.

**Non modifiés :**
- `src/v0/auth.ts` (logique de connexion locale et cloud), `AriaApp.tsx`, `takes.ts`, `model.ts`, `pedagogy.ts` ;
- l’enregistrement, le stockage et les clés `aria.` ;
- les styles (CSS identique) et les photos.

Accès sans compte, compte local (inscription, connexion, déconnexion) et fonctionnalités musicales inchangés.

## Résultats des tests (Chromium, micro simulé)

| Suite | `4820692` | `c44e113` |
| --- | --- | --- |
| Unitaires | 55/55 | **55/55** |
| Parcours Nuit & cuivre | 368/368 | **390/390** |
| Parcours DA A | 346/346 | **368/368** |
| Nouveaux contrôles rejoués sur `4820692` | les 10 contrôles qui portent sur le changement échouent | — |
| Parcours rejoués sur l’artefact restauré depuis la sauvegarde (serveur local, hors Netlify) | — | **390/390** |

Les 22 contrôles dédiés, à chacune des deux tailles :
- bouton Google et séparateur absents ;
- e-mail, mot de passe et « Continuer sans compte » présents ;
- textes exacts des conditions et de la confidentialité (deux paragraphes) ;
- fenêtres refermables ;
- aide du mot de passe oublié affichée une seule fois, sans formulaire ni lien annoncé, et « Retour » fonctionnel ;
- accès sans compte conservé ;
- anciens textes absents ;
- aucune erreur JavaScript.

Comparatif (`ALLOWED_RE=… bash scripts/compare-candidate.sh c44e113 4820692`) :
- 4 fichiers, tous prévus ; aucun fichier interdit ; aucune clé `aria.` touchée ;
- aucun « Aria » dans l’application construite ;
- seuls le JavaScript (+1 416 octets), `index.html` et `version.json` changent ; CSS, photos et polices identiques.

Captures avant/après : `docs/screenshots/v2-connexion/` (connexion, conditions, confidentialité, mot de passe oublié).

## Sauvegarde indépendante

Dossier Drive « SONIQUE — Sauvegarde c44e113 (Ingénierie, 2-12-2026) » :
- `sonique-c44e113-code.tar.gz` ;
- `sonique-c44e113-artefact.tar.gz` ;
- `diff-4820692-c44e113.patch` ;
- `MANIFESTE-SHA256.txt` ;
- `RESTAURATION.md`.

Restauration : même procédure que pour `4820692` (sauvegarde du 2/12). Extraction de l’artefact, contrôle des empreintes, puis service par n’importe quel hébergeur statique en HTTPS. Vérifiée : 12 fichiers sur 12 conformes et parcours 390/390 sur l’artefact restauré.

## Pour la contre-recette QA ciblée

1. Récupérer `sonique-c44e113-artefact.tar.gz`, vérifier son empreinte et le servir localement (`python3 -m http.server`).
2. Vérifier les quatre corrections (captures de référence ci-dessus), l’accès sans compte, l’inscription et la connexion locale, puis une séance avec une prise.

Le contrôle sur iPhone réel suppose une adresse HTTPS : il est à faire après l’arbitrage de l’hébergement (B01).

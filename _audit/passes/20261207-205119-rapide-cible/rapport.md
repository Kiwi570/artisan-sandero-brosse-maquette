# Rapport d’audit

Projet : `artisan-sandero-maquette` · 07/12/2026 21:02:37 · 11 min · 5 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /couverture,/facades,/zinguerie,/contact,/404

## Résumé

- Statut : **8 échec(s)**
- Passe : `20261207-205119-rapide-cible` · version ?v=1
- Échecs : **8**
- À regarder : **17**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (30), films d’ouverture (8), films de transition (8), bords de l’écran (4), intro accélérable et passable (7), menu (1), clavier (5), liens et boutons (5), liens profonds (8), liens vers la page en cours (4), changements de hauteur (3), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (16), vitesse (4), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261207-204620-rapide | rapide | toutes | toutes | 9 | 9 | 1 | échecs |
| **20261207-205119-rapide-cible** (celle-ci) | rapide | /couverture,/facades,/zinguerie,/contact,/404 | toutes | 8 | 17 | 1 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/404` — div.introuvable-texte.conteneur > div.introuvable-boite > p:nth-of-type(2) > a.bouton:nth-of-type(1) « Revenir à l'accueil » _(844×390 normal)_

### accessibilité (axe) : definition-list (1)

- **accessibilité (axe) : definition-list** — `/contact` — .recap-liste — <dl> elements must only directly contain properly-ordered <dt> and <dd> groups, <script>, <template> or <div> elements _(390×844 normal, 1366×768 normal)_

### photo faible affichée en grand (3)

- **photo faible affichée en grand** — `/couverture` — div.conteneur.bloc-photo-grille > figure.media.bloc-grand > picture > img « Un couvreur scelle les faîtières au sommet d'une t » — couverture-faitage (3/5, faible, 38 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/couverture` — div.conteneur.bloc-photo-grille > figure.media.bloc-grand > picture > img « Un couvreur scelle les faîtières au sommet d'une t » — couverture-faitage (3/5, faible, 35 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/facades` — div.ravalement-texte:nth-of-type(2) > figure.media.rv-photo > picture > img « Échafaudage avec garde-corps monté contre une faça » — facades-echafaudage (3/5, faible, 27 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### stabilité pendant le défilement (CLS) (1)

- **stabilité pendant le défilement (CLS)** — `/zinguerie` — footer#pied.pied.fond-ardoise ; p.bande-appel-actions.vu — 0.425 (0,05 au plus) _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

### section sans effet au défilement (2)

- **section sans effet au défilement** — `/contact` — section#debut.devis.conteneur — ses effets (echelle) ne bougent pas, ou sont cachés à cette taille _(1366×768 normal, 390×844 normal)_
- **section sans effet au défilement** — `/facades` — section#appel.carte-appel.conteneur — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### ouverture : objet d’ouverture hors du premier écran (1)

- **ouverture : objet d’ouverture hors du premier écran** — `/contact` — 110 × 0 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### section sans visuel (8)

- **section sans visuel** — `/couverture` — section#durees « Combien de temps dure un toit ? Quatre couvertures » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/couverture` — section#questions « Questions sur votre toit Quand démousser sa toitur » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/couverture` — section#appel « Un toit à refaire ou à réparer ? Demander un devis » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/facades` — section#finitions « Quatre finitions au choix. Sur béton, brique ou pi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/facades` — section#questions « Questions sur votre façade Le ravalement est-il ob » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/zinguerie` — section#signes « Quatre signes qu'il faut changer la zinguerie. Des » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/zinguerie` — section#questions « Questions sur la zinguerie et la charpente Comment » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/zinguerie` — section#appel « Une gouttière qui déborde, une poutre qui inquiète » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### photo moyenne affichée en très grand (3)

- **photo moyenne affichée en très grand** — `/couverture` — section#pose > figure.media.bloc-grand > picture > img « Rénovation de toiture : écran sous toiture et lite » — couverture-renovation (3/5, 63 % de l'écran) : une image notée 4 ou 5 à cette taille _(390×844 normal)_
- **photo moyenne affichée en très grand** — `/couverture` — section#pose > figure.media.bloc-grand > picture > img « Rénovation de toiture : écran sous toiture et lite » — couverture-renovation (3/5, 51 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/zinguerie` — div.gouttieres-grille:nth-of-type(2) > figure.media.gouttieres-photo > picture > img « Soudure d'une gouttière en zinc au fer à souder » — zinguerie-soudure (3/5, 63 % de l'écran) : une image notée 4 ou 5 à cette taille _(390×844 normal)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/contact` — à 76 ms (différence 21 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/couverture` — à 73 ms (différence 21 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/couverture` — à 61 ms (différence 21 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/contact` — div.recap-dessin — echelle : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 36 min de travail pour 35 min de budget, 8 min d’attente de l’utilisateur.
- Journal : « construction : le moment de l'accueil » 20 min pour 15 prévues.
- Audit rapide : étapes lourdes sur /contact, /couverture, /facades, /zinguerie.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /contact (1366×768) : 2306 ms depuis le premier octet
- Ouverture /couverture (1366×768) : 2454 ms depuis le premier octet
- Ouverture /facades (1366×768) : 2277 ms depuis le premier octet
- film de l'ouverture /facades 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /zinguerie (1366×768) : 2514 ms depuis le premier octet
- Ouverture /contact (390×844) : 2354 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /couverture (390×844) : 2450 ms depuis le premier octet
- Ouverture /facades (390×844) : 2270 ms depuis le premier octet
- Ouverture /zinguerie (390×844) : 2479 ms depuis le premier octet
- film de l'ouverture /zinguerie 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /couverture 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 332 images d’intro, 7 de voile et 90 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /couverture : aucune section épinglée ou plein écran.
- Tient dans l'écran /facades : aucune section épinglée ou plein écran.
- Tient dans l'écran /zinguerie : aucune section épinglée ou plein écran.
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 125, tâche la plus longue 0 ms
- Fluidité /couverture 1366×768 (molette) : 0 % d'images lentes sur 229, tâche la plus longue 0 ms
- Fluidité /facades 1366×768 (molette) : 0 % d'images lentes sur 285, tâche la plus longue 0 ms
- Fluidité /zinguerie 1366×768 (molette) : 0 % d'images lentes sur 237, tâche la plus longue 52 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /couverture 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- Fluidité /facades 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /zinguerie 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- mouvement /contact 1366×768 : 1 section(s) sur 2 bougent au défilement
- mouvement /couverture 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /facades 1366×768 : 6 section(s) sur 7 bougent au défilement
- mouvement /zinguerie 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /contact 390×844 : 1 section(s) sur 2 bougent au défilement
- mouvement /couverture 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /facades 390×844 : 6 section(s) sur 7 bougent au défilement
- mouvement /zinguerie 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse /contact : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /couverture : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /facades : 0.39 s de calcul au chargement (téléphone ralenti).
- Vitesse /zinguerie : 0.40 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/404,/contact,/couverture,/facades,/zinguerie --seulement=fichiers,mesures,fluidite,mouvement
```

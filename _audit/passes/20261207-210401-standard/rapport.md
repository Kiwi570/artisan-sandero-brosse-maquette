# Rapport d’audit

Projet : `artisan-sandero-maquette` · 07/12/2026 21:19:51 · 16 min · 6 page(s) · audit standard

## Résumé

- Statut : **8 échec(s)**
- Passe : `20261207-210401-standard` · version ?v=1
- Échecs : **8**
- À regarder : **12**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (11), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (17), souris immobile (1), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261207-204620-rapide | rapide | toutes | toutes | 9 | 9 | 1 | échecs |
| 20261207-205119-rapide-cible | rapide | /couverture,/facades,/zinguerie,/contact,/404 | toutes | 8 | 17 | 1 | échecs |
| **20261207-210401-standard** (celle-ci) | standard | toutes | toutes | 8 | 12 | 1 | échecs |

## Échecs

### textes qui se chevauchent (3)

- **textes qui se chevauchent** — `/` — div.metiers-grille:nth-of-type(2) > div.metiers-photos > figure.media.metiers-photo:nth-of-type(3) > figcaption.mention-ia « Illustration générée » — avec div.metiers-grille:nth-of-type(2) > div.metiers-photos > figure.media.metiers-photo:nth-of-type(4) > figcaption.mention-ia « Illustration générée » _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.metiers-grille:nth-of-type(2) > div.metiers-photos > figure.media.metiers-photo:nth-of-type(3) > figcaption.mention-ia « Illustration générée » — avec div.metiers-grille:nth-of-type(2) > div.metiers-photos > figure.media.metiers-photo:nth-of-type(5) > figcaption.mention-ia « Illustration générée » _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.metiers-grille:nth-of-type(2) > div.metiers-photos > figure.media.metiers-photo:nth-of-type(4) > figcaption.mention-ia « Illustration générée » — avec div.metiers-grille:nth-of-type(2) > div.metiers-photos > figure.media.metiers-photo:nth-of-type(5) > figcaption.mention-ia « Illustration générée » _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### image non chargée (5)

- **image non chargée** — `/` — div.metiers-photos > figure.media.metiers-photo:nth-of-type(1) > picture > img — http://127.0.0.1:40731/assets/images/metier-couverture-480.webp _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **image non chargée** — `/` — div.metiers-photos > figure.media.metiers-photo:nth-of-type(2) > picture > img — http://127.0.0.1:40731/assets/images/metier-zinguerie-480.webp _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **image non chargée** — `/` — div.metiers-photos > figure.media.metiers-photo:nth-of-type(3) > picture > img — http://127.0.0.1:40731/assets/images/grok/metier-peinture-480.webp _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **image non chargée** — `/` — div.metiers-photos > figure.media.metiers-photo:nth-of-type(4) > picture > img — http://127.0.0.1:40731/assets/images/grok/facades-rouleau-480.webp _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **image non chargée** — `/` — div.metiers-photos > figure.media.metiers-photo:nth-of-type(5) > picture > img — http://127.0.0.1:40731/assets/images/grok/metier-charpente-480.webp _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (8)

- **section sans visuel** — `/` — section#methode « Comment ça se passe Six étapes, du premier appel a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/` — section#avis « Ils nous ont confié leur toit « Il est avec son fi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#nettoyage « Nettoyage et démoussage Un coup de brosse, jamais  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/couverture` — section#questions « Questions sur votre toit Quand démousser sa toitur » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/couverture` — section#appel « Un toit à refaire ou à réparer ? Demander un devis » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/facades` — section#questions « Questions sur votre façade Le ravalement est-il ob » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/zinguerie` — section#questions « Questions sur la zinguerie et la charpente Comment » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/zinguerie` — section#appel « Une gouttière qui déborde, une poutre qui inquiète » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### photo moyenne affichée en très grand (2)

- **photo moyenne affichée en très grand** — `/couverture` — div.conteneur.bloc-photo-grille > figure.media.bloc-grand > picture > img « Rénovation de toiture : écran sous toiture et lite » — couverture-renovation (3/5, 63 % de l'écran) : une image notée 4 ou 5 à cette taille _(390×844 normal)_
- **photo moyenne affichée en très grand** — `/zinguerie` — div.gouttieres-grille:nth-of-type(2) > figure.media.gouttieres-photo > picture > img « Soudure d'une gouttière en zinc au fer à souder » — zinguerie-soudure (3/5, 63 % de l'écran) : une image notée 4 ou 5 à cette taille _(390×844 normal)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (5.6 %), voir comparaisons/rechargement-*.png _(1366×768)_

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
- Journal v1 : 5 étape(s) notée(s), 54 min de travail pour 35 min de budget, 8 min d’attente de l’utilisateur.
- Journal : « construction : le moment de l'accueil » 20 min pour 15 prévues.
- Audit standard : étapes lourdes sur /, /contact, /couverture, /facades, /zinguerie.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2319 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2337 ms depuis le premier octet
- Ouverture /couverture (1366×768) : 2461 ms depuis le premier octet
- Ouverture /facades (1366×768) : 2311 ms depuis le premier octet
- Ouverture /zinguerie (1366×768) : 2492 ms depuis le premier octet
- Ouverture / (390×844) : 2258 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2354 ms depuis le premier octet
- Ouverture /couverture (390×844) : 2492 ms depuis le premier octet
- Ouverture /facades (390×844) : 2283 ms depuis le premier octet
- Ouverture /zinguerie (390×844) : 2500 ms depuis le premier octet
- Bords de l’écran : 423 images d’intro, 11 de voile et 128 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /couverture : aucune section épinglée ou plein écran.
- Tient dans l'écran /facades : aucune section épinglée ou plein écran.
- Tient dans l'écran /zinguerie : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 379, tâche la plus longue 71 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 127, tâche la plus longue 0 ms
- Fluidité /couverture 1366×768 (molette) : 0 % d'images lentes sur 240, tâche la plus longue 0 ms
- Fluidité /facades 1366×768 (molette) : 0 % d'images lentes sur 306, tâche la plus longue 0 ms
- Fluidité /zinguerie 1366×768 (molette) : 0 % d'images lentes sur 287, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1422, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /couverture 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /facades 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /zinguerie 390×844 (doigt) : 0 % d'images lentes sur 1351, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /couverture 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /facades 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /zinguerie 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /couverture 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /facades 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /zinguerie 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse / : 0.71 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /couverture : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /facades : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /zinguerie : 0.45 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/ --seulement=fichiers,mesures
```

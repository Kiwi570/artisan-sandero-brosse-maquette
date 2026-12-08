# Rapport d’audit

Projet : `artisan-sandero-maquette` · 07/12/2026 21:46:39 · 19 min · 6 page(s) · audit complet

## Résumé

- Statut : **11 échec(s)**
- Passe : `20261207-212722-complet` · version ?v=2
- Échecs : **11**
- À regarder : **12**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (234), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (11), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (17), souris immobile (1), vitesse (5), captures (1)

## Échecs

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/` — section#debut > div.ouv-texte:nth-of-type(1) > div.ouv-actions > a.bouton:nth-of-type(1) « Demander un devis gratuit » _(1000×560 normal, 1000×560 sansWebgl)_
- **premier écran : bouton principal hors de l’écran** — `/zinguerie` — section#debut > div.ouv-zinguerie-texte > div.ouv-actions:nth-of-type(1) > a.bouton « Demander un devis zinguerie » _(1000×560 normal, 1000×560 sansWebgl)_

### premier écran : information clé hors de l’écran (3)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.ouv-texte:nth-of-type(1) > p.ouv-info:nth-of-type(3) > span:nth-of-type(2) « Joignable demain dès 8 h » _(1000×560 normal, 1000×560 sansWebgl)_
- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.ouv-texte:nth-of-type(1) > p.ouv-info:nth-of-type(3) > span:nth-of-type(2) « Du lundi au samedi, de 8 h à 20 h. Fermé le dimanc » _(1000×560 sansJs)_
- **premier écran : information clé hors de l’écran** — `/zinguerie` — section#debut > div.ouv-zinguerie-texte > p.ouv-info:nth-of-type(3) « Soudure à chaud ou à froid, sur mesure » _(1000×560 normal, 1000×560 sansWebgl)_

### texte coupé (6)

- **texte coupé** — `/` — nav > ul > li:nth-of-type(4) > a « Contact » — coupé par header > div.entete-rangee > nav > ul « Couverture Façades et peinture Zinguerie et charpe » _(1024×768 normal, 1024×768 sansWebgl)_
- **texte coupé** — `/404` — nav > ul > li:nth-of-type(4) > a « Contact » — coupé par header > div.entete-rangee > nav > ul « Couverture Façades et peinture Zinguerie et charpe » _(1024×768 normal, 1024×768 sansWebgl)_
- **texte coupé** — `/contact` — nav > ul > li:nth-of-type(4) > a « Contact » — coupé par header > div.entete-rangee > nav > ul « Couverture Façades et peinture Zinguerie et charpe » _(1024×768 normal, 1024×768 sansWebgl)_
- **texte coupé** — `/couverture` — nav > ul > li:nth-of-type(4) > a « Contact » — coupé par header > div.entete-rangee > nav > ul « Couverture Façades et peinture Zinguerie et charpe » _(1024×768 normal, 1024×768 sansWebgl)_
- **texte coupé** — `/facades` — nav > ul > li:nth-of-type(4) > a « Contact » — coupé par header > div.entete-rangee > nav > ul « Couverture Façades et peinture Zinguerie et charpe » _(1024×768 normal, 1024×768 sansWebgl)_
- **texte coupé** — `/zinguerie` — nav > ul > li:nth-of-type(4) > a « Contact » — coupé par header > div.entete-rangee > nav > ul « Couverture Façades et peinture Zinguerie et charpe » _(1024×768 normal, 1024×768 sansWebgl)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (9)

- **section sans visuel** — `/` — section#methode « Comment ça se passe Six étapes, du premier appel a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1000×560 normal, +12)_
- **section sans visuel** — `/` — section#avis « Ils nous ont confié leur toit « Il est avec son fi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#nettoyage « Nettoyage et démoussage Un coup de brosse, jamais  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs, 844×390 sansJs, 768×1024 sansJs, 1024×768 sansJs, +4)_
- **section sans visuel** — `/couverture` — section#questions « Questions sur votre toit Quand démousser sa toitur » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/couverture` — section#appel « Un toit à refaire ou à réparer ? Demander un devis » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/facades` — section#questions « Questions sur votre façade Le ravalement est-il ob » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/facades` — section#marques « Des peintures de marques reconnues. Maestria, Toll » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1024×768 normal, 1000×560 normal, 1024×768 sansJs, 1000×560 sansJs, 1024×768 sansWebgl, 1000×560 sansWebgl)_
- **section sans visuel** — `/zinguerie` — section#questions « Questions sur la zinguerie et la charpente Comment » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/zinguerie` — section#appel « Une gouttière qui déborde, une poutre qui inquiète » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/couverture` — à 50 ms (différence 20 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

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

- Numéro de version des fichiers : ?v=2
- Journal v2 : 1 étape(s) notée(s), 5 min de travail, 0 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2283 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2323 ms depuis le premier octet
- Ouverture /couverture (1366×768) : 2445 ms depuis le premier octet
- Ouverture /facades (1366×768) : 2243 ms depuis le premier octet
- Ouverture /zinguerie (1366×768) : 2501 ms depuis le premier octet
- film de l'ouverture /zinguerie 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2284 ms depuis le premier octet
- Ouverture /contact (390×844) : 2387 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /couverture (390×844) : 2457 ms depuis le premier octet
- Ouverture /facades (390×844) : 2280 ms depuis le premier octet
- film de l'ouverture /facades 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /zinguerie (390×844) : 2490 ms depuis le premier octet
- bords de l’écran /couverture 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 424 images d’intro, 13 de voile et 132 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /couverture : aucune section épinglée ou plein écran.
- Tient dans l'écran /facades : aucune section épinglée ou plein écran.
- Tient dans l'écran /zinguerie : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 381, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 121, tâche la plus longue 0 ms
- Fluidité /couverture 1366×768 (molette) : 0 % d'images lentes sur 240, tâche la plus longue 0 ms
- Fluidité /facades 1366×768 (molette) : 0 % d'images lentes sur 293, tâche la plus longue 50 ms
- Fluidité /zinguerie 1366×768 (molette) : 0 % d'images lentes sur 283, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1443, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /couverture 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- Fluidité /facades 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /zinguerie 390×844 (doigt) : 0 % d'images lentes sur 1358, tâche la plus longue 53 ms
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
- Vitesse / : 0.52 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /couverture : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /facades : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /zinguerie : 0.46 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/404,/contact,/couverture,/facades,/zinguerie --seulement=fichiers,mesures
```

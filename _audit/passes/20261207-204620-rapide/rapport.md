# Rapport d’audit

Projet : `artisan-sandero-maquette` · 07/12/2026 20:50:30 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison

## Résumé

- Statut : **9 échec(s)**
- Passe : `20261207-204620-rapide` · version ?v=1
- Échecs : **9**
- À regarder : **9**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (8), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (16), souris immobile (1), vitesse (1), captures (1)

## Échecs

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/` — div.metiers-photos > figure.media.metiers-photo:nth-of-type(4) > picture > img — metier-ravalement (3/5, faible, 29 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### image non chargée (5)

- **image non chargée** — `/` — div.metiers-photos > figure.media.metiers-photo:nth-of-type(1) > picture > img — http://127.0.0.1:41647/assets/images/metier-couverture-480.webp _(390×844 sansJs, 320×568 sansJs)_
- **image non chargée** — `/` — div.metiers-photos > figure.media.metiers-photo:nth-of-type(2) > picture > img — http://127.0.0.1:41647/assets/images/metier-zinguerie-480.webp _(390×844 sansJs, 320×568 sansJs)_
- **image non chargée** — `/` — div.metiers-photos > figure.media.metiers-photo:nth-of-type(3) > picture > img — http://127.0.0.1:41647/assets/images/grok/metier-peinture-480.webp _(390×844 sansJs, 320×568 sansJs)_
- **image non chargée** — `/` — div.metiers-photos > figure.media.metiers-photo:nth-of-type(4) > picture > img — http://127.0.0.1:41647/assets/images/metier-ravalement-480.webp _(390×844 sansJs, 320×568 sansJs)_
- **image non chargée** — `/` — div.metiers-photos > figure.media.metiers-photo:nth-of-type(5) > picture > img — http://127.0.0.1:41647/assets/images/grok/metier-charpente-480.webp _(390×844 sansJs, 320×568 sansJs)_

### accessibilité (axe) : listitem (2)

- **accessibilité (axe) : listitem** — `/` — .avis-carte.allume:nth-child(1) ; .avis-carte.allume:nth-child(2) ; .avis-carte.allume:nth-child(3) — <li> elements must be contained in a <ul> or <ol> _(1366×768 normal)_
- **accessibilité (axe) : listitem** — `/` — .avis-carte.allume:nth-child(1) ; .avis-carte.allume:nth-child(2) ; .avis-carte:nth-child(3) — <li> elements must be contained in a <ul> or <ol> _(390×844 normal)_

### lien profond (1)

- **lien profond** — `/ → /contact?prestation=couverture&besoin=demoussage#devis` — choix « besoin=demoussage » non prérempli (valeur : Démoussage et traitement hydrofuge) _(1366×768 lien profond, 390×844 lien profond)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (2)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.metiers-grille:nth-of-type(2) > div.metiers-photos > figure.media.metiers-photo:nth-of-type(3) > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.metiers-grille:nth-of-type(2) > div.metiers-photos > figure.media.metiers-photo:nth-of-type(5) > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (3)

- **section sans visuel** — `/` — section#avis « Ils nous ont confié leur toit « Il est avec son fi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#methode « Comment ça se passe Six étapes, du premier appel a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#nettoyage « Nettoyage et démoussage Un coup de brosse, jamais  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 320×568 sansJs)_

### typographie française (1)

- **typographie française** — `/` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(1) « Mentions légales : à compléter · Politique de conf » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/couverture` — à 85 ms (différence 20 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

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
- Journal v1 : 4 étape(s) notée(s), 36 min de travail pour 35 min de budget, 8 min d’attente de l’utilisateur.
- Journal : « construction : le moment de l'accueil » 20 min pour 15 prévues.
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2260 ms depuis le premier octet
- Ouverture / (390×844) : 2298 ms depuis le premier octet
- Bords de l’écran : 66 images d’intro, 1 de voile et 22 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 376, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1441, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- Vitesse / : 0.55 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,parcours
```

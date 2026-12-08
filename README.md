# Artisan Sandero · maquette « Coup de brosse » (v3)

Maquette du nouveau site d'Artisan Sandero, couvreurs de père en fils à Taverny (95) depuis 2006.
Adresse de la maquette : https://artisan-sandero-brosse-maquette.vercel.app (dépôt GitHub Kiwi570/artisan-sandero-brosse-maquette).
Une autre maquette du même client, « Sous les tuiles » (novembre 2026), reste à l'adresse https://artisan-sandero-maquette.vercel.app : les deux sont indépendantes.

Direction « Coup de brosse » : blanc pierre, gris zinc, ardoise, rouge du logo ; titres en Besley, texte en Public Sans.
Moment de l'accueil : le visiteur frotte un toit couvert de mousse, les tuiles redeviennent nettes, puis l'hydrofuge est posé et la pluie perle.

Pages : accueil · Couverture · Façades et peinture · Zinguerie et charpente · Contact (devis en trois étapes) · 404.

## Travailler sur la maquette
- Textes : `donnees/textes/fr.json` ; réglages : `donnees/site.json` ; pages : `source/pages/*.mjs` ; style : `assets/css/site.css` ; effets : `assets/js/site.js`, `assets/js/brosse.js` (le moment), `assets/js/pages.js`.
- Générer les pages : `node outils/generer.mjs` (ne jamais modifier les fichiers `.html` à la main).
- Auditer : `node _audit/audit.mjs` (standard), `--complet` pour la version finale.
- Documentation de la base commune : `outils/LISEZMOI-socle.md`.

## Fiche : ce que le client doit fournir

Mentions obligatoires (à compléter, affichées comme telles dans le pied de page) :
- Mentions légales : éditeur HORTICA DANY (SANDERO ARTISAN), entrepreneur individuel, SIRET 492 427 893 00044, TVA FR75492427893, directeur de la publication M. Hortica Dany (repris du site actuel, à confirmer) ; greffe d'immatriculation à vérifier (le site actuel indique RCS Nanterre pour un siège à Taverny, qui dépend de Pontoise).
- Hébergeur à la mise en ligne sur Vercel : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse publiée dans la politique de confidentialité de Vercel ; à revérifier le jour de la mise en ligne).
- Politique de confidentialité et gestion des cookies : à compléter.
- Assurance décennale : nom de l'assureur, numéro de contrat, zone couverte (absents du site actuel).
- Qualification Qualibat : numéro et domaines de qualification.
- Crédits des illustrations générées : la mention « Illustration générée » figure sur chaque image créée par IA ; elle reste sur le site final.

Informations à confirmer ou à donner, retirées ou reformulées faute de certitude :
- Ancienneté : le site actuel annonce 30, 40 et « plus de 40 » ans pour une entreprise créée en 2006. La maquette dit « depuis 2006, de père en fils ». Donner le chiffre juste si l'expérience familiale est plus ancienne.
- Seconde adresse (30 route de Mesnil-Esnard, 76240 Belbeuf) : non reprise. Dire si elle doit apparaître et à quel titre.
- Téléphone : le camion porte le 06 26 88 62 93, le site le 01 76 29 26 34. La maquette n'affiche que le 01 76 29 26 34.
- E-mail de contact : aucun sur le site actuel (le formulaire de devis le remplace en attendant).
- Tarifs : aucun prix n'est affiché (aucun sur le site actuel) ; le devis est présenté comme gratuit, comme sur le site actuel.
- Avis : les neuf avis repris sont ceux affichés sur le site actuel, sans note moyenne ni nombre total. Donner la note et le nombre d'avis Google si on veut les afficher.
- Ravalement « obligatoire tous les dix ans » : reformulé (obligatoire dans les communes qui l'imposent par arrêté).
- Photos : envoyer d'autres photos de chantier (façades ravalées, gouttières posées, charpentes, l'équipe) pour remplacer les illustrations générées des pages Façades et Zinguerie, et les originaux en grand des photos de chéneaux et de soudure.
- Logo : redessiné en vecteur d'après le logo actuel pour la maquette ; fournir le fichier source (AI, SVG ou PDF) si l'agence l'a.

Pages du site actuel non reprises dans la v1 (possibles en v2) : À propos, les sous-pages de Couverture (Pose, Rénovation, Nettoyage, Isolation, Fenêtre de toit) et de Peinture (Façades, Boiseries, Toiture), regroupées en sections ; les pages de ville (Saint-Leu-la-Forêt, Ermont, Eaubonne, Cormeilles-en-Parisis) ; Actualité.

## À la mise en ligne définitive
À retirer : la consigne `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête `X-Robots-Tag` dans `vercel.json`) ; le formulaire de devis simulé (à brancher sur un vrai envoi) ; les mentions « à compléter » du pied de page et du formulaire, à remplacer par les vraies pages.
À garder : la mention « Illustration générée » sur chaque image créée par IA.

/* Accueil d'Artisan Sandero · direction « Coup de brosse ».
   Plan : ouverture scindée (vue de drone) · moment « Coup de brosse » · index des cinq métiers · preuves · méthode ·
   avis · zone d'intervention · grand appel. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'accueil-drone-1280.webp' };

const metiers = [
  { n: 'm1', page: 'couverture', img: 'metier-couverture', alt: 'Couverture en cours : liteaux posés, tuiles orange prêtes' },
  { n: 'm2', page: 'zinguerie', img: 'metier-zinguerie', alt: 'Soudure d\'une gouttière en zinc au fer à souder' },
  { n: 'm3', page: 'facades', ancre: 'peinture', img: 'grok/metier-peinture', alt: 'Volets en bois fraîchement repeints, pinceau posé sur le pot' },
  { n: 'm4', page: 'facades', img: 'grok/facades-rouleau', alt: 'Rouleau qui pose une couche de peinture de façade sur un enduit lisse' },
  { n: 'm5', page: 'zinguerie', ancre: 'charpente', img: 'grok/metier-charpente', alt: 'Charpente traditionnelle en bois dans des combles, chevrons et liteaux neufs' },
];

const avis = [
  ['Thierry Berhouet', 'Entreprise familiale qui nous a inspiré confiance et avec qui le contact est bien passé.'],
  ['Joseph Sebag', 'Et Super, il est avec son fils, très accueillant, travail, soigné et exemplaire je vous le recommande Artisan Sandero'],
  ['Lory', 'Entreprise très réactive sérieuse merci merci beaucoup votre professionnalisme et votre propreté'],
  ['Carol Cazals', 'Dany est un artisan très professionnel et digne de confiance.'],
  ['Kim ono', 'Merci à l\'artisan sandero qui a travaillé sur la toiture de mes parents !'],
  ['Cheikh Azaoui', 'Excellent travail personne très à l\'écoute travail très soigné merci sandero'],
  ['rayane', 'Je recommande vivement de passer par la societe Sandero.'],
  ['phil giard', 'Très satisfaite, du bon travail. Merci Dany.'],
  ['agnes', 'Artisan sérieux. Travail rapide et efficace.'],
];

/* Plan schématique : positions tirées des coordonnées réelles des mairies (longitude, latitude), sans fond de carte. */
const villes = [
  { nom: 'Taverny', x: 203, y: 106, centre: true, lx: -16, ly: -14, ancre: 'end' },
  { nom: 'Saint-Leu-la-Forêt', x: 288, y: 145, lx: 14, ly: 5, ancre: 'start' },
  { nom: 'Ermont', x: 325, y: 264, lx: 0, ly: 26, ancre: 'middle' },
  { nom: 'Eaubonne', x: 400, y: 255, lx: 0, ly: -14, ancre: 'middle' },
  { nom: 'Cormeilles-en-Parisis', x: 131, y: 322, lx: 14, ly: 5, ancre: 'start' },
];

const ICONES = {1: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>', 2: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5"/><path d="M8 10.5h5"/>', 3: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 11h7M9 14.5h7M9 18h4"/>', 4: '<path d="M3 10q3-4 6 0v9H3z"/><path d="M9 10q3-4 6 0v9H9z"/><path d="M15 10q3-4 6 0v9h-6z"/>', 5: '<path d="M13 4l7 7-3 3-7-7z"/><path d="M10 9l-7 7 3 3 7-7"/>', 6: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/><path d="M9 15l2 2 4-4"/>'};

const etoiles = () => html`<span class="etoiles" aria-hidden="true">${[0, 1, 2, 3, 4].map((i) => html`<svg viewBox="0 0 20 20" style="--i:${i}"><path d="M10 1.6l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.9l6-.8z"/></svg>`)}</span>`;

export default (c) => html`
<section class="ouv-accueil ecran" id="debut">
  <div class="ouv-texte">
    <p class="surtitre" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ouv-ligne">${c.t('accueil.hero.titre1')}</span> <span class="ouv-ligne">${c.t('accueil.hero.titre2')}</span> <span class="ouv-ligne">${c.t('accueil.hero.titre3')}</span></h1>
    <p class="ouv-intro" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <div class="ouv-actions" data-anime="gsap">
      ${c.lien('contact', { ancre: 'devis', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="lien-tel" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>
    </div>
    <p class="ouv-info" data-anime="gsap"><span class="pastille-statut" aria-hidden="true"></span><span data-info-cle data-statut data-statut-court>${c.t('commun.horaires')}</span></p>
    <ul class="ouv-labels" data-anime="gsap">
      ${[['label-decennale', 'p1'], ['label-qualibat', 'p2'], ['label-hauteurs', 'p4']].map(([img, k]) => html`<li><img src="/assets/images/${img}-160.webp" alt="" width="40" height="40">${c.t(`accueil.preuves.${k}`)}</li>`)}
    </ul>
  </div>
  <div class="ouv-visuel">
    ${c.media({ nom: 'accueil-drone', alt: c.s('accueil.hero.alt'), cadrage: '55% 50%', priorite: true, classe: 'ouv-media', sizes: '(max-width: 760px) 100vw, 56vw', attrs: 'data-iris-centre data-effet="respire"' })}
    <span class="ouv-ombre" aria-hidden="true" data-audit-ignorer></span>
  </div>
</section>

<section class="brosse ecran fond-zinc" id="nettoyage" data-moment data-masque-barre aria-labelledby="brosse-titre">
  <div class="brosse-texte">
    <p class="surtitre">${c.t('accueil.brosse.surtitre')}</p>
    <h2 id="brosse-titre" data-anime="lignes">${c.t('accueil.brosse.titre')}</h2>
    <ol class="brosse-reperes">
      <li data-repere-brosse="1" class="actif"><strong>${c.t('accueil.brosse.r1Titre')}</strong><span>${c.t('accueil.brosse.r1')}</span></li>
      <li data-repere-brosse="2"><strong>${c.t('accueil.brosse.r2Titre')}</strong><span>${c.t('accueil.brosse.r2')}</span></li>
      <li data-repere-brosse="3"><strong>${c.t('accueil.brosse.r3Titre')}</strong><span>${c.t('accueil.brosse.r3')}</span></li>
    </ol>
    ${c.media({ nom: 'accueil-brosse', alt: c.s('accueil.brosse.photoAlt'), classe: 'brosse-photo masque-ecran-bas', sizes: '160px', ratio: '1 / 1', legende: c.t('accueil.brosse.photoLegende') })}
  </div>
  <div class="brosse-scene" data-brosse>
    <div class="brosse-cadre">
      <canvas class="brosse-toit" role="img" aria-label="${c.s('accueil.brosse.aria')}" data-effet="brosse"></canvas>
      <span class="brosse-indice" aria-hidden="true"><svg viewBox="0 0 64 64"><circle class="indice-onde" cx="26" cy="18" r="12"/><path class="indice-main" d="M22 40V14a4 4 0 0 1 8 0v16l3-1a4 4 0 0 1 4 2l1 2 3-1a4 4 0 0 1 4 2l1 2 2 0a4 4 0 0 1 4 4v8c0 7-5 12-12 12h-4c-4 0-7-2-9-5l-8-12a4 4 0 0 1 6-5z"/></svg></span>
    </div>
    <div class="brosse-barre">
      <p class="brosse-consigne"><span class="consigne-toucher">${c.t('accueil.brosse.consigne')}</span><span class="consigne-souris">${c.t('accueil.brosse.consigneSouris')}</span></p>
      <div class="brosse-jauge" role="status"><span class="brosse-jauge-libelle">${c.t('accueil.brosse.jauge')}</span> <strong data-brosse-pct>0 %</strong><span class="brosse-jauge-barre"><span data-brosse-barre></span></span></div>
      <div class="brosse-boutons">
        <button type="button" class="bouton bouton--contour" data-brosse-tout>${c.t('accueil.brosse.nettoyer')}</button>
        <button type="button" class="bouton bouton--contour" data-brosse-recommencer hidden>${c.t('accueil.brosse.recommencer')}</button>
        ${c.lien('contact', { ancre: 'devis', params: 'prestation=couverture&besoin=D%C3%A9moussage%20et%20traitement%20hydrofuge', classe: 'bouton', texte: c.t('accueil.brosse.action') })}
      </div>
      <p class="visuellement-cache" aria-live="polite" data-brosse-annonce></p>
    </div>
  </div>
</section>

<section class="metiers conteneur" id="metiers">
  <div class="metiers-tete">
    <p class="surtitre">${c.t('accueil.metiers.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.metiers.titre')}</h2>
    <p data-anime>${c.t('accueil.metiers.texte')}</p>
  </div>
  <div class="metiers-grille">
    <div class="metiers-photos" data-effet="index-photo" aria-hidden="true">
      ${metiers.map((m, i) => c.media({ nom: m.img, alt: '', classe: `metiers-photo${i === 0 ? ' actif' : ''}`, sizes: '(max-width: 760px) 100vw, 36vw', attrs: `data-metier-photo="${i}"` }))}
    </div>
    <ol class="metiers-liste" data-anime="cascade">
      ${metiers.map((m, i) => html`<li class="metier" data-metier="${i}">
        <a href="${c.url(m.page, m.ancre || '')}" data-libelle="${c.libelle(m.page)}" class="metier-lien">
          <span class="metier-num">0${i + 1}</span>
          <span class="metier-corps"><span class="metier-nom">${c.t(`accueil.metiers.${m.n}`)}</span><span class="metier-texte">${c.t(`accueil.metiers.${m.n}t`)}</span><span class="metier-matieres">${c.t(`accueil.metiers.${m.n}m`)}</span></span>
          <span class="metier-fleche" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>
        </a>
      </li>`)}
    </ol>
  </div>
</section>

<section class="preuves fond-ardoise" id="preuves">
  <div class="conteneur preuves-grille">
    <div class="preuves-visuel">
      ${c.media({ nom: 'accueil-charpente', alt: c.s('accueil.preuves.alt'), classe: 'preuves-photo', sizes: '(max-width: 760px) 100vw, 38vw', ratio: '3 / 4', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
      ${c.media({ nom: 'accueil-equipe', alt: c.s('accueil.preuves.equipeAlt'), classe: 'preuves-equipe', sizes: '(max-width: 760px) 50vw, 18vw', ratio: '4 / 3', legende: c.t('accueil.preuves.equipeLegende') })}
    </div>
    <div class="preuves-texte">
      <p class="surtitre">${c.t('accueil.preuves.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.preuves.titre')}</h2>
      <p data-anime>${c.t('accueil.preuves.texte')}</p>
      <ul class="labels" data-effet="tampons">
        ${[['p1', 'label-decennale'], ['p2', 'label-qualibat'], ['p3', 'label-artisan'], ['p4', 'label-hauteurs']].map(([k, img], i) => html`<li class="label" style="--i:${i}">
          <img src="/assets/images/${img}-320.webp" alt="" width="96" height="96" loading="lazy">
          <span><strong>${c.t(`accueil.preuves.${k}`)}</strong>${c.t(`accueil.preuves.${k}t`)}</span>
        </li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="methode conteneur" id="methode">
  <div class="methode-tete">
    <p class="surtitre">${c.t('accueil.methode.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.methode.titre')}</h2>
  </div>
  <div class="methode-piste" data-effet="solin">
    <svg class="solin" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path class="solin-fond" d="M0 40 H1200"/><path class="solin-trait" d="M0 40 H140 L170 18 H340 L370 40 H540 L570 18 H740 L770 40 H940 L970 18 H1200"/></svg>
    <ol class="etapes">
      ${[1, 2, 3, 4, 5, 6].map((i) => html`<li class="etape" style="--i:${i - 1}"><span class="etape-tete"><span class="etape-num">${i}</span><svg class="etape-icone" viewBox="0 0 24 24" aria-hidden="true">${brut(ICONES[i])}</svg></span><h3>${c.t(`accueil.methode.e${i}`)}</h3><p>${c.t(`accueil.methode.e${i}t`)}</p></li>`)}
    </ol>
  </div>
</section>

<section class="avis fond-zinc" id="avis">
  <div class="conteneur">
    <div class="avis-tete">
      <p class="surtitre">${c.t('accueil.avis.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.avis.titre')}</h2>
      <p data-anime>${c.t('accueil.avis.texte')}</p>
    </div>
    <div class="avis-rail" data-galerie tabindex="0" role="region" aria-label="Avis clients">
    <ul class="avis-liste" data-effet="etoiles">
      ${avis.map(([nom, texte], i) => html`<li class="avis-carte" style="--i:${i}">
        ${etoiles()}<span class="visuellement-cache">${c.t('accueil.avis.etoiles')}</span>
        <blockquote><p>«&nbsp;${texte}&nbsp;»</p></blockquote>
        <p class="avis-nom">${nom}</p>
      </li>`)}
    </ul>
    </div>
  </div>
</section>

<section class="zone conteneur" id="zone">
  <div class="zone-texte">
    <p class="surtitre">${c.t('accueil.zone.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.zone.titre')}</h2>
    <p data-anime>${c.t('accueil.zone.texte')}</p>
    <ul class="zone-villes" data-anime="cascade">${villes.map((v) => html`<li${v.centre ? brut(' class="centre"') : ''}>${v.nom}</li>`)}</ul>
    <p class="zone-autre">${c.t('accueil.zone.autre')} <a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
  </div>
  <div class="zone-carte" data-effet="onde-taverny">
    <svg viewBox="0 0 520 360" role="img" aria-label="${c.s('accueil.zone.carteAria')}">
      <path class="zone-foret" d="M40 40 C120 10 260 20 330 60 C360 80 320 110 260 104 C180 96 90 90 40 40Z"/>
      <path class="zone-route" d="M40 350 C120 280 170 170 203 106 C230 50 300 26 400 14"/>
      <path class="zone-route" d="M70 220 C200 228 330 250 500 262"/>
      <g class="zone-ondes">${[0, 1, 2].map((i) => html`<circle cx="203" cy="106" r="20" style="--i:${i}"/>`)}</g>
      ${villes.map((v) => html`<g class="zone-ville${v.centre ? ' centre' : ''}" transform="translate(${v.x} ${v.y})"><circle r="${v.centre ? 9 : 6}"/><text x="${v.lx}" y="${v.ly}" text-anchor="${v.ancre}">${v.nom}</text></g>`)}
    </svg>
  </div>
</section>

<section class="appel-final" id="appel">
  ${c.media({ nom: 'accueil-appel', alt: c.s('accueil.appel.alt'), classe: 'appel-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="12"' })}
  <div class="appel-contenu conteneur">
    <h2 data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
    <p data-anime>${c.t('accueil.appel.texte')}</p>
    <p class="appel-actions" data-anime>${c.lien('contact', { ancre: 'devis', classe: 'bouton', texte: c.t('accueil.appel.action'), attrs: 'data-survol="magnetique"' })} <a class="bouton bouton--clair" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a></p>
  </div>
</section>
`;

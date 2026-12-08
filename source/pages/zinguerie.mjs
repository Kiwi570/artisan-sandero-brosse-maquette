/* Zinguerie et charpente : plein cadre ardoise (macro de gouttière, une goutte court dans la gouttière dessinée), quatre matériaux,
   chéneaux et noues, cheminée, quatre signes qui se cochent, charpente (les chevrons abîmés sont remplacés au défilement),
   questions, bande d'appel. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'zinguerie', fichier: 'zinguerie', imagePartage: 'grok/zinguerie-ouverture-1280.webp' };

const materiaux = [
  { k: 'zinc', c: '#9aa3a8' }, { k: 'alu', c: '#c7cbce' }, { k: 'pvc', c: '#e9e9e6' }, { k: 'acier', c: '#7e888e' },
];
/* Chevrons : x de chaque chevron, ceux marqués « abime » sont remplacés au défilement. */
const chevrons = [40, 90, 140, 190, 240, 290, 340, 390, 440, 490];
const abimes = new Set([1, 4, 5, 8]);

export default (c) => html`
<section class="ouv-page ouv-zinguerie fond-ardoise ecran" id="debut" data-page-ouverture>
  ${c.media({ nom: 'grok/zinguerie-ouverture', alt: c.s('zinguerie.tete.alt'), cadrage: '62% 50%', priorite: true, classe: 'ouv-zinguerie-media', sizes: '(max-width: 760px) 100vw, 62vw', attrs: 'data-iris-centre' })}
  <div class="ouv-zinguerie-texte">
    <p class="surtitre" data-anime="gsap">${c.t('zinguerie.tete.surtitre')}</p>
    <h1 data-anime="gsap">${c.t('zinguerie.tete.titre')}</h1>
    <p class="ouv-page-intro" data-anime="gsap">${c.t('zinguerie.tete.texte')}</p>
    <div class="ouv-actions" data-anime="gsap">
      ${c.lien('contact', { ancre: 'devis', params: 'prestation=zinguerie', classe: 'bouton', texte: c.t('zinguerie.tete.action'), attrs: 'data-action-principale' })}
    </div>
    <p class="ouv-info" data-anime="gsap" data-info-cle>${c.t('zinguerie.tete.info')}</p>
    <div class="gouttiere-dessin" data-effet="goutte" aria-hidden="true">
      <svg viewBox="0 0 600 70" preserveAspectRatio="none"><path class="gd-zinc" d="M0 18 H600 V34 Q600 58 576 58 H24 Q0 58 0 34 Z"/><path class="gd-reflet" d="M10 26 H590"/></svg>
      <span class="gd-goutte"></span><span class="gd-goutte gd-goutte--2"></span>
    </div>
  </div>
</section>

<section class="gouttieres conteneur" id="gouttieres">
  <div class="gouttieres-tete">
    <p class="surtitre">${c.t('zinguerie.gouttieres.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('zinguerie.gouttieres.titre')}</h2>
    <p data-anime>${c.t('zinguerie.gouttieres.texte')}</p>
  </div>
  <div class="gouttieres-grille">
    <ul class="materiaux" data-anime="cascade">
      ${materiaux.map((m) => html`<li class="materiau" style="--m:${m.c}"><span class="materiau-profil" aria-hidden="true"></span><h3>${c.t(`zinguerie.gouttieres.${m.k}`)}</h3><p>${c.t(`zinguerie.gouttieres.${m.k}T`)}</p></li>`)}
    </ul>
    ${c.media({ nom: 'zinguerie-soudure', alt: c.s('zinguerie.gouttieres.alt'), classe: 'gouttieres-photo', sizes: '(max-width: 760px) 100vw, 34vw', ratio: '4 / 5', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  </div>
</section>

<section class="pieces fond-zinc" id="cheneaux">
  <div class="conteneur pieces-grille">
    <div>
      <h2 data-anime="lignes">${c.t('zinguerie.pieces.titre')}</h2>
      <p data-anime>${c.t('zinguerie.pieces.texte')}</p>
      <h3 data-anime>${c.t('zinguerie.cheminee.titre')}</h3>
      <p data-anime>${c.t('zinguerie.cheminee.texte')}</p>
    </div>
    <div class="pieces-photos" data-anime="cascade">
      ${c.media({ nom: 'zinguerie-cheneau', alt: c.s('zinguerie.pieces.noueAlt'), classe: 'pieces-photo', sizes: '(max-width: 760px) 50vw, 22vw', ratio: '1 / 1' })}
      ${c.media({ nom: 'zinguerie-pliage', alt: c.s('zinguerie.pieces.pliageAlt'), classe: 'pieces-photo', sizes: '(max-width: 760px) 50vw, 22vw', ratio: '1 / 1' })}
    </div>
  </div>
</section>

<section class="signes conteneur" id="signes">
  <h2 data-anime="lignes">${c.t('zinguerie.signes.titre')}</h2>
  <ul class="signes-liste" data-effet="signes" data-visuel>
    ${[1, 2, 3, 4].map((i) => html`<li class="signe" style="--i:${i - 1}"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M11 21 l6 6 12-14" pathLength="1"/></svg><span>${c.t(`zinguerie.signes.s${i}`)}</span></li>`)}
  </ul>
  <p class="signes-note" data-anime>${c.t('zinguerie.signes.texte')}</p>
</section>

<section class="charpente fond-ardoise" id="charpente">
  <div class="conteneur charpente-grille">
    <div class="charpente-texte">
      <p class="surtitre">${c.t('zinguerie.charpente.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('zinguerie.charpente.titre')}</h2>
      <p data-anime>${c.t('zinguerie.charpente.texte')}</p>
      <div class="charpente-dessin" data-effet="chevrons" aria-hidden="true">
        <svg viewBox="0 0 530 230">
          <path class="ch-panne" d="M10 200 H520"/><path class="ch-panne" d="M10 60 H520"/>
          ${chevrons.map((x, i) => html`<rect class="ch-chevron${abimes.has(i) ? ' ch-abime' : ''}" x="${x - 9}" y="40" width="18" height="180" rx="2" style="--i:${i}"/>`)}
          ${[90, 130, 170].map((y) => html`<path class="ch-liteau" d="M10 ${y} H520"/>`)}
        </svg>
      </div>
      <ul class="charpente-points" data-anime="cascade">
        <li>${c.t('zinguerie.charpente.pieces')}</li>
        <li>${c.t('zinguerie.charpente.traitement')}</li>
        <li>${c.t('zinguerie.charpente.ventilation')}</li>
      </ul>
    </div>
    <div class="charpente-photos">
      ${c.media({ nom: 'charpente-chantier', alt: c.s('zinguerie.charpente.chantierAlt'), classe: 'charpente-photo', sizes: '(max-width: 760px) 100vw, 30vw', ratio: '4 / 5', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
      ${c.media({ nom: 'grok/charpente-combles', alt: c.s('zinguerie.charpente.comblesAlt'), classe: 'charpente-photo charpente-photo--decale', sizes: '(max-width: 760px) 100vw, 24vw', ratio: '4 / 5', attrs: 'data-fx="parallaxe" data-fx-force="14"' })}
    </div>
  </div>
</section>

<section class="faq-page conteneur" id="questions">
  <h2 data-anime="lignes">${c.t('zinguerie.faq.titre')}</h2>
  <div class="faq-liste" data-anime="cascade">
    ${[1, 2, 3].map((i) => html`<details class="faq-item"><summary>${c.t(`zinguerie.faq.q${i}`)}</summary><p>${c.t(`zinguerie.faq.r${i}`)}</p></details>`)}
  </div>
</section>

<section class="bande-appel bande-appel--zinc fond-zinc" id="appel">
  <div class="conteneur bande-appel-grille">
    <h2 data-anime="lignes">${c.t('zinguerie.appel.titre')}</h2>
    <p class="bande-appel-actions" data-anime>${c.lien('contact', { ancre: 'devis', params: 'prestation=zinguerie', classe: 'bouton', texte: c.t('zinguerie.appel.action') })} <a class="lien-tel" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
  </div>
</section>
`;

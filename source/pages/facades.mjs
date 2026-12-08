/* Façades et peinture : grand titre sur toute la largeur puis bandeau panoramique, ravalement en cinq étapes (la façade dessinée
   se repeint bande par bande), quatre finitions sous le rouleau, peinture façades / boiseries / toiture, marques, questions,
   appel en carte. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'facades', fichier: 'facades', imagePartage: 'grok/facades-ouverture-1280.webp' };

const bandes = ['#efe6d6', '#efe6d6', '#efe6d6', '#efe6d6', '#efe6d6'];

const TEXTURES = {1: '<feTurbulence type="fractalNoise" baseFrequency=".006 .012" numOctaves="2" seed="3" result="b"/><feDiffuseLighting in="b" surfaceScale="1.4" lighting-color="#f6f1e8"><feDistantLight azimuth="225" elevation="62"/></feDiffuseLighting>', 2: '<feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" result="b"/><feDiffuseLighting in="b" surfaceScale="2.2" lighting-color="#f4efe6"><feDistantLight azimuth="225" elevation="48"/></feDiffuseLighting>', 3: '<feTurbulence type="fractalNoise" baseFrequency=".022 .06" numOctaves="3" seed="11" result="b"/><feDiffuseLighting in="b" surfaceScale="3.2" lighting-color="#f4efe6"><feDistantLight azimuth="210" elevation="52"/></feDiffuseLighting>', 4: '<feTurbulence type="fractalNoise" baseFrequency=".16" numOctaves="2" seed="5" result="b"/><feDiffuseLighting in="b" surfaceScale="5" lighting-color="#f4efe6"><feDistantLight azimuth="225" elevation="50"/></feDiffuseLighting>'};

export default (c) => html`
<section class="ouv-page ouv-facades" id="debut" data-page-ouverture>
  <div class="conteneur ouv-facades-tete">
    <p class="surtitre" data-anime="gsap">${c.t('facades.tete.surtitre')}</p>
    <h1 data-anime="gsap">${c.t('facades.tete.titre')}</h1>
    <div class="ouv-facades-bas" data-anime="gsap">
      <p class="ouv-page-intro">${c.t('facades.tete.texte')}</p>
      <div class="ouv-actions">
        ${c.lien('contact', { ancre: 'devis', params: 'prestation=ravalement', classe: 'bouton', texte: c.t('facades.tete.action'), attrs: 'data-action-principale' })}
        <p class="ouv-info" data-info-cle><span class="pastille-statut pastille-saison" aria-hidden="true"></span>${c.t('facades.tete.info')}</p>
      </div>
    </div>
  </div>
  ${c.media({ nom: 'grok/facades-ouverture', alt: c.s('facades.tete.alt'), cadrage: '50% 60%', priorite: true, classe: 'ouv-facades-bande', sizes: '100vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="10"' })}
</section>

<section class="ravalement conteneur" id="ravalement">
  <div class="ravalement-dessin" data-effet="bandes-facade" data-etape="0" aria-hidden="true">
    <svg viewBox="0 0 400 440">
      <defs>
        <pattern id="rv-grain" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".9" fill="rgba(0,0,0,.12)"/><circle cx="4.5" cy="4" r=".7" fill="rgba(255,255,255,.35)"/></pattern>
        <clipPath id="rv-mur"><rect x="50" y="150" width="300" height="270"/></clipPath>
      </defs>
      <path class="rv-toit" d="M20 152 L200 34 L380 152 Z"/>
      <path class="rv-toit-rangs" d="M58 128 H342 M94 104 H306 M130 80 H270 M166 56 H234"/>
      <rect class="rv-gouttiere" x="40" y="148" width="320" height="8" rx="4"/>
      <rect class="rv-descente" x="336" y="156" width="8" height="264"/>
      <g clip-path="url(#rv-mur)">
        <rect class="rv-mur" x="50" y="150" width="300" height="270"/>
        <g class="rv-sale"><ellipse cx="110" cy="400" rx="80" ry="40"/><ellipse cx="300" cy="170" rx="70" ry="26"/><ellipse cx="200" cy="300" rx="40" ry="60" opacity=".5"/><ellipse cx="330" cy="380" rx="40" ry="50"/></g>
        <rect class="rv-enduit" x="50" y="150" width="300" height="270" fill="url(#rv-grain)"/>
        <g class="rv-bandes">${bandes.map((b, i) => html`<rect x="50" y="${150 + i * 54}" width="300" height="54" fill="${b}" style="--i:${i}"/>`)}</g>
        <g class="rv-fissures"><path d="M110 168 l12 20 -6 14 10 22 -4 16"/><path d="M290 300 l-10 16 8 12 -12 24"/><path d="M220 350 l14 10 -4 18 8 14"/></g>
        <g class="rv-joints"><path d="M110 168 l12 20 -6 14 10 22 -4 16"/><path d="M290 300 l-10 16 8 12 -12 24"/><path d="M220 350 l14 10 -4 18 8 14"/></g>
      </g>
      <g class="rv-ouvrants"><rect class="rv-volet" x="74" y="196" width="16" height="94"/><rect class="rv-volet" x="156" y="196" width="16" height="94"/><rect class="rv-fenetre" x="90" y="196" width="66" height="94" rx="2"/><rect class="rv-volet" x="228" y="196" width="16" height="94"/><rect class="rv-volet" x="310" y="196" width="16" height="94"/><rect class="rv-fenetre" x="244" y="196" width="66" height="94" rx="2"/><rect class="rv-porte" x="170" y="320" width="60" height="100" rx="3"/></g>
      <g class="rv-loupe"><circle cx="122" cy="196" r="34"/><path d="M146 220 l30 30"/></g>
      <line class="rv-sol" x1="10" y1="420" x2="390" y2="420"/>
    </svg>
    <p class="rv-legende" aria-hidden="true"><span data-rv-legende data-avant="${c.s('facades.etapes.avant')}">${c.t('facades.etapes.avant')}</span></p>
  </div>
  <div class="ravalement-texte">
    <p class="surtitre">${c.t('facades.etapes.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('facades.etapes.titre')}</h2>
    <ol class="rv-etapes">
      ${[1, 2, 3, 4, 5].map((i) => html`<li class="rv-etape" data-rv="${i}"><span class="etape-num">${i}</span><div><h3>${c.t(`facades.etapes.e${i}`)}</h3><p>${c.t(`facades.etapes.e${i}t`)}</p></div></li>`)}
    </ol>
    ${c.media({ nom: 'facades-echafaudage', alt: c.s('facades.etapes.alt'), classe: 'rv-photo', sizes: '(max-width: 760px) 100vw, 40vw', ratio: '3 / 2', attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="finitions fond-zinc" id="finitions">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('facades.finitions.titre')}</h2>
    <p data-anime>${c.t('facades.finitions.texte')}</p>
    <ul class="finitions-liste" data-effet="rouleau" data-visuel>
      ${[1, 2, 3, 4].map((i) => html`<li class="finition" style="--i:${i - 1}"><span class="finition-texture finition-${i}" aria-hidden="true"><svg viewBox="0 0 200 200" preserveAspectRatio="none"><filter id="fin-${i}" x="0" y="0" width="100%" height="100%">${brut(TEXTURES[i])}</filter><rect width="200" height="200" fill="#ece6da"/><rect width="200" height="200" filter="url(#fin-${i})"/></svg><span class="finition-rouleau"></span></span><strong>${c.t(`facades.finitions.f${i}`)}</strong></li>`)}
    </ul>
  </div>
</section>

<section class="peinture conteneur" id="peinture">
  <h2 data-anime="lignes">${c.t('facades.peinture.titre')}</h2>
  <div class="peinture-grille">
    ${c.media({ nom: 'grok/facades-rouleau', alt: c.s('facades.peinture.rouleauAlt'), classe: 'peinture-media', sizes: '(max-width: 760px) 100vw, 30vw', ratio: '4 / 5', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    <ul class="peinture-liste" data-anime="cascade">
      <li><h3>${c.t('facades.peinture.facade')}</h3><p>${c.t('facades.peinture.facadeT')}</p></li>
      <li><h3>${c.t('facades.peinture.boiseries')}</h3><p>${c.t('facades.peinture.boiseriesT')}</p></li>
      <li><h3>${c.t('facades.peinture.toiture')}</h3><p>${c.t('facades.peinture.toitureT')}</p></li>
    </ul>
    ${c.media({ nom: 'grok/facades-boiseries', alt: c.s('facades.peinture.boiseriesAlt'), classe: 'peinture-media peinture-media--decale', sizes: '(max-width: 760px) 100vw, 26vw', ratio: '4 / 5', attrs: 'data-fx="parallaxe" data-fx-force="14"' })}
  </div>
</section>

<section class="marques conteneur" id="marques">
  <div>
    <h2 data-anime="lignes">${c.t('facades.marques.titre')}</h2>
    <p data-anime>${c.t('facades.marques.texte')}</p>
  </div>
  <ul class="marques-liste" data-anime="cascade">
    ${['maestria', 'tollens', 'sikkens'].map((m) => html`<li><img src="/assets/images/marque-${m}-320.webp" alt="${m[0].toUpperCase() + m.slice(1)}" width="180" height="116" loading="lazy"></li>`)}
    <li class="marques-texte">Dulux Valentine</li>
  </ul>
</section>

<section class="faq-page conteneur" id="questions">
  <h2 data-anime="lignes">${c.t('facades.faq.titre')}</h2>
  <div class="faq-liste" data-anime="cascade">
    ${[1, 2, 3].map((i) => html`<details class="faq-item"><summary>${c.t(`facades.faq.q${i}`)}</summary><p>${c.t(`facades.faq.r${i}`)}</p></details>`)}
  </div>
</section>

<section class="carte-appel conteneur" id="appel">
  <div class="carte-appel-boite" data-anime>
    <svg class="carte-appel-saisons" viewBox="0 0 120 120" aria-hidden="true" data-effet="saisons"><circle cx="60" cy="60" r="50"/><path class="saison-on" pathLength="1" d="M60 10 A50 50 0 0 1 110 60"/><path class="saison-on" pathLength="1" d="M60 110 A50 50 0 0 1 10 60"/><text x="60" y="56">printemps</text><text x="60" y="74">automne</text></svg>
    <div>
      <h2>${c.t('facades.appel.titre')}</h2>
      <p>${c.t('facades.appel.texte')}</p>
      <p>${c.lien('contact', { ancre: 'devis', params: 'prestation=ravalement', classe: 'bouton', texte: c.t('facades.appel.action') })}</p>
    </div>
  </div>
</section>
`;

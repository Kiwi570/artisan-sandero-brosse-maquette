/* Couverture : ouverture scindée (titre très grand, photo verticale du couvreur sur les liteaux, rangée de tuiles qui se pose),
   durées de vie des quatre couvertures, pose, rénovation, trois cartes (nettoyage, isolation, fenêtres), questions, bande d'appel. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'couverture', fichier: 'couverture', imagePartage: 'couverture-pose-1280.webp' };

const materiaux = [
  { k: 'terre', min: 50, max: 50, environ: true, couleur: '#b4502e' },
  { k: 'ardoise', min: 75, max: 75, couleur: '#3d454d' },
  { k: 'zinc', min: 40, max: 40, environ: true, couleur: '#8d979c' },
  { k: 'beton', min: 30, max: 50, couleur: '#7d7b74' },
];

export default (c) => html`
<section class="ouv-page ouv-couverture" id="debut" data-page-ouverture>
  <div class="ouv-page-texte">
    <p class="surtitre" data-anime="gsap">${c.t('couverture.tete.surtitre')}</p>
    <h1 data-anime="gsap">${c.t('couverture.tete.titre')}</h1>
    <p class="ouv-page-intro" data-anime="gsap">${c.t('couverture.tete.texte')}</p>
    <div class="ouv-actions" data-anime="gsap">
      ${c.lien('contact', { ancre: 'devis', params: 'prestation=couverture', classe: 'bouton', texte: c.t('couverture.tete.action'), attrs: 'data-action-principale' })}
      <a class="lien-tel" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>
    </div>
    <p class="ouv-info" data-anime="gsap" data-info-cle><span class="pastille-statut pastille-orage" aria-hidden="true"></span>${c.t('couverture.tete.info')}</p>
  </div>
  <div class="ouv-couverture-visuel">
    ${c.media({ nom: 'couverture-pose', alt: c.s('couverture.tete.alt'), cadrage: '45% 45%', priorite: true, classe: 'ouv-couverture-media', sizes: '(max-width: 760px) 100vw, 42vw', attrs: 'data-iris-centre' })}
  </div>
  <div class="rangs" data-effet="rangs" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => html`<span style="--i:${i}"></span>`)}</div>
</section>

<section class="durees conteneur" id="durees">
  <div class="durees-tete">
    <p class="surtitre">${c.t('couverture.durees.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('couverture.durees.titre')}</h2>
    <p data-anime>${c.t('couverture.durees.texte')}</p>
  </div>
  <div class="durees-graphe" data-effet="durees" data-visuel>
    <ul class="durees-liste">
      ${materiaux.map((m, i) => html`<li class="duree" style="--min:${m.min / 80};--max:${m.max / 80};--c:${m.couleur};--i:${i}">
        <span class="duree-nom">${c.t(`couverture.durees.${m.k}`)}</span>
        <span class="duree-piste"><span class="duree-barre"></span>${m.max > m.min ? html`<span class="duree-plage"></span>` : ''}</span>
        <span class="duree-valeur">${c.t(`couverture.durees.${m.k}V`)}</span>
      </li>`)}
    </ul>
    <div class="durees-axe" aria-hidden="true"><span style="--x:0">0</span><span style="--x:.3125">25 ans</span><span style="--x:.625">50 ans</span><span style="--x:.9375">75 ans</span></div>
  </div>
</section>

<section class="bloc-photo conteneur" id="pose">
  <div class="bloc-photo-texte">
    <h2 data-anime="lignes">${c.t('couverture.pose.titre')}</h2>
    <p data-anime>${c.t('couverture.pose.texte')}</p>
    ${c.media({ nom: 'couverture-chantier', alt: c.s('couverture.pose.alt'), classe: 'bloc-vignette', sizes: '(max-width: 760px) 60vw, 260px', ratio: '4 / 3', attrs: 'data-anime="rideau"' })}
  </div>
  ${c.media({ nom: 'couverture-realisee', alt: c.s('accueil.appel.alt'), classe: 'bloc-grand', sizes: '(max-width: 760px) 100vw, 46vw', ratio: '4 / 5', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
</section>

<section class="bloc-photo bloc-photo--inverse fond-zinc" id="renovation">
  <div class="conteneur bloc-photo-grille">
    ${c.media({ nom: 'couverture-renovation', alt: c.s('couverture.renovation.alt'), classe: 'bloc-grand bloc-grand--moyen', sizes: '(max-width: 760px) 100vw, 34vw', ratio: '4 / 5', attrs: 'data-fx="zoom"' })}
    <div class="bloc-photo-texte">
      <h2 data-anime="lignes">${c.t('couverture.renovation.titre')}</h2>
      <p data-anime>${c.t('couverture.renovation.texte')}</p>
      ${c.media({ nom: 'couverture-faitage', alt: c.s('couverture.renovation.faitageAlt'), classe: 'bloc-vignette', sizes: '(max-width: 760px) 60vw, 260px', ratio: '4 / 3', attrs: 'data-anime="rideau"' })}
    </div>
  </div>
</section>

<section class="trois conteneur" id="entretien">
  <ul class="trois-liste" data-anime="cascade">
    <li class="trois-carte" id="nettoyage">
      ${c.media({ nom: 'accueil-brosse', alt: c.s('accueil.brosse.photoAlt'), classe: 'trois-media', sizes: '(max-width: 760px) 100vw, 30vw', ratio: '4 / 3' })}
      <h2>${c.t('couverture.nettoyage.titre')}</h2><p>${c.t('couverture.nettoyage.texte')}</p>
    </li>
    <li class="trois-carte" id="isolation">
      ${c.media({ nom: 'grok/couverture-isolation', alt: c.s('couverture.isolation.alt'), classe: 'trois-media', sizes: '(max-width: 760px) 100vw, 30vw', ratio: '4 / 3' })}
      <h2>${c.t('couverture.isolation.titre')}</h2><p>${c.t('couverture.isolation.texte')}</p>
    </li>
    <li class="trois-carte" id="fenetres">
      ${c.media({ nom: 'couverture-fenetre', alt: c.s('couverture.fenetres.alt'), classe: 'trois-media', sizes: '(max-width: 760px) 100vw, 30vw', ratio: '4 / 3' })}
      <h2>${c.t('couverture.fenetres.titre')}</h2><p>${c.t('couverture.fenetres.texte')}</p>
    </li>
  </ul>
</section>

<section class="faq-page conteneur" id="questions">
  <h2 data-anime="lignes">${c.t('couverture.faq.titre')}</h2>
  <div class="faq-liste" data-anime="cascade">
    ${[1, 2, 3].map((i) => html`<details class="faq-item"><summary>${c.t(`couverture.faq.q${i}`)}</summary><p>${c.t(`couverture.faq.r${i}`)}</p></details>`)}
  </div>
</section>

<section class="bande-appel fond-ardoise" id="appel">
  <div class="conteneur bande-appel-grille">
    <h2 data-anime="lignes">${c.t('couverture.appel.titre')}</h2>
    <p class="bande-appel-actions" data-anime>${c.lien('contact', { ancre: 'devis', params: 'prestation=couverture', classe: 'bouton', texte: c.t('couverture.appel.action') })} <a class="bouton bouton--clair" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
  </div>
</section>
`;

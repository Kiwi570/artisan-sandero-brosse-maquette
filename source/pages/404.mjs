/* 404 : une tuile seule dans l'herbe, qui glisse et se pose. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', partage: false };

export default (c) => html`
<section class="introuvable ecran" id="debut" data-page-ouverture>
  ${c.media({ nom: 'grok/introuvable', alt: c.s('introuvable.alt'), cadrage: '22% 60%', priorite: true, classe: 'introuvable-media', sizes: '100vw', attrs: 'data-iris-centre data-effet="tuile-404"' })}
  <div class="introuvable-texte conteneur">
    <div class="introuvable-boite">
      <h1 data-anime="gsap">${c.t('introuvable.titre')}</h1>
      <p data-anime="gsap" data-info-cle>${c.t('introuvable.texte')}</p>
      <p data-anime="gsap">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('contact', { ancre: 'devis', classe: 'bouton bouton--contour', texte: c.t('commun.devisLien') })}</p>
    </div>
  </div>
</section>
`;

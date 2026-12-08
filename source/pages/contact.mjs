/* Contact : le devis d'abord. Formulaire en trois étapes (travaux, maison, coordonnées) avec récapitulatif collé à côté,
   où une échelle s'allonge selon le nombre d'étages (le formulaire actuel du client demande les étages « pour l'échelle »).
   Puis les coordonnées, les horaires, la zone. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'contact-equipe-784.webp' };

const radio = (c, nom, valeurs, prefixe, requis) => valeurs.map(([v, k], i) => html`<label class="choix"><input type="radio" name="${nom}" value="${v}"${requis && i === 0 ? ' required' : ''}><span>${c.t(`contact.form.${prefixe}${k}`)}</span></label>`);

export default (c) => html`
<section class="devis conteneur" id="debut" data-page-ouverture>
  <div class="devis-tete">
    <p class="surtitre" data-anime="gsap">${c.t('contact.tete.surtitre')}</p>
    <h1 data-anime="gsap">${c.t('contact.tete.titre')}</h1>
    <p class="ouv-page-intro" data-anime="gsap">${c.t('contact.tete.texte')}</p>
    <p class="devis-appel" data-anime="gsap"><a class="lien-tel" href="tel:${c.site.contact.telephoneLien}" data-action-principale>${c.t('contact.tete.appeler')}</a> <span class="ouv-info"><span class="pastille-statut" aria-hidden="true"></span><span data-statut data-info-cle>${c.t('commun.horaires')}</span></span></p>
  </div>
  <div class="devis-grille" id="devis">
    <form class="devis-form" data-formulaire data-etapes action="#" novalidate>
      <ol class="devis-progression" aria-hidden="true" data-anime="cascade">${[1, 2, 3].map((i) => html`<li data-pas="${i}"${i === 1 ? ' class="actif"' : ''}><span>${i}</span>${c.t(`contact.form.e${i}`)}</li>`)}</ol>
      <p class="devis-compte" aria-live="polite" data-compte data-modele="${c.s('contact.form.etapes')}">${c.t('contact.form.etapes', { n: 1 })}</p>
      <fieldset class="devis-etape" data-etape="1">
        <legend>${c.t('contact.form.e1')}</legend>
        <div class="champ"><p class="champ-titre" id="l-prestation">${c.t('contact.form.prestation')}</p>
          <div class="choix-grille" role="radiogroup" aria-labelledby="l-prestation">${radio(c, 'prestation', [['couverture', '1'], ['peinture', '2'], ['zinguerie', '3'], ['ravalement', '4'], ['charpente', '5']], 'p', true)}</div></div>
        <div class="champ"><p class="champ-titre" id="l-toiture">${c.t('contact.form.toiture')}</p>
          <div class="choix-grille" role="radiogroup" aria-labelledby="l-toiture">${radio(c, 'toiture', [['terre-cuite', '1'], ['beton', '2'], ['ardoise', '3'], ['zinc', '4'], ['autre', '5']], 't', false)}</div></div>
        <div class="champ"><label for="f-besoin">${c.t('contact.form.besoin')}</label><textarea id="f-besoin" name="besoin" rows="3" aria-describedby="a-besoin"></textarea><p class="champ-aide" id="a-besoin">${c.t('contact.form.besoinAide')}</p></div>
      </fieldset>
      <fieldset class="devis-etape" data-etape="2" hidden>
        <legend>${c.t('contact.form.e2')}</legend>
        <div class="champ"><p class="champ-titre" id="l-etages">${c.t('contact.form.etages')}</p>
          <div class="choix-grille choix-grille--4" role="radiogroup" aria-labelledby="l-etages" aria-describedby="a-etages">${radio(c, 'etages', [['0', '0'], ['1', '1'], ['2', '2'], ['3', '3']], 'etage', true)}</div>
          <p class="champ-aide" id="a-etages">${c.t('contact.form.etagesAide')}</p></div>
        <div class="champ"><label for="f-adresse">${c.t('contact.form.adresse')}</label><input id="f-adresse" name="adresse" autocomplete="street-address"></div>
        <div class="champ-ligne">
          <div class="champ"><label for="f-ville">${c.t('contact.form.ville')}</label><input id="f-ville" name="ville" autocomplete="address-level2" required></div>
          <div class="champ"><label for="f-cp">${c.t('contact.form.cp')}</label><input id="f-cp" name="cp" inputmode="numeric" autocomplete="postal-code"></div>
        </div>
      </fieldset>
      <fieldset class="devis-etape" data-etape="3" hidden>
        <legend>${c.t('contact.form.e3')}</legend>
        <div class="champ"><label for="f-nom">${c.t('contact.form.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="f-tel">${c.t('contact.form.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel" required></div>
        <div class="champ"><label for="f-email">${c.t('contact.form.email')}</label><input id="f-email" name="email" type="email" autocomplete="email"></div>
        <div class="champ"><label for="f-message">${c.t('contact.form.message')}</label><textarea id="f-message" name="message" rows="3"></textarea></div>
        <p class="mention-donnees">${c.tb('contact.form.donnees')}</p>
      </fieldset>
      <div class="devis-boutons">
        <button type="button" class="bouton bouton--contour" data-precedent hidden>${c.t('contact.form.precedent')}</button>
        <button type="button" class="bouton" data-suivant>${c.t('contact.form.suivant')}</button>
        <button type="submit" class="bouton" data-envoyer hidden>${c.t('contact.form.envoyer')}</button>
      </div>
      <p class="devis-message" data-message-envoi data-texte="${c.s('contact.form.simule')}" role="status" tabindex="-1" hidden></p>
    </form>
    <aside class="devis-recap" aria-label="${c.s('contact.form.recap')}">
      <div class="recap-dessin" data-effet="echelle" data-iris-centre aria-hidden="true">
        <svg viewBox="0 0 240 240">
          <g class="re-maison"><path class="re-toit" d="M28 98 L120 36 L212 98 Z"/><rect class="re-mur" x="44" y="98" width="152" height="122"/><rect class="re-fenetre" x="66" y="122" width="30" height="34"/><rect class="re-fenetre" x="144" y="122" width="30" height="34"/><rect class="re-porte" x="104" y="168" width="32" height="52"/></g>
          <g class="re-echelle"><rect x="210" y="0" width="5" height="240"/><rect x="232" y="0" width="5" height="240"/>${Array.from({ length: 13 }, (_, i) => html`<rect x="212" y="${10 + i * 18}" width="24" height="4"/>`)}</g>
          <line class="re-sol" x1="0" y1="220" x2="240" y2="220"/>
        </svg>
      </div>
      <p class="recap-titre">${c.t('contact.form.recap')}</p>
      <p class="recap-echelle" data-echelle-texte data-modele="${c.s('contact.form.echelle')}" data-defaut="${c.s('contact.form.etagesAide')}">${c.t('contact.form.etagesAide')}</p>
      <p class="recap-vide" data-recap-vide>${c.t('contact.form.recapVide')}</p>
      <dl class="recap-liste" data-recap hidden></dl>
    </aside>
  </div>
</section>

<section class="infos fond-zinc" id="coordonnees">
  <div class="conteneur infos-grille">
    ${c.media({ nom: 'contact-equipe', alt: c.s('contact.infos.alt'), classe: 'infos-photo', sizes: '(max-width: 760px) 100vw, 32vw', ratio: '4 / 5', attrs: 'data-anime="rideau"' })}
    <div>
      <h2 data-anime="lignes">${c.t('contact.infos.titre')}</h2>
      <dl class="infos-liste" data-anime="cascade">
        <div><dt>${c.t('contact.infos.telephone')}</dt><dd><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></dd></div>
        <div><dt>${c.t('contact.infos.horaires')}</dt><dd>${c.t('commun.horaires')}</dd></div>
        <div><dt>${c.t('contact.infos.adresse')}</dt><dd>${c.site.contact.adresse}</dd></div>
        <div><dt>${c.t('contact.infos.zone')}</dt><dd>${c.t('commun.zone')}</dd></div>
      </dl>
    </div>
  </div>
</section>
`;

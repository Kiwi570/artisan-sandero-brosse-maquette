/* Effets des pages intérieures d'Artisan Sandero. Chacun porte data-effet="nom" dans sa page. */
const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Allume un élément (classe .allume) quand il entre à l'écran, une seule fois. */
function allumer(el, seuil = 0.3, marge = '0px 0px -10% 0px') {
  if (!el) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { el.classList.add('allume'); io.disconnect(); } }), { threshold: seuil, rootMargin: marge });
  io.observe(el);
}

/* Ouverture des pages intérieures : titre et textes montent pendant que l'intro s'ouvre ou que le voile se retire. */
function ouvertures() {
  $$('[data-page-ouverture]').forEach((sec) => {
    const els = $$('[data-anime="gsap"]', sec);
    sec.__ouvrir = (tl, t) => {
      if (!gsap || !els.length) return;
      const de = { y: 26, opacity: 0 }, vers = { y: 0, opacity: 1, duration: 0.7, stagger: 0.09, ease: 'power3.out' };
      if (tl) tl.fromTo(els, de, vers, t); else gsap.fromTo(els, de, { ...vers, delay: t });
      sec.classList.add('ouverte');
    };
    sec.__final = () => { if (gsap) gsap.set(els, { opacity: 1, y: 0 }); sec.classList.add('ouverte'); };
  });
}

/* Couverture : la rangée de tuiles de l'ouverture se pose ; les barres de durée de vie poussent. */
function rangs() { const r = $('[data-effet="rangs"]'); if (r) requestAnimationFrame(() => setTimeout(() => r.classList.add('allume'), 400)); }
function durees() { allumer($('[data-effet="durees"]'), 0.35); }

/* Façades : la façade dessinée suit les cinq étapes du ravalement (diagnostic à la loupe, nettoyage, fissures rebouchées,
   enduit, peinture bande par bande). */
function bandesFacade() {
  const dessin = $('[data-effet="bandes-facade"]');
  if (!dessin) return;
  const etapes = $$('.rv-etape'), legende = $('[data-rv-legende]', dessin);
  const noms = [legende ? legende.dataset.avant : '', ...etapes.map((e) => e.querySelector('h3').textContent.trim())];
  let courant = -1;
  const regler = (p) => {
    const n = p <= 0.02 ? 0 : Math.min(5, 1 + Math.floor(p * 5));
    if (n === courant) return;
    courant = n;
    dessin.dataset.etape = n;
    etapes.forEach((e, i) => e.classList.toggle('actif', i === n - 1));
    if (legende) legende.textContent = noms[n];
  };
  if (!ST()) { regler(1); return; }
  ST().create({ trigger: '.rv-etapes', start: 'top 72%', end: 'bottom 50%', onUpdate: (s) => regler(s.progress), onRefresh: (s) => regler(s.progress) });
  regler(0);
}

/* Finitions : un rouleau passe sur chaque échantillon et révèle sa texture. */
function rouleau() { allumer($('[data-effet="rouleau"]'), 0.35); }

/* Zinguerie : deux gouttes courent dans la gouttière dessinée (animation CSS, arrêtée hors écran). */
function goutte() {
  const g = $('[data-effet="goutte"]');
  if (!g) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => g.classList.toggle('hors-ecran', !e.isIntersecting)));
  io.observe(g);
}
function signes() { allumer($('[data-effet="signes"]'), 0.4); }

/* Charpente : les chevrons abîmés sont remplacés un à un au défilement. */
function chevrons() {
  const d = $('[data-effet="chevrons"]');
  if (!d) return;
  const abimes = $$('.ch-abime', d);
  if (!ST()) { abimes.forEach((a) => a.classList.add('neuf')); return; }
  ST().create({ trigger: d, start: 'top 80%', end: 'bottom 35%', scrub: 0.3,
    onUpdate: (s) => abimes.forEach((a, i) => a.classList.toggle('neuf', s.progress > (i + 0.6) / (abimes.length + 0.6))),
    onRefresh: (s) => abimes.forEach((a, i) => a.classList.toggle('neuf', s.progress > (i + 0.6) / (abimes.length + 0.6))) });
}

/* 404 : la tuile glisse dans l'herbe et se pose. */
function saisons() { allumer($('[data-effet="saisons"]'), 0.5); }

function tuile404() { const m = $('[data-effet="tuile-404"]'); if (m) setTimeout(() => m.classList.add('allume'), 300); }

/* Devis en trois étapes, récapitulatif en direct, échelle qui s'allonge selon les étages. */
function devis() {
  const f = $('form[data-etapes]');
  if (!f) return;
  const etapes = $$('[data-etape]', f), pas = $$('[data-pas]', f);
  const prec = $('[data-precedent]', f), suiv = $('[data-suivant]', f), envoi = $('[data-envoyer]', f);
  const compte = $('[data-compte]', f), recap = $('[data-recap]'), echelle = $('[data-effet="echelle"]'), echelleTxt = $('[data-echelle-texte]');
  let n = 1;
  const libelle = (input) => input.closest('label')?.querySelector('span')?.textContent.trim() || input.value;
  const afficher = (k, focus) => {
    n = k;
    etapes.forEach((e) => { e.hidden = +e.dataset.etape !== n; });
    pas.forEach((p) => { p.classList.toggle('actif', +p.dataset.pas === n); p.classList.toggle('fait', +p.dataset.pas < n); });
    prec.hidden = n === 1; suiv.hidden = n === 3; envoi.hidden = n !== 3;
    compte.textContent = compte.dataset.modele.replace('{n}', n);
    if (focus) etapes[n - 1].querySelector('input, textarea, select')?.focus();
  };
  const erreur = (champ, message) => {
    const zone = champ.closest('.champ');
    let p = zone.querySelector('.champ-erreur');
    if (!message) { if (p) p.textContent = ''; return; }
    if (!p) { p = document.createElement('p'); p.className = 'champ-erreur'; p.setAttribute('aria-live', 'polite'); zone.appendChild(p); }
    p.textContent = message;
  };
  const valider = () => {
    const e = etapes[n - 1]; let premier = null;
    const groupes = new Set($$('input[type="radio"][required]', e).map((r) => r.name));
    groupes.forEach((nom) => { const r = $(`input[name="${nom}"]`, e); const ok = !!$(`input[name="${nom}"]:checked`, e); erreur(r, ok ? '' : 'Choisissez une réponse.'); if (!ok && !premier) premier = r; });
    $$('input:not([type="radio"])[required], textarea[required]', e).forEach((c) => { const ok = c.value.trim() !== ''; erreur(c, ok ? '' : 'Ce champ est à remplir.'); if (ok) c.removeAttribute('aria-invalid'); else c.setAttribute('aria-invalid', 'true'); if (!ok && !premier) premier = c; });
    if (premier) premier.focus();
    return !premier;
  };
  const majRecap = () => {
    const lignes = [];
    const p = $('input[name="prestation"]:checked', f), t = $('input[name="toiture"]:checked', f), e = $('input[name="etages"]:checked', f);
    if (p) lignes.push(['Prestation', libelle(p)]);
    if (t) lignes.push(['Toiture', libelle(t)]);
    if (e) lignes.push(['Maison', libelle(e)]);
    const ville = $('#f-ville', f).value.trim(); if (ville) lignes.push(['Ville', ville]);
    const besoin = $('#f-besoin', f).value.trim(); if (besoin) lignes.push(['Besoin', besoin.length > 80 ? besoin.slice(0, 78) + '…' : besoin]);
    recap.replaceChildren(...lignes.map(([k, v]) => {
      const g = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = k; dd.textContent = v; g.append(dt, dd); return g;
    }));
    recap.hidden = !lignes.length;
    $('[data-recap-vide]').hidden = !!lignes.length;
    const niveaux = e ? +e.value : -1;
    echelle.style.setProperty('--etages', niveaux < 0 ? 0 : niveaux);
    echelle.classList.toggle('choisi', niveaux >= 0);
    echelleTxt.textContent = e ? echelleTxt.dataset.modele.replace('{e}', libelle(e).toLowerCase()) : echelleTxt.dataset.defaut;
  };
  suiv.addEventListener('click', () => { if (valider()) { afficher(n + 1, true); f.scrollIntoView({ block: 'start' }); } });
  prec.addEventListener('click', () => afficher(n - 1, true));
  f.addEventListener('input', majRecap); f.addEventListener('change', majRecap);
  afficher(1, false);
  majRecap();
  /* L'échelle se dresse contre la maison à l'arrivée sur la page. */
  setTimeout(() => echelle.classList.add('dressee'), 700);
}

export function initPages() {
  ouvertures();
  rangs(); durees(); bandesFacade(); rouleau(); goutte(); signes(); chevrons(); saisons(); tuile404(); devis();
}

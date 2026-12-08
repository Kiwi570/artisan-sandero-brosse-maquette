/* Effets propres à Artisan Sandero. Le socle gère l'ouverture, le voile, l'en-tête, les boucles et la bibliothèque d'effets
   (lignes, cascade, parallaxe…). Chaque effet propre porte data-effet="nom-du-plan" dans les pages. */
import { demarrer, boucle, versObjet } from './socle/index.js?v=3';
import { initBrosse } from './brosse.js?v=3';
import { initPages } from './pages.js?v=3';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Statut d'ouverture, à l'heure de Taverny (lundi au samedi, 8 h à 20 h). */
function statut() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date()).map((x) => [x.type, x.value]));
  const jours = { 'lun.': 1, 'mar.': 2, 'mer.': 3, 'jeu.': 4, 'ven.': 5, 'sam.': 6, 'dim.': 0 };
  const j = jours[p.weekday] ?? new Date().getDay(), m = (+p.hour) * 60 + (+p.minute);
  let texte, ouvert = false;
  if (j >= 1 && j <= 6 && m >= 480 && m < 1200) { texte = 'Ouvert aujourd’hui jusqu’à 20 h'; ouvert = true; }
  else if (j >= 1 && j <= 6 && m < 480) texte = 'Joignable aujourd’hui dès 8 h';
  else if (j >= 1 && j <= 5) texte = 'Joignable demain dès 8 h';
  else texte = 'Joignable lundi dès 8 h';
  document.documentElement.classList.toggle('ferme-maintenant', !ouvert);
  $$('[data-statut]').forEach((el) => { el.textContent = texte; });
}

/* Ouverture de l'accueil : la photo respire, une ombre de nuage passe. */
function respire() {
  const media = $('.ouv-accueil [data-effet="respire"]');
  if (!media) return;
  const img = media.querySelector('img'), ombre = $('.ouv-ombre');
  const petit = matchMedia('(max-width: 760px)');
  boucle(media, (dt, t) => {
    const a = petit.matches ? 0.06 : 0.035;
    const s = 1 + a + Math.sin(t * 0.45) * a;
    img.style.transform = `scale(${s.toFixed(4)}) translateX(${(Math.sin(t * 0.3) * a * 30).toFixed(2)}%)`;
    if (ombre) ombre.style.setProperty('--nuage-x', `${(((t * 7) % 140) - 20).toFixed(1)}%`);
  });
}

/* Index des métiers : la photo du métier actif glisse dans la colonne collante. */
function indexPhoto() {
  const items = $$('.metier'), photos = $$('[data-metier-photo]');
  if (!items.length || !photos.length) return;
  const activer = (i) => {
    items.forEach((li, k) => li.classList.toggle('actif', k === i));
    photos.forEach((ph, k) => ph.classList.toggle('actif', k === i));
  };
  items.forEach((li, i) => li.querySelector('a').addEventListener('pointerenter', () => activer(i)));
  if (ST()) {
    const section = $('.metiers');
    ST().create({
      trigger: section.querySelector('.metiers-liste'), start: 'top 60%', end: 'bottom 60%',
      onUpdate: (s) => activer(Math.min(items.length - 1, Math.floor(s.progress * items.length))),
      onRefresh: (s) => activer(Math.min(items.length - 1, Math.floor(s.progress * items.length))),
    });
  }
  activer(0);
}

/* Preuves : les labels se posent comme des tampons. */
function tampons() {
  const liste = $('[data-effet="tampons"]');
  if (!liste || !gsap || !ST()) return;
  const labels = $$('.label', liste);
  gsap.set(labels, { opacity: 0, scale: 1.35, rotation: (i) => (i % 2 ? 3 : -3) });
  let fait = false;
  ST().create({ trigger: '.preuves', start: 'top 55%', onEnter: () => {
    if (fait) return; fait = true;
    gsap.to(labels, { opacity: 1, scale: 1, rotation: 0, duration: 0.42, ease: 'back.out(2.2)', stagger: 0.16 });
  } });
}

/* Méthode : un solin en zinc se trace au défilement, les étapes s'allument quand il les atteint. */
function solin() {
  const piste = $('[data-effet="solin"]');
  if (!piste || !gsap || !ST()) return;
  const trait = piste.querySelector('.solin-trait'), etapes = $$('.etape', piste);
  const longueur = 1300;
  trait.setAttribute('pathLength', longueur);
  gsap.set(trait, { strokeDasharray: longueur, strokeDashoffset: longueur });
  ST().create({
    trigger: piste, start: 'top 80%', end: 'bottom 55%', scrub: 0.6,
    onUpdate: (s) => {
      gsap.set(trait, { strokeDashoffset: longueur * (1 - s.progress) });
      etapes.forEach((e, i) => { if (s.progress >= i / etapes.length - 0.02) e.classList.add('allume'); });
    },
    onRefresh: (s) => etapes.forEach((e, i) => { if (s.progress >= i / etapes.length - 0.02) e.classList.add('allume'); }),
  });
}

/* Avis : les étoiles s'allument une à une quand la carte entre. */
function etoiles() {
  const cartes = $$('.avis-carte');
  if (!cartes.length) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('allume'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  cartes.forEach((c) => io.observe(c));
}

/* Zone : les communes apparaissent depuis Taverny, au rythme de l'onde. */
function ondeTaverny() {
  const carte = $('[data-effet="onde-taverny"]');
  if (!carte) return;
  $$('.zone-ville', carte).forEach((v, i) => v.style.setProperty('--d', i * 260));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { carte.classList.add('allume'); io.disconnect(); } }), { threshold: 0.35 });
  io.observe(carte);
}

const LIGNES = '.ouv-accueil .ouv-ligne';
const AUTRES = '.ouv-accueil .surtitre, .ouv-accueil .ouv-intro, .ouv-accueil .ouv-actions, .ouv-accueil .ouv-info, .ouv-accueil .ouv-labels';

demarrer({
  preparer() {
    statut();
    setInterval(statut, 60000);
    respire();
    indexPhoto();
    tampons();
    solin();
    etoiles();
    ondeTaverny();
    initBrosse();
    initPages();
  },
  /* Intro (2,3 s) : une rangée de tuiles se pose, le logo et le nom apparaissent, puis le logo glisse jusqu'à la photo
     d'ouverture et le panneau s'ouvre sur elle. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-toit span', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, stagger: 0.04, ease: 'back.out(1.8)' }, 0.02)
      .fromTo('.ouverture-logo', { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.35 }, 0.3)
      .fromTo('.ouverture-nom, .ouverture-ligne', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.07 }, 0.36)
      .to('.ouverture-toit, .ouverture-nom, .ouverture-ligne', { opacity: 0, duration: 0.22 }, 0.82);
    versObjet(tl, { a: 0.85, ouverture: 0.7 });
    if ($(LIGNES)) {
      tl.set('.ouv-titre', { opacity: 1 }, 1.25)
        .fromTo(LIGNES, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, 1.25)
        .fromTo(AUTRES, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.06 }, 1.4);
    }
    $$('[data-page-ouverture]').forEach((el) => el.__ouvrir && el.__ouvrir(tl, 1.25));
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.ouv-titre, .ouv-accueil [data-anime="gsap"]', { opacity: 1 });
    gsap.set(LIGNES + ', ' + AUTRES, { opacity: 1, y: 0 });
    $$('[data-page-ouverture]').forEach((el) => el.__final && el.__final());
  },
  arrivee() {
    if (!gsap) return;
    if ($(LIGNES)) {
      gsap.set('.ouv-titre', { opacity: 1 });
      gsap.fromTo(LIGNES, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out', delay: 0.12 });
      gsap.fromTo(AUTRES, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, delay: 0.3 });
    }
    $$('[data-page-ouverture]').forEach((el) => el.__ouvrir && el.__ouvrir(null, 0.12));
  },
});

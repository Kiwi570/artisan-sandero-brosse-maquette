/* Moment de l'accueil : « Coup de brosse ».
   Un toit de tuiles dessiné en code, couvert de mousse. Le visiteur le frotte (souris : en passant ; doigt : en glissant de gauche
   à droite, le défilement vertical reste libre). La jauge suit la part du toit nettoyée ; à 80 %, le reste part, l'hydrofuge est
   posé (un reflet passe) et la pluie perle sur les tuiles, file dans les canaux et tombe dans la gouttière.
   La brosse fait un passage seule pour inviter quand le visiteur s'attarde ; la démonstration s'arrête au premier geste.
   Données réelles : brosse adaptée, jamais de haute pression ; hydrofuge Dalep ; vérification une fois par an. */
import { boucle } from './socle/index.js?v=3';

const COLS = 40, ROWS = 26, SEUIL = 0.8;
const alea = (a, b) => a + Math.random() * (b - a);

export function initBrosse() {
  const scene = document.querySelector('[data-brosse]');
  if (!scene) return;
  const canvas = scene.querySelector('canvas');
  const cadre = scene.querySelector('.brosse-cadre') || scene;
  const ctx = canvas.getContext('2d');
  const section = scene.closest('section');
  const pctEl = scene.querySelector('[data-brosse-pct]');
  const barreEl = scene.querySelector('[data-brosse-barre]');
  const annonce = scene.querySelector('[data-brosse-annonce]');
  const btnTout = scene.querySelector('[data-brosse-tout]');
  const btnRe = scene.querySelector('[data-brosse-recommencer]');
  const reperes = [...section.querySelectorAll('[data-repere-brosse]')];
  const texteFinal = section.dataset.texteFinal || 'Toit propre : l\'hydrofuge est posé, la pluie perle.';

  const toit = document.createElement('canvas'), tctx = toit.getContext('2d');
  const mousse = document.createElement('canvas'), mctx = mousse.getContext('2d');
  let W = 0, H = 0, dpr = 1, haut = 0, bas = 0, canal = 40;
  let grille = new Uint8Array(COLS * ROWS), total = 1, propres = 0;
  let etape = 'sale', fondu = 1, reflet = -1, brillance = 0, eau = 0;
  let sale = true, demoFaite = false, demoActive = false, touche = false, actifTouche = false;
  const brosse = { x: -999, y: -999, vx: 0, angle: 0, visible: false, taille: 120 };
  let dernier = null;
  const debris = [], gouttes = [], perles = [];
  let attente = 0, visible = false;

  /* ---------- Dessin du toit propre ---------- */
  function dessinerToit() {
    toit.width = mousse.width = canvas.width = Math.round(W * dpr);
    toit.height = mousse.height = canvas.height = Math.round(H * dpr);
    tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    haut = Math.round(H * 0.1); bas = Math.round(H * 0.88);
    // Ciel.
    const ciel = tctx.createLinearGradient(0, 0, 0, haut);
    ciel.addColorStop(0, '#bcd3e0'); ciel.addColorStop(1, '#e9f0f3');
    tctx.fillStyle = ciel; tctx.fillRect(0, 0, W, haut + 4);
    // Tuiles : canaux verticaux, rangs plus bas en bas (léger effet de profondeur).
    canal = Math.max(34, Math.min(66, W / 13));
    let y = haut, rang = 0;
    while (y < bas) {
      const t = (y - haut) / (bas - haut);
      const h = canal * (0.72 + 0.32 * t);
      const decal = 0;
      for (let x = -canal + decal; x < W + canal; x += canal) {
        const v = alea(-10, 10);
        const g = tctx.createLinearGradient(x, 0, x + canal, 0);
        g.addColorStop(0, `hsl(${16 + v * 0.2} 52% ${30 + v * 0.3}%)`);
        g.addColorStop(0.28, `hsl(${17 + v * 0.2} 58% ${47 + v * 0.4}%)`);
        g.addColorStop(0.5, `hsl(${18 + v * 0.2} 60% ${53 + v * 0.4}%)`);
        g.addColorStop(0.74, `hsl(${17 + v * 0.2} 56% ${44 + v * 0.4}%)`);
        g.addColorStop(1, `hsl(${15 + v * 0.2} 50% ${27 + v * 0.3}%)`);
        tctx.fillStyle = g;
        tctx.beginPath();
        tctx.moveTo(x, y);
        tctx.lineTo(x + canal, y);
        tctx.lineTo(x + canal, y + h);
        tctx.quadraticCurveTo(x + canal / 2, y + h + h * 0.28, x, y + h);
        tctx.closePath(); tctx.fill();
        // Grain de la terre cuite et léger reflet sur le dos de la tuile.
        tctx.fillStyle = 'rgba(255,236,220,.16)';
        tctx.fillRect(x + canal * 0.42, y + h * 0.08, canal * 0.08, h * 0.8);
        for (let k = 0; k < 6; k++) { tctx.fillStyle = Math.random() < 0.5 ? 'rgba(60,20,8,.16)' : 'rgba(255,220,190,.14)'; tctx.fillRect(x + Math.random() * canal, y + Math.random() * h, 1.6, 1.6); }
      }
      // Ombre portée du rang du dessus.
      const o = tctx.createLinearGradient(0, y, 0, y + h * 0.35);
      o.addColorStop(0, 'rgba(40,16,8,.45)'); o.addColorStop(1, 'rgba(40,16,8,0)');
      tctx.fillStyle = o; tctx.fillRect(0, y, W, h * 0.35);
      y += h; rang++;
    }
    // Faîtage.
    for (let x = -10; x < W + 40; x += canal * 0.9) {
      const g = tctx.createLinearGradient(0, haut - 14, 0, haut + 14);
      g.addColorStop(0, '#c4643c'); g.addColorStop(1, '#7a3018');
      tctx.fillStyle = g;
      tctx.beginPath(); tctx.ellipse(x, haut, canal * 0.52, 13, 0, Math.PI, 0); tctx.lineTo(x + canal * 0.52, haut + 6); tctx.lineTo(x - canal * 0.52, haut + 6); tctx.fill();
    }
    // Gouttière en zinc, bandeau et descente.
    const gh = Math.max(18, H * 0.045);
    const z = tctx.createLinearGradient(0, bas, 0, bas + gh);
    z.addColorStop(0, '#6f787d'); z.addColorStop(0.35, '#dfe4e6'); z.addColorStop(0.7, '#a7b0b5'); z.addColorStop(1, '#5d666b');
    tctx.fillStyle = '#e4e7e6'; tctx.fillRect(0, bas + gh * 0.6, W, H - bas);
    tctx.fillStyle = z; tctx.beginPath(); tctx.roundRect(0, bas, W, gh, [0, 0, gh / 2, gh / 2]); tctx.fill();
    const dx = W - Math.max(46, W * 0.07);
    const dz = tctx.createLinearGradient(dx, 0, dx + 22, 0);
    dz.addColorStop(0, '#6f787d'); dz.addColorStop(0.5, '#e1e5e7'); dz.addColorStop(1, '#6f787d');
    tctx.fillStyle = dz; tctx.fillRect(dx, bas + gh * 0.5, 22, H - bas);
  }

  /* ---------- Mousse ---------- */
  const VERTS = ['#4f5b25', '#64712d', '#7b8a35', '#93a03f', '#5b6a2a', '#3f4a1f'];
  function dessinerMousse() {
    mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    mctx.globalCompositeOperation = 'source-over';
    mctx.clearRect(0, 0, W, H);
    // Film sombre : la tuile encrassée.
    mctx.fillStyle = 'rgba(58,68,30,.6)';
    mctx.fillRect(0, haut - 6, W, bas - haut + 8);
    // Coussins de mousse le long du bas de chaque rang (là où l'eau stagne), plus quelques touffes isolées.
    const k = W < 600 ? 0.8 : 1;
    let y = haut;
    while (y < bas) {
      const t = (y - haut) / (bas - haut), h = canal * (0.72 + 0.32 * t);
      for (let x = -canal; x < W + canal; x += canal) {
        const coussins = 2 + ((Math.random() * 3) | 0);
        for (let c = 0; c < coussins; c++) {
          const cx = x + alea(0.05, 0.95) * canal, cy = y + h * alea(0.35, 1.05), rayon = alea(6, 14) * k;
          const n = 16 + ((Math.random() * 18) | 0);
          for (let i = 0; i < n; i++) {
            const a = Math.random() * Math.PI * 2, d = Math.abs(alea(-1, 1) * alea(0, 1)) * rayon;
            mctx.fillStyle = VERTS[(Math.random() * VERTS.length) | 0];
            mctx.beginPath(); mctx.arc(cx + Math.cos(a) * d * 1.6, cy + Math.sin(a) * d * 0.7, alea(1.6, 3.6) * k, 0, Math.PI * 2); mctx.fill();
          }
          mctx.fillStyle = 'rgba(178,196,96,.55)';
          mctx.beginPath(); mctx.ellipse(cx - rayon * 0.2, cy - rayon * 0.25, rayon * 0.7, rayon * 0.3, 0, 0, Math.PI * 2); mctx.fill();
        }
        // Lichens : petites taches pâles, rares.
        if (Math.random() < 0.08) {
          const lx = x + alea(0.2, 0.8) * canal, ly = y + h * alea(0.15, 0.6), r = alea(2, 4.5) * k;
          mctx.fillStyle = 'rgba(222,160,46,.85)';
          for (let i = 0; i < 6; i++) { mctx.beginPath(); mctx.arc(lx + alea(-r, r), ly + alea(-r, r) * 0.6, r * alea(0.3, 0.7), 0, Math.PI * 2); mctx.fill(); }
        }
        if (Math.random() < 0.22) {
          const lx = x + alea(0.2, 0.8) * canal, ly = y + h * alea(0.15, 0.6), r = alea(2.5, 5.5) * k;
          mctx.fillStyle = 'rgba(205,206,170,.75)';
          for (let i = 0; i < 5; i++) { mctx.beginPath(); mctx.arc(lx + alea(-r, r), ly + alea(-r, r) * 0.6, r * alea(0.4, 0.8), 0, Math.PI * 2); mctx.fill(); }
        }
      }
      y += h;
    }
    // Les cases déjà nettoyées le restent après un redimensionnement.
    mctx.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < grille.length; i++) if (grille[i] === 2) effacerCase(i);
  }
  const caseW = () => W / COLS, caseH = () => (bas - haut) / ROWS;
  function effacerCase(i) {
    const cx = i % COLS, cy = (i / COLS) | 0;
    mctx.fillStyle = '#000';
    mctx.fillRect(cx * caseW() - 1, haut + cy * caseH() - 1, caseW() + 2, caseH() + 2);
  }

  /* ---------- Nettoyage ---------- */
  function frotter(x0, y0, x1, y1) {
    const rx = brosse.taille * 0.5, ry = brosse.taille * 0.2;
    const d = Math.hypot(x1 - x0, y1 - y0), pas = Math.max(1, Math.ceil(d / (ry * 0.8)));
    mctx.globalCompositeOperation = 'destination-out';
    for (let s = 0; s <= pas; s++) {
      const x = x0 + ((x1 - x0) * s) / pas, y = y0 + ((y1 - y0) * s) / pas;
      mctx.save(); mctx.translate(x, y + ry * 0.6); mctx.rotate(brosse.angle);
      const g = mctx.createRadialGradient(0, 0, ry * 0.4, 0, 0, rx);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.7, 'rgba(0,0,0,.9)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      mctx.fillStyle = g; mctx.scale(1, ry / rx * 1.6); mctx.beginPath(); mctx.arc(0, 0, rx, 0, Math.PI * 2); mctx.fill();
      mctx.restore();
      marquer(x, y + ry * 0.6, rx * 0.92, ry * 1.5);
    }
    if (d > 2 && debris.length < 140) for (let k = 0; k < Math.min(4, d / 6); k++) debris.push({ x: x1 + alea(-rx, rx) * 0.8, y: y1 + ry, vx: alea(-120, 120) + (x1 - x0) * 4, vy: alea(-220, -60), r: alea(1.5, 3.5), c: VERTS[(Math.random() * VERTS.length) | 0], vie: 1 });
    sale = true;
  }
  function marquer(x, y, rx, ry) {
    const cw = caseW(), ch = caseH();
    const c0 = Math.max(0, Math.floor((x - rx) / cw)), c1 = Math.min(COLS - 1, Math.floor((x + rx) / cw));
    const l0 = Math.max(0, Math.floor((y - ry - haut) / ch)), l1 = Math.min(ROWS - 1, Math.floor((y + ry - haut) / ch));
    let change = false;
    for (let l = l0; l <= l1; l++) for (let c = c0; c <= c1; c++) {
      const i = l * COLS + c;
      if (grille[i] !== 1) continue;
      const px = (c + 0.5) * cw, py = haut + (l + 0.5) * ch;
      if (((px - x) / rx) ** 2 + ((py - y) / ry) ** 2 <= 1) { grille[i] = 2; propres++; change = true; }
    }
    if (change) majJauge();
  }
  function majJauge() {
    const p = etape === 'sale' ? propres / total : 1;
    const n = Math.min(100, Math.round(p * 100));
    pctEl.textContent = `${n} %`;
    barreEl.style.transform = `scaleX(${p})`;
    if (etape === 'sale' && p >= SEUIL) finir();
  }

  /* ---------- Fin : le reste part, l'hydrofuge, la pluie ---------- */
  function finir() {
    if (etape !== 'sale') return;
    etape = 'fondu'; fondu = 1;
    actif(2);
    btnTout.hidden = true;
  }
  function actif(n) { reperes.forEach((li) => li.classList.toggle('actif', +li.dataset.repereBrosse === n)); }
  function recommencer() {
    grille.fill(1); propres = 0; etape = 'sale'; fondu = 1; reflet = -1; brillance = 0; eau = 0;
    gouttes.length = perles.length = 0;
    dessinerMousse(); majJauge(); actif(1);
    btnTout.hidden = false; btnRe.hidden = true; annonce.textContent = '';
    sale = true;
  }

  /* ---------- Rendu ---------- */
  function dessinerBrosse() {
    if (!brosse.visible) return;
    const t = brosse.taille, h = t * 0.3;
    ctx.save(); ctx.translate(brosse.x, brosse.y); ctx.rotate(brosse.angle);
    // Manche.
    ctx.strokeStyle = '#1b232a'; ctx.lineWidth = Math.max(6, t * 0.07); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(t * 0.05, -h * 0.4); ctx.lineTo(t * 0.42, -t * 0.95); ctx.stroke();
    ctx.strokeStyle = '#2f80c9'; ctx.lineWidth = Math.max(4, t * 0.045);
    ctx.beginPath(); ctx.moveTo(t * 0.05, -h * 0.4); ctx.lineTo(t * 0.16, -t * 0.32); ctx.stroke();
    // Poils métalliques.
    ctx.strokeStyle = '#c9cfd3'; ctx.lineWidth = 1.4;
    for (let i = 0; i < 22; i++) { const x = -t / 2 + 6 + (i * (t - 12)) / 21; ctx.beginPath(); ctx.moveTo(x, h * 0.2); ctx.lineTo(x + Math.sin(i * 7.3) * 1.5, h * 0.82); ctx.stroke(); }
    // Tête bleue.
    ctx.fillStyle = '#1f7fd1'; ctx.beginPath(); ctx.roundRect(-t / 2, -h * 0.55, t, h * 0.78, h * 0.3); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.beginPath(); ctx.roundRect(-t / 2 + 6, -h * 0.48, t - 12, h * 0.18, h * 0.1); ctx.fill();
    ctx.restore();
  }
  function rendre(dt) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(toit, 0, 0, W, H);
    if (etape !== 'pluie' || fondu > 0) { ctx.globalAlpha = fondu; ctx.drawImage(mousse, 0, 0, W, H); ctx.globalAlpha = 1; }
    if (brillance > 0) {
      const g = ctx.createLinearGradient(0, haut, 0, bas);
      g.addColorStop(0, `rgba(255,255,255,${0.16 * brillance})`); g.addColorStop(1, `rgba(255,255,255,${0.04 * brillance})`);
      ctx.fillStyle = g; ctx.fillRect(0, haut, W, bas - haut);
    }
    if (reflet >= 0 && reflet <= 1.3) {
      const y = haut + (bas - haut + 200) * reflet - 100;
      const g = ctx.createLinearGradient(0, y - 90, 0, y + 90);
      g.addColorStop(0, 'rgba(190,225,255,0)'); g.addColorStop(0.5, 'rgba(210,235,255,.55)'); g.addColorStop(1, 'rgba(190,225,255,0)');
      ctx.fillStyle = g; ctx.fillRect(0, Math.max(haut, y - 90), W, 180);
    }
    // Pluie : traits qui tombent, perles qui glissent dans les canaux.
    ctx.strokeStyle = 'rgba(220,235,245,.75)'; ctx.lineWidth = 1.4;
    for (const g of gouttes) { ctx.beginPath(); ctx.moveTo(g.x, g.y - 16); ctx.lineTo(g.x, g.y); ctx.stroke(); }
    for (const p of perles) {
      ctx.fillStyle = 'rgba(60,20,8,.25)'; ctx.beginPath(); ctx.ellipse(p.x + 1, p.y + 2, p.r, p.r * 1.1, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(170,210,232,.7)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r, p.r * 1.15, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.beginPath(); ctx.arc(p.x - p.r * 0.35, p.y - p.r * 0.4, p.r * 0.38, 0, Math.PI * 2); ctx.fill();
    }
    if (eau > 0) { ctx.fillStyle = `rgba(160,205,230,${0.6 * eau})`; ctx.fillRect(0, bas + 3, W, 4); }
    for (const d of debris) { ctx.globalAlpha = Math.max(0, d.vie); ctx.fillStyle = d.c; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalAlpha = 1;
    dessinerBrosse();
  }

  function avancer(dt) {
    let anime = false;
    for (let i = debris.length - 1; i >= 0; i--) { const d = debris[i]; d.vy += 900 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.vie -= dt * 1.4; if (d.vie <= 0 || d.y > H) debris.splice(i, 1); }
    if (debris.length) anime = true;
    if (etape === 'fondu') {
      fondu = Math.max(0, fondu - dt / 0.7); anime = true;
      if (fondu === 0) { etape = 'hydro'; reflet = 0; for (let i = 0; i < grille.length; i++) if (grille[i] === 1) { grille[i] = 2; propres++; } majJauge(); }
    } else if (etape === 'hydro') {
      reflet += dt / 1.3; brillance = Math.min(1, reflet); anime = true;
      if (reflet > 1.3) { etape = 'pluie'; reflet = -1; actif(3); btnRe.hidden = false; annonce.textContent = texteFinal; if (!dernier) brosse.visible = false; }
    }
    if (etape === 'pluie' || etape === 'hydro') {
      anime = true;
      if (gouttes.length < (W < 600 ? 14 : 26) && Math.random() < dt * 24) gouttes.push({ x: Math.random() * W, y: -20, vy: alea(700, 950), stop: haut + Math.random() * (bas - haut) * 0.9 });
      for (let i = gouttes.length - 1; i >= 0; i--) {
        const g = gouttes[i]; g.y += g.vy * dt;
        if (g.y >= g.stop) {
          gouttes.splice(i, 1);
          if (perles.length < 70) {
            const col = Math.round(g.x / canal) * canal;
            perles.push({ x: col + alea(-canal * 0.1, canal * 0.1), y: g.y, r: alea(3, 5.6) * (W < 600 ? 0.85 : 1), vy: 0, pause: alea(0.2, 1.2) });
          }
        }
      }
      for (let i = perles.length - 1; i >= 0; i--) {
        const p = perles[i];
        if (p.pause > 0) { p.pause -= dt; continue; }
        p.vy = Math.min(p.vy + 260 * dt, 340); p.y += p.vy * dt;
        if (p.y > bas + 4) { perles.splice(i, 1); eau = Math.min(1, eau + 0.08); }
      }
      eau = Math.max(0, eau - dt * 0.15);
    }
    return anime;
  }

  /* ---------- Démonstration : un passage de brosse quand le visiteur s'attarde ---------- */
  let demoT = 0;
  const demoChemin = (u) => {
    const x0 = W * 0.18, x1 = W * 0.62, y0 = haut + (bas - haut) * 0.62;
    const aller = (u * 3) % 1, sens = Math.floor(u * 3) % 2;
    return { x: sens ? x1 - (x1 - x0) * aller : x0 + (x1 - x0) * aller, y: y0 + Math.floor(u * 3) * brosse.taille * 0.28 };
  };
  function demo(dt) {
    demoT += dt / 2.6;
    const u = Math.min(1, demoT);
    const p = demoChemin(u);
    const avant = { x: brosse.x, y: brosse.y };
    brosse.visible = true; brosse.angle = Math.max(-0.25, Math.min(0.25, (p.x - avant.x) * 0.02));
    brosse.x = p.x; brosse.y = p.y;
    if (avant.x > -900) frotter(avant.x, avant.y, p.x, p.y);
    if (u >= 1) { demoActive = false; demoFaite = true; }
  }
  function arreterDemo() { touche = true; demoActive = false; demoFaite = true; scene.classList.add('touchee'); }

  /* ---------- Entrées ---------- */
  function point(e) { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function bouger(e) {
    const p = point(e);
    const souris = e.pointerType === 'mouse';
    if (!souris && !actifTouche) return;
    if (!touche) arreterDemo();
    brosse.visible = true;
    const dx = dernier ? p.x - dernier.x : 0;
    brosse.angle += (Math.max(-0.3, Math.min(0.3, dx * 0.03)) - brosse.angle) * 0.35;
    if (dernier && etape === 'sale') frotter(dernier.x, dernier.y, p.x, p.y);
    brosse.x = p.x; brosse.y = p.y; dernier = p; sale = true;
  }
  canvas.addEventListener('pointermove', bouger);
  canvas.addEventListener('pointerdown', (e) => { actifTouche = true; if (!touche) arreterDemo(); dernier = point(e); brosse.x = dernier.x; brosse.y = dernier.y; brosse.visible = true; sale = true; });
  const lacher = (e) => { actifTouche = false; dernier = null; if (e.pointerType !== 'mouse') { brosse.visible = etape === 'sale'; } sale = true; };
  canvas.addEventListener('pointerup', lacher);
  canvas.addEventListener('pointercancel', lacher);
  canvas.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { brosse.visible = false; dernier = null; sale = true; } });
  btnTout.addEventListener('click', () => { if (!touche) arreterDemo(); finir(); });
  btnRe.addEventListener('click', () => { recommencer(); btnTout.focus(); });

  /* ---------- Taille ---------- */
  function mesurer() {
    const r = cadre.getBoundingClientRect();
    if (!r.width || !r.height) return;
    W = r.width; H = r.height; dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    brosse.taille = Math.max(78, Math.min(150, W * 0.17));
    dessinerToit(); dessinerMousse();
    if (brosse.x < -900) { brosse.x = W * 0.7; brosse.y = haut + (bas - haut) * 0.45; }
    sale = true;
  }
  grille.fill(1); total = grille.length;
  new ResizeObserver(() => { clearTimeout(mesurer.t); mesurer.t = setTimeout(mesurer, 120); }).observe(cadre);
  mesurer();
  brosse.visible = true;
  majJauge();

  new IntersectionObserver((es) => { for (const e of es) visible = e.intersectionRatio >= 0.55; }, { threshold: [0, 0.55, 1] }).observe(scene);

  boucle(canvas, (dt) => {
    dt = Math.min(dt, 0.05);
    if (!W) return;
    if (!demoFaite && !touche && visible) { attente += dt; if (attente > 1.8) demoActive = true; } else if (!visible) attente = 0;
    if (demoActive && !touche) demo(dt);
    const anime = avancer(dt);
    if (anime || sale || demoActive) { rendre(dt); sale = false; }
  });
}

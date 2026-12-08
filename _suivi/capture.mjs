import { chromium } from 'playwright';
const [,, fichier, sortie, w='1500', h='900'] = process.argv;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: +h } });
await p.goto('file://' + fichier); await p.waitForTimeout(600);
await p.screenshot({ path: sortie, fullPage: true }); await b.close();

// qa/capture.mjs — captures avant/après aux mêmes dimensions.
// Usage : node qa/capture.mjs <prefix>   (ex. before / after)
import { chromium } from 'playwright';
import fs from 'node:fs';

const BASE = process.env.BASE_URL || 'http://127.0.0.1:8030';
const PREFIX = process.argv[2] || 'before';
const OUT = new URL(`./captures/${PREFIX}/`, import.meta.url).pathname;
fs.mkdirSync(OUT, { recursive: true });

const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};

const PAGES = [
  { name: 'home', url: '/', full: true },
  { name: 'operations', url: '/operations.html', full: true },
  { name: 'stock', url: '/stock.html', full: true },
  { name: 'fiche-eucalyptus', url: '/appartement-eucalyptus.html', full: true },
  { name: 'fiche-cypres', url: '/appartement-cypres.html', full: false },
  { name: 'realisations', url: '/realisations.html', full: true },
  { name: 'contact', url: '/contact.html', full: false },
];

const browser = await chromium.launch();

for (const [device, viewport] of Object.entries(VIEWPORTS)) {
  const ctx = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    isMobile: device === 'mobile',
    hasTouch: device === 'mobile',
    reducedMotion: 'reduce', // captures stables, sans animation en cours
  });

  for (const page of PAGES) {
    const p = await ctx.newPage();
    await p.goto(BASE + page.url, { waitUntil: 'networkidle' });

    if (page.name === 'home') {
      // 1. Première visite : bandeau cookies affiché
      await p.waitForSelector('.cookie-consent.is-visible', { timeout: 4000 }).catch(() => {});
      await p.waitForTimeout(600);
      await p.screenshot({ path: `${OUT}${page.name}-firstvisit-${device}.png` });
      // 2. Après refus (état neutre pour la suite)
      await p.click('[data-consent-decline]').catch(() => {});
      await p.waitForTimeout(500);
    } else {
      await p.evaluate(() => localStorage.setItem('arthaud_consent', 'denied'));
      await p.reload({ waitUntil: 'networkidle' });
      await p.waitForTimeout(400);
    }

    await p.screenshot({ path: `${OUT}${page.name}-fold-${device}.png` });
    if (page.full) {
      await p.screenshot({ path: `${OUT}${page.name}-full-${device}.png`, fullPage: true });
    }
    await p.close();
  }
  await ctx.close();
}

await browser.close();
console.log('Captures écrites dans', OUT);

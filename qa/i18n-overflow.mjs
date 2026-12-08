// qa/i18n-overflow.mjs — débordement horizontal et libellés longs,
// sur les 5 langues et les largeurs 360 / 390 / 768 / 1440.
import { chromium } from 'playwright';

const BASE = process.env.BASE_URL || 'http://127.0.0.1:8030';
const LANGS = { fr: '', en: '/en', de: '/de', sv: '/sv', nb: '/nb' };
const SLUGS = {
  fr: ['', '/operations.html', '/stock.html', '/realisations.html', '/contact.html', '/appartement-eucalyptus.html', '/appartement-cypres.html'],
  en: ['/', '/operations.html', '/stock.html', '/realisations.html', '/contact.html', '/apartment-eucalyptus.html', '/apartment-cypres.html'],
  de: ['/', '/operations.html', '/stock.html', '/wohnung-eucalyptus.html', '/wohnung-cypres.html'],
  sv: ['/', '/operations.html', '/stock.html', '/lagenhet-eucalyptus.html'],
  nb: ['/', '/operations.html', '/stock.html', '/leilighet-eucalyptus.html'],
};
const WIDTHS = [360, 390, 768, 1440];

const browser = await chromium.launch();
let bad = 0;
for (const [lang, prefix] of Object.entries(LANGS)) {
  for (const w of WIDTHS) {
    const ctx = await browser.newContext({
      viewport: { width: w, height: 844 },
      isMobile: w < 800, hasTouch: w < 800, reducedMotion: 'reduce',
    });
    const p = await ctx.newPage();
    for (const slug of SLUGS[lang]) {
      const url = BASE + prefix + slug;
      await p.goto(url, { waitUntil: 'networkidle' }).catch(e => { console.log('✗ goto', url, e.message); bad++; });
      await p.evaluate(() => localStorage.setItem('arthaud_consent', 'denied'));
      const over = await p.evaluate(() => {
        const w = document.documentElement.clientWidth;
        const out = [];
        if (document.documentElement.scrollWidth > w + 1) {
          document.querySelectorAll('body *').forEach(el => {
            const r = el.getBoundingClientRect();
            if (r.width && (r.right > w + 1 || r.left < -1) && !el.closest('.gallery-strip') &&
                !['HTML', 'BODY'].includes(el.tagName)) {
              const cs = getComputedStyle(el);
              if (cs.position !== 'fixed' && out.length < 4 &&
                  !el.querySelector('*')) out.push(`${el.tagName}.${el.className}`.slice(0, 80));
            }
          });
          out.unshift(`scrollWidth ${document.documentElement.scrollWidth} > ${w}`);
        }
        return out;
      });
      if (over.length) { console.log(`✗ ${lang} ${w}px ${slug || '/'} — ${over.join(' | ')}`); bad++; }
    }
    await ctx.close();
  }
  console.log(`· ${lang} vérifié`);
}
await browser.close();
console.log(bad ? `${bad} problème(s)` : 'Aucun débordement horizontal sur 5 langues × 4 largeurs.');
process.exit(bad ? 1 : 0);

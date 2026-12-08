// Comparaison avant/après : LCP, CLS, poids JS — mêmes conditions.
// Usage : node qa/metrics.mjs
// « avant » = worktree de main sur :8031, « après » = fichiers courants sur :8030.
import { chromium } from 'playwright';

const PAGES = [
  ['accueil', '/index.html'],
  ['stock', '/stock.html'],
  ['fiche eucalyptus', '/appartement-eucalyptus.html'],
];
const STATES = [
  ['avant', 'http://127.0.0.1:8031'],
  ['après', 'http://127.0.0.1:8030'],
];

const browser = await chromium.launch();

async function measure(base, path) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await ctx.newPage();
  let jsBytes = 0;
  page.on('response', async (res) => {
    try {
      const url = res.url();
      if (/\.js(\?|$)/.test(url)) {
        const body = await res.body();
        jsBytes += body.length;
      }
    } catch { /* corps indisponible */ }
  });
  await page.addInitScript(() => {
    window.__lcp = 0;
    window.__cls = 0;
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) window.__lcp = e.startTime;
    }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) {
        if (!e.hadRecentInput) window.__cls += e.value;
      }
    }).observe({ type: 'layout-shift', buffered: true });
  });
  await page.goto(base + path, { waitUntil: 'load' });
  // Laisse l'image principale finir + shifts tardifs
  await page.waitForTimeout(2500);
  const { lcp, cls } = await page.evaluate(() => ({ lcp: window.__lcp, cls: window.__cls }));
  await ctx.close();
  return { lcp: Math.round(lcp), cls: +cls.toFixed(4), jsKB: +(jsBytes / 1024).toFixed(1) };
}

for (const [pageName, path] of PAGES) {
  console.log(`\n${pageName} (${path}) — 1440×900, cache froid`);
  for (const [state, base] of STATES) {
    // 3 passes, médiane du LCP
    const runs = [];
    for (let i = 0; i < 3; i++) runs.push(await measure(base, path));
    runs.sort((a, b) => a.lcp - b.lcp);
    const m = runs[1];
    console.log(`  ${state.padEnd(6)} LCP ${String(m.lcp).padStart(4)} ms · CLS ${m.cls} · JS ${m.jsKB} KB`);
  }
}

await browser.close();

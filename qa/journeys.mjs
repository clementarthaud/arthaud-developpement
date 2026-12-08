// qa/journeys.mjs — les trois parcours réels demandés + contrôles clavier/focus.
import { chromium } from 'playwright';

const BASE = process.env.BASE_URL || 'http://127.0.0.1:8030';
let failures = 0;
const ok = (cond, label) => {
  console.log((cond ? '  ✓ ' : '  ✗ ') + label);
  if (!cond) failures++;
};

const browser = await chromium.launch();

/* ---------- Parcours 1 (desktop) : Accueil → stock filtré → fiche dispo → contact + référence ---------- */
{
  console.log('\nParcours 1 — Accueil → appartements disponibles → fiche → dossier');
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  await p.click('[data-consent-decline]').catch(() => {});
  await p.click('.hero__cta a[href*="stock"]');
  await p.waitForLoadState('networkidle');
  ok(p.url().includes('statut=disponible'), 'URL stock filtrée (?statut=disponible)');
  ok(await p.locator('#f-statut').inputValue() === 'disponible', 'filtre Disponibilité pré-appliqué');
  const visible = await p.locator('.lot-card:visible').count();
  ok(visible === 5, `5 cartes visibles (${visible})`);
  ok((await p.locator('#stock-count').textContent()).trim().length > 0, 'compteur rempli');
  ok(await p.locator('.filter-select.is-active').count() === 1, 'filtre appliqué signalé visuellement');
  await p.click('.lot-card[data-ref="JDS-EUCALYPTUS"] .lot-card__link');
  await p.waitForLoadState('networkidle');
  ok(p.url().endsWith('/appartement-eucalyptus.html'), 'fiche Eucalyptus ouverte');
  ok(await p.locator('.lot-hero__btn img').first().isVisible(), 'perspective d\'ouverture visible');
  await p.click('.lot-hero__panel .lot-page__ctas a.btn--primary');
  await p.waitForLoadState('networkidle');
  ok(p.url().includes('contact.html?ref=JDS-EUCALYPTUS'), 'contact avec ?ref=JDS-EUCALYPTUS');
  const ref = await p.locator('#reference').inputValue();
  ok(ref.includes('JDS-EUCALYPTUS'), `référence préremplie (« ${ref} »)`);
  ok(await p.locator('#objet').inputValue() === 'Bien à vendre', 'objet présélectionné');
  await ctx.close();
}

/* ---------- Parcours 2 (desktop) : Stock → fiche rapide sous offre → zoom 3D → Échap ×2 → focus + position ---------- */
{
  console.log('\nParcours 2 — fiche rapide sous offre, visionneuse, Échap, focus');
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(BASE + '/stock.html', { waitUntil: 'networkidle' });
  await p.click('[data-consent-decline]').catch(() => {});
  const card = p.locator('.lot-card[data-ref="JDS-CYPRES"]');
  await card.scrollIntoViewIfNeeded();
  const scrollBefore = await p.evaluate(() => window.scrollY);
  await card.click({ position: { x: 200, y: 100 } }); // zone neutre de la carte
  await p.waitForSelector('.lot-modal.is-open', { timeout: 3000 });
  ok(true, 'fiche rapide ouverte');
  ok(p.url().includes('lot=JDS-CYPRES'), 'URL partageable ?lot=JDS-CYPRES');
  await p.click('.lot-modal .fiche-3d__btn');
  await p.waitForSelector('.lightbox.is-open', { timeout: 3000 });
  const counter = (await p.locator('.lightbox__counter').textContent()).trim();
  ok(/^1 \/ \d+$/.test(counter), `compteur visionneuse (« ${counter} »)`);
  await p.keyboard.press('ArrowRight');
  const counter2 = (await p.locator('.lightbox__counter').textContent()).trim();
  ok(counter2.startsWith('2 /'), `flèche droite → vue suivante (« ${counter2} »)`);
  await p.keyboard.press('Escape');
  await p.waitForTimeout(350);
  ok(!(await p.locator('.lightbox.is-open').count()), 'premier Échap : visionneuse fermée');
  ok(await p.locator('.lot-modal.is-open').count() === 1, 'la fiche rapide reste ouverte');
  await p.keyboard.press('Escape');
  await p.waitForTimeout(400);
  ok(!(await p.locator('.lot-modal.is-open').count()), 'second Échap : fiche fermée');
  const focused = await p.evaluate(() => document.activeElement?.getAttribute('data-ref'));
  ok(focused === 'JDS-CYPRES', `focus revenu sur la carte (${focused})`);
  const scrollAfter = await p.evaluate(() => window.scrollY);
  ok(Math.abs(scrollAfter - scrollBefore) < 120, `position conservée (${scrollBefore} → ${scrollAfter})`);
  ok(!p.url().includes('lot='), 'paramètre ?lot retiré de l\'URL');
  await ctx.close();
}

/* ---------- Parcours 3 (mobile) : Réalisations → 25 rue Sade → galeries Sud et Nord au doigt ---------- */
{
  console.log('\nParcours 3 — Réalisations, galeries du 25 rue Sade sur téléphone');
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
  });
  const p = await ctx.newPage();
  await p.goto(BASE + '/realisations.html', { waitUntil: 'networkidle' });
  await p.click('[data-consent-decline]').catch(() => {});
  await p.locator('[id="25-rue-sade-sud"]').scrollIntoViewIfNeeded();
  const sud = p.locator('[aria-label="Galerie 25 rue Sade — Appartement Sud"]');
  const nord = p.locator('[aria-label="Galerie 25 rue Sade — Appartement Nord"]');
  ok(await sud.count() === 1 && await nord.count() === 1, 'deux galeries distinctes Sud / Nord');
  ok(await sud.locator('img').count() === 8, 'galerie Sud : 8 photos');
  ok(await nord.locator('img').count() === 3, 'galerie Nord : 3 photos');
  // Défilement horizontal natif au doigt
  await sud.scrollIntoViewIfNeeded();
  const before = await sud.evaluate(el => el.scrollLeft);
  const box = await sud.boundingBox();
  const cdp = await ctx.newCDPSession(p);
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  for (let i = 1; i <= 8; i++) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x - i * 30, y }] });
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await p.waitForTimeout(600);
  const after = await sud.evaluate(el => el.scrollLeft);
  ok(after > before + 40, `balayage natif de la galerie Sud (${before} → ${Math.round(after)})`);
  // Les deux séries restent indépendantes
  const nordScroll = await nord.evaluate(el => el.scrollLeft);
  ok(nordScroll === 0, 'la galerie Nord n\'a pas bougé');
  await ctx.close();
}

/* ---------- Contrôles complémentaires : clavier sur stock, mouvement réduit ---------- */
{
  console.log('\nContrôles — navigation clavier et prefers-reduced-motion');
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  const videoCount = await p.locator('.hero__media video').count();
  ok(videoCount === 0, `mouvement réduit : vidéos retirées, poster conservé (${videoCount} vidéo)`);
  ok(await p.locator('.hero__media img.is-active').count() === 1, 'poster actif');
  const settleTransform = await p.locator('.img-settle').first().evaluate(el => el.style.transform || '(aucune)');
  ok(settleTransform === '(aucune)', 'mouvement réduit : pas d\'échelle initiale posée sur les images');
  await ctx.close();

  const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p2 = await ctx2.newPage();
  await p2.goto(BASE + '/appartement-eucalyptus.html', { waitUntil: 'networkidle' });
  await p2.click('[data-consent-decline]').catch(() => {});
  await p2.focus('.lot-hero__btn');
  await p2.keyboard.press('Enter');
  await p2.waitForSelector('.lightbox.is-open', { timeout: 3000 });
  ok(true, 'clavier : Entrée sur la perspective ouvre la visionneuse');
  const focusIn = await p2.evaluate(() => document.activeElement?.className || '');
  ok(focusIn.includes('lightbox__close'), 'focus placé sur Fermer');
  await p2.keyboard.press('Escape');
  await p2.waitForTimeout(350);
  const focusBack = await p2.evaluate(() => document.activeElement?.className || '');
  ok(focusBack.includes('lot-hero__btn'), `Échap : focus revenu sur la perspective (${focusBack})`);
  // Lien « Agrandir le plan » dès l'ouverture
  await p2.click('.lot-hero__planlink button');
  await p2.waitForSelector('.lightbox.is-open', { timeout: 3000 });
  const cap = (await p2.locator('.lightbox__caption').textContent()).trim();
  ok(cap.length > 0, `plan ouvert dans la visionneuse (légende « ${cap} »)`);
  await ctx2.close();
}

await browser.close();
console.log(failures ? `\n${failures} ÉCHEC(S)` : '\nTous les contrôles passent.');
process.exit(failures ? 1 : 0);

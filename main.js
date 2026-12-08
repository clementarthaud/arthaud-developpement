'use strict';
/* ===========================================================
   ARTHAUD DÉVELOPPEMENT — main.js (V4 multi-pages)
   Navigation · Hero vidéo · Reveal · Stock data-driven ·
   Fiches lot (plan + vues 3D) · Lightbox · Formulaire
   Source unique des statuts/médias : lots-data.js (window.ARTHAUD_LOTS)
   =========================================================== */


/* ---------- 0. HELPERS DATA + I18N ---------- */
const AD = (function () {
  const data = window.ARTHAUD_LOTS || { lots: [], program: {} };
  const byRef = {};
  data.lots.forEach(l => { byRef[l.ref] = l; });

  function t(key) {
    if (window.ADI18N && window.ADI18N.t) return window.ADI18N.t(key);
    return key;
  }
  function lang() {
    return (window.ADI18N && window.ADI18N.lang) || 'fr';
  }
  function plural(baseKey, n) {
    const key = baseKey + (n === 1 ? '.one' : '.other');
    return t(key).replace('%n', String(n));
  }
  const counts = {
    dispo: data.lots.filter(l => l.kind === 'apartment' && l.status === 'disponible').length,
    offre: data.lots.filter(l => l.kind === 'apartment' && l.status === 'offre').length,
    com:   data.lots.filter(l => l.kind === 'commerce').length,
    total: data.lots.length
  };
  return { data, byRef, t, lang, plural, counts };
})();


/* ---------- 1. HEADER scroll ---------- */
(function () {
  const header = document.getElementById('site-header');
  if (!header) return;
  const update = () => header.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', update, { passive: true });
  update();
})();


/* ---------- 2. MENU MOBILE ---------- */
(function () {
  const toggle = document.getElementById('menu-toggle');
  const nav    = document.getElementById('main-nav');
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) close();
  });
  // Un tap hors du panneau referme le menu.
  document.addEventListener('click', e => {
    if (!nav.classList.contains('open')) return;
    if (nav.contains(e.target) || toggle.contains(e.target)) return;
    close();
  });
})();


/* ---------- 3. HERO VIDEO ROTATION ---------- */
(function () {
  const hero = document.querySelector('.hero__media');
  if (!hero) return;

  const reduced  = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const videos = Array.from(hero.querySelectorAll('video'));
  const fallback = hero.querySelector('img');

  // Sur reduced-motion uniquement : on garde l'image statique
  if (reduced || videos.length === 0) {
    if (fallback) fallback.classList.add('is-active');
    videos.forEach(v => { v.removeAttribute('autoplay'); v.pause(); v.remove(); });
    return;
  }

  const OVERLAP_S = 1.2;
  let idx = 0;
  let switching = false;

  const warmUp = (v) => {
    if (v.dataset.warmed === '1') return;
    v.dataset.warmed = '1';
    try {
      v.currentTime = 0;
      const p = v.play();
      if (p && typeof p.then === 'function') {
        p.then(() => { v.pause(); v.currentTime = 0; }).catch(() => {});
      } else {
        v.pause();
      }
    } catch (_) {}
  };

  const reveal = (i) => {
    requestAnimationFrame(() => {
      videos.forEach((vid, k) => vid.classList.toggle('is-active', k === i));
      if (fallback) fallback.classList.remove('is-active');
    });
    const nextIdx = (i + 1) % videos.length;
    if (nextIdx !== i) warmUp(videos[nextIdx]);
  };

  const showVideo = (i) => {
    const v = videos[i];
    v.currentTime = 0;
    const p = v.play();
    if (p && typeof p.then === 'function') {
      p.then(() => reveal(i)).catch(() => {
        if (fallback) fallback.classList.add('is-active');
        const retry = () => {
          v.play().then(() => reveal(i)).catch(() => {});
          document.removeEventListener('touchstart', retry);
          document.removeEventListener('click', retry);
        };
        document.addEventListener('touchstart', retry, { once: true, passive: true });
        document.addEventListener('click', retry, { once: true });
      });
    } else {
      reveal(i);
    }
  };

  videos.forEach(v => {
    v.muted = true;
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.preload = 'auto';
    v.load();
  });

  videos.forEach((v, i) => { if (i !== 0) warmUp(v); });

  videos.forEach((v, i) => {
    v.addEventListener('timeupdate', () => {
      if (switching) return;
      if (i !== idx) return;
      if (!v.duration || isNaN(v.duration)) return;
      if (v.currentTime >= v.duration - OVERLAP_S) {
        switching = true;
        const nextIdx = (i + 1) % videos.length;
        idx = nextIdx;
        showVideo(nextIdx);
        setTimeout(() => { switching = false; }, 400);
      }
    });
    v.addEventListener('ended', () => {
      if (i !== idx || switching) return;
      switching = true;
      const nextIdx = (i + 1) % videos.length;
      idx = nextIdx;
      showVideo(nextIdx);
      setTimeout(() => { switching = false; }, 400);
    });
  });

  showVideo(0);
})();


/* ---------- 4. SCROLL REVEAL ---------- */
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length || !('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const siblings = Array.from(
        entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')
      );
      const i = siblings.indexOf(entry.target);
      const delay = Math.min(i * 80, 320);
      setTimeout(() => entry.target.classList.add('visible'), delay);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => obs.observe(el));
})();


/* ---------- 4b. SETTLE (Motion) — l'image d'architecture se pose ----------
   Une seule fois, à l'entrée du visuel : échelle 1.025 → 1 en 600 ms dans un
   cadre fixe. Jamais combiné au reveal (un élément = une seule animation).
   Sans Motion, sans JS ou en mouvement réduit : image affichée telle quelle. */
(function () {
  const M = window.ADMotion;
  if (!M || !M.inView || !M.animate) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const imgs = document.querySelectorAll('.img-settle');
  if (!imgs.length) return;
  imgs.forEach(img => { img.style.transform = 'scale(1.025)'; });
  M.inView('.img-settle', (el) => {
    M.animate(el, { transform: 'scale(1)' }, { duration: 0.6, easing: [0.33, 1, 0.68, 1] });
    // une seule exécution par visuel : pas de retour
  }, { amount: 0.35 });
})();


/* ---------- 5. STATUTS — badges alimentés par lots-data ---------- */
(function () {
  const cards = document.querySelectorAll('.lot-card[data-ref]');
  if (!cards.length) return;

  cards.forEach(card => {
    const lot = AD.byRef[card.dataset.ref];
    if (!lot) return;
    card.dataset.status = lot.status;
    card.dataset.kind   = lot.kind;

    const badge = card.querySelector('[data-status-badge]');
    if (badge) {
      badge.setAttribute('data-i18n', 'statut.' + lot.status);
      badge.className = 'lot-card__statut statut statut--' + lot.status;
      badge.textContent = AD.t('statut.' + lot.status);
    }

    // CTA principale selon le statut
    const cta = card.querySelector('[data-cta]');
    if (cta) {
      const key = lot.kind === 'commerce' ? 'stock.lot.cta'
                : lot.status === 'offre'  ? 'stock.cta.renseigner'
                : 'stock.cta.dossier';
      cta.setAttribute('data-i18n', key);
      cta.textContent = AD.t(key);
      cta.classList.toggle('btn--primary', lot.status !== 'offre');
      cta.classList.toggle('btn--outline', lot.status === 'offre');
    }
  });
})();


/* ---------- 6. STOCK — FILTRES + COMPTEURS ---------- */
(function () {
  const grid  = document.getElementById('stock-grid');
  if (!grid) return;

  const fStatut  = document.getElementById('f-statut');
  const fType    = document.getElementById('f-type');
  const fBudget  = document.getElementById('f-budget');
  const fSurface = document.getElementById('f-surface');
  const count    = document.getElementById('stock-count');
  const empty    = document.getElementById('no-results');
  const reset1   = document.getElementById('btn-reset');
  const reset2   = document.getElementById('btn-reset-alt');

  function matches(lot, card, st, ty, bu, su) {
    if (st) {
      if (st === 'commerce') { if (lot.kind !== 'commerce') return false; }
      else if (lot.kind !== 'apartment' || lot.status !== st) return false;
    }
    if (ty && card.dataset.type !== ty) return false;
    // Le budget est un budget d'achat : il ne s'applique qu'aux lots en vente.
    if (bu && (lot.kind !== 'apartment' || lot.budget !== bu)) return false;
    if (su && card.dataset.surface !== su) return false;
    return true;
  }

  function summaryText() {
    const c = AD.counts;
    return [
      AD.plural('count.biens', c.total),
      AD.plural('count.dispo', c.dispo),
      AD.plural('count.offre', c.offre),
      AD.plural('count.com', c.com)
    ].join(' · ');
  }

  function apply(updateUrl) {
    const st = fStatut.value, ty = fType.value, bu = fBudget.value, su = fSurface.value;
    const cards = grid.querySelectorAll('.lot-card');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let shown = 0;

    cards.forEach(c => {
      const lot = AD.byRef[c.dataset.ref] || {};
      const ok = matches(lot, c, st, ty, bu, su);
      const wasHidden = c.hidden;
      c.hidden = !ok;
      // Transition courte et interruptible : seules les cartes qui
      // apparaissent s'animent (200 ms, décalage léger, plafonné).
      if (ok && wasHidden && !reduced) {
        c.classList.remove('is-entering');
        void c.offsetWidth; // redémarre l'animation si un filtre s'enchaîne
        c.style.animationDelay = Math.min(shown * 30, 180) + 'ms';
        c.classList.add('is-entering');
        c.addEventListener('animationend', () => {
          c.classList.remove('is-entering');
          c.style.animationDelay = '';
        }, { once: true });
      }
      if (ok) shown++;
    });

    // Filtre appliqué : repère visuel sur chaque sélecteur actif
    [fStatut, fType, fBudget, fSurface].forEach(el => {
      el.closest('.filter-select')?.classList.toggle('is-active', !!el.value);
    });

    const filtered = st || ty || bu || su;
    if (!filtered) {
      count.textContent = summaryText();
    } else if (shown === 0) {
      count.textContent = AD.t('count.shown.none');
    } else {
      count.textContent = AD.plural('count.shown', shown);
    }
    empty.hidden = shown > 0;

    if (updateUrl !== false) {
      try {
        const url = new URL(location.href);
        if (st) url.searchParams.set('statut', st); else url.searchParams.delete('statut');
        url.searchParams.delete('lot');
        history.replaceState(history.state, '', url);
      } catch (_) {}
    }
  }

  function resetAll() {
    fStatut.value = fType.value = fBudget.value = fSurface.value = '';
    apply();
  }

  [fStatut, fType, fBudget, fSurface].forEach(el => el.addEventListener('change', () => apply()));
  reset1.addEventListener('click', resetAll);
  if (reset2) reset2.addEventListener('click', resetAll);

  // Préfiltre depuis l'URL (?statut=disponible|offre|commerce)
  try {
    const st = new URLSearchParams(location.search).get('statut');
    if (st && ['disponible', 'offre', 'commerce'].includes(st)) fStatut.value = st;
  } catch (_) {}

  apply(false);
  document.addEventListener('ad:langchange', () => apply(false));
})();


/* ---------- 6b. BILAN COMMERCIAL (Opérations / Accueil) ---------- */
(function () {
  const slots = document.querySelectorAll('[data-lot-mix]');
  if (!slots.length) return;
  function render() {
    slots.forEach(el => {
      const kind = el.dataset.lotMix;
      if (kind === 'dispo') el.textContent = AD.plural('count.dispo', AD.counts.dispo);
      if (kind === 'offre') el.textContent = AD.plural('count.offre', AD.counts.offre);
      if (kind === 'com')   el.textContent = AD.plural('count.com', AD.counts.com);
    });
  }
  render();
  document.addEventListener('ad:langchange', render);
})();


/* ---------- 7. CTA PRÉ-REMPLISSAGE ---------- */
(function () {
  // Lorsque l'utilisateur clique une action d'un lot, on stocke
  // le nom, la référence exacte et l'objet pour le formulaire contact.
  function store(ref, title) {
    try {
      sessionStorage.setItem('ad-contact-ref', JSON.stringify({
        title: title || '', ref: ref || '', objet: 'Bien à vendre'
      }));
    } catch (_) {}
  }

  document.querySelectorAll('.listing-cta').forEach(cta => {
    cta.addEventListener('click', () => {
      const card = cta.closest('.lot-card, .op-row');
      if (!card) return;
      const title = card.querySelector('.lot-card__title, h2')?.textContent?.trim() || '';
      store(card.dataset.ref || '', title);
    });
  });

  // Sur la page contact, on hydrate si présent.
  // Priorité au paramètre d'URL (?ref=JDS-…) : il fonctionne sans JS amont
  // et conserve la référence du bien depuis les fiches de toutes les langues.
  const form = document.getElementById('contact-form');
  if (!form) return;
  try {
    const selObjet = document.getElementById('objet');
    const inpRef   = document.getElementById('reference');
    const urlRef   = new URLSearchParams(location.search).get('ref');
    if (urlRef && inpRef) {
      const lot = AD.byRef[urlRef.toUpperCase()];
      inpRef.value = lot ? `${lot.name} (${lot.ref})` : urlRef;
      if (selObjet) selObjet.value = 'Bien à vendre';
      return;
    }
    const raw = sessionStorage.getItem('ad-contact-ref');
    if (!raw) return;
    const { title, ref, objet } = JSON.parse(raw);
    if (selObjet && objet) selObjet.value = objet;
    if (inpRef && (title || ref)) inpRef.value = [title, ref ? `(${ref})` : ''].filter(Boolean).join(' ');
    sessionStorage.removeItem('ad-contact-ref');
  } catch (_) {}

  window.ADStoreContactRef = store;
})();


/* ---------- 8. FORM VALIDATION + MAILTO ---------- */
(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const ok   = document.getElementById('form-success');

  // Messages localisés : la langue de la page est conservée, y compris en
  // cas d'erreur de validation (clés form.err.* de translations.js).
  const FIELDS = [
    { id: 'prenom',  err: 'prenom-err',  key: 'form.err.firstname' },
    { id: 'nom',     err: 'nom-err',     key: 'form.err.lastname' },
    { id: 'email',   err: 'email-err',   key: 'form.err.email' },
    { id: 'objet',   err: 'objet-err',   key: 'form.err.subject' },
    { id: 'message', err: 'message-err', key: 'form.err.message' },
  ];

  function clearErrors() {
    FIELDS.forEach(({ id, err }) => {
      document.getElementById(id)?.classList.remove('error');
      const e = document.getElementById(err);
      if (e) e.textContent = '';
    });
  }

  function validate() {
    let valid = true, firstInvalid = null;
    FIELDS.forEach(({ id, err, key }) => {
      const el = document.getElementById(id);
      if (!el) return;
      let okField = el.value.trim() !== '';
      if (id === 'email' && okField) {
        okField = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim());
      }
      if (!okField) {
        el.classList.add('error');
        const e = document.getElementById(err);
        if (e) e.textContent = AD.t(key);
        if (!firstInvalid) firstInvalid = el;
        valid = false;
      }
    });
    if (firstInvalid) firstInvalid.focus();
    return valid;
  }

  FIELDS.forEach(({ id, err }) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      el.classList.remove('error');
      const e = document.getElementById(err);
      if (e) e.textContent = '';
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    clearErrors();
    if (!validate()) return;

    const d = new FormData(form);
    const get = k => (d.get(k) || '').toString().trim();
    const prenom = get('prenom'), nom = get('nom'), email = get('email');
    const tel = get('telephone'), objet = get('objet');
    const ref = get('reference'), message = get('message');

    const subject = `[Arthaud Développement] ${objet} — ${prenom} ${nom}`;
    const body =
      `Prénom : ${prenom}\n` +
      `Nom    : ${nom}\n` +
      `Email  : ${email}\n` +
      (tel ? `Tél.   : ${tel}\n` : '') +
      `Objet  : ${objet}\n` +
      (ref ? `Référence : ${ref}\n` : '') +
      `\nMessage :\n${message}`;

    window.location.href =
      `mailto:contact@arthaud-developpement.fr` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    // La saisie est volontairement conservée : si la messagerie ne
    // s'ouvre pas ou si l'envoi échoue, l'utilisateur peut réessayer.
    ok.hidden = false;
    ok.focus?.();
  });
})();


/* ---------- 9. LIGHTBOX — visionneuse plein écran ---------- */
const ADLightbox = (function () {
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', AD.t('lb.viewer') || 'Visualiseur de photo');
  lb.innerHTML = `
    <span class="lightbox__counter" aria-live="polite">1 / 1</span>
    <button type="button" class="lightbox__close" aria-label="${AD.t('lb.close') || 'Fermer'}">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    </button>
    <button type="button" class="lightbox__nav lightbox__nav--prev" aria-label="${AD.t('lb.prev') || 'Photo précédente'}">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
    <button type="button" class="lightbox__nav lightbox__nav--next" aria-label="${AD.t('lb.next') || 'Photo suivante'}">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
    <div class="lightbox__stage">
      <img class="lightbox__img" alt="">
    </div>
    <div class="lightbox__foot">
      <p class="lightbox__notice" hidden></p>
      <p class="lightbox__caption"></p>
    </div>
  `;
  document.body.appendChild(lb);

  const imgEl     = lb.querySelector('.lightbox__img');
  const counterEl = lb.querySelector('.lightbox__counter');
  const captionEl = lb.querySelector('.lightbox__caption');
  const noticeEl  = lb.querySelector('.lightbox__notice');
  const closeBtn  = lb.querySelector('.lightbox__close');
  const prevBtn   = lb.querySelector('.lightbox__nav--prev');
  const nextBtn   = lb.querySelector('.lightbox__nav--next');
  const stage     = lb.querySelector('.lightbox__stage');

  let currentSet  = []; // [{src, srcset, alt, caption|captionKey, tag, noticeKey}]
  let currentIdx  = 0;
  let lastFocused = null;

  function captionOf(item) {
    if (!item) return '';
    if (item.caption) return typeof item.caption === 'object'
      ? (item.caption[AD.lang()] || item.caption.fr || '') : item.caption;
    return item.alt || '';
  }

  function update() {
    if (!currentSet.length) return;
    const item = currentSet[currentIdx];
    imgEl.classList.add('is-loading');

    const pre = new Image();
    pre.onload = pre.onerror = () => {
      if (item.srcset) imgEl.setAttribute('srcset', item.srcset);
      else imgEl.removeAttribute('srcset');
      imgEl.sizes = '92vw';
      imgEl.src = item.src;
      imgEl.alt = item.alt || captionOf(item) || '';
      imgEl.classList.remove('is-loading');
    };
    pre.src = item.src;

    counterEl.textContent = `${currentIdx + 1} / ${currentSet.length}`;
    const cap = captionOf(item);
    const tag = item.tag ? AD.t(item.tag) : '';
    captionEl.textContent = tag && cap ? `${tag} — ${cap}` : (cap || tag);
    captionEl.style.display = (cap || tag) ? '' : 'none';

    if (item.noticeKey) {
      noticeEl.textContent = AD.t(item.noticeKey);
      noticeEl.hidden = false;
    } else {
      noticeEl.hidden = true;
    }

    prevBtn.disabled = currentSet.length <= 1;
    nextBtn.disabled = currentSet.length <= 1;
  }

  function openItems(items, idx) {
    currentSet = items;
    currentIdx = Math.max(0, Math.min(idx || 0, items.length - 1));
    lastFocused = document.activeElement;
    lb.classList.add('is-open');
    document.body.classList.add('lightbox-open');
    update();
    // Après recalcul de style : tant que la visibilité n'est pas appliquée,
    // le bouton refuse le focus.
    requestAnimationFrame(() => closeBtn.focus());
  }

  // Compatibilité galeries statiques (réalisations / opérations)
  function openFromDom(trigger, scopeEl) {
    let scope = scopeEl;
    if (!scope) {
      if (trigger.closest('.op-row__media, .op-hero')) {
        const block = trigger.closest('.op-block');
        scope = block ? block.querySelector('.gallery-strip') : null;
      } else {
        scope = trigger.closest('.lot-detail__photos')
             || trigger.closest('.gallery-strip');
      }
    }
    let imgs = scope ? Array.from(scope.querySelectorAll('img')) : [trigger];
    let idx = imgs.indexOf(trigger);
    if (idx < 0) {
      // L'image cliquée n'est pas dans la galerie de référence : on la
      // retrouve par sa source, sinon on la place en tête de série.
      const src = trigger.dataset.full || trigger.currentSrc || trigger.src;
      idx = imgs.findIndex(i => (i.dataset.full || i.currentSrc || i.src) === src);
      if (idx < 0) { imgs = [trigger, ...imgs]; idx = 0; }
    }
    const items = imgs.map(i => ({
      src: i.dataset.full || i.currentSrc || i.src,
      srcset: i.dataset.fullSrcset || '',
      alt: i.alt || '',
      caption: i.dataset.caption || i.alt || ''
    }));
    openItems(items, idx);
  }

  function close() {
    lb.classList.remove('is-open');
    document.body.classList.remove('lightbox-open');
    setTimeout(() => {
      if (!lb.classList.contains('is-open')) {
        imgEl.removeAttribute('src');
        imgEl.removeAttribute('srcset');
      }
    }, 300);
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function next() { if (currentSet.length) { currentIdx = (currentIdx + 1) % currentSet.length; update(); } }
  function prev() { if (currentSet.length) { currentIdx = (currentIdx - 1 + currentSet.length) % currentSet.length; update(); } }

  document.querySelectorAll('.gallery-strip__item img, .op-row__media img, .op-hero img').forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', (e) => { e.preventDefault(); openFromDom(img); });
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);
  imgEl.addEventListener('click', close);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });

  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    switch (e.key) {
      case 'Escape':
        // Premier Échap : ne ferme que l'agrandissement, jamais la fiche derrière.
        e.preventDefault();
        e.stopImmediatePropagation();
        close();
        break;
      case 'ArrowRight': e.preventDefault(); next();  break;
      case 'ArrowLeft':  e.preventDefault(); prev();  break;
      case 'Tab': {
        // Piège de focus simple : Fermer ↔ Précédente ↔ Suivante
        const focusables = [closeBtn, prevBtn, nextBtn].filter(b => !b.disabled);
        const i = focusables.indexOf(document.activeElement);
        e.preventDefault();
        const nextI = e.shiftKey
          ? (i <= 0 ? focusables.length - 1 : i - 1)
          : (i === focusables.length - 1 ? 0 : i + 1);
        focusables[nextI].focus();
        break;
      }
    }
  });

  let touchStartX = 0, touchStartY = 0;
  stage.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) next(); else prev();
    }
  });

  document.addEventListener('ad:langchange', () => {
    if (lb.classList.contains('is-open')) update();
  });

  return { open: openItems, isOpen: () => lb.classList.contains('is-open') };
})();


/* ---------- 10. FICHE LOT (modal) — plan + vues 3D + documents ---------- */
(function () {
  const cards = document.querySelectorAll('.lot-card');
  if (!cards.length) return;

  const modal = document.createElement('div');
  modal.className = 'lot-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = `
    <div class="lot-modal__panel" role="document">
      <button type="button" class="lot-modal__close" aria-label="Fermer" data-i18n-aria="lb.close">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      </button>
      <div class="lot-modal__inner">
        <header class="lot-modal__head">
          <div class="lot-modal__op"></div>
          <h2 class="lot-modal__title" id="lot-modal-title"></h2>
          <p class="lot-modal__statut statut" hidden></p>
          <p class="lot-modal__price"></p>
        </header>
        <div class="lot-modal__body"></div>
        <div class="lot-modal__media"></div>
        <div class="lot-modal__cta"></div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  modal.setAttribute('aria-labelledby', 'lot-modal-title');

  const opEl     = modal.querySelector('.lot-modal__op');
  const titleEl  = modal.querySelector('.lot-modal__title');
  const statutEl = modal.querySelector('.lot-modal__statut');
  const priceEl  = modal.querySelector('.lot-modal__price');
  const bodyEl   = modal.querySelector('.lot-modal__body');
  const mediaEl  = modal.querySelector('.lot-modal__media');
  const ctaWrap  = modal.querySelector('.lot-modal__cta');
  const closeBtn = modal.querySelector('.lot-modal__close');
  const panel    = modal.querySelector('.lot-modal__panel');

  let lastFocused = null;
  let currentCard = null;
  let pushed = false;

  function viewItems(lot) {
    return (lot.views || []).map(v => ({
      src: v.large.src,
      srcset: `${v.small.src} ${v.small.w}w, ${v.large.src} ${v.large.w}w`,
      alt: `${AD.t('media.tag.3d')} — ${v[AD.lang()] || v.fr}`,
      caption: { fr: v.fr, en: v.en, de: v.de, sv: v.sv, nb: v.nb },
      tag: 'media.tag.3d',
      noticeKey: lot.views3dOld ? 'thym.notice' : null
    }));
  }

  function planItem(lot) {
    if (!lot.plan) return null;
    return {
      src: lot.plan.large.src,
      srcset: `${lot.plan.small.src} ${lot.plan.small.w}w, ${lot.plan.large.src} ${lot.plan.large.w}w`,
      alt: AD.t('fiche.plan.title') + ' — ' + lot.name,
      caption: lot.planLabel || { fr: AD.t('media.tag.plan'), en: AD.t('media.tag.plan') },
      tag: null
    };
  }

  function docsItems(lot) {
    const docs = [
      { src: '/assets/img/sade/render-1600.webp',  srcset: '/assets/img/sade/render-800.webp 800w, /assets/img/sade/render-1600.webp 1600w',
        small: '/assets/img/sade/render-800.webp', w: 800, h: 450, captionKey: 'doc.render' },
      { src: '/assets/img/sade/facade-1600.webp',  srcset: '/assets/img/sade/facade-800.webp 800w, /assets/img/sade/facade-1600.webp 1600w',
        small: '/assets/img/sade/facade-800.webp', w: 800, h: 450, captionKey: 'doc.facade' }
    ];
    if (lot.kind === 'apartment') {
      docs.push({
        src: `/assets/img/sade/ambiance/ambiance-${lot.key}-1600.webp`,
        srcset: `/assets/img/sade/ambiance/ambiance-${lot.key}-800.webp 800w, /assets/img/sade/ambiance/ambiance-${lot.key}-1600.webp 1600w`,
        small: `/assets/img/sade/ambiance/ambiance-${lot.key}-800.webp`, w: 800, h: 600, captionKey: 'doc.ambiance'
      });
    }
    return docs;
  }

  function buildMedia(lot) {
    mediaEl.innerHTML = '';
    if (!lot) return;

    // --- Plan agrandissable ---
    if (lot.plan) {
      const sec = document.createElement('section');
      sec.className = 'fiche-section fiche-section--plan';
      const planCaption = lot.planLabel
        ? (lot.planLabel[AD.lang()] || lot.planLabel.fr)
        : AD.t('media.tag.plan');
      sec.innerHTML = `
        <h3 class="fiche-section__title">${AD.t('fiche.plan.title')}</h3>
        <button type="button" class="fiche-plan" aria-label="${AD.t('fiche.plan.zoom')}">
          <img src="${lot.plan.small.src}"
               srcset="${lot.plan.small.src} ${lot.plan.small.w}w, ${lot.plan.large.src} ${lot.plan.large.w}w"
               sizes="(max-width: 640px) 92vw, 820px"
               width="${lot.plan.small.w}" height="${lot.plan.small.h}"
               alt="${AD.t('fiche.plan.title')} — ${lot.name}" loading="lazy" decoding="async">
          <span class="fiche-plan__zoom">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M11 5v12M5 11h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            ${AD.t('fiche.plan.zoom')}
          </span>
        </button>
        <p class="fiche-plan__label">${planCaption}</p>
      `;
      sec.querySelector('.fiche-plan').addEventListener('click', () => {
        ADLightbox.open([planItem(lot)], 0);
      });
      mediaEl.appendChild(sec);
    }

    // --- Vues 3D ---
    if (lot.views && lot.views.length) {
      const sec = document.createElement('section');
      sec.className = 'fiche-section fiche-section--3d';
      const head = document.createElement('div');
      head.className = 'fiche-section__head';
      head.innerHTML = `<h3 class="fiche-section__title">${AD.t('fiche.3d.title')} <span class="fiche-section__count">${lot.views.length}</span></h3>`;
      sec.appendChild(head);

      if (lot.views3dOld) {
        const note = document.createElement('p');
        note.className = 'fiche-notice';
        note.innerHTML = `${AD.t('thym.notice')} <button type="button" class="fiche-notice__cta">${AD.t('thym.notice.cta')}</button>`;
        note.querySelector('button').addEventListener('click', () => {
          ADLightbox.open([planItem(lot)], 0);
        });
        sec.appendChild(note);
      }

      const grid = document.createElement('div');
      grid.className = 'fiche-3d-grid';
      const items = viewItems(lot);
      lot.views.forEach((v, i) => {
        const fig = document.createElement('figure');
        fig.className = 'fiche-3d';
        fig.innerHTML = `
          <button type="button" class="fiche-3d__btn">
            <img src="${v.small.src}"
                 srcset="${v.small.src} ${v.small.w}w, ${v.large.src} ${v.large.w}w"
                 sizes="(max-width: 640px) 92vw, 400px"
                 width="${v.small.w}" height="${v.small.h}"
                 alt="${AD.t('media.tag.3d')} — ${v[AD.lang()] || v.fr}" loading="lazy" decoding="async">
            <span class="fiche-3d__tag">${AD.t('media.tag.3d')}</span>
          </button>
          <figcaption>${v[AD.lang()] || v.fr}</figcaption>
        `;
        fig.querySelector('button').addEventListener('click', () => ADLightbox.open(items, i));
        grid.appendChild(fig);
      });
      sec.appendChild(grid);
      mediaEl.appendChild(sec);
    }

    // --- Documents du programme (communs) ---
    const docs = docsItems(lot);
    if (docs.length) {
      const sec = document.createElement('section');
      sec.className = 'fiche-section fiche-section--docs';
      sec.innerHTML = `<h3 class="fiche-section__title">${AD.t('fiche.docs.title')}</h3>`;
      const strip = document.createElement('div');
      strip.className = 'fiche-docs';
      const items = docs.map(d => ({
        src: d.src, srcset: d.srcset, alt: AD.t(d.captionKey),
        caption: AD.t(d.captionKey)
      }));
      docs.forEach((d, i) => {
        const fig = document.createElement('figure');
        fig.className = 'fiche-doc';
        fig.innerHTML = `
          <button type="button" class="fiche-doc__btn">
            <img src="${d.small}" width="${d.w}" height="${d.h}"
                 alt="${AD.t(d.captionKey)}" loading="lazy" decoding="async">
          </button>
          <figcaption>${AD.t(d.captionKey)}</figcaption>
        `;
        fig.querySelector('button').addEventListener('click', () => ADLightbox.open(items, i));
        strip.appendChild(fig);
      });
      sec.appendChild(strip);
      mediaEl.appendChild(sec);
    }
  }

  function buildCtas(lot, title) {
    ctaWrap.innerHTML = '';
    const mk = (tag, cls, key) => {
      const el = document.createElement(tag === 'a' ? 'a' : 'button');
      if (tag === 'a') el.href = lot && lot.ref ? `contact.html?ref=${encodeURIComponent(lot.ref)}` : 'contact.html';
      else el.type = 'button';
      el.className = `btn ${cls}`;
      el.setAttribute('data-i18n', key);
      el.textContent = AD.t(key);
      return el;
    };
    // Lien vers la fiche complète (URL permanente, même appartement dans la langue de la page)
    if (lot && lot.slug && lot.slug[AD.lang()]) {
      const f = document.createElement('a');
      f.href = `${lot.slug[AD.lang()]}.html`;
      f.className = 'btn btn--outline';
      f.setAttribute('data-i18n', 'stock.cta.fiche');
      f.textContent = AD.t('stock.cta.fiche');
      ctaWrap.appendChild(f);
    }
    if (!lot || lot.kind === 'commerce') {
      const a = mk('a', 'btn--primary listing-cta', 'stock.lot.cta');
      a.addEventListener('click', () => window.ADStoreContactRef?.(lot?.ref, title));
      ctaWrap.appendChild(a);
    } else if (lot.status === 'offre') {
      const a = mk('a', 'btn--primary listing-cta', 'stock.cta.renseigner');
      a.addEventListener('click', () => window.ADStoreContactRef?.(lot.ref, title));
      ctaWrap.appendChild(a);
      const b = mk('button', 'btn--outline', 'stock.cta.dispo.voir');
      b.addEventListener('click', () => {
        closeFromUI();
        const f = document.getElementById('f-statut');
        if (f) { f.value = 'disponible'; f.dispatchEvent(new Event('change')); }
        document.getElementById('stock-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      ctaWrap.appendChild(b);
    } else {
      const a = mk('a', 'btn--primary listing-cta', 'stock.cta.dossier');
      a.addEventListener('click', () => window.ADStoreContactRef?.(lot.ref, title));
      ctaWrap.appendChild(a);
      const v = mk('a', 'btn--outline listing-cta', 'stock.cta.visit');
      v.addEventListener('click', () => window.ADStoreContactRef?.(lot.ref, title));
      ctaWrap.appendChild(v);
    }
  }

  function render(card) {
    const lot = AD.byRef[card.dataset.ref];
    const tpl = card.querySelector('template.lot-detail');

    opEl.textContent    = AD.data.program.name || 'Les Jardins de Sade';
    const title = card.querySelector('.lot-card__title')?.textContent || lot?.name || '';
    titleEl.textContent = title;
    priceEl.innerHTML   = card.querySelector('.lot-card__price')?.innerHTML || '';

    if (lot) {
      statutEl.hidden = false;
      statutEl.className = 'lot-modal__statut statut statut--' + lot.status;
      statutEl.setAttribute('data-i18n', 'statut.' + lot.status);
      statutEl.textContent = AD.t('statut.' + lot.status);
    } else {
      statutEl.hidden = true;
    }

    bodyEl.innerHTML = '';
    if (tpl) bodyEl.appendChild(tpl.content.cloneNode(true));
    buildMedia(lot);
    buildCtas(lot, title);
  }

  function open(card, viaUrl) {
    currentCard = card;
    render(card);

    lastFocused = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lot-modal-open');
    panel.scrollTop = 0;
    closeBtn.focus();

    const ref = card.dataset.ref || '';
    if (!viaUrl && ref) {
      try {
        const url = new URL(location.href);
        if (url.searchParams.get('lot') !== ref) {
          url.searchParams.set('lot', ref);
          history.pushState({ adLot: ref }, '', url);
          pushed = true;
        }
      } catch (_) {}
    }
  }

  function directClose() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lot-modal-open');
    currentCard = null;
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function closeFromUI() {
    if (pushed) {
      pushed = false;
      history.back(); // popstate → directClose
    } else {
      try {
        const url = new URL(location.href);
        if (url.searchParams.get('lot')) {
          url.searchParams.delete('lot');
          history.replaceState(history.state, '', url);
        }
      } catch (_) {}
      directClose();
    }
  }

  window.addEventListener('popstate', () => {
    let ref = null;
    try { ref = new URLSearchParams(location.search).get('lot'); } catch (_) {}
    if (ref && AD.byRef[ref]) {
      const card = document.querySelector(`.lot-card[data-ref="${ref}"]`);
      if (card && !modal.classList.contains('is-open')) open(card, true);
    } else if (modal.classList.contains('is-open')) {
      pushed = false;
      directClose();
    }
  });

  // Bind cartes
  cards.forEach(card => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('click', (e) => {
      // Le lien du titre mène à la fiche (vraie navigation) ; le reste de la
      // carte ouvre la consultation rapide en modale.
      if (e.target.closest('.lot-card__cta, .listing-cta, .lot-card__link')) return;
      e.preventDefault();
      open(card);
    });
    card.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('.lot-card__cta')) {
        e.preventDefault();
        open(card);
      }
    });
  });

  closeBtn.addEventListener('click', closeFromUI);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeFromUI(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    // Un premier Échap ferme l'agrandissement (lightbox) et revient à la
    // fiche ; un second ferme la fiche et revient à la carte.
    if (document.body.classList.contains('lightbox-open')) return;
    if (modal.classList.contains('is-open')) closeFromUI();
  });

  // Piège de focus simple dans la fiche
  modal.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !modal.classList.contains('is-open')) return;
    const focusables = Array.from(panel.querySelectorAll(
      'button, [href], select, input, textarea, [tabindex]:not([tabindex="-1"])'
    )).filter(el => !el.disabled && el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  // Ouverture directe par URL partagée (?lot=REF)
  (function () {
    let ref = null;
    try { ref = new URLSearchParams(location.search).get('lot'); } catch (_) {}
    if (!ref) return;
    const card = document.querySelector(`.lot-card[data-ref="${ref}"]`);
    if (card) {
      open(card, true);
    } else if (document.getElementById('stock-count')) {
      // Référence inconnue : on l'indique sans bloquer la consultation.
      const note = document.createElement('p');
      note.className = 'stock-unknown';
      note.setAttribute('data-i18n', 'stock.unknownref');
      note.setAttribute('role', 'status');
      note.textContent = AD.t('stock.unknownref');
      const count = document.getElementById('stock-count');
      count.parentNode.insertBefore(note, count);
      try {
        const url = new URL(location.href);
        url.searchParams.delete('lot');
        history.replaceState(null, '', url);
      } catch (_) {}
    }
  })();

  // Re-rendu à la bascule de langue (légendes, libellés)
  document.addEventListener('ad:langchange', () => {
    if (modal.classList.contains('is-open') && currentCard) render(currentCard);
  });
})();


/* ---------- 10b. FICHE PAGE — pages dédiées des appartements ---------- */
(function () {
  const root = document.querySelector('[data-lot-page]');
  if (!root || typeof ADLightbox === 'undefined') return;
  const lot = AD.byRef[root.getAttribute('data-lot-page')];
  if (!lot) return;

  const planItem = lot.plan ? {
    src: lot.plan.large.src,
    srcset: `${lot.plan.small.src} ${lot.plan.small.w}w, ${lot.plan.large.src} ${lot.plan.large.w}w`,
    alt: AD.t('fiche.plan.title') + ' — ' + lot.name,
    caption: lot.planLabel || AD.t('media.tag.plan')
  } : null;

  const viewItems = (lot.views || []).map(v => ({
    src: v.large.src,
    srcset: `${v.small.src} ${v.small.w}w, ${v.large.src} ${v.large.w}w`,
    alt: `${AD.t('media.tag.3d')} — ${v[AD.lang()] || v.fr}`,
    caption: { fr: v.fr, en: v.en, de: v.de, sv: v.sv, nb: v.nb },
    tag: 'media.tag.3d',
    noticeKey: lot.views3dOld ? 'thym.notice' : null
  }));

  if (planItem) {
    root.querySelectorAll('.fiche-plan, .fiche-notice__cta, .lot-hero__planlink button, .lot-hero__btn--plan').forEach(el =>
      el.addEventListener('click', () => ADLightbox.open([planItem], 0)));
  }
  // La perspective d'ouverture et la grille partagent la même série de vues :
  // chaque bouton porte l'index réel de sa vue (data-view-idx).
  const idxBtns = root.querySelectorAll('[data-view-idx]');
  if (idxBtns.length) {
    idxBtns.forEach(btn =>
      btn.addEventListener('click', () => ADLightbox.open(viewItems, parseInt(btn.dataset.viewIdx, 10) || 0)));
  } else {
    root.querySelectorAll('.fiche-3d__btn').forEach((btn, i) =>
      btn.addEventListener('click', () => ADLightbox.open(viewItems, i)));
  }

  const docImgs = Array.from(root.querySelectorAll('.fiche-doc__btn img'));
  const docItems = docImgs.map(img => ({
    src: img.dataset.full || img.currentSrc || img.src,
    srcset: img.dataset.fullSrcset || '',
    alt: img.alt || '',
    caption: img.alt || ''
  }));
  root.querySelectorAll('.fiche-doc__btn').forEach((btn, i) =>
    btn.addEventListener('click', () => ADLightbox.open(docItems, i)));
})();


/* ---------- 11. SMOOTH SCROLL — ancres internes ---------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const id = this.getAttribute('href');
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

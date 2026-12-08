/* =========================================================================
   i18n.js — Application des traductions au DOM (fr · en · de · sv · nb)
   La langue de la page est portée par <html lang="…"> : chaque langue a ses
   propres URL (/, /en/, /de/, /sv/, /nb/) générées par build/build.py.
   Le texte statique est déjà dans le HTML initial ; ce script ne sert qu'aux
   éléments rendus dynamiquement (badges, compteurs, fiche modale, lightbox)
   et ré-applique les clés data-i18n par cohérence.
   Table des traductions : translations.js (window.AD_TRANSLATIONS).
   ========================================================================= */
(() => {
  'use strict';

  const SUPPORTED = ['fr', 'en', 'de', 'sv', 'nb'];
  const TRANSLATIONS = window.AD_TRANSLATIONS || {};

  const docLang = (document.documentElement.getAttribute('lang') || 'fr').slice(0, 2);
  const current = SUPPORTED.includes(docLang) ? docLang : 'fr';

  /* ---------- Apply translations to DOM ---------- */
  function nDispo() {
    try {
      const lots = (window.ARTHAUD_LOTS && window.ARTHAUD_LOTS.lots) || [];
      return lots.filter(l => l.status === 'disponible' && l.kind === 'apartment').length;
    } catch (_) { return 0; }
  }

  function fill(str) {
    return str.indexOf('%n') === -1 ? str : str.replace(/%n/g, String(nDispo()));
  }

  function apply() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const dict = TRANSLATIONS[el.getAttribute('data-i18n')];
      if (!dict || !dict[current]) return;
      el.textContent = fill(dict[current]);
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const dict = TRANSLATIONS[el.getAttribute('data-i18n-ph')];
      if (!dict || !dict[current]) return;
      el.setAttribute('placeholder', dict[current]);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const dict = TRANSLATIONS[el.getAttribute('data-i18n-aria')];
      if (!dict || !dict[current]) return;
      el.setAttribute('aria-label', dict[current]);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const dict = TRANSLATIONS[el.getAttribute('data-i18n-alt')];
      if (!dict || !dict[current]) return;
      el.setAttribute('alt', dict[current]);
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const dict = TRANSLATIONS[el.getAttribute('data-i18n-title')];
      if (!dict || !dict[current]) return;
      if (el.tagName !== 'TITLE') el.setAttribute('title', dict[current]);
      // La balise <title> est rendue statiquement par le build : on n'y touche pas.
    });
  }

  /* ---------- Public API (used by main.js) ---------- */
  window.ADI18N = {
    t(key) {
      const dict = TRANSLATIONS[key];
      if (!dict) return '';
      // Chaîne brute : main.js remplace lui-même %n pour les pluriels.
      return dict[current] || dict.en || dict.fr || '';
    },
    get lang() { return current; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', apply);
  } else {
    apply();
  }
})();

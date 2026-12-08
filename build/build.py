# -*- coding: utf-8 -*-
"""
build.py — Génération statique multilingue du site Arthaud Développement.

Source de vérité :
  - les 5 pages françaises à la racine (index, operations, stock, realisations, contact)
  - translations.js  (table fr/en/de/sv/nb, JSON strict)
  - lots-data.js     (inventaire commun : prix, surfaces, statuts, médias)
  - build/lots_meta.json (caractéristiques structurées par lot)

Produit :
  - les pages françaises réécrites en place (canonique, hreflang, sélecteur de langue)
  - /en/ /de/ /sv/ /nb/ : les 5 pages localisées (texte dans le HTML initial)
  - 8 fiches appartement × 5 langues (URL permanentes, slugs localisés)
  - sitemap.xml (hôte canonique www)

Usage : python3 build/build.py
"""
import io, json, os, re, sys, html as htmlmod

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOST = 'https://www.arthaud-developpement.fr'
LANGS = ['fr', 'en', 'de', 'sv', 'nb']
TODAY = '2026-12-08'

# ---------------------------------------------------------------- données
def _load_js_json(path, anchor):
    src = io.open(path, encoding='utf-8').read()
    j = src[src.index('{', src.index(anchor)):src.rindex('}') + 1]
    return json.loads(j)

T = _load_js_json(os.path.join(ROOT, 'translations.js'), 'AD_TRANSLATIONS')
LOTSDATA = _load_js_json(os.path.join(ROOT, 'lots-data.js'), 'ARTHAUD_LOTS')
META = json.load(io.open(os.path.join(ROOT, 'build', 'lots_meta.json'), encoding='utf-8'))
LOTS = {l['key']: l for l in LOTSDATA['lots']}
APTS = ['thym', 'myrte', 'figuier', 'jasmin', 'eucalyptus', 'cypres', 'romarin', 'lavande']
N_DISPO = sum(1 for l in LOTSDATA['lots'] if l['kind'] == 'apartment' and l['status'] == 'disponible')

def tr(key, lang):
    d = T.get(key)
    if not d:
        raise KeyError('clé manquante: %s' % key)
    s = d.get(lang) or d.get('fr') or ''
    return s.replace('%n', str(N_DISPO))

LANG_NAMES = {'fr': 'Français', 'en': 'English', 'de': 'Deutsch', 'sv': 'Svenska', 'nb': 'Norsk bokmål'}
OG_LOCALE = {'fr': 'fr_FR', 'en': 'en_GB', 'de': 'de_DE', 'sv': 'sv_SE', 'nb': 'nb_NO'}

PAGES = {
    'index.html':        {'title': 'home.title',    'desc': 'meta.home.desc'},
    'operations.html':   {'title': 'ops.title',     'desc': 'meta.ops.desc'},
    'stock.html':        {'title': 'stock.title',   'desc': 'meta.stock.desc'},
    'realisations.html': {'title': 'real.title',    'desc': 'meta.real.desc'},
    'contact.html':      {'title': 'contact.title', 'desc': 'meta.contact.desc'},
}

TYPO_SHORT = {
    'T2':  {'fr': 'T2', 'en': 'one-bedroom apartment', 'de': '2-Zimmer-Wohnung', 'sv': 'lägenhet med 2 rum och kök', 'nb': '2-roms leilighet'},
    'T3':  {'fr': 'T3', 'en': 'two-bedroom apartment', 'de': '3-Zimmer-Wohnung', 'sv': 'lägenhet med 3 rum och kök', 'nb': '3-roms leilighet'},
    'T3D': {'fr': 'T3 duplex', 'en': 'two-bedroom duplex', 'de': '3-Zimmer-Maisonette', 'sv': 'etagelägenhet med 3 rum och kök', 'nb': '3-roms leilighet over to plan'},
    'T4':  {'fr': 'T4', 'en': 'three-bedroom apartment', 'de': '4-Zimmer-Wohnung', 'sv': 'lägenhet med 4 rum och kök', 'nb': '4-roms leilighet'},
}
def typo_code(key):
    lot = LOTS[key]
    if key == 'eucalyptus':
        return 'T3D'
    return lot['type']

SALE = {  # segment « à vendre … » par langue (statut disponible)
    'fr': 'à vendre au Vieil Antibes',
    'en': 'for sale in Antibes Old Town',
    'de': 'zu kaufen in der Altstadt von Antibes',
    'sv': 'till salu i gamla stan i Antibes',
    'nb': 'til salgs i gamlebyen i Antibes',
}
OFFER = {  # statut sous offre — même degré de certitude que le français
    'fr': 'sous offre au Vieil Antibes',
    'en': 'under offer in Antibes Old Town',
    'de': 'Angebot liegt vor — Altstadt von Antibes',
    'sv': 'bud mottaget — gamla stan i Antibes',
    'nb': 'bud mottatt — gamlebyen i Antibes',
}
BC_HOME = {'fr': 'Accueil', 'en': 'Home', 'de': 'Startseite', 'sv': 'Hem', 'nb': 'Hjem'}
BC_ARIA = {'fr': "Fil d'Ariane", 'en': 'Breadcrumb', 'de': 'Brotkrumennavigation', 'sv': 'Sökväg', 'nb': 'Brødsmulesti'}

# ---------------------------------------------------------------- URLs
def page_url(page, lang, absolute=False):
    """URL canonique d'une page de base."""
    if page == 'index.html':
        path = '/' if lang == 'fr' else '/%s/' % lang
    else:
        path = '/%s' % page if lang == 'fr' else '/%s/%s' % (lang, page)
    return HOST + path if absolute else path

def fiche_url(key, lang, absolute=False):
    slug = LOTS[key]['slug'][lang]
    path = '/%s.html' % slug if lang == 'fr' else '/%s/%s.html' % (lang, slug)
    return HOST + path if absolute else path

def out_path(page, lang):
    return os.path.join(ROOT, page) if lang == 'fr' else os.path.join(ROOT, lang, page)

# ---------------------------------------------------------------- blocs communs
def hreflang_block(urls_by_lang):
    lines = ['  <link rel="canonical" href="%s">' % urls_by_lang['__self__']]
    for lg in LANGS:
        lines.append('  <link rel="alternate" hreflang="%s" href="%s">' % (lg, urls_by_lang[lg]))
    lines.append('  <link rel="alternate" hreflang="x-default" href="%s">' % urls_by_lang['en'])
    return '\n'.join(lines)

def og_block(title, desc, url, lang):
    e = htmlmod.escape
    return '\n'.join([
        '  <meta property="og:type" content="website">',
        '  <meta property="og:site_name" content="Arthaud Développement">',
        '  <meta property="og:title" content="%s">' % e(title, quote=True),
        '  <meta property="og:description" content="%s">' % e(desc, quote=True),
        '  <meta property="og:url" content="%s">' % url,
        '  <meta property="og:image" content="%s/assets/img/sade/render-1600.webp">' % HOST,
        '  <meta property="og:locale" content="%s">' % OG_LOCALE[lang],
    ])

ORG_JSONLD = json.dumps({
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Arthaud Développement",
    "url": HOST + "/",
    "email": "contact@arthaud-developpement.fr",
    "logo": HOST + "/assets/img/sade/render-1600.webp",
    "address": {"@type": "PostalAddress", "addressLocality": "Antibes", "addressCountry": "FR"},
    "areaServed": ["Antibes", "Nice"]
}, ensure_ascii=False)

def breadcrumb_jsonld(lang, key):
    name = LOTS[key]['name'] if lang == 'fr' else LOTS[key]['name'].replace('Appartement ', '')
    return json.dumps({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": BC_HOME[lang], "item": page_url('index.html', lang, True)},
            {"@type": "ListItem", "position": 2, "name": "Les Jardins de Sade", "item": page_url('operations.html', lang, True)},
            {"@type": "ListItem", "position": 3, "name": name, "item": fiche_url(key, lang, True)},
        ]
    }, ensure_ascii=False)

def lang_switch_html(lang, urls_by_lang):
    items = []
    for lg in LANGS:
        cur = ' aria-current="true"' if lg == lang else ''
        href = urls_by_lang[lg].replace(HOST, '') or '/'
        items.append('          <li><a href="%s" lang="%s" hreflang="%s"%s>%s</a></li>'
                     % (href, lg, lg, cur, LANG_NAMES[lg]))
    return ('<!-- lang-switch -->\n'
            '      <details class="lang-switch">\n'
            '        <summary aria-label="%s">%s</summary>\n'
            '        <ul class="lang-switch__list">\n%s\n        </ul>\n'
            '      </details>\n'
            '      <!-- /lang-switch -->' % (tr('lang.label', lang), LANG_NAMES[lang], '\n'.join(items)))

# ---------------------------------------------------------------- transformations
RE_I18N      = re.compile(r'(data-i18n="([^"]+)"[^>]*>)([^<]*)')
RE_I18N_PH   = re.compile(r'<[^>]*data-i18n-ph="[^"]*"[^>]*>')
RE_I18N_ARIA = re.compile(r'<[^>]*data-i18n-aria="[^"]*"[^>]*>')
RE_I18N_ALT  = re.compile(r'<[^>]*data-i18n-alt="[^"]*"[^>]*>', re.S)
RE_PAGELINK  = re.compile(r'href="(index|operations|stock|realisations|contact)\.html([?#][^"]*)?"')
RE_FICHELINK = re.compile(r'href="appartement-([a-z]+)\.html"')

def localize_text(html, lang):
    def sub_i18n(m):
        key = m.group(2)
        if key not in T:
            return m.group(0)
        return m.group(1) + htmlmod.escape(tr(key, lang), quote=False)
    html = RE_I18N.sub(sub_i18n, html)

    def sub_ph(m):
        tag = m.group(0)
        key = re.search(r'data-i18n-ph="([^"]+)"', tag).group(1)
        if key not in T:
            return tag
        return re.sub(r'placeholder="[^"]*"', 'placeholder="%s"' % htmlmod.escape(tr(key, lang), quote=True), tag)
    html = RE_I18N_PH.sub(sub_ph, html)

    def sub_aria(m):
        tag = m.group(0)
        key = re.search(r'data-i18n-aria="([^"]+)"', tag).group(1)
        if key not in T:
            return tag
        return re.sub(r'aria-label="[^"]*"', 'aria-label="%s"' % htmlmod.escape(tr(key, lang), quote=True), tag)
    html = RE_I18N_ARIA.sub(sub_aria, html)

    def sub_alt(m):
        tag = m.group(0)
        key = re.search(r'data-i18n-alt="([^"]+)"', tag).group(1)
        if key not in T:
            return tag
        return re.sub(r'alt="[^"]*"', 'alt="%s"' % htmlmod.escape(tr(key, lang), quote=True), tag, count=1)
    html = RE_I18N_ALT.sub(sub_alt, html)
    return html

def absolutize_assets(html):
    html = re.sub(r'(src|href|poster)="assets/', r'\1="/assets/', html)
    html = re.sub(r'srcset="assets/', 'srcset="/assets/', html)
    html = html.replace(', assets/', ', /assets/')
    html = html.replace('href="style.css"', 'href="/style.css"')
    for js in ('lots-data.js', 'translations.js', 'i18n.js', 'motion-lib.js', 'main.js', 'consent.js'):
        html = html.replace('src="%s"' % js, 'src="/%s"' % js)
    return html

def rewrite_links(html, lang):
    def sub_page(m):
        page = m.group(1) + '.html'
        q = m.group(2) or ''
        return 'href="%s%s"' % (page_url(page, lang), q)
    html = RE_PAGELINK.sub(sub_page, html)
    html = RE_FICHELINK.sub(lambda m: 'href="%s"' % fiche_url(m.group(1), lang), html)
    return html

def strip_marked(html, start, end):
    while start in html:
        a = html.index(start)
        b = html.index(end, a) + len(end)
        # retire aussi l'indentation en début et le saut de ligne
        a0 = html.rfind('\n', 0, a)
        prefix = html[a0 + 1:a]
        if prefix.strip() == '':
            a = a0 + 1
        html = html[:a] + html[b:].lstrip('\n')
    return html

def inject_head(html, lang, title, desc, urls_by_lang, jsonld=None):
    e = htmlmod.escape
    html = re.sub(r'<title[^>]*>.*?</title>',
                  lambda m: '<title>%s</title>' % e(title, quote=False), html, count=1, flags=re.S)
    html = re.sub(r'<meta name="description" content="[^"]*">',
                  '<meta name="description" content="%s">' % e(desc, quote=True), html, count=1)
    html = strip_marked(html, '<!-- seo:head -->', '<!-- /seo:head -->')
    block = ['<!-- seo:head -->', hreflang_block(urls_by_lang),
             og_block(title, desc, urls_by_lang['__self__'], lang)]
    if jsonld:
        block.append('  <script type="application/ld+json">%s</script>' % jsonld)
    block.append('  <!-- /seo:head -->')
    return html.replace('</head>', '  ' + '\n'.join(block) + '\n</head>', 1)

def inject_lang_switch(html, lang, urls_by_lang):
    html = strip_marked(html, '<!-- lang-switch -->', '<!-- /lang-switch -->')
    return html.replace('</nav>', '</nav>\n      ' + lang_switch_html(lang, urls_by_lang), 1)

def set_lang_attr(html, lang):
    return re.sub(r'<html lang="[a-z]+">', '<html lang="%s">' % lang, html, count=1)

def transform_page(src, page, lang, jsonld=None):
    urls = {lg: page_url(page, lg, True) for lg in LANGS}
    urls['__self__'] = urls[lang]
    out = set_lang_attr(src, lang)
    out = localize_text(out, lang)
    if lang != 'fr':
        # Les pages françaises restent la source : liens et assets relatifs
        # (valides à la racine). Les versions /xx/ passent en chemins absolus
        # et en slugs localisés, pour rester idempotent d'un build à l'autre.
        out = rewrite_links(out, lang)
        out = absolutize_assets(out)
    out = inject_head(out, lang, tr(PAGES[page]['title'], lang), tr(PAGES[page]['desc'], lang), urls,
                      jsonld=(ORG_JSONLD if page == 'index.html' else jsonld))
    out = inject_lang_switch(out, lang, urls)
    return out

# ---------------------------------------------------------------- fiches
def lot_name(key, lang):
    return LOTS[key]['name'] if lang == 'fr' else LOTS[key]['name'].replace('Appartement ', '')

def fiche_title(key, lang):
    lot = LOTS[key]
    typo = TYPO_SHORT[typo_code(key)][lang]
    price = tr('lot.%s.price' % key, lang)
    if lot['status'] == 'offre':
        if lang == 'fr':
            core = 'Appartement %s — %s %s' % (lot_name(key, 'en'), typo, OFFER[lang])
        else:
            core = '%s — %s, %s' % (lot_name(key, lang), typo, OFFER[lang])
    else:
        if lang == 'fr':
            core = 'Appartement %s — %s %s (%s)' % (lot_name(key, 'en'), typo, SALE[lang], price)
        else:
            core = '%s — %s %s (%s)' % (lot_name(key, lang), typo, SALE[lang], price)
    return core + ' · Les Jardins de Sade'

def fiche_h1(key, lang):
    lot = LOTS[key]
    typo = TYPO_SHORT[typo_code(key)][lang]
    seg = OFFER[lang] if lot['status'] == 'offre' else SALE[lang]
    if lang == 'fr':
        return 'Appartement %s — %s %s' % (lot_name(key, 'en'), typo, seg)
    return '%s — %s, %s' % (lot_name(key, lang), typo, seg) if lot['status'] == 'offre' \
        else '%s — %s %s' % (lot_name(key, lang), typo, seg)

def feature_rows(key, lang):
    mt = META[key]
    rows = []
    def row(lkey, val):
        rows.append('            <li><strong>%s</strong><span>%s</span></li>' % (tr(lkey, lang), val))
    row('fiche.feat.status', tr('statut.%s' % LOTS[key]['status'], lang))
    row('fiche.feat.surface', tr('lot.%s.surfline' % key, lang))
    sp = mt['surfplan'] + (' ' + tr('feat.excl.terr', lang) if mt['exclTerr'] else '')
    row('fiche.feat.surfplan', sp)
    row('fiche.feat.typo', tr('lot.%s.typo' % key, lang))
    row('fiche.feat.floor', tr(mt['floorKey'], lang))
    if mt['vue'] == 'place':
        row('fiche.feat.view', 'place Nationale')
    if mt['expoKey']:
        row('fiche.feat.expo', tr(mt['expoKey'], lang))
    if mt['outdoor']:
        row('fiche.feat.outdoor', tr('feat.terr', lang))
    if mt['sejour']:
        row('fiche.feat.sejour', mt['sejour'])
    row('fiche.feat.program', 'Les Jardins de Sade — 21/23 rue Sade')
    row('fiche.feat.agency', "l'Agence des Remparts")
    row('fiche.feat.price', '%s <span>%s</span>' % (tr('lot.%s.price' % key, lang), tr('price.fai', lang)))
    row('fiche.ref', META[key]['ref'])
    return '\n'.join(rows)

def views_grid(key, lang, start=0):
    """Vignettes 3D ; start>0 saute les vues déjà montrées en ouverture.
    Chaque bouton porte l'index réel de sa vue (data-view-idx) : la
    visionneuse navigue dans la série complète du lot."""
    lot = LOTS[key]
    figs = []
    for i, v in enumerate(lot.get('views', [])):
        if i < start:
            continue
        cap = v.get(lang) or v['fr']
        alt = '%s — %s' % (tr('media.tag.3d', lang), cap)
        figs.append(
            '            <figure class="fiche-3d">\n'
            '              <button type="button" class="fiche-3d__btn" data-view-idx="%d">\n'
            '                <img src="%s" srcset="%s %dw, %s %dw" sizes="(max-width: 640px) 92vw, 400px"\n'
            '                     width="%d" height="%d" alt="%s" loading="lazy" decoding="async">\n'
            '                <span class="fiche-3d__tag">%s</span>\n'
            '              </button>\n'
            '              <figcaption>%s</figcaption>\n'
            '            </figure>'
            % (i, v['small']['src'], v['small']['src'], v['small']['w'], v['large']['src'], v['large']['w'],
               v['small']['w'], v['small']['h'], htmlmod.escape(alt, quote=True),
               tr('media.tag.3d', lang), htmlmod.escape(cap, quote=False)))
    return '\n'.join(figs)

def lot_hero_media(key, lang):
    """Média d'ouverture : la première perspective du lot (séjour), sinon son
    plan — même visuel, mêmes légendes et mêmes fonctions que le reste de la
    fiche (visionneuse)."""
    lot = LOTS[key]
    views = lot.get('views', [])
    if views:
        v = views[0]
        cap = v.get(lang) or v['fr']
        alt = '%s — %s' % (tr('media.tag.3d', lang), cap)
        return ('          <figure class="lot-hero__media">\n'
                '            <button type="button" class="lot-hero__btn" data-view-idx="0">\n'
                '              <img src="%s" srcset="%s %dw, %s %dw"\n'
                '                   sizes="(max-width: 880px) 100vw, (max-width: 1280px) 56vw, 700px"\n'
                '                   width="%d" height="%d" alt="%s"\n'
                '                   class="img-settle" fetchpriority="high" decoding="async">\n'
                '              <span class="fiche-3d__tag">%s</span>\n'
                '            </button>\n'
                '            <figcaption>%s</figcaption>\n'
                '          </figure>'
                % (v['large']['src'], v['small']['src'], v['small']['w'], v['large']['src'], v['large']['w'],
                   v['small']['w'], v['small']['h'], htmlmod.escape(alt, quote=True),
                   tr('media.tag.3d', lang), htmlmod.escape(cap, quote=False)))
    plan = lot['plan']
    plan_label = (lot.get('planLabel') or {}).get(lang) or (lot.get('planLabel') or {}).get('fr') or tr('media.tag.plan', lang)
    plan_alt = '%s — %s' % (tr('fiche.plan.title', lang), lot['name'])
    return ('          <figure class="lot-hero__media lot-hero__media--plan">\n'
            '            <button type="button" class="lot-hero__btn lot-hero__btn--plan" aria-label="%s">\n'
            '              <img src="%s" srcset="%s %dw, %s %dw"\n'
            '                   sizes="(max-width: 880px) 100vw, (max-width: 1280px) 56vw, 700px"\n'
            '                   width="%d" height="%d" alt="%s" fetchpriority="high" decoding="async">\n'
            '            </button>\n'
            '            <figcaption>%s</figcaption>\n'
            '          </figure>'
            % (htmlmod.escape(tr('fiche.plan.zoom', lang), quote=True),
               plan['large']['src'], plan['small']['src'], plan['small']['w'], plan['large']['src'], plan['large']['w'],
               plan['small']['w'], plan['small']['h'], htmlmod.escape(plan_alt, quote=True),
               htmlmod.escape(plan_label, quote=False)))

def docs_strip(key, lang):
    docs = [
        ('/assets/img/sade/render-800.webp', '/assets/img/sade/render-1600.webp', 800, 450, 'doc.render'),
        ('/assets/img/sade/facade-800.webp', '/assets/img/sade/facade-1600.webp', 800, 450, 'doc.facade'),
        ('/assets/img/sade/ambiance/ambiance-%s-800.webp' % key,
         '/assets/img/sade/ambiance/ambiance-%s-1600.webp' % key, 800, 600, 'doc.ambiance'),
    ]
    figs = []
    for small, large, w, h, ck in docs:
        cap = tr(ck, lang)
        figs.append(
            '            <figure class="fiche-doc">\n'
            '              <button type="button" class="fiche-doc__btn">\n'
            '                <img src="%s" data-full="%s" data-full-srcset="%s %dw, %s 1600w"\n'
            '                     width="%d" height="%d" alt="%s" loading="lazy" decoding="async">\n'
            '              </button>\n'
            '              <figcaption>%s</figcaption>\n'
            '            </figure>'
            % (small, large, small, w, large, w, h, htmlmod.escape(cap, quote=True), htmlmod.escape(cap, quote=False)))
    return '\n'.join(figs)

def fiche_main(key, lang):
    lot = LOTS[key]
    mt = META[key]
    e = htmlmod.escape
    status = lot['status']
    intro = tr('lot.jds.%s.intro' % key, lang)
    price = tr('lot.%s.price' % key, lang)
    contact = '%s?ref=%s' % (page_url('contact.html', lang), mt['ref'])

    notice = ''
    if lot.get('views3dOld'):
        notice = ('          <p class="fiche-notice">%s <button type="button" class="fiche-notice__cta">%s</button></p>\n'
                  % (tr('thym.notice', lang), tr('thym.notice.cta', lang)))

    plan_label = (lot.get('planLabel') or {}).get(lang) or (lot.get('planLabel') or {}).get('fr') or tr('media.tag.plan', lang)
    plan_alt = '%s — %s' % (tr('fiche.plan.title', lang), lot['name'])

    cta2 = ''
    if status == 'disponible':
        cta1_key = 'stock.cta.dossier'
        cta2 = '              <a class="btn btn--outline" href="%s">%s</a>\n' % (contact, tr('stock.cta.visit', lang))
    else:
        cta1_key = 'stock.cta.renseigner'

    others = []
    for ok in APTS:
        if ok == key:
            continue
        others.append('          <li><a href="%s">%s — %s</a></li>'
                      % (fiche_url(ok, lang), lot_name(ok, lang), TYPO_SHORT[typo_code(ok)][lang]))

    # Lien « Agrandir le plan » dès l'ouverture (libellé existant) — inutile
    # quand le plan est déjà le média d'ouverture.
    planlink = ''
    if lot.get('views'):
        planlink = ('          <p class="lot-hero__planlink"><button type="button">%s</button></p>\n'
                    % tr('fiche.plan.zoom', lang))

    return '''  <main class="lot-page" data-lot-page="%(ref)s">

    <section class="lot-page__head lot-page__head--compact">
      <div class="container">
        <nav class="lot-page__breadcrumb" aria-label="%(bc_aria)s">
          <a href="%(home)s">%(bc_home)s</a> › <a href="%(ops)s">Les Jardins de Sade</a> › <span aria-current="page">%(bc_name)s</span>
        </nav>
      </div>
    </section>

    <section class="lot-hero">
      <div class="container lot-hero__grid">
%(hero_media)s
        <div class="lot-hero__panel">
          <span class="eyebrow">%(loc)s</span>
          <h1>%(h1)s</h1>
          <p class="statut statut--%(status)s">%(status_label)s</p>
          <p class="lot-page__price">%(price)s <small>%(fai)s</small></p>
          <span class="lot-card__type">%(typeline)s</span>
          <div class="lot-page__ctas">
            <a class="btn btn--primary" href="%(contact)s">%(cta1)s</a>
%(cta2)s          </div>
%(planlink)s        </div>
      </div>
    </section>

    <section class="lot-page__content">
      <div class="container lot-page__grid">
        <div class="lot-page__main">
          <p class="lot-detail__intro">%(intro)s</p>

          <section class="fiche-section fiche-section--plan">
            <h3 class="fiche-section__title">%(plan_title)s</h3>
            <button type="button" class="fiche-plan" aria-label="%(plan_zoom)s">
              <img src="%(plan_small)s" srcset="%(plan_small)s %(plan_small_w)dw, %(plan_large)s %(plan_large_w)dw"
                   sizes="(max-width: 640px) 92vw, 820px" width="%(plan_small_w)d" height="%(plan_small_h)d"
                   alt="%(plan_alt)s" loading="lazy" decoding="async">
              <span class="fiche-plan__zoom">%(plan_zoom)s</span>
            </button>
            <p class="fiche-plan__label">%(plan_label)s</p>
          </section>

          <section class="fiche-section fiche-section--3d">
            <div class="fiche-section__head">
              <h3 class="fiche-section__title">%(d3_title)s <span class="fiche-section__count">%(nviews)d</span></h3>
            </div>
%(notice)s          <div class="fiche-3d-grid">
%(views)s
          </div>
          </section>

          <section class="fiche-section fiche-section--docs">
            <h3 class="fiche-section__title">%(docs_title)s</h3>
            <div class="fiche-docs">
%(docs)s
            </div>
          </section>
        </div>

        <aside class="lot-page__aside">
          <ul class="lot-detail__features">
%(features)s
          </ul>
          <div class="lot-page__ctas">
            <a class="btn btn--primary" href="%(contact)s">%(cta1)s</a>
%(cta2)s          </div>
          <p style="margin-top: var(--space-4);"><a href="%(ops)s">%(program_link)s</a></p>
          <p><a href="%(stock)s">%(back_stock)s</a></p>
        </aside>
      </div>
    </section>

    <section class="lot-page__others">
      <div class="container">
        <h2>%(others_title)s</h2>
        <ul>
%(others)s
        </ul>
      </div>
    </section>

  </main>''' % {
        'ref': mt['ref'],
        'bc_aria': e(BC_ARIA[lang], quote=True),
        'bc_home': tr('nav.home', lang),
        'bc_name': lot_name(key, lang),
        'home': page_url('index.html', lang),
        'ops': page_url('operations.html', lang),
        'stock': page_url('stock.html', lang),
        'loc': tr('fiche.loc', lang),
        'h1': e(fiche_h1(key, lang), quote=False),
        'status': status,
        'status_label': tr('statut.%s' % status, lang),
        'price': price,
        'fai': tr('price.fai', lang),
        'typeline': tr('lot.%s.typeline' % key, lang),
        'intro': e(intro, quote=False),
        'plan_title': tr('fiche.plan.title', lang),
        'plan_zoom': e(tr('fiche.plan.zoom', lang), quote=True),
        'plan_small': lot['plan']['small']['src'], 'plan_small_w': lot['plan']['small']['w'],
        'plan_small_h': lot['plan']['small']['h'],
        'plan_large': lot['plan']['large']['src'], 'plan_large_w': lot['plan']['large']['w'],
        'plan_alt': e(plan_alt, quote=True),
        'plan_label': e(plan_label, quote=False),
        'd3_title': tr('fiche.3d.title', lang),
        'nviews': len(lot.get('views', [])),
        'notice': notice,
        'views': views_grid(key, lang, start=1 if lot.get('views') else 0),
        'hero_media': lot_hero_media(key, lang),
        'planlink': planlink,
        'docs_title': tr('fiche.docs.title', lang),
        'docs': docs_strip(key, lang),
        'features': feature_rows(key, lang),
        'contact': contact,
        'cta1': tr(cta1_key, lang),
        'cta2': cta2,
        'program_link': tr('fiche.program.link', lang),
        'back_stock': tr('fiche.back.stock', lang),
        'others_title': tr('fiche.others.title', lang),
        'others': '\n'.join(others),
    }

def build_fiche(key, lang, shell):
    """shell = page stock transformée pour cette langue (header/footer réutilisés)."""
    urls = {lg: fiche_url(key, lg, True) for lg in LANGS}
    urls['__self__'] = urls[lang]
    title = fiche_title(key, lang)
    desc = tr('lot.jds.%s.intro' % key, lang)

    head_end = shell.index('</head>')
    head = shell[:head_end]
    header = shell[shell.index('<header'):shell.index('</header>') + len('</header>')]
    tail = shell[shell.index('<footer'):]

    # tête : titre/description/canonique propres à la fiche, pas de preload stock
    head = re.sub(r'\s*<link rel="preload"[^>]*>', '', head)
    head = re.sub(r'<title[^>]*>.*?</title>',
                  '<title>%s</title>' % htmlmod.escape(title, quote=False), head, count=1, flags=re.S)
    head = re.sub(r'<meta name="description" content="[^"]*">',
                  '<meta name="description" content="%s">' % htmlmod.escape(desc, quote=True), head, count=1)
    head = strip_marked(head + '</head>', '<!-- seo:head -->', '<!-- /seo:head -->').replace('</head>', '')
    block = ['  <!-- seo:head -->', hreflang_block(urls), og_block(title, desc, urls['__self__'], lang),
             '  <script type="application/ld+json">%s</script>' % breadcrumb_jsonld(lang, key),
             '  <!-- /seo:head -->']
    head = head + '\n'.join(block) + '\n</head>'

    # header : sélecteur de langue pointant vers les variantes de la fiche
    header = strip_marked(header, '<!-- lang-switch -->', '<!-- /lang-switch -->')
    header = header.replace('</nav>', '</nav>\n      ' + lang_switch_html(lang, urls), 1)
    # la fiche appartient à la rubrique stock : on garde l'état actif du menu

    return '%s\n<body>\n\n%s\n\n%s\n\n%s' % (head, header, fiche_main(key, lang), tail)

# ---------------------------------------------------------------- sitemap
def build_sitemap():
    urls = []
    for page in PAGES:
        for lg in LANGS:
            urls.append(page_url(page, lg, True))
    for key in APTS:
        for lg in LANGS:
            urls.append(fiche_url(key, lg, True))
    items = '\n'.join(
        '  <url>\n    <loc>%s</loc>\n    <lastmod>%s</lastmod>\n  </url>' % (u, TODAY) for u in urls)
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n%s\n</urlset>\n' % items), len(urls)

# ---------------------------------------------------------------- main
def main():
    sources = {p: io.open(os.path.join(ROOT, p), encoding='utf-8').read() for p in PAGES}
    shells = {}
    for lang in LANGS:
        if lang != 'fr':
            os.makedirs(os.path.join(ROOT, lang), exist_ok=True)
        for page, src in sources.items():
            out = transform_page(src, page, lang)
            io.open(out_path(page, lang), 'w', encoding='utf-8').write(out)
            if page == 'stock.html':
                shells[lang] = out
    for key in APTS:
        for lang in LANGS:
            doc = build_fiche(key, lang, shells[lang])
            slug = LOTS[key]['slug'][lang]
            path = os.path.join(ROOT, '%s.html' % slug) if lang == 'fr' \
                else os.path.join(ROOT, lang, '%s.html' % slug)
            io.open(path, 'w', encoding='utf-8').write(doc)
    sitemap, n = build_sitemap()
    io.open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8').write(sitemap)
    print('Build OK — %d pages de base × %d langues, %d fiches, sitemap: %d URL'
          % (len(PAGES), len(LANGS), len(APTS) * len(LANGS), n))

if __name__ == '__main__':
    main()

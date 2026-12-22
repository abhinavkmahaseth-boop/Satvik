#!/usr/bin/env python3
"""Build the SEO pages for the Satvik website.

What it does
  1. Prerenders the home page in English (index.html, in place), Hindi (hi/)
     and Marathi (mr/) so every language has its own URL with the text already
     in the HTML, plus hreflang, canonical and Open Graph tags.
  2. Generates the service pages and the policy pages from tools/pages.py.
  3. Writes sitemap.xml (with language alternates) and robots.txt.

Usage
  pip install playwright && python -m playwright install chromium
  python3 tools/build.py              # demo build: pages stay noindex
  python3 tools/build.py --db         # use live menu/prices from the database
  python3 tools/build.py --launch     # launch build: indexable, robots allows all

Run it again after editing index.html, the translations in main.js,
tools/pages.py, or SITE_CONFIG.siteUrl.
"""
import argparse
import datetime as dt
import functools
import html
import http.server
import json
import os
import re
import sys
import threading

sys.path.insert(0, os.path.dirname(__file__))
from pages import LEGAL, SERVICES  # noqa: E402

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
LANGS = ['en', 'hi', 'mr']
LOCALE = {'en': 'en_IN', 'hi': 'hi_IN', 'mr': 'mr_IN'}
LANG_DIR = {'en': '', 'hi': 'hi/', 'mr': 'mr/'}
TODAY = dt.date.today().isoformat()


def site_url():
    js = open(os.path.join(ROOT, 'assets/js/main.js'), encoding='utf-8').read()
    m = re.search(r"siteUrl:\s*'([^']+)'", js)
    url = m.group(1) if m else 'https://abhinavkmahaseth-boop.github.io/Satvik/'
    return url if url.endswith('/') else url + '/'


def rel(from_lang, to_lang):
    """Relative link from one language's home page to another's."""
    up = '../' if LANG_DIR[from_lang] else ''
    target = LANG_DIR[to_lang]
    return (up + target) or './'


# ---------------------------------------------------------------- templating
ATTR_RE = re.compile(r'(\s(?:src|href|poster)=")([^"]*)(")')


def prefix_paths(markup, prefix):
    def fix(m):
        v = m.group(2)
        if not v or re.match(r'^(?:[a-z][a-z0-9+.-]*:|/|#|\.\./|\$\{)', v, re.I):
            return m.group(0)
        if v == './':
            v = ''
        return f'{m.group(1)}{prefix}{v}{m.group(3)}'

    head_end = markup.find('</head>')
    # the hreflang/canonical/og links in <head> are absolute; everything else is relative
    return ATTR_RE.sub(fix, markup[:head_end]) + ATTR_RE.sub(fix, markup[head_end:])


def head_tags(markup, lang, base, launch):
    url = base + LANG_DIR[lang]
    # <html> element
    markup = re.sub(
        r'<html[^>]*>',
        f'<html lang="{lang}" data-page-lang="{lang}"' + (' data-root="../"' if LANG_DIR[lang] else '') + '>',
        markup, count=1)
    # robots
    robots = 'index, follow, max-image-preview:large' if launch else 'noindex, nofollow'
    markup = re.sub(r'\s*<!-- Demo build:[^>]*-->', '', markup)
    markup = re.sub(r'<meta name="robots" content="[^"]*"\s*/?>', f'<meta name="robots" content="{robots}" />', markup)
    # canonical + alternates
    markup = re.sub(r'\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*/?>', '', markup)
    alts = ''.join(f'\n    <link rel="alternate" hreflang="{l}" href="{base}{LANG_DIR[l]}" />' for l in LANGS)
    alts += f'\n    <link rel="alternate" hreflang="x-default" href="{base}" />'
    markup = re.sub(r'<link rel="canonical" href="[^"]*"\s*/?>', f'<link rel="canonical" href="{url}" />{alts}', markup)
    markup = re.sub(r'<meta property="og:url" content="[^"]*"\s*/?>', f'<meta property="og:url" content="{url}" />', markup)
    markup = re.sub(r'\s*<meta property="og:locale(?::alternate)?" content="[^"]*"\s*/?>', '', markup)
    loc = f'\n    <meta property="og:locale" content="{LOCALE[lang]}" />' + ''.join(
        f'\n    <meta property="og:locale:alternate" content="{LOCALE[l]}" />' for l in LANGS if l != lang)
    markup = markup.replace('<meta property="og:site_name"', loc.lstrip('\n ') + '\n    <meta property="og:site_name"', 1) \
        if 'og:locale"' not in markup else markup
    for prop in ('og:image', 'twitter:image'):
        markup = re.sub(rf'(<meta (?:property|name)="{prop}" content=")[^"]*(")', rf'\g<1>{base}assets/images/og-image.jpg\2', markup)
    markup = re.sub(r'"url": "https://[^"]*"', f'"url": "{base}"', markup)
    # language buttons point at real URLs
    markup = re.sub(r'(class="lang-btn" data-lang="(\w+)")(?: data-href="[^"]*")?',
                    lambda m: f'{m.group(1)} data-href="{rel(lang, m.group(2))}"', markup)
    return markup


SANITIZE_JS = r"""
() => {
  const banner = document.getElementById('offer-banner');
  if (banner) { banner.hidden = true; banner.innerHTML = ''; }
  const ds = document.getElementById('enquiry-date-status');
  if (ds) { ds.textContent = ''; ds.removeAttribute('data-status'); }
  const save = document.getElementById('save-status');
  if (save) { save.textContent = ''; save.removeAttribute('data-state'); }
  document.querySelectorAll('[id^="glightbox"], .goverlay, .gcontainer').forEach((n) => n.remove());
  const set = (sel, v) => { const m = document.querySelector(sel); if (m) m.setAttribute('content', v); };
  const title = document.title;
  const desc = document.querySelector('meta[name="description"]').getAttribute('content');
  set('meta[property="og:title"]', title); set('meta[name="twitter:title"]', title);
  set('meta[property="og:description"]', desc); set('meta[name="twitter:description"]', desc);
  return '<!DOCTYPE html>\n' + document.documentElement.outerHTML + '\n';
}
"""


def serve(directory):
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass

    handler = functools.partial(Quiet, directory=directory)
    httpd = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


def prerender(base, use_db, launch):
    from playwright.sync_api import sync_playwright

    template = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    httpd = serve(ROOT)
    origin = f'http://127.0.0.1:{httpd.server_address[1]}/'
    out = {}
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for lang in LANGS:
            page_html = head_tags(template, lang, base, launch)
            if LANG_DIR[lang]:
                page_html = prefix_paths(page_html, '../')
            ctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-IN')
            page = ctx.new_page()
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            target = origin + LANG_DIR[lang] + 'index.html'
            page.route(target, lambda route, _req=None, body=page_html: route.fulfill(status=200, content_type='text/html; charset=utf-8', body=body))
            if not use_db:
                page.route(re.compile(r'.*supabase\.co/.*'), lambda route: route.abort())
            page.route(re.compile(r'.*(fonts\.googleapis|fonts\.gstatic)\..*'), lambda route: route.abort())
            page.route(re.compile(r'.*/assets/vendor/glightbox/.*'), lambda route: route.abort())
            page.goto(target, wait_until='load')
            page.wait_for_timeout(2500 if use_db else 600)
            if errors:
                raise SystemExit(f'{lang}: page errors {errors}')
            out[lang] = page.evaluate(SANITIZE_JS)
            ctx.close()
        browser.close()
    httpd.shutdown()

    for lang, doc in out.items():
        path = os.path.join(ROOT, LANG_DIR[lang], 'index.html')
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, 'w', encoding='utf-8') as f:
            f.write(doc.rstrip() + '\n')
        print(f'  wrote {os.path.relpath(path, ROOT)}')


# ---------------------------------------------------------------- static pages
def shell(*, title, desc, url, root, body, base, launch, jsonld=(), image=None):
    robots = 'index, follow, max-image-preview:large' if launch else 'noindex, nofollow'
    og_image = base + (image or 'assets/images/og-image.jpg')
    ld = ''.join(f'\n    <script type="application/ld+json">{json.dumps(d, ensure_ascii=False)}</script>' for d in jsonld)
    svc = ''.join(f'<li><a href="{root}{s["slug"]}/">{html.escape(s["h1"])}</a></li>' for s in SERVICES)
    legal = ''.join(f'<li><a href="{root}{l["file"]}">{html.escape(l["h1"].capitalize())}</a></li>' for l in LEGAL)
    return f"""<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{html.escape(title)}</title>
    <meta name="description" content="{html.escape(desc)}" />
    <meta name="robots" content="{robots}" />
    <meta name="theme-color" content="#FFF7E7" />
    <link rel="canonical" href="{url}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="{url}" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:site_name" content="Satvik Foods and Catering Services" />
    <meta property="og:title" content="{html.escape(title)}" />
    <meta property="og:description" content="{html.escape(desc)}" />
    <meta property="og:image" content="{og_image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='10' fill='%23A32F20'/%3E%3Cg fill='none' stroke='%23FFF7E7' stroke-width='3'%3E%3Ccircle cx='32' cy='28' r='6'/%3E%3Ccircle cx='32' cy='28' r='14'/%3E%3Cpath d='M32 42v14'/%3E%3C/g%3E%3C/svg%3E" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Poppins:wght@400;500;600&display=swap" media="print" onload="this.media='all'" />
    <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Poppins:wght@400;500;600&display=swap" /></noscript>
    <link rel="stylesheet" href="{root}assets/css/style.css" />{ld}
  </head>
  <body>
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <header class="site-header page-header">
      <div class="container header-inner">
        <a href="{root or './'}" class="brand" aria-label="Satvik — home">
          <span class="brand-name">Satvik</span>
          <span class="brand-sub">Pure veg · Panvel</span>
        </a>
        <nav class="page-nav" aria-label="Primary">
          <a class="hide-sm" href="{root}#menu">Packages</a>
          <a class="hide-sm" href="{root}#gallery">Gallery</a>
          <a href="{root}#budget-estimator" class="btn btn--primary">Plan my menu</a>
        </nav>
      </div>
    </header>
    <main id="main-content">
{body}
    </main>
    <footer class="site-footer">
      <div class="paithani-rule paithani-rule--light" aria-hidden="true"></div>
      <div class="container footer-grid">
        <div class="footer-brand">
          <p class="brand-name brand-name--light">Satvik</p>
          <p>Satvik Foods and Catering Services</p>
          <p class="footer-tagline">Pure Veg. Home-Style. Served with Care.</p>
        </div>
        <nav class="footer-nav footer-nav--stack" aria-label="Services">
          <h2 class="footer-heading">Our services</h2>
          <ul>{svc}</ul>
        </nav>
        <nav class="footer-nav footer-nav--stack" aria-label="Policies">
          <h2 class="footer-heading">Policies</h2>
          <ul>{legal}</ul>
        </nav>
        <nav class="footer-nav footer-nav--stack" aria-label="Languages">
          <h2 class="footer-heading">Language</h2>
          <ul><li><a href="{root or './'}" hreflang="en">English</a></li><li><a href="{root}hi/" hreflang="hi" lang="hi">हिंदी</a></li><li><a href="{root}mr/" hreflang="mr" lang="mr">मराठी</a></li></ul>
        </nav>
      </div>
      <div class="container footer-bottom">
        <p>© 2026 Satvik Foods and Catering Services</p>
      </div>
    </footer>
  </body>
</html>
"""


def breadcrumb(base, items):
    return {
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': u} for i, (n, u) in enumerate(items)],
    }


def build_static(base, launch):
    written = []
    for s in SERVICES:
        url = f'{base}{s["slug"]}/'
        src, w, h, alt = s['image']
        sections = ''.join(f'<h2>{html.escape(t)}</h2>' + ''.join(parts) for t, parts in s['sections'])
        cta_label, cta_href = s['cta']
        body = f"""      <section class="page-top">
        <div class="container">
          <p class="crumbs"><a href="../">Home</a> › {html.escape(s['h1'])}</p>
          <h1>{html.escape(s['h1'])}</h1>
          <p class="page-lede">{html.escape(s['lede'])}</p>
          <div class="page-cta">
            <a class="btn btn--primary" href="{cta_href}">{html.escape(cta_label)}</a>
            <a class="btn btn--quiet" href="../#enquiry">Send an enquiry</a>
          </div>
          <figure class="page-figure"><img src="../{src}" alt="{html.escape(alt)}" width="{w}" height="{h}" fetchpriority="high" /></figure>
        </div>
      </section>
      <section>
        <div class="container prose">
          {sections}
          <div class="page-cta">
            <a class="btn btn--primary" href="{cta_href}">{html.escape(cta_label)}</a>
            <a class="btn btn--quiet" href="../#menu">See packages</a>
          </div>
        </div>
      </section>"""
        jsonld = [
            {
                '@context': 'https://schema.org', '@type': 'Service',
                'name': s['h1'], 'serviceType': s['service_type'], 'description': s['desc'], 'url': url,
                'provider': {'@type': 'FoodEstablishment', '@id': f'{base}#business', 'name': 'Satvik Foods and Catering Services', 'url': base},
                'areaServed': [{'@type': 'Place', 'name': n} for n in ('Nere', 'Panvel', 'Navi Mumbai')],
                'image': base + src,
            },
            breadcrumb(base, [('Home', base), (s['h1'], url)]),
        ]
        doc = shell(title=s['title'], desc=s['desc'], url=url, root='../', body=body, base=base, launch=launch, jsonld=jsonld, image=src)
        path = os.path.join(ROOT, s['slug'], 'index.html')
        os.makedirs(os.path.dirname(path), exist_ok=True)
        open(path, 'w', encoding='utf-8').write(doc)
        written.append(path)

    for l in LEGAL:
        url = base + l['file']
        body = f"""      <section class="page-top">
        <div class="container">
          <p class="crumbs"><a href="./">Home</a> › {html.escape(l['h1'].capitalize())}</p>
          <h1>{html.escape(l['h1'].capitalize())}</h1>
          <p class="page-lede">Last updated: {html.escape(l['updated'])}</p>
          <p class="draft-note" data-draft-note><strong>Draft for the owner's review.</strong> Items in [square brackets] are placeholders to be confirmed before the website goes live. This draft is not legal advice; please have it checked by a lawyer.</p>
        </div>
      </section>
      <section>
        <div class="container prose">{l['body']}</div>
      </section>"""
        doc = shell(title=l['title'], desc=l['desc'], url=url, root='', body=body, base=base, launch=launch,
                    jsonld=[breadcrumb(base, [('Home', base), (l['h1'].capitalize(), url)])])
        path = os.path.join(ROOT, l['file'])
        open(path, 'w', encoding='utf-8').write(doc)
        written.append(path)
    for pth in written:
        print(f'  wrote {os.path.relpath(pth, ROOT)}')


def build_sitemap(base, launch):
    alt = ''.join(f'\n    <xhtml:link rel="alternate" hreflang="{l}" href="{base}{LANG_DIR[l]}" />' for l in LANGS) + \
        f'\n    <xhtml:link rel="alternate" hreflang="x-default" href="{base}" />'
    urls = [(base + LANG_DIR[l], '1.0', alt) for l in LANGS]
    urls += [(f'{base}{s["slug"]}/', '0.8', '') for s in SERVICES]
    urls += [(base + l['file'], '0.3', '') for l in LEGAL]
    body = ''.join(f'\n  <url>\n    <loc>{u}</loc>\n    <lastmod>{TODAY}</lastmod>\n    <priority>{p}</priority>{a}\n  </url>' for u, p, a in urls)
    xml = ('<?xml version="1.0" encoding="UTF-8"?>\n'
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
           f'{body}\n</urlset>\n')
    open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8').write(xml)
    robots = ('# Google reads robots.txt only at the root of a domain.\n'
              '# On github.io/Satvik/ this file is ignored; it takes effect on the client\'s own domain.\n'
              'User-agent: *\n' + ('Allow: /\nDisallow: /admin/\n' if launch else 'Disallow: /\n') +
              f'\nSitemap: {base}sitemap.xml\n')
    open(os.path.join(ROOT, 'robots.txt'), 'w', encoding='utf-8').write(robots)
    print(f'  wrote sitemap.xml ({len(urls)} URLs) and robots.txt')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--db', action='store_true', help='prerender with live content from the database')
    ap.add_argument('--launch', action='store_true', help='make pages indexable (only on the client domain)')
    ap.add_argument('--skip-prerender', action='store_true')
    args = ap.parse_args()
    base = site_url()
    print(f'Building for {base} ({"launch" if args.launch else "demo, noindex"})')
    if not args.skip_prerender:
        prerender(base, args.db, args.launch)
    build_static(base, args.launch)
    build_sitemap(base, args.launch)


if __name__ == '__main__':
    main()

#!/usr/bin/env python3
"""Builds the pages of earthpottery.in.

Edit:  _src/layout.html (header, form, footer), _src/pages/*.html (each page's content),
       site.css, site.js, and the titles and descriptions below.
Run:   python3 _src/build.py            writes the live pages next to index.html
       python3 _src/build.py OUTDIR     writes a preview copy with .html links
Never edit the built pages (index.html, teams.html ...) by hand."""
import datetime, hashlib, html, json, os, re, shutil, sys
SRC = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(SRC)
SITE = 'https://earthpottery.in/'
# file: (data-page key, title, description, preview picture, its description)
PAGES = {
 'home': ('home', 'Handmade Pottery & Clay Workshops, Bangalore | Earth Pottery',
  "Gunjan Virwani's pottery studio in Bengaluru (Bangalore). Hand-painted, nature-inspired pieces, team building clay workshops and small pottery classes. From ₹1,500 per person.",
  'og-card.jpg', 'Earth Pottery logo with the line Handmade pottery and clay workshops, Bengaluru, India'),
 'teams': ('corporate', 'Team Building Pottery Workshops, Bangalore | Earth Pottery',
  'Guided clay workshops at your office in Bangalore, for 10 to 100+ people. 2 to 4 hours, no experience needed. From ₹1,500 per person, and everyone keeps a piece.',
  'og-teams.jpg', 'Gunjan leading a clay workshop for a room of LinkedIn employees'),
 'studio-workshops': ('studio', 'Forest & Clay Pottery Workshop, Bangalore | Earth Pottery',
  "A slow walk in Turahalli forest, then pottery at Gunjan's studio in Bangalore. Only 5 people, 3 to 4 hours, all materials included. ₹2,000 per person onwards.",
  'og-studio.jpg', 'A small group shaping clay together at the studio'),
 'collections': ('collections', 'Hand-painted Pottery Collections | Earth Pottery',
  'Mugs, bowls, luminaries and planters, handmade and hand-painted by Gunjan in Bengaluru. Nature, Sunset and Aqua collections, and pieces made to order. No two alike.',
  'og-collections.jpg', 'A hand-painted mug with two pink birds'),
 'markets': ('markets', 'Pop-up Pottery Markets at Your Office, Bangalore | Earth Pottery',
  "Bring a stall of hand-painted pottery to your office for Pride, Diwali, Women's Day or any day. Or find Gunjan at makers' markets across Bengaluru.",
  'og-markets.jpg', 'The Zinnov team browsing Earth Pottery mugs and bowls at their Pride market'),
 'about': ('about', 'About Gunjan Virwani, Potter in Bangalore | Earth Pottery',
  'A CA by education and a potter by preference. Meet Gunjan, the maker behind Earth Pottery Studio in Bengaluru, and see where to find her.',
  'og-about.jpg', 'Gunjan at her market stall with visitors'),
 'linkedin': ('linkedin', 'LinkedIn India Earth Day Clay Workshop | Earth Pottery',
  'How 50 people at LinkedIn India got off their screens for an afternoon, and carved a little nature into clay.',
  'og-linkedin.jpg', 'The LinkedIn team holding up the tiles they made'),
 'trail': ('nanonets', 'Trail (formerly Nanonets) Clay Workshop | Earth Pottery',
  "A hands-on clay session at the office for the Trail (formerly Nanonets) team, and what their People & Culture lead said about it.",
  'og-trail.jpg', "Shiffana at the potter's wheel with Gunjan"),
}
MENU = {'teams': 'teams', 'linkedin': 'teams', 'trail': 'teams', 'markets': 'teams', 'studio-workshops': 'studio-workshops', 'collections': 'collections'}
# links shared before 27 Dec 2026 used #names on the home page
OLD = {'corporate': 'teams', 'gifting': 'teams#gifting', 'studio': 'studio-workshops', 'studio-sessions': 'studio-workshops#studio-sessions',
 'markets': 'markets', 'makers': 'markets#makers', 'collections': 'collections', 'nature': 'collections#nature', 'sunset': 'collections#sunset',
 'aqua': 'collections#aqua', 'custom': 'collections#custom', 'about': 'about', 'story': 'about', 'linkedin': 'linkedin', 'nanonets': 'trail'}

def read(p): return open(os.path.join(ROOT, p), encoding='utf8').read()
def ver(p): return '?v=' + hashlib.sha1(read(p).encode()).hexdigest()[:8]
def ld(o): return '<script type="application/ld+json">' + json.dumps(o, ensure_ascii=False).replace('</', '<\\/') + '</script>'

def build(out, preview):
    ext = '.html' if preview else ''
    def linkify(t):
        t = re.sub(r'href="(' + '|'.join(p for p in PAGES if p != 'home') + r')(#[a-z-]+)?"', lambda m: f'href="{m[1]}{ext}{m[2] or ""}"', t)
        return t.replace('{{home}}', 'index.html' if preview else './')
    layout = read('_src/layout.html'); biz = json.loads(read('_src/business.json'))
    for f, (key, title, desc, pic, alt) in PAGES.items():
        body = read(f'_src/pages/{f}.html'); url = SITE + ('' if f == 'home' else f); e = lambda s: html.escape(s, quote=True)
        m = []
        if f == 'home':
            old = json.dumps({k: re.sub(r'^([a-z-]+)', r'\1' + ext, v) for k, v in OLD.items()}, separators=(',', ':'))
            m.append('<script>(function(){var h=location.hash.slice(1),p=' + old + '[h];if(p)location.replace(p);else if(h==="home"||h==="top")history.replaceState(null,"",location.pathname+location.search)})()</script>')
        m += [f'<title>{e(title)}</title>', f'<meta name="description" content="{e(desc)}">', f'<link rel="canonical" href="{url}">',
              '<meta property="og:type" content="website">', '<meta property="og:site_name" content="Earth Pottery">', f'<meta property="og:url" content="{url}">',
              f'<meta property="og:title" content="{e(title.replace(" | Earth Pottery", "")) if f != "home" else "Earth Pottery - Handmade pottery for your home, clay workshops for your team"}">',
              f'<meta property="og:description" content="{e(desc)}">', f'<meta property="og:image" content="{SITE}img/{pic}?v=3">',
              '<meta property="og:image:type" content="image/jpeg">', '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">',
              f'<meta property="og:image:alt" content="{e(alt)}">', '<meta name="twitter:card" content="summary_large_image">', f'<meta name="twitter:image" content="{SITE}img/{pic}?v=3">']
        if f == 'home': m.append(ld(biz))
        qa = re.findall(r'<summary>(.*?)</summary><p>(.*?)</p>', body, re.S)
        if qa: m.append(ld({'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
            {'@type': 'Question', 'name': html.unescape(q), 'acceptedAnswer': {'@type': 'Answer', 'text': html.unescape(re.sub(r'<[^>]+>', '', a))}} for q, a in qa]}))
        t = layout.replace('{{content}}', body.rstrip()).replace('{{page}}', key).replace('{{view}}', 'home' if f == 'home' else 'other')
        if f in MENU: t = t.replace(f'<a class="ddb" href="{MENU[f]}">', f'<a class="ddb cur" href="{MENU[f]}">', 1)
        if f == 'about': t = t.replace('</div></div><a href="about">', '</div></div><a href="about" aria-current="page">', 1)
        t = linkify(t).replace('{{ver_css}}', '' if preview else ver('site.css')).replace('{{ver_js}}', '' if preview else ver('site.js')).replace('{{meta}}', '\n'.join(m))
        assert '{{' not in t, f
        open(os.path.join(out, 'index.html' if f == 'home' else f + '.html'), 'w', encoding='utf8').write(t)
    if preview:
        for a in ('site.css', 'site.js'): shutil.copy(os.path.join(ROOT, a), out)
    else:
        today = datetime.date.today().isoformat()
        open(os.path.join(out, 'sitemap.xml'), 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
          + ''.join(f'  <url><loc>{SITE}{"" if f == "home" else f}</loc><lastmod>{today}</lastmod></url>\n' for f in PAGES) + '</urlset>\n')

if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else ROOT
    os.makedirs(out, exist_ok=True); build(out, len(sys.argv) > 1); print('built', len(PAGES), 'pages in', out)

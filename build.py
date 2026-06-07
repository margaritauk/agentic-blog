#!/usr/bin/env python3
"""
Static-site generator for the Caring Compass elder-care blog.

Usage:
    pip install -r requirements.txt
    python build.py

Reads Markdown from content/posts and content/pages, applies affiliate
shortcodes + a shared template, and writes a ready-to-deploy site to docs/.
Point GitHub Pages at the /docs folder (or drag docs/ into Netlify) to go live.
"""
from __future__ import annotations

import html
import re
import shutil
from datetime import datetime, timezone
from pathlib import Path

import markdown

import config

ROOT = Path(__file__).parent
CONTENT = ROOT / "content"
ASSETS = ROOT / "assets"
OUT = ROOT / "docs"

MD_EXTENSIONS = ["meta", "tables", "fenced_code", "attr_list", "sane_lists", "toc"]


# ---------------------------------------------------------------------------
# Affiliate shortcodes
# ---------------------------------------------------------------------------
DISCLOSURE_TEXT = (
    "Caring Compass is reader-supported. When you buy through links on our "
    "site, we may earn an affiliate commission at no extra cost to you. We "
    "only recommend products we believe genuinely help families. "
    '<a href="/affiliate-disclosure/">Learn more</a>.'
)


def _amazon_url(asin: str) -> str:
    return (
        f"https://{config.AFFILIATE['amazon_domain']}/dp/{asin.strip()}"
        f"?tag={config.AFFILIATE['amazon_tag']}"
    )


def _resolve(target: str) -> str:
    """A shortcode target is either a LINKS key or a literal URL."""
    target = target.strip()
    if target in config.LINKS:
        return config.LINKS[target]
    return target


def apply_shortcodes(text: str) -> str:
    """Replace {{...}} affiliate shortcodes with HTML before Markdown runs.

    Supported:
      {{disclosure}}                          inline FTC disclosure box
      {{amazon: ASIN | Anchor text}}          Amazon link with your tag
      {{button: key-or-url | Button label}}   styled call-to-action button
      {{pick: Title | Tagline | key-or-url | Button label}}  top-pick card
    """

    def disclosure(_m):
        return f'\n\n<aside class="disclosure">{DISCLOSURE_TEXT}</aside>\n\n'

    def amazon(m):
        asin, label = (p.strip() for p in m.group(1).split("|", 1))
        url = _amazon_url(asin)
        return (
            f'<a href="{html.escape(url)}" rel="sponsored nofollow noopener" '
            f'target="_blank">{html.escape(label)}</a>'
        )

    def button(m):
        target, label = (p.strip() for p in m.group(1).split("|", 1))
        url = _resolve(target)
        return (
            f'\n\n<p class="cta"><a class="btn" '
            f'href="{html.escape(url)}" rel="sponsored nofollow noopener" '
            f'target="_blank">{html.escape(label)} &rarr;</a></p>\n\n'
        )

    def pick(m):
        parts = [p.strip() for p in m.group(1).split("|")]
        title, tagline, target, label = (parts + ["", "", "", "Check Price"])[:4]
        url = _resolve(target)
        return (
            f'\n\n<div class="pick">'
            f'<span class="pick-badge">Top Pick</span>'
            f'<h3 class="pick-title">{html.escape(title)}</h3>'
            f'<p class="pick-tagline">{html.escape(tagline)}</p>'
            f'<a class="btn" href="{html.escape(url)}" '
            f'rel="sponsored nofollow noopener" target="_blank">'
            f'{html.escape(label)} &rarr;</a>'
            f'</div>\n\n'
        )

    text = re.sub(r"\{\{\s*disclosure\s*\}\}", disclosure, text)
    text = re.sub(r"\{\{\s*amazon:\s*(.+?)\s*\}\}", amazon, text)
    text = re.sub(r"\{\{\s*button:\s*(.+?)\s*\}\}", button, text)
    text = re.sub(r"\{\{\s*pick:\s*(.+?)\s*\}\}", pick, text)
    return text


# ---------------------------------------------------------------------------
# Content loading
# ---------------------------------------------------------------------------
class Doc:
    def __init__(self, path: Path, kind: str):
        self.path = path
        self.kind = kind  # "post" or "page"
        self.slug = path.stem
        raw = path.read_text(encoding="utf-8")
        md = markdown.Markdown(extensions=MD_EXTENSIONS)
        self.body = md.convert(apply_shortcodes(raw))
        meta = {k: " ".join(v) for k, v in md.Meta.items()}
        self.title = meta.get("title", self.slug.replace("-", " ").title())
        self.description = meta.get("description", config.SITE["tagline"])
        self.category = meta.get("category", "")
        self.keywords = meta.get("keywords", "")
        self.image = meta.get("image", "")
        self.toc = getattr(md, "toc", "")
        date_str = meta.get("date", "")
        self.date = (
            datetime.strptime(date_str, "%Y-%m-%d").replace(tzinfo=timezone.utc)
            if date_str
            else None
        )

    @property
    def url(self) -> str:
        if self.kind == "post":
            return f"/posts/{self.slug}/"
        return f"/{self.slug}/"

    @property
    def out_path(self) -> Path:
        return OUT / self.url.strip("/") / "index.html"

    @property
    def date_display(self) -> str:
        return self.date.strftime("%B %d, %Y") if self.date else ""

    @property
    def category_name(self) -> str:
        return config.CATEGORIES.get(self.category, self.category.title())


# ---------------------------------------------------------------------------
# Templates
# ---------------------------------------------------------------------------
def nav_html(active: str = "") -> str:
    items = []
    for label, url in config.NAV:
        cls = ' class="active"' if url == active else ""
        items.append(f'<a href="{url}"{cls}>{html.escape(label)}</a>')
    return "\n".join(items)


def base_template(*, title, description, canonical, body, extra_head="", active=""):
    site = config.SITE
    full_title = title if title == site["name"] else f"{title} | {site['name']}"
    year = datetime.now().year
    cat_links = "".join(
        f'<a href="/category/{slug}/">{html.escape(name)}</a>'
        for slug, name in config.CATEGORIES.items()
    )
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(full_title)}</title>
<meta name="description" content="{html.escape(description)}">
<link rel="canonical" href="{canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{html.escape(site['name'])}">
<meta property="og:title" content="{html.escape(full_title)}">
<meta property="og:description" content="{html.escape(description)}">
<meta property="og:url" content="{canonical}">
<meta property="og:locale" content="{site['locale']}">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="/assets/style.css">
<link rel="alternate" type="application/rss+xml" title="{html.escape(site['name'])}" href="/feed.xml">
{extra_head}
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/">
      <span class="brand-mark">&#129517;</span>
      <span class="brand-text">{html.escape(site['name'])}</span>
    </a>
    <input type="checkbox" id="nav-toggle" class="nav-toggle">
    <label for="nav-toggle" class="nav-toggle-label" aria-label="Toggle menu">&#9776;</label>
    <nav class="site-nav">
      {nav_html(active)}
    </nav>
  </div>
</header>
<div class="disclosure-bar">
  <div class="wrap">As an affiliate we may earn from qualifying purchases. <a href="/affiliate-disclosure/">Disclosure</a></div>
</div>
<main id="main">
{body}
</main>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <span class="brand-text">{html.escape(site['name'])}</span>
      <p>{html.escape(site['tagline'])}</p>
    </div>
    <div>
      <h4>Topics</h4>
      {cat_links}
    </div>
    <div>
      <h4>Site</h4>
      <a href="/about/">About</a>
      <a href="/contact/">Contact</a>
      <a href="/affiliate-disclosure/">Affiliate Disclosure</a>
      <a href="/privacy-policy/">Privacy Policy</a>
    </div>
  </div>
  <div class="wrap footer-legal">
    <p>&copy; {year} {html.escape(site['name'])}. Information here is for general
    educational purposes only and is not medical, legal, or financial advice.
    Always consult a qualified professional.</p>
  </div>
</footer>
</body>
</html>
"""


def article_jsonld(doc: Doc) -> str:
    site = config.SITE
    import json

    data = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": doc.title,
        "description": doc.description,
        "author": {"@type": "Organization", "name": site["author"]},
        "publisher": {"@type": "Organization", "name": site["name"]},
        "mainEntityOfPage": site["url"] + doc.url,
    }
    if doc.date:
        data["datePublished"] = doc.date.strftime("%Y-%m-%d")
    return f'<script type="application/ld+json">{json.dumps(data)}</script>'


def post_card(doc: Doc) -> str:
    return f"""<article class="card">
  <a class="card-link" href="{doc.url}">
    <span class="card-cat">{html.escape(doc.category_name)}</span>
    <h3>{html.escape(doc.title)}</h3>
    <p>{html.escape(doc.description)}</p>
    <span class="card-more">Read guide &rarr;</span>
  </a>
</article>"""


# ---------------------------------------------------------------------------
# Page builders
# ---------------------------------------------------------------------------
def write(path: Path, content: str):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")


def build_post(doc: Doc):
    canonical = config.SITE["url"] + doc.url
    toc_block = (
        f'<details class="toc" open><summary>In this guide</summary>{doc.toc}</details>'
        if doc.toc and doc.toc.strip()
        else ""
    )
    body = f"""
<article class="post wrap">
  <nav class="breadcrumb"><a href="/">Home</a> &rsaquo;
    <a href="/category/{doc.category}/">{html.escape(doc.category_name)}</a></nav>
  <header class="post-header">
    <span class="card-cat">{html.escape(doc.category_name)}</span>
    <h1>{html.escape(doc.title)}</h1>
    <p class="post-meta">{('Updated ' + doc.date_display) if doc.date_display else ''}
       &middot; {len(doc.body.split()) // 200 + 1} min read</p>
  </header>
  {toc_block}
  <div class="post-body">
  {doc.body}
  </div>
</article>
"""
    page = base_template(
        title=doc.title,
        description=doc.description,
        canonical=canonical,
        body=body,
        extra_head=article_jsonld(doc),
        active=f"/category/{doc.category}/",
    )
    write(doc.out_path, page)


def build_page(doc: Doc):
    canonical = config.SITE["url"] + doc.url
    body = f"""
<article class="post wrap">
  <header class="post-header"><h1>{html.escape(doc.title)}</h1></header>
  <div class="post-body">{doc.body}</div>
</article>
"""
    page = base_template(
        title=doc.title,
        description=doc.description,
        canonical=canonical,
        body=body,
        active=doc.url,
    )
    write(doc.out_path, page)


def build_home(posts):
    site = config.SITE
    featured = posts[0] if posts else None
    rest = posts[1:] if featured else posts
    hero = ""
    if featured:
        hero = f"""
<section class="hero">
  <div class="wrap">
    <p class="eyebrow">{html.escape(site['tagline'])}</p>
    <h1>Caring for an aging loved one is hard. Finding the right help shouldn't be.</h1>
    <p class="hero-sub">Honest, hands-on guides to the products and services that keep
    seniors safe, comfortable, and independent &mdash; researched so you don't have to.</p>
    <a class="btn btn-lg" href="{featured.url}">{html.escape(featured.title)} &rarr;</a>
  </div>
</section>"""
    cards = "\n".join(post_card(p) for p in rest)
    cat_chips = "".join(
        f'<a class="chip" href="/category/{slug}/">{html.escape(name)}</a>'
        for slug, name in config.CATEGORIES.items()
    )
    body = f"""
{hero}
<section class="wrap">
  <div class="chips">{cat_chips}</div>
  <h2 class="section-title">Latest guides</h2>
  <div class="card-grid">
  {cards}
  </div>
</section>
"""
    write(
        OUT / "index.html",
        base_template(
            title=site["name"],
            description=site["tagline"],
            canonical=site["url"] + "/",
            body=body,
            active="/",
        ),
    )


def build_category(slug, name, posts):
    cards = "\n".join(post_card(p) for p in posts)
    if not cards:
        cards = "<p>New guides are on the way &mdash; check back soon.</p>"
    body = f"""
<section class="wrap">
  <nav class="breadcrumb"><a href="/">Home</a> &rsaquo; {html.escape(name)}</nav>
  <h1 class="section-title">{html.escape(name)}</h1>
  <div class="card-grid">{cards}</div>
</section>
"""
    write(
        OUT / "category" / slug / "index.html",
        base_template(
            title=name,
            description=f"{name} guides and recommendations from {config.SITE['name']}.",
            canonical=f"{config.SITE['url']}/category/{slug}/",
            body=body,
            active=f"/category/{slug}/",
        ),
    )


def build_sitemap(urls):
    items = "".join(f"<url><loc>{config.SITE['url']}{u}</loc></url>" for u in urls)
    write(
        OUT / "sitemap.xml",
        f'<?xml version="1.0" encoding="UTF-8"?>'
        f'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{items}</urlset>',
    )


def build_robots():
    write(
        OUT / "robots.txt",
        f"User-agent: *\nAllow: /\nSitemap: {config.SITE['url']}/sitemap.xml\n",
    )


def build_feed(posts):
    site = config.SITE
    now = datetime.now(timezone.utc).strftime("%a, %d %b %Y %H:%M:%S +0000")
    items = []
    for p in posts:
        pub = (
            p.date.strftime("%a, %d %b %Y %H:%M:%S +0000")
            if p.date
            else now
        )
        items.append(
            f"<item><title>{html.escape(p.title)}</title>"
            f"<link>{site['url']}{p.url}</link>"
            f"<guid>{site['url']}{p.url}</guid>"
            f"<pubDate>{pub}</pubDate>"
            f"<description>{html.escape(p.description)}</description></item>"
        )
    write(
        OUT / "feed.xml",
        f'<?xml version="1.0" encoding="UTF-8"?>'
        f'<rss version="2.0"><channel>'
        f"<title>{html.escape(site['name'])}</title>"
        f"<link>{site['url']}/</link>"
        f"<description>{html.escape(site['tagline'])}</description>"
        f"<lastBuildDate>{now}</lastBuildDate>"
        f"{''.join(items)}</channel></rss>",
    )


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)

    posts = sorted(
        (Doc(p, "post") for p in (CONTENT / "posts").glob("*.md")),
        key=lambda d: d.date or datetime.min.replace(tzinfo=timezone.utc),
        reverse=True,
    )
    pages = [Doc(p, "page") for p in (CONTENT / "pages").glob("*.md")]

    for doc in posts:
        build_post(doc)
    for doc in pages:
        build_page(doc)

    build_home(posts)

    for slug, name in config.CATEGORIES.items():
        in_cat = [p for p in posts if p.category == slug]
        build_category(slug, name, in_cat)

    # Static assets
    shutil.copytree(ASSETS, OUT / "assets", dirs_exist_ok=True)

    # SEO / discovery files
    urls = ["/"] + [d.url for d in posts] + [d.url for d in pages]
    urls += [f"/category/{slug}/" for slug in config.CATEGORIES]
    build_sitemap(urls)
    build_robots()
    build_feed(posts)

    print(f"Built {len(posts)} posts and {len(pages)} pages into {OUT}/")


if __name__ == "__main__":
    main()

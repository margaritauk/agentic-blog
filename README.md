# Caring Compass — an elder-care affiliate blog

A complete, ready-to-publish blog in the **elder care / senior care** niche,
built to earn affiliate income. It ships with 7 in-depth, SEO-friendly articles,
a fast accessible design tuned for an older/caregiver audience, and affiliate
links wired in throughout — you just plug in your own tracking IDs.

> **Why this niche?** The elder-care market is huge and growing with an aging
> population, the buyers (adult-child caregivers) have high intent and real
> budgets, and the products carry strong commissions — from Amazon roundups to
> medical alert systems that pay **$50–$100 per sale**. See
> [Monetization](#-how-to-make-money-step-by-step) below.

---

## 🚀 Quick start

```bash
pip install -r requirements.txt   # one dependency: python-markdown
python build.py                   # generates the site into docs/
```

Then open `docs/index.html` in your browser. That's the whole site.

To preview with a local server (recommended, so internal links work):

```bash
python -m http.server -d docs 8000   # then visit http://localhost:8000
```

---

## 💰 How to make money (step by step)

The site is built so you **never hard-code an affiliate link in an article**.
All IDs and links live in `config.py`. Do these three things and you're earning:

1. **Join Amazon Associates** (free): <https://affiliate-program.amazon.com/>.
   Put your tracking ID in `config.py` → `AFFILIATE["amazon_tag"]`
   (e.g. `"caringcompass-20"`). Every `{{amazon: ...}}` link instantly earns.

2. **Join high-payout partner programs** and paste your links into the `LINKS`
   dict in `config.py` (replace the `REPLACE_ME` values). The best ones:
   - **Medical alert systems** (MobileHelp, Bay Alarm, Medical Guardian) —
     ~**$50–$100 per sale**. Find them on Impact, CJ Affiliate, or FlexOffers.
   - **Mobility & daily-living aids** — Senior.com (10–14%), Elder Depot (6–8%).
   - **Meal delivery** — Silver Cuisine by bistroMD, Mom's Meals.
   - **Legal/financial** — Trust & Will and similar.

3. **Rebuild and deploy:** `python build.py`, then push. Done.

Other monetization to add later: display ads (Mediavine/Raptive once you have
traffic, or Google AdSense to start), an email newsletter, and sponsored content.

### Growing traffic (the part that actually matters)

Affiliate income = traffic × intent × commission. The content here targets
high-intent "best / vs / how-to" searches. To grow:

- Publish consistently (aim for 1–2 new guides/week — see *Adding a post* below).
- Build internal links between related guides (the articles already do this).
- Earn backlinks (guest posts, helping in caregiver communities).
- Be genuinely useful and honest — Google rewards trustworthy review content,
  and the FTC **requires** affiliate disclosure (already built in).

---

## 🌐 Deploying (pick one — all free)

**Option A — GitHub Pages from the `/docs` folder (zero config):**
Repo **Settings → Pages → Build and deployment → Deploy from a branch**, choose
your branch and the **`/docs`** folder. The built site is committed, so it goes
live immediately.

**Option B — GitHub Pages via Actions (auto-rebuilds on push):**
Settings → Pages → Source → **GitHub Actions**. The included
`.github/workflows/deploy.yml` builds from source and deploys on every push.

**Option C — Netlify / Cloudflare Pages:** Connect the repo. Build command
`pip install -r requirements.txt && python build.py`, publish directory `docs`
(see `netlify.toml`).

**Don't forget:** set your real domain in `config.py` → `SITE["url"]` before
publishing (it drives canonical URLs, the sitemap, and social-share tags).

---

## ✍️ Adding a new post

1. Create `content/posts/your-slug.md` with front matter:

   ```markdown
   Title: Your Headline Here
   Description: One-sentence summary used for SEO and social cards.
   Category: home-safety
   Date: 2026-06-07
   Keywords: comma, separated, keywords

   Your article body in **Markdown**...
   ```

   Valid `Category` values: `home-safety`, `medical-alerts`, `mobility`,
   `caregiving`, `nutrition` (defined in `config.py`).

2. Use the affiliate **shortcodes** anywhere in the body:

   | Shortcode | Renders |
   |---|---|
   | `{{disclosure}}` | FTC affiliate-disclosure box |
   | `{{amazon: ASIN \| Anchor text}}` | Amazon link with your tag + `rel="sponsored nofollow"` |
   | `{{button: key-or-url \| Label}}` | Styled call-to-action button |
   | `{{pick: Title \| Tagline \| key-or-url \| Label}}` | Highlighted "Top Pick" card |

   `key` refers to an entry in `config.py` → `LINKS`. You can also pass a raw URL.

3. Run `python build.py`. The post, homepage, category page, sitemap, and RSS
   feed all update automatically.

---

## 🗂️ Project structure

```
config.py                 # ← edit affiliate IDs, links, site name here
build.py                  # static-site generator (stdlib + python-markdown)
requirements.txt
content/
  posts/                  # the articles (Markdown + front matter)
  pages/                  # about, contact, disclosure, privacy
assets/style.css          # the theme
docs/                     # generated output (committed; this is the live site)
.github/workflows/        # optional auto-deploy to GitHub Pages
```

---

## 📋 What's included

**7 articles**, chosen for search demand and affiliate value:

- Best Medical Alert Systems for Seniors in 2026
- The Aging-in-Place Home Safety Checklist (15 fall-prevention products)
- Best Grab Bars for Seniors: No-Drill vs. Permanent
- Best Mobility Aids: Canes, Walkers, Rollators & Scooters
- Caregiver Burnout: Warning Signs & How to Protect Yourself
- Best Meal Delivery Services for Seniors in 2026
- How to Care for Aging Parents: A Complete Starter Guide (pillar)

Plus About, Contact, **Affiliate Disclosure** (FTC-compliant), and a Privacy
Policy starter — along with sitemap.xml, robots.txt, an RSS feed, and
Article/Open Graph metadata for SEO.

---

## ⚠️ A note on responsibility

The articles share general educational information, not medical/legal/financial
advice, and say so. Keep recommendations honest, keep the affiliate disclosure
visible, and review the Privacy Policy template against the laws that apply to
you (GDPR/CCPA) before publishing. Trustworthy content is also what earns the
most over time.

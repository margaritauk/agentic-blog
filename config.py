"""
Central configuration for the Caring Compass elder-care blog.

This is the ONE place you edit to make the site yours and to start earning:
  1. Set SITE["url"] to your real domain once you have one.
  2. Put your Amazon Associates tracking ID in AFFILIATE["amazon_tag"].
  3. Paste your real affiliate links into LINKS (replace the REPLACE_ME values).

Everything in content/ uses these values, so you never hard-code an affiliate
link inside an article. Update it here once and rebuild.
"""

# ---------------------------------------------------------------------------
# Site identity
# ---------------------------------------------------------------------------
SITE = {
    "name": "Caring Compass",
    "tagline": "Practical, caring guidance for looking after aging loved ones.",
    # IMPORTANT: change this to your real domain before publishing. It is used
    # for canonical URLs, the sitemap, RSS feed, and social-share metadata.
    "url": "https://caringcompass.example.com",
    "author": "The Caring Compass Team",
    "email": "hello@caringcompass.example.com",
    "locale": "en_US",
    # Year shown in the footer copyright line.
    "founded_year": 2026,
}

# ---------------------------------------------------------------------------
# Affiliate settings
# ---------------------------------------------------------------------------
AFFILIATE = {
    # Your Amazon Associates store/tracking ID, e.g. "caringcompass-20".
    # Apply free at https://affiliate-program.amazon.com/ . Until you set this,
    # Amazon links still work but earn you nothing.
    "amazon_tag": "REPLACE_ME-20",
    # Amazon storefront domain (use amazon.co.uk, amazon.ca, etc. for your region).
    "amazon_domain": "www.amazon.com",
}

# ---------------------------------------------------------------------------
# Affiliate link registry
# ---------------------------------------------------------------------------
# Map a short key -> your real affiliate URL. Articles reference the KEY
# (e.g. {{button: mobilehelp | Check Today's Price}}), so when you get your
# real tracking link you only update it here.
#
# How to get these links (all free to join):
#   - Medical alert systems (MobileHelp, Bay Alarm) pay ~$50-$100 per sale.
#     Join via Impact, CJ Affiliate, FlexOffers, or the brand's own program.
#   - Senior.com / Elder Depot: mobility & daily-living aids (6-14%).
#   - Amazon Associates: everything else (use {{amazon: ASIN | text}} instead).
LINKS = {
    # Medical alert systems (high-value: often $50-$100 per conversion)
    "mobilehelp": "REPLACE_ME",
    "bay_alarm": "REPLACE_ME",
    "medical_guardian": "REPLACE_ME",
    "lifestation": "REPLACE_ME",
    # Mobility, daily living & home medical supplies
    "senior_com": "REPLACE_ME",
    "elder_depot": "REPLACE_ME",
    # Meal delivery for seniors
    "silver_cuisine": "REPLACE_ME",
    "mom_meals": "REPLACE_ME",
    # Caregiver support / legal-financial planning
    "trust_and_will": "REPLACE_ME",
    "careacademy": "REPLACE_ME",
}

# ---------------------------------------------------------------------------
# Navigation (top menu). (label, url-or-category-slug)
# ---------------------------------------------------------------------------
NAV = [
    ("Home", "/"),
    ("Home Safety", "/category/home-safety/"),
    ("Medical Alerts", "/category/medical-alerts/"),
    ("Mobility", "/category/mobility/"),
    ("Caregiving", "/category/caregiving/"),
    ("About", "/about/"),
]

# Human-readable names for category slugs used in post front matter.
CATEGORIES = {
    "home-safety": "Home Safety & Aging in Place",
    "medical-alerts": "Medical Alert Systems",
    "mobility": "Mobility & Daily Living",
    "caregiving": "Caregiver Support",
    "nutrition": "Health & Nutrition",
}

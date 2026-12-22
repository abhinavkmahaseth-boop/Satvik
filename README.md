# Satvik Foods and Catering Services — Demo Website

A mobile-first, plain static HTML + CSS + vanilla JavaScript website for **Satvik Foods and Catering Services**, a pure-vegetarian caterer in Nere–Panvel, Navi Mumbai.

No framework, no server and no build step. It runs straight from the repository root on **GitHub Pages** at `https://abhinavkmahaseth-boop.github.io/Satvik/`.

> **This is a demo build.** Menus, prices, reviews and FAQ answers are samples, and the contact details in `SITE_CONFIG` are placeholders. While demo mode is on, visitors never see or reach the placeholder phone, WhatsApp, email or social accounts. See [Going live](#5-going-live).

---

## Design

One identity, built from three explored themes:

| Part of the site | Theme | What it contributes |
| --- | --- | --- |
| Brand, first screen, occasions, links page | **Panvel Pangat** | Warm ivory paper, vermilion headings, a marigold motif and a thin Paithani-inspired border |
| Wedding feature, photography | **The Wedding Table** | Full-width copper-buffet photo with a deep burgundy fade and ivory type |
| Packages and planner | **Satvik Menu Studio** | A clear occasion → guests → package → extras → estimate → enquiry flow |

The visitor journey: **occasion → guest count → package → optional extras → sample estimate → enquiry → message preview**. One shared selection state connects the occasion rows, the wedding button, the package cards, the planner and the enquiry form.

## Project files

```text
/
├── .nojekyll
├── index.html               # Main page
├── links.html               # Instagram / Facebook "link in bio" page
├── robots.txt, sitemap.xml
└── assets/
    ├── css/style.css        # Palette and type in :root, all layout, print sheet
    ├── js/main.js           # SITE_CONFIG (content, translations, rates) + behaviour
    └── images/
        ├── icons.svg        # Original line icons (occasions + interface), one sprite
        ├── ornaments/       # marigold.svg, paithani-border.svg (+ light variant)
        └── *.webp, og-image.jpg
```

Only one optional CDN script is used: **GLightbox** for the gallery. If it fails to load, each photo still opens directly. Fonts come from Google Fonts with system fallbacks.

---

## 1. Content, rates and languages (`SITE_CONFIG` in `assets/js/main.js`)

Everything a visitor reads comes from `SITE_CONFIG`:

| Key | What it controls |
| --- | --- |
| `demo.enabled` | Demo safeguards (see section 5) |
| `verified.reviews`, `verified.faq` | Set to `true` only when real reviews / real FAQ answers are in place |
| `contact`, `social` | Business details (shown only when the site is live) |
| `images` | `heroThali` (first screen), `wedding` (wedding feature), `about`, `gallery[]` |
| `galleryFeatured` | Which gallery photos the curated grid shows, by index |
| `occasions` | Event types, in display order, with their icon id from `icons.svg` |
| `diets` | Dietary preferences. These never change the price |
| `guestLimits` | Calculator range (50–1,000) and the custom-enquiry limit (5,000) |
| `packageMeta` | Per-plate rate of each package (`amount`) and which one is `suggested` |
| `estimatorAddons` | Optional extras and their per-plate amounts |
| `translations.en / hi / mr` | All copy. New redesign copy is under `translations.<lang>.ui` |

The estimate is always **guests × (package rate + sum of ticked extras)**. It has no taxes, fees or discounts, and is labelled as a sample. Extras are added only when the visitor ticks them; choosing "Jain" as a dietary preference never adds the paid Jain counter.

**Languages:** English, हिंदी and मराठी on both pages. Visitors switch from the header, the menu drawer or the links page, and the choice is remembered. Direct links work too: `?lang=en`, `?lang=hi`, `?lang=mr`. When you add or change copy, update all three languages.

## 2. Colours and fonts (`assets/css/style.css`)

```css
:root {
  --paper: #fff7e7;      /* warm ivory page */
  --ink: #30221d;        /* body copy */
  --vermilion: #a32f20;  /* headings and actions */
  --burgundy: #501727;   /* wedding feature, footer */
  --brass: #bf873c;      /* rules and ornaments only, never text */
}
```

Headings use Playfair Display (English) and Noto Serif Devanagari (Hindi/Marathi); body text uses Poppins. Measured contrast: body 14.4:1, vermilion on ivory 6.6:1, ivory on burgundy 12.4:1. Keep text pairs at 4.5:1 or above if you change colours. The ornament SVGs in `assets/images/ornaments/` carry their own colours; edit them if the palette changes.

## 3. Photos

Replace files in `assets/images/` (keep the names) or point `SITE_CONFIG.images` at new files, and keep `width`/`height` accurate. The first-screen thali is cropped in CSS (`.hero-photo img`) and the wedding photo uses `object-position` in `.wedding-photo`; adjust those if a new photo's subject sits elsewhere. Replace `og-image.jpg` (1200×630) for social previews.

## 4. Analytics

Not included in this build. If the owner decides to use analytics later, add the provider's snippet to both pages and mention it in a privacy note.

## 5. Going live

1. Enter the real `contact` (phone, WhatsApp number as `91XXXXXXXXXX`, email, FSSAI number) and `social` links.
2. Set `SITE_CONFIG.demo.enabled = false`. The WhatsApp button in the message preview, the contact details, the links-page buttons and the business structured data then switch on automatically. This happens only if the WhatsApp number is a valid Indian mobile number and not the sample one.
3. Replace the sample reviews with real ones (with permission) and set `verified.reviews = true`. Until then, reviews stay hidden on the live site.
4. Check the FAQ answers and package menus against the actual business, then set `verified.faq = true`.
5. Remove `<meta name="robots" content="noindex, nofollow" />` from `index.html` and `links.html`.

## 6. Publishing on GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → choose the branch and `/ (root)` → Save. The site appears at `https://abhinavkmahaseth-boop.github.io/Satvik/`, and the links page at `…/Satvik/links.html`.

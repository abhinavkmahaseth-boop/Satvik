# Satvik Foods and Catering Services — Demo Website

A mobile-first, plain static HTML + CSS + vanilla JavaScript marketing website for **Satvik Foods and Catering Services**, a pure-vegetarian catering business in Nere–Panvel, Navi Mumbai.

No frameworks, no Node server, and no build step are required — it runs directly from the repository root on **GitHub Pages**.

---

## Project Files

```text
/
├── .nojekyll               # Serves static assets cleanly on GitHub Pages
├── index.html              # Main single-page catering website
├── links.html              # Instagram / Facebook "link in bio" page
├── robots.txt              # Search engine crawling rules
├── sitemap.xml             # XML sitemap for Google Search Console
├── README.md               # This customisation & deployment guide
└── assets/
    ├── css/
    │   └── style.css       # Brand colours, responsive layout & animations
    ├── js/
    │   └── main.js         # Single SITE_CONFIG object + all interactive behaviour
    └── images/             # Optimised WebP food photos + 1200x630 og-image.jpg
```

---

## 1. How to Change the Sample Business Data & Languages

The site supports **3 languages — English (`en`), Hindi (`hi`), and Marathi (`mr`)** across both `index.html` and `links.html`. Visitors can switch languages from the header or link-in-bio page, their preference is saved in `localStorage`, and you can also share direct language links for Instagram/Facebook ads (e.g. `?lang=mr` or `?lang=hi`).

All business details and translations live in **one object (`SITE_CONFIG`)** at the very top of `assets/js/main.js`.

Open `assets/js/main.js` and edit:

- **Default Language:** `SITE_CONFIG.defaultLanguage` (`'en'`, `'hi'`, or `'mr'`)
- **Phone & WhatsApp:** `SITE_CONFIG.contact`
  - `phoneDisplay`: e.g. `"+91 98200 12345"`
  - `phoneRaw`: e.g. `"+919820012345"`
  - `whatsappNumber`: digits only with country code (`"919820012345"`)
- **Email, FSSAI & Maps:** `email`, `fssai`, `mapsLink`, `mapsEmbedUrl`
- **Social Links:** `SITE_CONFIG.social` (`instagramUrl`, `facebookUrl`)
- **Text, Services, Menu Packages & Reviews (EN / HI / MR):** edit `SITE_CONFIG.translations.en`, `SITE_CONFIG.translations.hi`, and `SITE_CONFIG.translations.mr`

Changes in `SITE_CONFIG` automatically update both `index.html` and `links.html`, all localized WhatsApp enquiry messages, and the `FoodEstablishment` JSON-LD structured data.

> **Tip:** If you move to a custom domain later, update the `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, JSON-LD block, `robots.txt`, and `sitemap.xml` URLs accordingly.

---

## 2. How to Change Brand Colours & Fonts

Open `assets/css/style.css` and edit the `:root` variables at the top of the file:

```css
:root {
  --color-saffron: #E8871E;     /* Primary accent */
  --color-saffron-dark: #CC7212;
  --color-green: #2E5E3A;       /* Secondary brand colour */
  --color-green-dark: #22482C;
  --color-cream: #FFF8EE;       /* Page background */
  --color-charcoal: #2B2B2B;    /* Main body text */
}
```

If you change `--color-green`, `--color-sand`, or `--color-cream`, also update the three curved `<svg>` wave `fill="..."` hex codes in `index.html` so section transitions stay seamless.

---

## 3. How to Swap Images

1. **Replace local files (recommended):** Save your real photos into `assets/images/` using the same filenames (e.g. `hero-catering.webp`, `about-thali.webp`, `gallery-01-buffet.webp` … `gallery-09-royal-biryani.webp`, and `og-image.jpg` for social previews), or add new files and update their paths in `SITE_CONFIG.images` inside `assets/js/main.js`.
2. **Or use external URLs:** Replace any `src` in `SITE_CONFIG.images` with an external HTTPS image URL.
3. Update `og:image` and `twitter:image` in `index.html` and `links.html` if you replace `assets/images/og-image.jpg`.

---

## 4. How to Enable Analytics (Optional)

Both `index.html` and `links.html` contain commented-out placeholders inside `<head>` for:

- **Google Analytics 4 (GA4)**
- **Meta Pixel** (for Instagram/Facebook ads)
- **Microsoft Clarity**

Uncomment the blocks you want to use and replace the placeholder IDs (`G-XXXXXXXXXX`, `YOUR_META_PIXEL_ID`, `YOUR_CLARITY_PROJECT_ID`) with your real IDs.

---

## 5. How to Publish on GitHub Pages

1. Create a new public repository on GitHub (for example, `satvik-catering`).
2. Upload all files from the repository root (`index.html`, `links.html`, `robots.txt`, `sitemap.xml`, `README.md`, and the `assets/` folder).
3. Go to your repository on GitHub and click **Settings** → **Pages** (in the left sidebar).
4. Under **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** select `main` and folder `/ (root)`, then click **Save**.
5. Wait 1–2 minutes and open the live URL shown at the top of the Pages settings (`https://<your-username>.github.io/<repo-name>/`).
6. Use `https://<your-username>.github.io/<repo-name>/links.html` directly in your Instagram and Facebook bio.

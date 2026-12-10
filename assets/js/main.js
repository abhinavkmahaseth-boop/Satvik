/**
 * Satvik Foods and Catering Services — Main Configuration & Interactions
 * Plain vanilla JavaScript (no build step, GitHub Pages ready).
 *
 * HOW TO CUSTOMISE:
 * Edit ONLY the SITE_CONFIG object below to update phone numbers, WhatsApp,
 * email, address, FSSAI number, menu packages, images, and reviews across
 * both index.html and links.html.
 */

const SITE_CONFIG = {
  brand: {
    name: 'Satvik Foods and Catering Services',
    shortName: 'Satvik',
    subtitle: 'Foods & Catering Services',
    tagline: 'Pure Veg. Home-Style. Served with Care.',
    heroSubtext:
      'Wholesome pure-vegetarian catering for weddings, poojas, corporate meals, and family functions across Nere–Panvel & Navi Mumbai.',
    copyrightYear: '2026',
    demoNote: 'Demo website – sample content',
  },

  contact: {
    phoneDisplay: '+91 90000 00000',
    phoneRaw: '+919000000000',
    whatsappNumber: '919000000000', // Country code + 10-digit number, no '+' or spaces
    whatsappGreeting:
      'Hello Satvik Foods and Catering Services, I would like to enquire about pure-veg catering for an upcoming event.',
    email: 'hello@satvikfoods.example',
    address: 'Nere, Panvel, Navi Mumbai, Maharashtra 410206',
    streetAddress: 'Nere, Panvel',
    city: 'Navi Mumbai',
    region: 'Maharashtra',
    postalCode: '410206',
    country: 'IN',
    hours: 'Mon–Sun, 8:00 AM – 9:00 PM',
    fssai: '00000000000000 (sample)',
    mapsLink: 'https://www.google.com/maps/search/?api=1&query=Nere,+Panvel,+Navi+Mumbai,+Maharashtra+410206',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Nere%2C%20Panvel%2C%20Navi%20Mumbai%2C%20Maharashtra%20410206&t=&z=14&ie=UTF8&iwloc=&output=embed',
  },

  social: {
    instagramHandle: '@satvikfoods.demo',
    instagramUrl: 'https://instagram.com/satvikfoods.demo',
    facebookHandle: '/satvikfoods.demo',
    facebookUrl: 'https://facebook.com/satvikfoods.demo',
  },

  /**
   * Swap any local path below with your own photos in assets/images/
   * or an external image URL. Keep width & height accurate to prevent layout shift.
   */
  images: {
    hero: {
      src: 'assets/images/hero-catering.jpg',
      width: 1600,
      height: 900,
      alt: 'Pure-vegetarian Indian wedding buffet with copper chafing dishes and marigold garlands arranged by Satvik Foods and Catering Services',
    },
    about: {
      src: 'assets/images/about-thali.jpg',
      width: 1200,
      height: 900,
      alt: 'Traditional home-style pure-vegetarian brass thali with fresh phulka rotis, dal tadka, paneer sabzi, raita, and saffron kheer',
    },
    gallery: [
      {
        src: 'assets/images/gallery-01-buffet.jpg',
        width: 960,
        height: 720,
        alt: 'Wedding buffet counter with polished copper handis and marigold floral decor',
        caption: 'Wedding Buffet Setup — Gleaming copper chafing dishes & marigold decor',
      },
      {
        src: 'assets/images/gallery-02-paneer-biryani.jpg',
        width: 960,
        height: 720,
        alt: 'Paneer butter masala, slow-cooked dal makhani, cashew veg biryani, and butter naan in brass bowls',
        caption: 'Royal North Indian Spread — Paneer Makhani, Dal Makhani & Veg Dum Biryani',
      },
      {
        src: 'assets/images/gallery-03-sattvik-leaf.jpg',
        width: 960,
        height: 720,
        alt: 'Traditional Maharashtrian sattvik pooja meal on a green banana leaf with puran poli, modak, shrikhand, and varan bhat',
        caption: 'Pooja & Sattvik Feast — Puran Poli, Modak, Shrikhand & Varan Bhat on Banana Leaf',
      },
      {
        src: 'assets/images/gallery-04-mithai.jpg',
        width: 960,
        height: 720,
        alt: 'Festive Indian sweets platter featuring gulab jamun, saffron rasmalai, motichoor laddoo, and kaju katli',
        caption: 'Traditional Mithai Counter — Warm Gulab Jamun, Rasmalai, Laddoo & Kaju Katli',
      },
      {
        src: 'assets/images/gallery-05-homestyle-thali.jpg',
        width: 960,
        height: 720,
        alt: 'Home-style pure-vegetarian brass thali served with soft ghee phulkas, matar paneer, jeera aloo, and yellow dal',
        caption: 'Home-Style Corporate & Family Thali — Freshly prepared daily batches',
      },
      {
        src: 'assets/images/gallery-06-royal-thali.jpg',
        width: 960,
        height: 720,
        alt: 'Festive brass thali with cashew saffron pulao, puffed pooris, paneer curry, raita, and papad served with care',
        caption: 'Festive Sit-Down Thali — Saffron Pulao, Crisp Pooris & Rich Paneer Gravy',
      },
      {
        src: 'assets/images/gallery-07-gulab-banquet.jpg',
        width: 960,
        height: 720,
        alt: 'Candlelit wooden catering table featuring brass bowl of warm gulab jamun, saffron rice, and festive starters',
        caption: 'Evening Reception Spread — Warm Gulab Jamun & Festive Starters',
      },
      {
        src: 'assets/images/gallery-08-banana-feast.jpg',
        width: 960,
        height: 720,
        alt: 'Brass bowls of tempered yellow dal tadka, cucumber raita, green chutney, and seasonal dry sabzi on banana leaf',
        caption: 'Farm-Fresh Seasonal Dishes — Tempered Dal, Mixed Veg Sabzi & Mint Chutney',
      },
      {
        src: 'assets/images/gallery-09-royal-biryani.jpg',
        width: 960,
        height: 720,
        alt: 'Close-up of fragrant saffron vegetable biryani garnished with roasted cashews, raisins, and fresh mint leaves',
        caption: 'Signature Veg Dum Biryani — Fragrant long-grain basmati with roasted cashews',
      },
    ],
  },

  stats: [
    { target: 500, suffix: '+', label: 'Events Catered' },
    { target: 10, suffix: '+', label: 'Years Experience' },
    { target: 100, suffix: '%', label: 'Pure Vegetarian' },
    { text: 'FSSAI', label: 'Certified Kitchen' },
  ],

  whyChooseUs: [
    {
      icon: 'leaf',
      title: 'Fresh Ingredients',
      description: 'Farm-sourced seasonal vegetables, pure ghee, and freshly ground spices every morning.',
    },
    {
      icon: 'shield-check',
      title: 'Hygienic Kitchen',
      description: 'Dedicated pure-veg cooking vessels, sanitized prep stations, and gloved serving staff.',
    },
    {
      icon: 'clock',
      title: 'On-Time Delivery',
      description: 'Punctual setup across Panvel and Navi Mumbai so every meal is served piping hot.',
    },
    {
      icon: 'sliders-horizontal',
      title: 'Customisable Menus',
      description: 'Tailor spice levels, regional Maharashtrian or North Indian dishes, and Jain options.',
    },
  ],

  services: [
    {
      icon: 'sparkles',
      title: 'Weddings & Receptions',
      description: 'Grand pure-veg buffets, live counters, and courteous hospitality for memorable shaadi feasts.',
      whatsappText: 'Hello Satvik Foods, I would like a quote for Weddings & Receptions catering.',
    },
    {
      icon: 'briefcase',
      title: 'Corporate Monthly Meals',
      description: 'Wholesome, punctual office lunches and conference catering with rotating weekly menus.',
      whatsappText: 'Hello Satvik Foods, I would like details on Corporate Monthly Meals catering.',
    },
    {
      icon: 'cake',
      title: 'Birthday & Family Functions',
      description: 'Crowd-pleasing starters, home-style main courses, and mithai for joyful home celebrations.',
      whatsappText: 'Hello Satvik Foods, I would like to enquire about Birthday & Family Functions catering.',
    },
    {
      icon: 'flame',
      title: 'Pooja & Religious Events',
      description: 'Sacred sattvik prasad meals, puran poli thalis, and traditional banana-leaf dining.',
      whatsappText: 'Hello Satvik Foods, I would like to enquire about Pooja & Religious Events catering.',
    },
    {
      icon: 'utensils-crossed',
      title: 'Bulk / Party Orders',
      description: 'Hygienically packed hot bulk trays delivered right to your society hall or home.',
      whatsappText: 'Hello Satvik Foods, I would like to place a Bulk / Party Order.',
    },
    {
      icon: 'sprout',
      title: 'Jain & No Onion-Garlic Menus',
      description: 'Strictly segregated utensils and authentic sattvik recipes crafted without onion or garlic.',
      whatsappText: 'Hello Satvik Foods, I would like a quote for a Jain & No Onion-Garlic Menu.',
    },
  ],

  packages: [
    {
      name: 'Silver',
      price: '₹250',
      unit: 'per plate',
      popular: false,
      tagline: 'Ideal for family get-togethers, poojas & society lunches',
      dishes: [
        'Welcome Drink (Kokum Sharbat or Jaljeera)',
        '1 Seasonal Dry Veg Sabzi (Aloo Jeera / Mix Veg)',
        '1 Rich Paneer Gravy (Matar Paneer / Paneer Masala)',
        'Dal Tadka or Maharashtrian Varan',
        'Steamed Jeera Rice',
        'Soft Phulka Roti or Crisp Poori',
        '1 Sweet (Gulab Jamun or Sheera) + Salad, Papad & Pickle',
      ],
    },
    {
      name: 'Gold',
      price: '₹350',
      unit: 'per plate',
      popular: true,
      tagline: 'Most loved for engagements, birthdays & festive banquets',
      dishes: [
        'Welcome Drink + 2 Hot Starters (Hara Bhara Kabab & Paneer Tikka)',
        '1 Signature Paneer Dish (Paneer Butter Masala / Kadhai Paneer)',
        '1 Seasonal Veg Curry + 1 Dry Sabzi',
        'Slow-Cooked Dal Makhani or Dal Fry',
        'Fragrant Veg Pulao with Boondi Raita',
        'Assorted Breads (Butter Naan, Phulka & Poori)',
        '2 Sweets (Warm Gulab Jamun & Moong Dal Halwa) + Green Salad & Papad',
      ],
    },
    {
      name: 'Platinum',
      price: '₹500',
      unit: 'per plate',
      popular: false,
      tagline: 'Complete wedding & reception banquet with live counters',
      dishes: [
        '2 Welcome Mocktails + 3 Artisanal Veg Starters',
        'Live Chaat or Dosa Counter with Fresh Chutneys',
        '2 Royal Main Courses (Shahi Paneer & Malai Kofta)',
        '1 Regional Special (Puran Poli / Veg Kolhapuri) + Dal Makhani',
        'Saffron Veg Dum Biryani with Burani Raita',
        'Live Tandoor Breads (Garlic Naan, Lachha Paratha & Phulka)',
        '2 Premium Sweets (Saffron Rasmalai & Hot Jalebi Rabri)',
        'Fresh Fruit Salad, Roasted Papad, Pickles & Mukhwas',
      ],
    },
  ],
  packageNote: 'Minimum 50 plates. Prices indicative. Custom & Jain menus available on request.',

  testimonials: [
    {
      name: 'Snehal & Rohit Kulkarni',
      eventType: 'Wedding Reception · New Panvel',
      rating: 5,
      text: 'Every guest complimented the paneer makhani, dal makhani, and warm gulab jamun. Setup was spotless and ready well before our guests arrived.',
    },
    {
      name: 'Rajeshwari Deshmukh',
      eventType: 'Satyanarayan Pooja · Nere, Panvel',
      rating: 5,
      text: 'We booked a strictly no-onion-garlic sattvik menu for 120 guests. The puran poli, varan bhat, and shrikhand tasted genuinely homemade and pure.',
    },
    {
      name: 'Amit Mehta',
      eventType: 'Corporate Monthly Meals · Taloja MIDC',
      rating: 5,
      text: 'Reliable daily delivery and balanced homestyle meals that our team genuinely looks forward to. Hygienic packaging and zero delays for over a year.',
    },
    {
      name: 'Priya & Nilesh Joshi',
      eventType: '50th Anniversary Dinner · Kharghar',
      rating: 5,
      text: 'The Satvik team customised spice levels for elders and added a Jain counter effortlessly. Courteous servers and generous portions throughout.',
    },
  ],
};

(function initSatvikSite() {
  'use strict';

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function buildWhatsAppUrl(message) {
    const cleanNum = String(SITE_CONFIG.contact.whatsappNumber).replace(/[^\d]/g, '');
    const encoded = encodeURIComponent(message || SITE_CONFIG.contact.whatsappGreeting);
    return `https://wa.me/${cleanNum}?text=${encoded}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  /**
   * 1. Hydrate common text & links from SITE_CONFIG on both index.html and links.html
   */
  function hydrateCommonConfig() {
    const { brand, contact, social, images } = SITE_CONFIG;

    const textBindings = {
      'brand.shortName': brand.shortName,
      'brand.subtitle': brand.subtitle,
      'brand.tagline': brand.tagline,
      'brand.heroSubtext': brand.heroSubtext,
      'brand.demoNote': brand.demoNote,
      'contact.phoneDisplay': contact.phoneDisplay,
      'contact.email': contact.email,
      'contact.address': contact.address,
      'contact.hours': contact.hours,
      'contact.fssai': contact.fssai,
      'social.instagramHandle': social.instagramHandle,
      'social.facebookHandle': social.facebookHandle,
      'packages.note': SITE_CONFIG.packageNote,
    };

    document.querySelectorAll('[data-config-text]').forEach((el) => {
      const key = el.getAttribute('data-config-text');
      if (key && Object.prototype.hasOwnProperty.call(textBindings, key)) {
        el.textContent = textBindings[key];
      }
    });

    const hrefBindings = {
      whatsapp: buildWhatsAppUrl(contact.whatsappGreeting),
      phone: `tel:${contact.phoneRaw}`,
      email: `mailto:${contact.email}`,
      instagram: social.instagramUrl,
      facebook: social.facebookUrl,
      maps: contact.mapsLink,
    };

    document.querySelectorAll('[data-config-href]').forEach((el) => {
      const key = el.getAttribute('data-config-href');
      if (key && hrefBindings[key]) {
        el.setAttribute('href', hrefBindings[key]);
      }
    });

    const heroImg = document.querySelector('[data-config-img="hero"]');
    if (heroImg && images.hero) {
      heroImg.setAttribute('src', images.hero.src);
      heroImg.setAttribute('alt', images.hero.alt);
      heroImg.setAttribute('width', String(images.hero.width));
      heroImg.setAttribute('height', String(images.hero.height));
    }

    const aboutImg = document.querySelector('[data-config-img="about"]');
    if (aboutImg && images.about) {
      aboutImg.setAttribute('src', images.about.src);
      aboutImg.setAttribute('alt', images.about.alt);
      aboutImg.setAttribute('width', String(images.about.width));
      aboutImg.setAttribute('height', String(images.about.height));
    }

    const mapIframe = document.querySelector('[data-config-iframe="maps"]');
    if (mapIframe && contact.mapsEmbedUrl) {
      mapIframe.setAttribute('src', contact.mapsEmbedUrl);
    }

    const copyrightEl = document.querySelector('[data-config-copyright]');
    if (copyrightEl) {
      copyrightEl.textContent = `© ${brand.copyrightYear} ${brand.name}`;
    }
  }

  /**
   * 2. Sync JSON-LD FoodEstablishment schema from SITE_CONFIG
   */
  function syncJsonLdSchema() {
    const schemaScript = document.getElementById('food-establishment-schema');
    if (!schemaScript) return;

    const { brand, contact, social, images } = SITE_CONFIG;
    const baseUrl =
      window.location.origin && window.location.origin !== 'null'
        ? `${window.location.origin}${window.location.pathname.replace(/\/[^/]*$/, '/')}`
        : 'https://satvikfoods.example/';

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FoodEstablishment',
      name: brand.name,
      description: brand.heroSubtext,
      slogan: brand.tagline,
      servesCuisine: ['Indian Vegetarian', 'Maharashtrian Pure Veg', 'North Indian Pure Veg', 'Jain Food'],
      priceRange: '₹250 - ₹500',
      telephone: contact.phoneDisplay,
      email: contact.email,
      image: new URL(images.hero.src, baseUrl).href,
      url: baseUrl,
      openingHours: 'Mo-Su 08:00-21:00',
      address: {
        '@type': 'PostalAddress',
        streetAddress: contact.streetAddress,
        addressLocality: contact.city,
        addressRegion: contact.region,
        postalCode: contact.postalCode,
        addressCountry: contact.country,
      },
      areaServed: ['Nere', 'Panvel', 'New Panvel', 'Kharghar', 'Kamothe', 'Navi Mumbai'],
      sameAs: [social.instagramUrl, social.facebookUrl],
    };

    schemaScript.textContent = JSON.stringify(schema, null, 2);
  }

  /**
   * 3. Render Config-Driven Sections on index.html
   */
  function renderWhyChooseUs() {
    const container = document.getElementById('why-grid');
    if (!container) return;

    container.innerHTML = SITE_CONFIG.whyChooseUs
      .map(
        (item, idx) => `
      <article class="why-card" data-aos="fade-up" data-aos-delay="${idx * 75}">
        <div class="icon-badge icon-badge--green" aria-hidden="true">
          <i data-lucide="${escapeHtml(item.icon)}"></i>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
      </article>
    `
      )
      .join('');
  }

  function renderServices() {
    const container = document.getElementById('services-grid');
    if (!container) return;

    container.innerHTML = SITE_CONFIG.services
      .map((service, idx) => {
        const waUrl = buildWhatsAppUrl(service.whatsappText);
        return `
        <article class="service-card" data-aos="fade-up" data-aos-delay="${(idx % 3) * 75}">
          <div class="icon-badge icon-badge--saffron" aria-hidden="true">
            <i data-lucide="${escapeHtml(service.icon)}"></i>
          </div>
          <h3>${escapeHtml(service.title)}</h3>
          <p>${escapeHtml(service.description)}</p>
          <a
            href="${escapeHtml(waUrl)}"
            class="service-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp about ${escapeHtml(service.title)}"
          >
            <span>Enquire</span>
            <i data-lucide="arrow-up-right" aria-hidden="true"></i>
          </a>
        </article>
      `;
      })
      .join('');
  }

  function renderPackages() {
    const container = document.getElementById('packages-grid');
    if (!container) return;

    container.innerHTML = SITE_CONFIG.packages
      .map((pkg, idx) => {
        const waMsg = `Hello ${SITE_CONFIG.brand.name}, I would like to enquire about the ${pkg.name} Package (${pkg.price} ${pkg.unit}).`;
        const waUrl = buildWhatsAppUrl(waMsg);
        const popularClass = pkg.popular ? ' package-card--popular' : '';
        const popularBadge = pkg.popular
          ? '<span class="package-badge">Most Popular</span>'
          : '';
        const dishesHtml = pkg.dishes
          .map(
            (dish) => `
          <li>
            <i data-lucide="check" aria-hidden="true"></i>
            <span>${escapeHtml(dish)}</span>
          </li>
        `
          )
          .join('');

        return `
        <article class="package-card${popularClass}" data-aos="fade-up" data-aos-delay="${idx * 90}">
          <div class="package-header">
            <div class="package-title-row">
              <h3>${escapeHtml(pkg.name)}</h3>
              ${popularBadge}
            </div>
            <p class="package-tagline">${escapeHtml(pkg.tagline)}</p>
            <div class="package-price">
              <span class="price-amount">${escapeHtml(pkg.price)}</span>
              <span class="price-unit">/ ${escapeHtml(pkg.unit.replace(/^per\s+/i, ''))}</span>
            </div>
          </div>
          <ul class="package-list">
            ${dishesHtml}
          </ul>
          <div class="package-footer">
            <a
              href="${escapeHtml(waUrl)}"
              class="btn ${pkg.popular ? 'btn--primary' : 'btn--outline-green'} btn--full"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Enquire for ${escapeHtml(pkg.name)}</span>
              <i data-lucide="message-circle" aria-hidden="true"></i>
            </a>
          </div>
        </article>
      `;
      })
      .join('');
  }

  function renderGallery() {
    const container = document.getElementById('gallery-grid');
    if (!container) return;

    container.innerHTML = SITE_CONFIG.images.gallery
      .map(
        (photo, idx) => `
      <a
        href="${escapeHtml(photo.src)}"
        class="glightbox gallery-item"
        data-gallery="satvik-catering"
        data-glightbox="description: ${escapeHtml(photo.caption)}"
        data-aos="fade-up"
        data-aos-delay="${(idx % 3) * 60}"
        aria-label="Open photo: ${escapeHtml(photo.caption)}"
      >
        <img
          src="${escapeHtml(photo.src)}"
          alt="${escapeHtml(photo.alt)}"
          width="${photo.width}"
          height="${photo.height}"
          loading="lazy"
          decoding="async"
        />
        <span class="gallery-overlay" aria-hidden="true">
          <i data-lucide="zoom-in"></i>
        </span>
      </a>
    `
      )
      .join('');
  }

  function renderTestimonials() {
    const container = document.getElementById('reviews-wrapper');
    if (!container) return;

    container.innerHTML = SITE_CONFIG.testimonials
      .map((review) => {
        const stars = Array.from({ length: review.rating })
          .map(() => '<i data-lucide="star" class="star-icon" aria-hidden="true"></i>')
          .join('');
        return `
        <div class="swiper-slide">
          <article class="review-card">
            <div class="review-stars" aria-label="${review.rating} out of 5 stars">
              ${stars}
            </div>
            <blockquote class="review-quote">“${escapeHtml(review.text)}”</blockquote>
            <footer class="review-author">
              <p class="review-name">${escapeHtml(review.name)}</p>
              <p class="review-event">${escapeHtml(review.eventType)}</p>
            </footer>
          </article>
        </div>
      `;
      })
      .join('');
  }

  /**
   * 4. Sticky Header & Mobile Full-Screen Menu
   */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileClose = document.getElementById('mobile-nav-close');

    if (header) {
      const onScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 24);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (!menuToggle || !mobileNav) return;

    const openMenu = () => {
      mobileNav.classList.add('is-open');
      mobileNav.setAttribute('aria-hidden', 'false');
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('nav-open');
      if (mobileClose) mobileClose.focus();
    };

    const closeMenu = (restoreFocus) => {
      mobileNav.classList.remove('is-open');
      mobileNav.setAttribute('aria-hidden', 'true');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
      if (restoreFocus) menuToggle.focus();
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('is-open');
      if (isOpen) {
        closeMenu(true);
      } else {
        openMenu();
      }
    });

    if (mobileClose) {
      mobileClose.addEventListener('click', () => closeMenu(true));
    }

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        closeMenu(true);
      }
    });
  }

  /**
   * 5. Trust Strip Count-Up Animation on Scroll
   */
  function initTrustCountUp() {
    const counters = document.querySelectorAll('[data-count-target]');
    if (!counters.length) return;

    const setFinalValue = (el) => {
      const target = Number(el.getAttribute('data-count-target'));
      const suffix = el.getAttribute('data-count-suffix') || '';
      el.textContent = `${target}${suffix}`;
    };

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      counters.forEach(setFinalValue);
      return;
    }

    const animateCounter = (el) => {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';

      const target = Number(el.getAttribute('data-count-target'));
      const suffix = el.getAttribute('data-count-suffix') || '';
      const duration = 1200;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = `${current}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = `${target}${suffix}`;
        }
      }

      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  /**
   * 6. Enquiry Form Validation & WhatsApp Redirect (Client-side Only)
   */
  function initEnquiryForm() {
    const form = document.getElementById('enquiry-form');
    if (!form) return;

    const dateInput = document.getElementById('enquiry-date');
    if (dateInput) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      dateInput.setAttribute('min', `${yyyy}-${mm}-${dd}`);
    }

    const feedbackBox = document.getElementById('enquiry-feedback');
    const fields = {
      name: document.getElementById('enquiry-name'),
      phone: document.getElementById('enquiry-phone'),
      eventType: document.getElementById('enquiry-event-type'),
      date: dateInput,
      guests: document.getElementById('enquiry-guests'),
      message: document.getElementById('enquiry-message'),
    };

    function setFieldError(input, message) {
      if (!input) return;
      const errorEl = document.getElementById(`${input.id}-error`);
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        input.classList.add('is-invalid');
        if (errorEl) errorEl.textContent = message;
      } else {
        input.removeAttribute('aria-invalid');
        input.classList.remove('is-invalid');
        if (errorEl) errorEl.textContent = '';
      }
    }

    function validateField(key) {
      const input = fields[key];
      if (!input) return true;
      const val = input.value.trim();

      if (key === 'name') {
        if (val.length < 2) {
          setFieldError(input, 'Please enter your full name (at least 2 characters).');
          return false;
        }
      }

      if (key === 'phone') {
        const digits = val.replace(/\D/g, '');
        const isValidIndian =
          (digits.length === 10 && /^[6-9]/.test(digits)) ||
          (digits.length === 12 && digits.startsWith('91') && /^[6-9]/.test(digits.slice(2)));
        if (!isValidIndian) {
          setFieldError(input, 'Please enter a valid 10-digit mobile number.');
          return false;
        }
      }

      if (key === 'eventType') {
        if (!val) {
          setFieldError(input, 'Please choose an event type.');
          return false;
        }
      }

      if (key === 'date') {
        if (!val) {
          setFieldError(input, 'Please select your preferred event date.');
          return false;
        }
      }

      if (key === 'guests') {
        const count = Number(val);
        if (!val || Number.isNaN(count) || count < 20 || count > 5000) {
          setFieldError(input, 'Please enter an estimated guest count between 20 and 5,000.');
          return false;
        }
      }

      setFieldError(input, '');
      return true;
    }

    Object.keys(fields).forEach((key) => {
      const input = fields[key];
      if (!input) return;
      input.addEventListener('blur', () => validateField(key));
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          validateField(key);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const keysToValidate = ['name', 'phone', 'eventType', 'date', 'guests'];
      let firstInvalid = null;

      keysToValidate.forEach((key) => {
        const ok = validateField(key);
        if (!ok && !firstInvalid) {
          firstInvalid = fields[key];
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        if (feedbackBox) {
          feedbackBox.hidden = true;
        }
        return;
      }

      const nameVal = fields.name.value.trim();
      const phoneVal = fields.phone.value.trim();
      const eventVal = fields.eventType.value.trim();
      const dateVal = fields.date.value.trim();
      const guestsVal = fields.guests.value.trim();
      const msgVal = fields.message ? fields.message.value.trim() : '';

      const formattedDate = dateVal
        ? new Date(`${dateVal}T00:00:00`).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })
        : dateVal;

      const lines = [
        `Hello ${SITE_CONFIG.brand.name},`,
        'I would like to request a catering quote:',
        '',
        `*Name:* ${nameVal}`,
        `*Phone:* ${phoneVal}`,
        `*Event Type:* ${eventVal}`,
        `*Event Date:* ${formattedDate}`,
        `*Estimated Guests:* ${guestsVal}`,
      ];

      if (msgVal) {
        lines.push(`*Notes / Menu Preferences:* ${msgVal}`);
      }

      const waUrl = buildWhatsAppUrl(lines.join('\n'));

      if (feedbackBox) {
        feedbackBox.innerHTML = `
          <div class="feedback-content">
            <strong>Your enquiry message is ready for WhatsApp.</strong>
            <p>Nothing was sent to any server. If WhatsApp did not open automatically, tap the button below to send your details directly.</p>
            <a href="${escapeHtml(waUrl)}" class="btn btn--green btn--sm" target="_blank" rel="noopener noreferrer">
              Open in WhatsApp
            </a>
          </div>
        `;
        feedbackBox.hidden = false;
      }

      // Open via synthetic anchor click (cleaner across mobile browsers & iframes)
      const tempLink = document.createElement('a');
      tempLink.href = waUrl;
      tempLink.target = '_blank';
      tempLink.rel = 'noopener noreferrer';
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);
    });
  }

  /**
   * 7. Keep Floating WhatsApp Button Clear of Form Submit & Footer Links
   */
  function initFloatingWhatsAppSafety() {
    const floatBtn = document.getElementById('floating-whatsapp');
    if (!floatBtn || !('IntersectionObserver' in window)) return;

    const protectedTargets = [
      document.getElementById('enquiry-submit'),
      document.getElementById('site-footer'),
    ].filter(Boolean);

    if (!protectedTargets.length) return;

    const overlapping = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            overlapping.add(entry.target);
          } else {
            overlapping.delete(entry.target);
          }
        });
        floatBtn.classList.toggle('is-tucked', overlapping.size > 0);
      },
      {
        rootMargin: '0px 0px -10px 0px',
        threshold: 0.25,
      }
    );

    protectedTargets.forEach((el) => observer.observe(el));
  }

  /**
   * 8. Initialise CDN Libraries (Lucide, GLightbox, Swiper, AOS)
   */
  function initLibraries() {
    refreshIcons();

    if (typeof window.GLightbox === 'function' && document.querySelector('.glightbox')) {
      window.GLightbox({
        selector: '.glightbox',
        touchNavigation: true,
        loop: true,
        zoomable: true,
        closeOnOutsideClick: true,
      });
    }

    if (typeof window.Swiper === 'function' && document.querySelector('.reviews-swiper')) {
      new window.Swiper('.reviews-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        grabCursor: true,
        autoplay: prefersReducedMotion
          ? false
          : {
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            },
        pagination: {
          el: '.reviews-pagination',
          clickable: true,
        },
        breakpoints: {
          768: {
            slidesPerView: 2,
            spaceBetween: 24,
          },
          1080: {
            slidesPerView: 3,
            spaceBetween: 28,
          },
        },
      });
    }

    if (window.AOS && typeof window.AOS.init === 'function') {
      window.AOS.init({
        duration: 600,
        easing: 'ease-out-cubic',
        once: true,
        offset: 48,
        disable: () => prefersReducedMotion,
      });
    }
  }

  /**
   * Boot sequence
   */
  function boot() {
    hydrateCommonConfig();
    syncJsonLdSchema();
    renderWhyChooseUs();
    renderServices();
    renderPackages();
    renderGallery();
    renderTestimonials();
    initNavigation();
    initTrustCountUp();
    initEnquiryForm();
    initFloatingWhatsAppSafety();
    initLibraries();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

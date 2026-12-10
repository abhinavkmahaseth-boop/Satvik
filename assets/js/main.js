/**
 * Satvik Foods and Catering Services — Main Configuration, Trilingual Copy & Interactions
 * Plain vanilla JavaScript (no build step, GitHub Pages ready).
 * Supports 3 languages: English (en), Hindi (hi), and Marathi (mr).
 *
 * HOW TO CUSTOMISE:
 * Edit ONLY the SITE_CONFIG object below to update phone numbers, WhatsApp,
 * email, address, FSSAI number, images, and English/Hindi/Marathi copy across
 * both index.html and links.html.
 */

const SITE_CONFIG = {
  defaultLanguage: 'en',
  supportedLanguages: ['en', 'hi', 'mr'],

  brand: {
    name: 'Satvik Foods and Catering Services',
    copyrightYear: '2026',
  },

  contact: {
    phoneDisplay: '+91 90000 00000',
    phoneRaw: '+919000000000',
    whatsappNumber: '919000000000', // Country code + 10-digit number, no '+' or spaces
    email: 'hello@satvikfoods.example',
    streetAddress: 'Nere, Panvel',
    city: 'Navi Mumbai',
    region: 'Maharashtra',
    postalCode: '410206',
    country: 'IN',
    fssai: '00000000000000 (sample)',
    mapsLink:
      'https://www.google.com/maps/search/?api=1&query=Nere,+Panvel,+Navi+Mumbai,+Maharashtra+410206',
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
    hero: { src: 'assets/images/hero-catering.webp', width: 1600, height: 900 },
    about: { src: 'assets/images/about-thali.webp', width: 1200, height: 900 },
    gallery: [
      { src: 'assets/images/gallery-01-buffet.webp', width: 960, height: 720 },
      { src: 'assets/images/gallery-02-paneer-biryani.webp', width: 960, height: 720 },
      { src: 'assets/images/gallery-03-sattvik-leaf.webp', width: 960, height: 720 },
      { src: 'assets/images/gallery-04-mithai.webp', width: 960, height: 720 },
      { src: 'assets/images/gallery-05-homestyle-thali.webp', width: 960, height: 720 },
      { src: 'assets/images/gallery-06-royal-thali.webp', width: 960, height: 720 },
      { src: 'assets/images/gallery-07-gulab-banquet.webp', width: 960, height: 720 },
      { src: 'assets/images/gallery-08-banana-feast.webp', width: 960, height: 720 },
      { src: 'assets/images/gallery-09-royal-biryani.webp', width: 960, height: 720 },
    ],
  },

  whyIcons: ['leaf', 'shield-check', 'clock', 'sliders-horizontal'],
  serviceIcons: ['sparkles', 'briefcase', 'cake', 'flame', 'utensils-crossed', 'sprout'],
  packageMeta: [
    { key: 'silver', price: '₹250', amount: 250, popular: false },
    { key: 'gold', price: '₹350', amount: 350, popular: true },
    { key: 'platinum', price: '₹500', amount: 500, popular: false },
  ],
  estimatorAddons: [
    { key: 'jain', amount: 30 },
    { key: 'liveCounter', amount: 60 },
    { key: 'bananaLeaf', amount: 25 },
    { key: 'staffCrockery', amount: 35 },
  ],

  /**
   * Complete Trilingual Content: English (en), Hindi (hi), Marathi (mr)
   */
  translations: {
    /* ========================= ENGLISH ========================= */
    en: {
      locale: 'en-IN',
      pageTitleIndex: 'Satvik Foods & Catering Services | Pure Veg Catering in Panvel',
      pageDescIndex:
        'Pure-vegetarian, home-style catering in Nere–Panvel, Navi Mumbai for weddings, poojas, corporate meals, and family functions. Request a WhatsApp quote today.',
      pageTitleLinks: 'Quick Links | Satvik Foods & Catering Services',
      pageDescLinks:
        'WhatsApp, call, view pure-veg catering menus, request a quote, or find Satvik Foods and Catering Services in Nere–Panvel, Navi Mumbai.',
      a11y: {
        skipMain: 'Skip to main content',
        skipLinks: 'Skip to links',
        openPhoto: 'Open photo',
        starsOutOfFive: 'out of 5 stars',
      },
      brand: {
        fullName: 'Satvik Foods and Catering Services',
        shortName: 'Satvik',
        subtitle: 'Foods & Catering Services',
        tagline: 'Pure Veg. Home-Style. Served with Care.',
        heroSubtext:
          'Wholesome pure-vegetarian catering for weddings, poojas, corporate meals, and family functions across Nere–Panvel & Navi Mumbai.',
        demoNote: 'Demo website – sample content',
      },
      whatsappGreeting:
        'Hello Satvik Foods and Catering Services, I would like to enquire about pure-veg catering for an upcoming event.',
      nav: {
        about: 'About',
        services: 'Services',
        menu: 'Menu',
        gallery: 'Gallery',
        contact: 'Contact',
        quote: 'Get a Quote',
        languageLabel: 'Language',
      },
      mobileNav: {
        about: 'About Us',
        whyUs: 'Why Choose Us',
        services: 'Services',
        menu: 'Menu & Packages',
        gallery: 'Photo Gallery',
        reviews: 'Client Reviews',
        enquiry: 'Get a Quote',
        contact: 'Contact & Map',
        links: 'Quick Links',
      },
      cta: {
        whatsappUs: 'WhatsApp Us',
        enquire: 'Enquire',
        enquireFor: 'Enquire for',
      },
      hero: {
        location: 'Nere–Panvel, Navi Mumbai · 100% Pure Vegetarian',
        ctaPrimary: 'Get a Quote on WhatsApp',
        ctaSecondary: 'View Menu',
        imgAlt:
          'Pure-vegetarian Indian wedding buffet with copper chafing dishes and marigold garlands arranged by Satvik Foods and Catering Services',
      },
      stats: {
        events: 'Events',
        years: 'Years',
        pureVeg: 'Pure Veg',
        certified: 'Certified',
      },
      about: {
        kicker: 'Our Story',
        title: 'Home-style purity crafted for every gathering',
        p1: 'Rooted in Nere–Panvel, Satvik Foods and Catering Services was founded with one simple promise: to serve celebration meals that taste just as warm, fresh, and comforting as a festive lunch cooked in a family kitchen. Every dish is prepared in our strictly 100% pure-vegetarian kitchen using hand-picked produce, pure ghee, and balanced spices.',
        p2: 'Whether you are hosting an intimate Satyanarayan pooja at home, daily corporate lunches in Navi Mumbai, or a grand 600-guest wedding reception, our experienced cooks and courteous service staff take care of every detail so you can welcome your guests with complete peace of mind.',
        meta1: 'Strictly 100% Pure Veg Kitchen',
        meta2: 'Dedicated Jain Preparation',
        meta3: 'Serving Panvel & Navi Mumbai',
        imgAlt:
          'Traditional home-style pure-vegetarian brass thali with fresh phulka rotis, dal tadka, paneer sabzi, raita, and saffron kheer',
      },
      why: {
        kicker: 'The Satvik Promise',
        title: 'Why families & offices choose us',
        items: [
          {
            title: 'Fresh Ingredients',
            description:
              'Farm-sourced seasonal vegetables, pure ghee, and freshly ground spices every morning.',
          },
          {
            title: 'Hygienic Kitchen',
            description:
              'Dedicated pure-veg cooking vessels, sanitized prep stations, and gloved serving staff.',
          },
          {
            title: 'On-Time Delivery',
            description:
              'Punctual setup across Panvel and Navi Mumbai so every meal is served piping hot.',
          },
          {
            title: 'Customisable Menus',
            description:
              'Tailor spice levels, regional Maharashtrian or North Indian dishes, and Jain options.',
          },
        ],
      },
      servicesSection: {
        kicker: 'What We Cater',
        title: 'Pure-veg catering for every occasion',
        subtitle:
          'Tap Enquire on any service to message us directly on WhatsApp with your event details.',
        items: [
          {
            title: 'Weddings & Receptions',
            description:
              'Grand pure-veg buffets, live counters, and courteous hospitality for memorable shaadi feasts.',
            whatsappText:
              'Hello Satvik Foods, I would like a quote for Weddings & Receptions catering.',
          },
          {
            title: 'Corporate Monthly Meals',
            description:
              'Wholesome, punctual office lunches and conference catering with rotating weekly menus.',
            whatsappText:
              'Hello Satvik Foods, I would like details on Corporate Monthly Meals catering.',
          },
          {
            title: 'Birthday & Family Functions',
            description:
              'Crowd-pleasing starters, home-style main courses, and mithai for joyful home celebrations.',
            whatsappText:
              'Hello Satvik Foods, I would like to enquire about Birthday & Family Functions catering.',
          },
          {
            title: 'Pooja & Religious Events',
            description:
              'Sacred sattvik prasad meals, puran poli thalis, and traditional banana-leaf dining.',
            whatsappText:
              'Hello Satvik Foods, I would like to enquire about Pooja & Religious Events catering.',
          },
          {
            title: 'Bulk / Party Orders',
            description:
              'Hygienically packed hot bulk trays delivered right to your society hall or home.',
            whatsappText: 'Hello Satvik Foods, I would like to place a Bulk / Party Order.',
          },
          {
            title: 'Jain & No Onion-Garlic Menus',
            description:
              'Strictly segregated utensils and authentic sattvik recipes crafted without onion or garlic.',
            whatsappText:
              'Hello Satvik Foods, I would like a quote for a Jain & No Onion-Garlic Menu.',
          },
        ],
      },
      menuSection: {
        kicker: 'Sample Thali & Buffet Menus',
        title: 'Transparent per-plate packages',
        subtitle:
          'Every package can be tailored to Maharashtrian, North Indian, Gujarati, or strictly Jain preferences.',
        mostPopular: 'Most Popular',
        perPlate: 'plate',
        note: 'Minimum 50 plates. Prices indicative. Custom & Jain menus available on request.',
        whatsappTemplate:
          'Hello Satvik Foods and Catering Services, I would like to enquire about the {name} Package ({price} per plate).',
        packages: [
          {
            name: 'Silver',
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
      },
      gallerySection: {
        kicker: 'From Our Kitchen & Events',
        title: 'A glimpse of our pure-veg spreads',
        subtitle:
          'Tap any photograph to zoom in and swipe through our sample thalis, buffets, and festive sweets.',
        items: [
          {
            alt: 'Wedding buffet counter with polished copper handis and marigold floral decor',
            caption: 'Wedding Buffet Setup — Gleaming copper chafing dishes & marigold decor',
          },
          {
            alt: 'Paneer butter masala, slow-cooked dal makhani, cashew veg biryani, and butter naan in brass bowls',
            caption: 'Royal North Indian Spread — Paneer Makhani, Dal Makhani & Veg Dum Biryani',
          },
          {
            alt: 'Traditional Maharashtrian sattvik pooja meal on a green banana leaf with puran poli, modak, shrikhand, and varan bhat',
            caption: 'Pooja & Sattvik Feast — Puran Poli, Modak, Shrikhand & Varan Bhat on Banana Leaf',
          },
          {
            alt: 'Festive Indian sweets platter featuring gulab jamun, saffron rasmalai, motichoor laddoo, and kaju katli',
            caption: 'Traditional Mithai Counter — Warm Gulab Jamun, Rasmalai, Laddoo & Kaju Katli',
          },
          {
            alt: 'Home-style pure-vegetarian brass thali served with soft ghee phulkas, matar paneer, jeera aloo, and yellow dal',
            caption: 'Home-Style Corporate & Family Thali — Freshly prepared daily batches',
          },
          {
            alt: 'Festive brass thali with cashew saffron pulao, puffed pooris, paneer curry, raita, and papad served with care',
            caption: 'Festive Sit-Down Thali — Saffron Pulao, Crisp Pooris & Rich Paneer Gravy',
          },
          {
            alt: 'Candlelit wooden catering table featuring brass bowl of warm gulab jamun, saffron rice, and festive starters',
            caption: 'Evening Reception Spread — Warm Gulab Jamun & Festive Starters',
          },
          {
            alt: 'Brass bowls of tempered yellow dal tadka, cucumber raita, green chutney, and seasonal dry sabzi on banana leaf',
            caption: 'Farm-Fresh Seasonal Dishes — Tempered Dal, Mixed Veg Sabzi & Mint Chutney',
          },
          {
            alt: 'Close-up of fragrant saffron vegetable biryani garnished with roasted cashews, raisins, and fresh mint leaves',
            caption: 'Signature Veg Dum Biryani — Fragrant long-grain basmati with roasted cashews',
          },
        ],
      },
      reviewsSection: {
        kicker: 'Guest Love',
        title: 'Trusted by families across Panvel',
        items: [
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
      },
      enquiry: {
        kicker: 'Instant WhatsApp Quote',
        title: 'Plan your menu with us',
        intro:
          'Share your event date, expected guest count, and preferred dishes. When you tap Send Quote Request on WhatsApp, your details open neatly formatted in WhatsApp so we can reply quickly with a custom menu and tasting schedule.',
        highlight1: 'Quick response during 8:00 AM – 9:00 PM daily',
        highlight2: 'Customisable spice levels & no-onion-garlic counters',
        highlight3: 'Direct WhatsApp message — no account or form spam',
        labelName: 'Full Name',
        placeholderName: 'e.g. Snehal Kulkarni',
        labelPhone: 'Phone / WhatsApp',
        placeholderPhone: 'e.g. 98200 12345',
        labelEvent: 'Event Type',
        eventPlaceholder: 'Select event type',
        eventOptions: [
          'Weddings & Receptions',
          'Corporate Monthly Meals',
          'Birthday & Family Functions',
          'Pooja & Religious Events',
          'Bulk / Party Orders',
          'Jain & No Onion-Garlic Menus',
          'Other Celebration',
        ],
        labelDate: 'Event Date',
        labelGuests: 'Estimated Guests',
        placeholderGuests: 'e.g. 150 (minimum 50 plates for buffet packages)',
        labelMessage: 'Message / Menu Preferences',
        placeholderMessage:
          'Preferred package (Silver / Gold / Platinum), venue area in Panvel or Navi Mumbai, Jain requirements, etc.',
        submit: 'Send Quote Request on WhatsApp',
        errors: {
          name: 'Please enter your full name (at least 2 characters).',
          phone: 'Please enter a valid 10-digit mobile number.',
          eventType: 'Please choose an event type.',
          date: 'Please select your preferred event date.',
          guests: 'Please enter an estimated guest count between 50 and 5,000.',
        },
        feedbackTitle: 'Your enquiry message is ready for WhatsApp.',
        feedbackBody:
          'Nothing was sent to any server. If WhatsApp did not open automatically, tap the button below to send your details directly.',
        feedbackBtn: 'Open in WhatsApp',
        waIntro: 'Hello Satvik Foods and Catering Services,\nI would like to request a catering quote:',
        waName: 'Name',
        waPhone: 'Phone',
        waEvent: 'Event Type',
        waDate: 'Event Date',
        waGuests: 'Estimated Guests',
        waNotes: 'Notes / Menu Preferences',
      },
      contactSection: {
        kicker: 'Visit or Call Us',
        title: 'Serving Nere–Panvel & Navi Mumbai',
        labelAddress: 'Kitchen & Office Address',
        address: 'Nere, Panvel, Navi Mumbai, Maharashtra 410206',
        labelHours: 'Working Hours',
        hours: 'Mon–Sun, 8:00 AM – 9:00 PM',
        labelPhone: 'Phone & WhatsApp',
        labelEmail: 'Email',
        allLinks: 'All Quick Links',
      },
      footer: {
        fssaiLabel: 'FSSAI Lic. No.:',
        quickLinks: 'Quick Links',
        bioLinks: 'Social & Bio Links',
        connect: 'Connect With Us',
        copyright: '© 2026 Satvik Foods and Catering Services',
      },
      bio: {
        whatsapp: 'WhatsApp Us',
        call: 'Call Now',
        menu: 'View Menu',
        quote: 'Get a Quote',
        instagram: 'Instagram',
        facebook: 'Facebook',
        maps: 'Google Maps',
        fullWebsite: 'Visit Full Website',
      },
      menuActions: {
        shareWhatsApp: 'Share Menu on WhatsApp',
        printPdf: 'Save / Print Menu PDF',
        shareIntro: 'Satvik Foods & Catering Services (Nere–Panvel, Navi Mumbai) — 100% Pure Veg Sample Packages:',
        shareFooter: 'Minimum 50 plates (prices indicative). Jain & custom menus available. Call/WhatsApp:',
      },
      cuisineTabs: {
        all: 'All Packages',
        maharashtrian: 'Maharashtrian',
        northIndian: 'North Indian',
        jain: 'Jain / No Onion-Garlic',
        pooja: 'Pooja Prasad',
        startingFrom: 'Indicative from',
        enquireMenu: 'Enquire for This Menu on WhatsApp',
        spotlights: {
          maharashtrian: {
            title: 'Traditional Maharashtrian Festive Thali',
            price: '₹300 / plate',
            summary: 'Authentic Panvel & Konkan-inspired home-style celebration spread with seasonal flavours.',
            dishes: [
              'Kokum Sharbat or Spiced Taak (Buttermilk)',
              'Kothimbir Vadi & Batata Bhajiya',
              'Varan Bhat with Pure Ghee & Limbu',
              'Masale Bhat & Bharli Vangi (or Flower Matar)',
              'Puran Poli with Katachi Amti',
              'Koshimbir, Kurdai, Roasted Papad & Mango Pickle',
              'Saffron Shrikhand or Ukadiche Modak (seasonal)',
            ],
            waText: 'Hello Satvik Foods, I would like a quote for the Traditional Maharashtrian Festive Thali menu.',
          },
          northIndian: {
            title: 'Royal North Indian Banquet Menu',
            price: '₹350 / plate',
            summary: 'Rich gravies, slow-cooked dals, fragrant basmati, and crisp tandoor breads for receptions & parties.',
            dishes: [
              'Mint Mojito or Fresh Lime Soda',
              'Hara Bhara Kabab & Tandoori Paneer Tikka',
              'Paneer Butter Masala & Kadhai Veg',
              'Slow-Cooked Dal Makhani',
              'Saffron Veg Dum Biryani with Boondi Raita',
              'Butter Naan, Tandoori Roti & Soft Phulka',
              'Warm Gulab Jamun & Moong Dal Halwa',
            ],
            waText: 'Hello Satvik Foods, I would like a quote for the Royal North Indian Banquet menu.',
          },
          jain: {
            title: 'Strictly Jain & No Onion-Garlic Menu',
            price: '₹320 / plate',
            summary: 'Prepared in segregated vessels without onion, garlic, or root vegetables — full of pure taste.',
            dishes: [
              'Fresh Rose Sharbat or Jeera Taak',
              'Jain Paneer Tikka & Crispy Corn Kabab',
              'Jain Shahi Paneer (Cashew-Tomato Gravy)',
              'Kaju Matar or Bhindi Masala + Dal Tadka',
              'Ghee Jeera Rice or Dry-Fruit Pulao',
              'Soft Ghee Phulka & Crisp Pooris',
              'Saffron Rasmalai or Warm Gulab Jamun',
            ],
            waText: 'Hello Satvik Foods, I would like a quote for the Strictly Jain & No Onion-Garlic catering menu.',
          },
          pooja: {
            title: 'Sattvik Pooja & Religious Prasad Feast',
            price: '₹260 / plate',
            summary: 'Pure sattvik no-onion-garlic meals ideal for Satyanarayan Pooja, Griha Pravesh, and temple gatherings.',
            dishes: [
              'Panchamrit & Banana-Leaf Traditional Serving',
              'Sabudana Vada with Fresh Coconut Chutney',
              'Sattvik Batata Bhaji & Tendli / Mix Veg',
              'Varan Bhat with Pure Cow Ghee',
              'Soft Phulka or Crisp Poori',
              'Prasad Sheera (Rava Kesari) & Kheer',
              'Fresh Cucumber Koshimbir & Roasted Papad',
            ],
            waText: 'Hello Satvik Foods, I would like a quote for the Sattvik Pooja & Religious Prasad menu.',
          },
        },
      },
      estimator: {
        kicker: 'Quick Budget Calculator',
        title: 'Estimate your event catering budget',
        subtitle:
          'Choose a package, guest count, and optional counters to send your exact requirement on WhatsApp.',
        stepPackage: '1. Select Package',
        stepGuests: '2. Number of Guests',
        platesUnit: 'plates',
        stepAddons: '3. Optional Add-ons (Per Plate)',
        addons: {
          jain: 'Jain / No Onion-Garlic Counter',
          liveCounter: 'Live Chaat or Dosa Counter',
          bananaLeaf: 'Traditional Banana-Leaf Service',
          staffCrockery: 'Uniformed Staff & Crockery',
        },
        selectedPkgLabel: 'Selected Package',
        perPlateLabel: 'Indicative Rate',
        guestsLabel: 'Estimated Guests',
        totalLabel: 'Indicative Total',
        disclaimer: 'Indicative estimate only. Final quote depends on exact menu & venue logistics.',
        cta: 'Send This Estimate on WhatsApp',
        waTitle: 'Hello Satvik Foods and Catering Services,\nHere is my catering budget estimate from your website:',
        waPkg: 'Package',
        waGuests: 'Estimated Guests',
        waAddons: 'Selected Add-ons',
        waNone: 'None',
        waRate: 'Indicative Rate',
        waTotal: 'Indicative Total',
      },
      faqSection: {
        kicker: 'Common Questions',
        title: 'Frequently asked catering questions',
        subtitle:
          'Everything families and corporate teams in Panvel & Navi Mumbai usually ask before booking.',
        items: [
          {
            q: 'What is the minimum number of plates for catering?',
            a: 'Our buffet packages start at a minimum of 50 plates. For smaller house parties or poojas of 25–45 guests, we also offer hygienically packed hot bulk food trays delivered to your doorstep.',
          },
          {
            q: 'How many days in advance should we book?',
            a: 'We recommend booking at least 5–7 days in advance for birthdays, poojas, and family functions, and 3–4 weeks ahead for weddings and receptions during peak season.',
          },
          {
            q: 'Which areas around Panvel & Navi Mumbai do you serve?',
            a: 'Our kitchen is based in Nere, Panvel, and we regularly cater across Panvel, New Panvel, Khanda Colony, Kalamboli, Kamothe, Kharghar, Ulwe, and Taloja MIDC.',
          },
          {
            q: 'Do you offer a food tasting before confirming a wedding order?',
            a: 'Yes, for weddings and large bookings of 150+ plates, you can schedule a sample tasting at our Nere–Panvel kitchen by messaging us on WhatsApp.',
          },
          {
            q: 'Are serving staff, buffet counters, and crockery included?',
            a: 'Standard chafing dishes and buffet table setup are included for 50+ plate events. Uniformed serving staff, fine crockery, live counters, and banana-leaf service can be added based on your event style.',
          },
          {
            q: 'How do you maintain 100% pure-veg and Jain / no onion-garlic purity?',
            a: 'Our kitchen is strictly 100% pure vegetarian—no meat, fish, or eggs ever enter our premises. For Jain and sattvik pooja orders, we use separate designated utensils and fresh spices with zero onion or garlic.',
          },
        ],
      },
    },

    /* ========================= HINDI (हिंदी) ========================= */
    hi: {
      locale: 'hi-IN',
      pageTitleIndex: 'सात्विक फ़ूड्स एंड कैटरिंग सर्विसेज़ | पनवेल में शुद्ध शाकाहारी कैटरिंग',
      pageDescIndex:
        'नेरे–पनवेल, नवी मुंबई में शादी, पूजा, कॉर्पोरेट भोजन और पारिवारिक समारोहों के लिए शुद्ध शाकाहारी, घर जैसा स्वादिष्ट कैटरिंग। आज ही व्हाट्सएप पर कोटेशन प्राप्त करें।',
      pageTitleLinks: 'क्विक लिंक्स | सात्विक फ़ूड्स एंड कैटरिंग सर्विसेज़',
      pageDescLinks:
        'सात्विक फ़ूड्स एंड कैटरिंग सर्विसेज़, नेरे–पनवेल से व्हाट्सएप, कॉल, मेनू और लोकेशन के लिए सीधे जुड़ें।',
      a11y: {
        skipMain: 'मुख्य सामग्री पर जाएँ',
        skipLinks: 'लिंक्स पर जाएँ',
        openPhoto: 'फ़ोटो खोलें',
        starsOutOfFive: '5 में से स्टार',
      },
      brand: {
        fullName: 'सात्विक फ़ूड्स एंड कैटरिंग सर्विसेज़',
        shortName: 'सात्विक',
        subtitle: 'फ़ूड्स एंड कैटरिंग सर्विसेज़',
        tagline: 'शुद्ध शाकाहारी। घर जैसा स्वाद। स्नेह से परोसा गया।',
        heroSubtext:
          'नेरे–पनवेल और नवी मुंबई में शादी, पूजा, कॉर्पोरेट लंच और पारिवारिक आयोजनों के लिए स्वच्छ, शुद्ध शाकाहारी कैटरिंग सेवा।',
        demoNote: 'डेमो वेबसाइट – सैंपल जानकारी',
      },
      whatsappGreeting:
        'नमस्ते सात्विक फ़ूड्स एंड कैटरिंग सर्विसेज़, मैं अपने आगामी कार्यक्रम के लिए शुद्ध शाकाहारी कैटरिंग के बारे में जानकारी लेना चाहता/चाहती हूँ।',
      nav: {
        about: 'हमारे बारे में',
        services: 'सेवाएँ',
        menu: 'मेनू',
        gallery: 'गैलरी',
        contact: 'संपर्क',
        quote: 'कोटेशन लें',
        languageLabel: 'भाषा चुनें',
      },
      mobileNav: {
        about: 'हमारे बारे में',
        whyUs: 'हमें क्यों चुनें',
        services: 'हमारी सेवाएँ',
        menu: 'मेनू और पैकेज',
        gallery: 'फ़ोटो गैलरी',
        reviews: 'ग्राहकों के अनुभव',
        enquiry: 'कोटेशन माँगें',
        contact: 'संपर्क और मानचित्र',
        links: 'क्विक लिंक्स',
      },
      cta: {
        whatsappUs: 'व्हाट्सएप करें',
        enquire: 'पूछताछ करें',
        enquireFor: 'पूछताछ करें:',
      },
      hero: {
        location: 'नेरे–पनवेल, नवी मुंबई · 100% शुद्ध शाकाहारी',
        ctaPrimary: 'व्हाट्सएप पर कोटेशन लें',
        ctaSecondary: 'मेनू देखें',
        imgAlt:
          'सात्विक फ़ूड्स एंड कैटरिंग सर्विसेज़ द्वारा सजाया गया तांबे के बर्तन और गेंदे के फूलों वाला शुद्ध शाकाहारी शादी बुफ़े',
      },
      stats: {
        events: 'आयोजन',
        years: 'वर्षों का अनुभव',
        pureVeg: 'शुद्ध शाकाहारी',
        certified: 'प्रमाणित रसोई',
      },
      about: {
        kicker: 'हमारी कहानी',
        title: 'हर उत्सव के लिए घर जैसी शुद्धता और स्वाद',
        p1: 'नेरे–पनवेल में स्थापित, सात्विक फ़ूड्स एंड कैटरिंग सर्विसेज़ की शुरुआत एक सरल वादे के साथ हुई—हर उत्सव में ऐसा ताज़ा, स्वादिष्ट और सात्विक भोजन परोसना जो घर की रसोई की याद दिला दे। हमारा हर व्यंजन 100% शुद्ध शाकाहारी रसोई में ताज़ी सब्ज़ियों, शुद्ध घी और संतुलित मसालों से तैयार किया जाता है।',
        p2: 'चाहे घर पर सत्यनारायण पूजा हो, नवी मुंबई में नियमित कॉर्पोरेट लंच हो, या 600 मेहमानों का भव्य विवाह रिसेप्शन—हमारे अनुभवी रसोइए और विनम्र सेवा कर्मी हर व्यवस्था संभालते हैं ताकि आप निश्चिंत होकर अपने अतिथियों का स्वागत कर सकें।',
        meta1: '100% शुद्ध शाकाहारी रसोई',
        meta2: 'जैन भोजन की अलग व्यवस्था',
        meta3: 'पनवेल व नवी मुंबई में सेवा',
        imgAlt:
          'ताज़ी घी लगी फुल्का रोटी, दाल तड़का, मटर पनीर, रायता और केसर खीर के साथ पारंपरिक पीतल की शुद्ध शाकाहारी थाली',
      },
      why: {
        kicker: 'सात्विक का विश्वास',
        title: 'परिवार और ऑफ़िस हमें क्यों चुनते हैं',
        items: [
          {
            title: 'ताज़ी सामग्री',
            description:
              'हर सुबह खेतों से चुनी गई ताज़ी मौसमी सब्ज़ियाँ, शुद्ध घी और ताज़े पिसे मसाले।',
          },
          {
            title: 'स्वच्छ रसोई',
            description:
              'पूर्णतः शाकाहारी बर्तन, सैनिटाइज़्ड किचन और दस्ताने पहनकर भोजन परोसने वाला स्टाफ़।',
          },
          {
            title: 'समय पर डिलीवरी',
            description:
              'पनवेल और नवी मुंबई में समय से पहले सेटअप ताकि हर मेहमान को गरमा-गरम भोजन मिले।',
          },
          {
            title: 'पसंद अनुसार मेनू',
            description:
              'तीखेपन का स्तर, महाराष्ट्रीयन या उत्तर भारतीय व्यंजन और जैन विकल्प आपकी पसंद अनुसार।',
          },
        ],
      },
      servicesSection: {
        kicker: 'हमारी कैटरिंग सेवाएँ',
        title: 'हर शुभ अवसर के लिए शुद्ध शाकाहारी भोजन',
        subtitle:
          'किसी भी सेवा पर "पूछताछ करें" दबाएँ और सीधे व्हाट्सएप पर हमसे संपर्क करें।',
        items: [
          {
            title: 'शादी व रिसेप्शन',
            description:
              'यादगार विवाह समारोह के लिए भव्य शुद्ध शाकाहारी बुफ़े, लाइव काउंटर और विनम्र आतिथ्य।',
            whatsappText:
              'नमस्ते सात्विक फ़ूड्स, मुझे शादी व रिसेप्शन कैटरिंग के लिए कोटेशन चाहिए।',
          },
          {
            title: 'कॉर्पोरेट मासिक भोजन',
            description:
              'ऑफ़िस टीम और कॉन्फ़्रेंस के लिए समयबद्ध, पौष्टिक और रोज़ बदलने वाला स्वादिष्ट लंच।',
            whatsappText:
              'नमस्ते सात्विक फ़ूड्स, मुझे कॉर्पोरेट मासिक भोजन सेवा की जानकारी चाहिए।',
          },
          {
            title: 'जन्मदिन व पारिवारिक समारोह',
            description:
              'घर के उत्सवों के लिए बच्चों व बड़ों के पसंदीदा स्टार्टर्स, मुख्य व्यंजन और मिठाइयाँ।',
            whatsappText:
              'नमस्ते सात्विक फ़ूड्स, मैं जन्मदिन व पारिवारिक समारोह की कैटरिंग के बारे में जानना चाहता/चाहती हूँ।',
          },
          {
            title: 'पूजा व धार्मिक आयोजन',
            description:
              'पवित्र सात्विक प्रसाद भोजन, पूरणपोली थाली और पारंपरिक केले के पत्ते पर भोजन व्यवस्था।',
            whatsappText:
              'नमस्ते सात्विक फ़ूड्स, मुझे पूजा व धार्मिक आयोजन के सात्विक भोजन की जानकारी चाहिए।',
          },
          {
            title: 'बल्क / पार्टी ऑर्डर',
            description:
              'सोसायटी हॉल या घर तक स्वच्छ पैकिंग में गरमा-गरम बल्क फ़ूड ट्रे की समय पर डिलीवरी।',
            whatsappText:
              'नमस्ते सात्विक फ़ूड्स, मुझे बल्क / पार्टी ऑर्डर बुक करना है।',
          },
          {
            title: 'जैन व बिना प्याज़-लहसुन मेनू',
            description:
              'अलग बर्तनों में पूरी शुद्धता के साथ तैयार प्रामाणिक जैन और बिना प्याज़-लहसुन व्यंजन।',
            whatsappText:
              'नमस्ते सात्विक फ़ूड्स, मुझे जैन व बिना प्याज़-लहसुन मेनू के लिए कोटेशन चाहिए।',
          },
        ],
      },
      menuSection: {
        kicker: 'सैंपल थाली और बुफ़े मेनू',
        title: 'पारदर्शी प्रति-प्लेट पैकेज',
        subtitle:
          'हर पैकेज को महाराष्ट्रीयन, उत्तर भारतीय, गुजराती या पूर्णतः जैन स्वाद के अनुसार बदला जा सकता है।',
        mostPopular: 'सबसे लोकप्रिय',
        perPlate: 'प्लेट',
        note: 'न्यूनतम 50 प्लेट। दरें सांकेतिक हैं। अनुरोध पर कस्टम व जैन मेनू उपलब्ध हैं।',
        whatsappTemplate:
          'नमस्ते सात्विक फ़ूड्स एंड कैटरिंग सर्विसेज़, मुझे {name} पैकेज ({price} प्रति प्लेट) के बारे में जानकारी चाहिए।',
        packages: [
          {
            name: 'सिल्वर',
            tagline: 'पारिवारिक मिलन, पूजा और सोसायटी लंच के लिए उपयुक्त',
            dishes: [
              'वेलकम ड्रिंक (कोकम शरबत या जलजीरा)',
              '1 मौसमी सूखी सब्ज़ी (आलू जीरा / मिक्स वेज)',
              '1 स्वादिष्ट पनीर ग्रेवी (मटर पनीर / पनीर मसाला)',
              'दाल तड़का या महाराष्ट्रीयन वरण',
              'भाप में पका जीरा राइस',
              'नरम फुल्का रोटी या गरमा-गरम पूरी',
              '1 मिठाई (गुलाब जामुन या शीरा) + सलाद, पापड़ व अचार',
            ],
          },
          {
            name: 'गोल्ड',
            tagline: 'सगाई, जन्मदिन और उत्सव भोज के लिए सबसे पसंदीदा',
            dishes: [
              'वेलकम ड्रिंक + 2 गरम स्टार्टर्स (हरा भरा कबाब व पनीर टिक्का)',
              '1 स्पेशल पनीर व्यंजन (पनीर बटर मसाला / कढ़ाई पनीर)',
              '1 मौसमी तरी सब्ज़ी + 1 सूखी सब्ज़ी',
              'धीमी आँच पर पकी दाल मखनी या दाल फ़्राई',
              'सुगंधित वेज पुलाव और बूंदी रायता',
              'मिक्स ब्रेड्स (बटर नान, फुल्का व पूरी)',
              '2 मिठाइयाँ (गरम गुलाब जामुन व मूंग दाल हलवा) + हरा सलाद व पापड़',
            ],
          },
          {
            name: 'प्लैटिनम',
            tagline: 'लाइव काउंटर के साथ संपूर्ण शादी व रिसेप्शन दावत',
            dishes: [
              '2 वेलकम मॉकटेल + 3 विशेष शाकाहारी स्टार्टर्स',
              'ताज़ी चटनी के साथ लाइव चाट या डोसा काउंटर',
              '2 शाही मुख्य व्यंजन (शाही पनीर व मलाई कोफ़्ता)',
              '1 क्षेत्रीय विशेष (पूरणपोली / वेज कोल्हापुरी) + दाल मखनी',
              'केसर वेज दम बिरयानी और बुरानी रायता',
              'लाइव तंदूर ब्रेड्स (गार्लिक नान, लच्छा पराठा व फुल्का)',
              '2 प्रीमियम मिठाइयाँ (केसर रसमलाई व गरम जलेबी रबड़ी)',
              'ताज़ा फ़्रूट सलाद, भुना पापड़, अचार व मुखवास',
            ],
          },
        ],
      },
      gallerySection: {
        kicker: 'हमारी रसोई और आयोजनों से',
        title: 'हमारे शुद्ध शाकाहारी व्यंजनों की झलक',
        subtitle:
          'किसी भी फ़ोटो को बड़ा देखने और स्वाइप करने के लिए उस पर टैप करें।',
        items: [
          {
            alt: 'तांबे की हांडियों और गेंदे के फूलों से सजा शादी बुफ़े काउंटर',
            caption: 'विवाह बुफ़े सेटअप — चमकती तांबे की हांडियाँ और गेंदे की सजावट',
          },
          {
            alt: 'पीतल के बर्तनों में पनीर बटर मसाला, दाल मखनी, वेज दम बिरयानी और बटर नान',
            caption: 'शाही उत्तर भारतीय दावत — पनीर मखनी, दाल मखनी और वेज दम बिरयानी',
          },
          {
            alt: 'हरे केले के पत्ते पर पूरणपोली, मोदक, श्रीखंड और वरण-भात का सात्विक पूजा भोजन',
            caption: 'पूजा व सात्विक भोज — केले के पत्ते पर पूरणपोली, मोदक, श्रीखंड और वरण-भात',
          },
          {
            alt: 'गुलाब जामुन, केसर रसमलाई, मोतीचूर लड्डू और काजू कतली की पारंपरिक मिठाई थाल',
            caption: 'पारंपरिक मिठाई काउंटर — गरम गुलाब जामुन, रसमलाई, लड्डू और काजू कतली',
          },
          {
            alt: 'घी लगी फुल्का रोटी, मटर पनीर, जीरा आलू और पीली दाल की घर जैसी थाली',
            caption: 'घर जैसी कॉर्पोरेट व पारिवारिक थाली — प्रतिदिन ताज़ा तैयार',
          },
          {
            alt: 'काजू केसर पुलाव, फूली हुई पूरी, पनीर करी, रायता और पापड़ की उत्सव थाली',
            caption: 'उत्सव की पारंपरिक थाली — केसर पुलाव, पूरी और स्वादिष्ट पनीर ग्रेवी',
          },
          {
            alt: 'सजे हुए टेबल पर पीतल के कटोरे में गरम गुलाब जामुन और उत्सव व्यंजन',
            caption: 'शाम का रिसेप्शन स्प्रेड — गरम गुलाब जामुन और विशेष स्टार्टर्स',
          },
          {
            alt: 'केले के पत्ते पर तड़का दाल, खीरा रायता, हरी चटनी और मौसमी सब्ज़ी',
            caption: 'ताज़े मौसमी व्यंजन — तड़का दाल, मिक्स वेज सब्ज़ी और पुदीना चटनी',
          },
          {
            alt: 'भुने काजू, किशमिश और पुदीने से सजी सुगंधित केसर वेज दम बिरयानी',
            caption: 'सिग्नेचर वेज दम बिरयानी — लंबे बासमती चावल और भुने काजू के साथ',
          },
        ],
      },
      reviewsSection: {
        kicker: 'मेहमानों का स्नेह',
        title: 'पनवेल के परिवारों का भरोसेमंद नाम',
        items: [
          {
            name: 'स्नेहल व रोहित कुलकर्णी',
            eventType: 'विवाह रिसेप्शन · न्यू पनवेल',
            rating: 5,
            text: 'हर मेहमान ने पनीर मखनी, दाल मखनी और गरम गुलाब जामुन की खूब तारीफ़ की। पूरा सेटअप बेहद साफ़-सुथरा था और समय से पहले तैयार था।',
          },
          {
            name: 'राजेश्वरी देशमुख',
            eventType: 'सत्यनारायण पूजा · नेरे, पनवेल',
            rating: 5,
            text: 'हमने 120 मेहमानों के लिए बिना प्याज़-लहसुन वाला सात्विक मेनू बुक किया था। पूरणपोली, वरण-भात और श्रीखंड का स्वाद बिल्कुल घर जैसा शुद्ध था।',
          },
          {
            name: 'अमित मेहता',
            eventType: 'कॉर्पोरेट मासिक भोजन · तलोजा MIDC',
            rating: 5,
            text: 'रोज़ समय पर डिलीवरी और संतुलित घर जैसा खाना जिसका हमारी पूरी टीम इंतज़ार करती है। एक साल से स्वच्छ पैकिंग और कभी कोई देरी नहीं।',
          },
          {
            name: 'प्रिया व निलेश जोशी',
            eventType: '50वीं वर्षगाँठ डिनर · खारघर',
            rating: 5,
            text: 'सात्विक टीम ने बुज़ुर्गों के लिए कम मसाले और अलग जैन काउंटर बहुत सहजता से तैयार किया। विनम्र स्टाफ़ और भरपूर मात्रा के लिए धन्यवाद।',
          },
        ],
      },
      enquiry: {
        kicker: 'तुरंत व्हाट्सएप कोटेशन',
        title: 'अपने आयोजन का मेनू तय करें',
        intro:
          'अपनी तारीख, मेहमानों की संख्या और पसंदीदा व्यंजन साझा करें। "व्हाट्सएप पर कोटेशन भेजें" पर टैप करते ही आपका संदेश व्यवस्थित रूप से व्हाट्सएप में खुल जाएगा ताकि हम जल्दी उत्तर दे सकें।',
        highlight1: 'प्रतिदिन सुबह 8:00 से रात 9:00 बजे तक त्वरित उत्तर',
        highlight2: 'पसंद अनुसार मसाले व बिना प्याज़-लहसुन काउंटर उपलब्ध',
        highlight3: 'सीधा व्हाट्सएप संदेश — कोई लॉगिन या स्पैम नहीं',
        labelName: 'पूरा नाम',
        placeholderName: 'जैसे: स्नेहल कुलकर्णी',
        labelPhone: 'फ़ोन / व्हाट्सएप नंबर',
        placeholderPhone: 'जैसे: 98200 12345',
        labelEvent: 'कार्यक्रम का प्रकार',
        eventPlaceholder: 'कार्यक्रम चुनें',
        eventOptions: [
          'शादी व रिसेप्शन',
          'कॉर्पोरेट मासिक भोजन',
          'जन्मदिन व पारिवारिक समारोह',
          'पूजा व धार्मिक आयोजन',
          'बल्क / पार्टी ऑर्डर',
          'जैन व बिना प्याज़-लहसुन मेनू',
          'अन्य उत्सव',
        ],
        labelDate: 'कार्यक्रम की तारीख',
        labelGuests: 'अनुमानित मेहमान संख्या',
        placeholderGuests: 'जैसे: 150 (बुफ़े पैकेज के लिए न्यूनतम 50 प्लेट)',
        labelMessage: 'संदेश / मेनू की पसंद',
        placeholderMessage:
          'पसंदीदा पैकेज (सिल्वर / गोल्ड / प्लैटिनम), पनवेल या नवी मुंबई में स्थान, जैन भोजन आवश्यकता आदि।',
        submit: 'व्हाट्सएप पर कोटेशन भेजें',
        errors: {
          name: 'कृपया अपना पूरा नाम लिखें (कम से कम 2 अक्षर)।',
          phone: 'कृपया एक सही 10-अंकीय मोबाइल नंबर दर्ज करें।',
          eventType: 'कृपया कार्यक्रम का प्रकार चुनें।',
          date: 'कृपया कार्यक्रम की तारीख चुनें।',
          guests: 'कृपया 50 से 5,000 के बीच अनुमानित मेहमान संख्या दर्ज करें।',
        },
        feedbackTitle: 'आपका पूछताछ संदेश व्हाट्सएप के लिए तैयार है।',
        feedbackBody:
          'कोई भी जानकारी किसी सर्वर पर नहीं भेजी गई है। यदि व्हाट्सएप अपने-आप न खुले, तो नीचे दिए बटन पर टैप करें।',
        feedbackBtn: 'व्हाट्सएप में खोलें',
        waIntro: 'नमस्ते सात्विक फ़ूड्स एंड कैटरिंग सर्विसेज़,\nमैं कैटरिंग कोटेशन के लिए अनुरोध करना चाहता/चाहती हूँ:',
        waName: 'नाम',
        waPhone: 'फ़ोन',
        waEvent: 'कार्यक्रम',
        waDate: 'तारीख',
        waGuests: 'अनुमानित मेहमान',
        waNotes: 'विशेष अनुरोध / मेनू पसंद',
      },
      contactSection: {
        kicker: 'हमसे मिलें या कॉल करें',
        title: 'नेरे–पनवेल व नवी मुंबई में सेवारत',
        labelAddress: 'किचन व कार्यालय का पता',
        address: 'नेरे, पनवेल, नवी मुंबई, महाराष्ट्र 410206',
        labelHours: 'कार्य समय',
        hours: 'सोमवार–रविवार, सुबह 8:00 – रात 9:00 बजे',
        labelPhone: 'फ़ोन व व्हाट्सएप',
        labelEmail: 'ईमेल',
        allLinks: 'सभी क्विक लिंक्स',
      },
      footer: {
        fssaiLabel: 'FSSAI लाइसेंस नं.:',
        quickLinks: 'क्विक लिंक्स',
        bioLinks: 'सोशल व बायो लिंक्स',
        connect: 'हमसे जुड़ें',
        copyright: '© 2026 सात्विक फ़ूड्स एंड कैटरिंग सर्विसेज़',
      },
      bio: {
        whatsapp: 'व्हाट्सएप करें',
        call: 'अभी कॉल करें',
        menu: 'मेनू देखें',
        quote: 'कोटेशन लें',
        instagram: 'इंस्टाग्राम',
        facebook: 'फ़ेसबुक',
        maps: 'गूगल मैप्स',
        fullWebsite: 'पूरी वेबसाइट देखें',
      },
      menuActions: {
        shareWhatsApp: 'व्हाट्सएप पर मेनू शेयर करें',
        printPdf: 'मेनू PDF सेव / प्रिंट करें',
        shareIntro: 'सात्विक फ़ूड्स एंड कैटरिंग सर्विसेज़ (नेरे–पनवेल, नवी मुंबई) — 100% शुद्ध शाकाहारी पैकेज:',
        shareFooter: 'न्यूनतम 50 प्लेट (दरें सांकेतिक हैं)। जैन व कस्टम मेनू उपलब्ध। कॉल/व्हाट्सएप:',
      },
      cuisineTabs: {
        all: 'सभी पैकेज',
        maharashtrian: 'महाराष्ट्रीयन',
        northIndian: 'उत्तर भारतीय',
        jain: 'जैन / बिना प्याज़-लहसुन',
        pooja: 'पूजा प्रसाद',
        startingFrom: 'अनुमानित दर',
        enquireMenu: 'इस मेनू के लिए व्हाट्सएप पर पूछें',
        spotlights: {
          maharashtrian: {
            title: 'पारंपरिक महाराष्ट्रीयन उत्सव थाली',
            price: '₹300 / प्लेट',
            summary: 'पनवेल और कोंकण की पारंपरिक घर जैसी चविष्ट मेज़बानी, ताज़े मौसमी स्वाद के साथ।',
            dishes: [
              'कोकम शरबत या मसाला छाछ',
              'कोथिंबीर वडी व बटाटा भजिया',
              'शुद्ध घी व नींबू के साथ वरण-भात',
              'मसाले भात व भरली वांगी (या गोभी-मटर)',
              'कटाची आमटी के साथ पूरणपोली',
              'कोशिंबीर, कुरडई, भुना पापड़ व आम का अचार',
              'केसर श्रीखंड या उकडीचे मोदक (मौसमी)',
            ],
            waText: 'नमस्ते सात्विक फ़ूड्स, मुझे पारंपरिक महाराष्ट्रीयन उत्सव थाली मेनू का कोटेशन चाहिए।',
          },
          northIndian: {
            title: 'शाही उत्तर भारतीय बैंक्वेट मेनू',
            price: '₹350 / प्लेट',
            summary: 'स्वादिष्ट ग्रेवी, धीमी आँच की दाल मखनी, सुगंधित बिरयानी और गरम तंदूरी रोटियाँ।',
            dishes: [
              'मिंट मोजितो या फ़्रेश लाइम सोडा',
              'हरा भरा कबाब व तंदूरी पनीर टिक्का',
              'पनीर बटर मसाला व कढ़ाई वेज',
              'धीमी आँच पर पकी दाल मखनी',
              'केसर वेज दम बिरयानी और बूंदी रायता',
              'बटर नान, तंदूरी रोटी व नरम फुल्का',
              'गरम गुलाब जामुन व मूंग दाल हलवा',
            ],
            waText: 'नमस्ते सात्विक फ़ूड्स, मुझे शाही उत्तर भारतीय बैंक्वेट मेनू का कोटेशन चाहिए।',
          },
          jain: {
            title: 'पूर्णतः जैन व बिना प्याज़-लहसुन मेनू',
            price: '₹320 / प्लेट',
            summary: 'अलग बर्तनों में बिना प्याज़, लहसुन या जमींकंद के शुद्ध व स्वादिष्ट व्यंजन।',
            dishes: [
              'गुलाब शरबत या जीरा छाछ',
              'जैन पनीर टिक्का व क्रिस्पी कॉर्न कबाब',
              'जैन शाही पनीर (काजू-टमाटर ग्रेवी)',
              'काजू मटर या भिंडी मसाला + दाल तड़का',
              'घी जीरा राइस या ड्राई-फ़्रूट पुलाव',
              'घी लगी फुल्का रोटी व गरमा-गरम पूरी',
              'केसर रसमलाई या गरम गुलाब जामुन',
            ],
            waText: 'नमस्ते सात्विक फ़ूड्स, मुझे पूर्णतः जैन व बिना प्याज़-लहसुन मेनू का कोटेशन चाहिए।',
          },
          pooja: {
            title: 'सात्विक पूजा व धार्मिक प्रसाद भोजन',
            price: '₹260 / प्लेट',
            summary: 'सत्यनारायण पूजा, गृह प्रवेश और धार्मिक आयोजनों के लिए शुद्ध बिना प्याज़-लहसुन भोजन।',
            dishes: [
              'पंचामृत व पारंपरिक केले के पत्ते पर सेवा',
              'ताज़ी नारियल चटनी के साथ साबूदाना वड़ा',
              'सात्विक बटाटा भाजी व मौसमी सूखी सब्ज़ी',
              'शुद्ध गाय के घी के साथ वरण-भात',
              'नरम फुल्का या गरमा-गरम पूरी',
              'प्रसाद शीरा (रवा केसरी) व केसर खीर',
              'ताज़ी खीरा कोशिंबीर व भुना पापड़',
            ],
            waText: 'नमस्ते सात्विक फ़ूड्स, मुझे सात्विक पूजा व धार्मिक प्रसाद भोजन का कोटेशन चाहिए।',
          },
        },
      },
      estimator: {
        kicker: 'त्वरित बजट कैलकुलेटर',
        title: 'अपने आयोजन का अनुमानित खर्च जानें',
        subtitle:
          'पैकेज, मेहमानों की संख्या और अतिरिक्त काउंटर चुनें व तुरंत व्हाट्सएप पर भेजें।',
        stepPackage: '1. पैकेज चुनें',
        stepGuests: '2. मेहमानों की संख्या',
        platesUnit: 'प्लेट',
        stepAddons: '3. अतिरिक्त सुविधाएँ (प्रति प्लेट)',
        addons: {
          jain: 'जैन / बिना प्याज़-लहसुन काउंटर',
          liveCounter: 'लाइव चाट या डोसा काउंटर',
          bananaLeaf: 'पारंपरिक केले के पत्ते पर सेवा',
          staffCrockery: 'यूनिफ़ॉर्म स्टाफ़ व क्रॉकरी',
        },
        selectedPkgLabel: 'चुना गया पैकेज',
        perPlateLabel: 'अनुमानित दर',
        guestsLabel: 'मेहमान संख्या',
        totalLabel: 'अनुमानित कुल राशि',
        disclaimer: 'यह केवल सांकेतिक अनुमान है। अंतिम दर मेनू व स्थान के अनुसार तय होगी।',
        cta: 'यह अनुमान व्हाट्सएप पर भेजें',
        waTitle: 'नमस्ते सात्विक फ़ूड्स एंड कैटरिंग सर्विसेज़,\nआपकी वेबसाइट से मेरा अनुमानित कैटरिंग बजट:',
        waPkg: 'पैकेज',
        waGuests: 'अनुमानित मेहमान',
        waAddons: 'चुनी गई सुविधाएँ',
        waNone: 'कोई नहीं',
        waRate: 'अनुमानित दर',
        waTotal: 'अनुमानित कुल राशि',
      },
      faqSection: {
        kicker: 'सामान्य प्रश्न',
        title: 'कैटरिंग से जुड़े अक्सर पूछे जाने वाले सवाल',
        subtitle:
          'बुकिंग से पहले पनवेल और नवी मुंबई के परिवार व ऑफ़िस टीमें जो मुख्य बातें जानना चाहती हैं।',
        items: [
          {
            q: 'कैटरिंग के लिए न्यूनतम कितनी प्लेट बुक करनी होती हैं?',
            a: 'हमारे बुफ़े पैकेज न्यूनतम 50 प्लेट से शुरू होते हैं। 25–45 मेहमानों की छोटी होम पार्टी या पूजा के लिए हम स्वच्छ पैकिंग में गरम बल्क फ़ूड ट्रे भी डिलीवर करते हैं।',
          },
          {
            q: 'कितने दिन पहले बुकिंग करनी चाहिए?',
            a: 'जन्मदिन, पूजा और पारिवारिक समारोह के लिए कम से कम 5–7 दिन पहले और शादी-रिसेप्शन के लिए 3–4 सप्ताह पहले बुकिंग करना बेहतर रहता है।',
          },
          {
            q: 'आप पनवेल और नवी मुंबई के किन क्षेत्रों में सेवा देते हैं?',
            a: 'हमारी रसोई नेरे, पनवेल में है और हम पनवेल, न्यू पनवेल, खांदा कॉलोनी, कलंबोली, कामोठे, खारघर, उलवे और तलोजा MIDC में नियमित सेवा देते हैं।',
          },
          {
            q: 'क्या शादी के ऑर्डर से पहले फ़ूड टेस्टिंग की सुविधा मिलती है?',
            a: 'जी हाँ, 150+ प्लेट के विवाह या बड़े ऑर्डर के लिए आप व्हाट्सएप पर समय तय करके हमारी नेरे–पनवेल रसोई में सैंपल टेस्टिंग कर सकते हैं।',
          },
          {
            q: 'क्या सर्विंग स्टाफ़, बुफ़े काउंटर और क्रॉकरी शामिल होते हैं?',
            a: '50+ प्लेट के आयोजनों में स्टैंडर्ड बुफ़े सेटअप व चफ़िंग डिश शामिल होती हैं। यूनिफ़ॉर्म स्टाफ़, प्रीमियम क्रॉकरी, लाइव काउंटर और केले के पत्ते की सेवा आवश्यकता अनुसार जोड़ी जा सकती है।',
          },
          {
            q: 'आप 100% शुद्ध शाकाहारी और जैन भोजन की शुद्धता कैसे सुनिश्चित करते हैं?',
            a: 'हमारी रसोई पूर्णतः 100% शुद्ध शाकाहारी है—यहाँ कभी मांसाहार या अंडे नहीं आते। जैन और सात्विक पूजा ऑर्डर के लिए अलग बर्तन व बिना प्याज़-लहसुन के ताज़े मसाले उपयोग किए जाते हैं।',
          },
        ],
      },
    },

    /* ========================= MARATHI (मराठी) ========================= */
    mr: {
      locale: 'mr-IN',
      pageTitleIndex: 'सात्विक फूड्स अँड केटरिंग सर्व्हिसेस | पनवेलमधील शुद्ध शाकाहारी केटरिंग',
      pageDescIndex:
        'नेरे–पनवेल, नवी मुंबई येथे लग्न, पूजा, कॉर्पोरेट जेवण व कौटुंबिक समारंभांसाठी शुद्ध शाकाहारी, घरगुती चवीचे केटरिंग. आजच व्हॉट्सॲपवर कोटेशन मिळवा.',
      pageTitleLinks: 'क्विक लिंक्स | सात्विक फूड्स अँड केटरिंग सर्व्हिसेस',
      pageDescLinks:
        'सात्विक फूड्स अँड केटरिंग सर्व्हिसेस, नेरे–पनवेल यांच्याशी व्हॉट्सॲप, कॉल, मेनू व लोकेशनसाठी थेट संपर्क साधा.',
      a11y: {
        skipMain: 'मुख्य मजकुरावर जा',
        skipLinks: 'लिंक्सवर जा',
        openPhoto: 'फोटो पहा',
        starsOutOfFive: '५ पैकी स्टार',
      },
      brand: {
        fullName: 'सात्विक फूड्स अँड केटरिंग सर्व्हिसेस',
        shortName: 'सात्विक',
        subtitle: 'फूड्स अँड केटरिंग सर्व्हिसेस',
        tagline: 'शुद्ध शाकाहारी. घरगुती चव. प्रेमाने वाढलेले.',
        heroSubtext:
          'नेरे–पनवेल व नवी मुंबईमध्ये लग्न, पूजा, कॉर्पोरेट जेवण आणि कौटुंबिक समारंभांसाठी स्वच्छ, शुद्ध शाकाहारी केटरिंग सेवा.',
        demoNote: 'डेमो वेबसाइट – नमुना माहिती',
      },
      whatsappGreeting:
        'नमस्कार सात्विक फूड्स अँड केटरिंग सर्व्हिसेस, मला आमच्या आगामी कार्यक्रमासाठी शुद्ध शाकाहारी केटरिंगची माहिती हवी आहे.',
      nav: {
        about: 'आमच्याबद्दल',
        services: 'सेवा',
        menu: 'मेनू',
        gallery: 'गॅलरी',
        contact: 'संपर्क',
        quote: 'कोटेशन घ्या',
        languageLabel: 'भाषा निवडा',
      },
      mobileNav: {
        about: 'आमच्याबद्दल',
        whyUs: 'आम्हाला का निवडावे',
        services: 'आमच्या सेवा',
        menu: 'मेनू व पॅकेजेस',
        gallery: 'फोटो गॅलरी',
        reviews: 'ग्राहकांचे अभिप्राय',
        enquiry: 'कोटेशन मिळवा',
        contact: 'संपर्क व नकाशा',
        links: 'क्विक लिंक्स',
      },
      cta: {
        whatsappUs: 'व्हॉट्सॲप करा',
        enquire: 'चौकशी करा',
        enquireFor: 'चौकशी करा:',
      },
      hero: {
        location: 'नेरे–पनवेल, नवी मुंबई · १००% शुद्ध शाकाहारी',
        ctaPrimary: 'व्हॉट्सॲपवर कोटेशन मिळवा',
        ctaSecondary: 'मेनू पहा',
        imgAlt:
          'सात्विक फूड्स अँड केटरिंग सर्व्हिसेसने सजवलेला तांब्याची भांडी व झेंडूच्या फुलांचा शुद्ध शाकाहारी लग्न बुफे',
      },
      stats: {
        events: 'कार्यक्रम',
        years: 'वर्षांचा अनुभव',
        pureVeg: 'शुद्ध शाकाहारी',
        certified: 'प्रमाणित स्वयंपाकघर',
      },
      about: {
        kicker: 'आमची ओळख',
        title: 'प्रत्येक समारंभासाठी घरगुती शुद्धता आणि चव',
        p1: 'नेरे–पनवेलमध्ये स्थापन झालेल्या सात्विक फूड्स अँड केटरिंग सर्व्हिसेसची सुरुवात एका साध्या विश्वासातून झाली—प्रत्येक मंगल प्रसंगी घरच्या स्वयंपाकघरासारखे ताजे, रुचकर आणि सात्विक जेवण वाढणे. आमचा प्रत्येक पदार्थ १००% शुद्ध शाकाहारी स्वयंपाकघरात ताज्या भाज्या, शुद्ध साजूक तूप आणि मोजक्या मसाल्यांनी बनवला जातो.',
        p2: 'घरगुती सत्यनारायण पूजा असो, नवी मुंबईतील नियमित कॉर्पोरेट लंच असो किंवा ६०० पाहुण्यांचे भव्य लग्न रिसेप्शन—आमचे अनुभवी आचारी आणि नम्र कर्मचारी सर्व व्यवस्था सांभाळतात, ज्यामुळे तुम्ही निश्चिंतपणे पाहुण्यांचे आदरातिथ्य करू शकता.',
        meta1: '१००% शुद्ध शाकाहारी स्वयंपाकघर',
        meta2: 'जैन जेवणाची स्वतंत्र व्यवस्था',
        meta3: 'पनवेल व नवी मुंबईत सेवा',
        imgAlt:
          'तूप लावलेल्या गरम पोळ्या, वरण-तडका, मटार पनीर, कोशिंबीर आणि केशर खीर असलेले पारंपरिक पितळी शाकाहारी ताट',
      },
      why: {
        kicker: 'सात्विकचा विश्वास',
        title: 'कुटुंबे व कार्यालये आम्हाला का निवडतात',
        items: [
          {
            title: 'ताजे घटक',
            description:
              'दररोज सकाळी निवडलेल्या ताज्या हंगामी भाज्या, शुद्ध तूप आणि ताजे दळलेले मसाले.',
          },
          {
            title: 'स्वच्छ स्वयंपाकघर',
            description:
              'फक्त शाकाहारी स्वयंपाकाची स्वतंत्र भांडी, स्वच्छ किचन आणि हातमोजे घालून वाढणारा स्टाफ.',
          },
          {
            title: 'वेळेवर सेवा',
            description:
              'पनवेल व नवी मुंबईत वेळेआधी संपूर्ण मांडणी जेणेकरून प्रत्येक पाहुण्याला गरमागरम जेवण मिळेल.',
          },
          {
            title: 'आवडीनुसार मेनू',
            description:
              'तिखट-मिठाचे प्रमाण, पारंपरिक महाराष्ट्रीयन किंवा उत्तर भारतीय पदार्थ आणि जैन मेनू तुमच्या पसंतीनुसार.',
          },
        ],
      },
      servicesSection: {
        kicker: 'आमच्या सेवा',
        title: 'प्रत्येक शुभ कार्यासाठी शुद्ध शाकाहारी केटरिंग',
        subtitle:
          'कोणत्याही सेवेवरील "चौकशी करा" वर टॅप करून थेट व्हॉट्सॲपवर आमच्याशी संवाद साधा.',
        items: [
          {
            title: 'लग्न व स्वागत समारंभ',
            description:
              'अविस्मरणीय लग्नसोहळ्यासाठी भव्य शुद्ध शाकाहारी बुफे, लाईव्ह काउंटर्स आणि आदरयुक्त आदरातिथ्य.',
            whatsappText:
              'नमस्कार सात्विक फूड्स, मला लग्न व स्वागत समारंभ केटरिंगसाठी कोटेशन हवे आहे.',
          },
          {
            title: 'कॉर्पोरेट मासिक जेवण',
            description:
              'ऑफिस कर्मचाऱ्यांसाठी व मीटिंग्ससाठी वेळेवर, पौष्टिक आणि दररोज बदलणारा घरगुती लंच मेनू.',
            whatsappText:
              'नमस्कार सात्विक फूड्स, मला कॉर्पोरेट मासिक जेवण सेवेची माहिती हवी आहे.',
          },
          {
            title: 'वाढदिवस व कौटुंबिक समारंभ',
            description:
              'घरच्या आनंदसोहळ्यांसाठी सर्वांना आवडणारे स्टार्टर्स, मुख्य जेवण आणि पारंपरिक गोड पदार्थ.',
            whatsappText:
              'नमस्कार सात्विक फूड्स, मला वाढदिवस व कौटुंबिक समारंभाच्या केटरिंगबद्दल माहिती हवी आहे.',
          },
          {
            title: 'पूजा व धार्मिक कार्यक्रम',
            description:
              'पवित्र सात्विक महाप्रसाद, पुरणपोळीचे ताट आणि पारंपरिक केळीच्या पानावरील पंगत व्यवस्था.',
            whatsappText:
              'नमस्कार सात्विक फूड्स, मला पूजा व धार्मिक कार्यक्रमासाठी सात्विक जेवणाची चौकशी करायची आहे.',
          },
          {
            title: 'मोठ्या ऑर्डर्स / पार्टी ऑर्डर्स',
            description:
              'सोसायटी हॉल किंवा घरापर्यंत स्वच्छ पॅकिंगमध्ये गरमागरम बल्क फूड ट्रेची वेळेवर डिलिव्हरी.',
            whatsappText:
              'नमस्कार सात्विक फूड्स, मला बल्क / पार्टी ऑर्डर बुक करायची आहे.',
          },
          {
            title: 'जैन व बिना कांदा-लसूण मेनू',
            description:
              'स्वतंत्र भांड्यांमध्ये पूर्ण शुद्धतेने बनवलेले अस्सल जैन व बिना कांदा-लसूण सात्विक पदार्थ.',
            whatsappText:
              'नमस्कार सात्विक फूड्स, मला जैन व बिना कांदा-लसूण मेनूसाठी कोटेशन हवे आहे.',
          },
        ],
      },
      menuSection: {
        kicker: 'नमुना थाळी व बुफे मेनू',
        title: 'पारदर्शक प्रति-ताट पॅकेजेस',
        subtitle:
          'प्रत्येक पॅकेज महाराष्ट्रीयन, उत्तर भारतीय, गुजराती किंवा पूर्णतः जैन पसंतीनुसार बदलता येते.',
        mostPopular: 'सर्वाधिक लोकप्रिय',
        perPlate: 'ताट',
        note: 'किमान ५० ताटे. दर अंदाजे आहेत. मागणीनुसार सानुकूल व जैन मेनू उपलब्ध.',
        whatsappTemplate:
          'नमस्कार सात्विक फूड्स अँड केटरिंग सर्व्हिसेस, मला {name} पॅकेज ({price} प्रति ताट) बद्दल माहिती हवी आहे.',
        packages: [
          {
            name: 'सिल्व्हर',
            tagline: 'कौटुंबिक स्नेहभोजन, पूजा व सोसायटी कार्यक्रमांसाठी उत्तम',
            dishes: [
              'वेलकम ड्रिंक (कोकम सरबत किंवा जलजीरा)',
              '१ हंगामी सुकी भाजी (बटाटा जिरा / मिक्स व्हेज)',
              '१ स्वादिष्ट पनीर रस्सा भाजी (मटार पनीर / पनीर मसाला)',
              'वरण-तडका किंवा पारंपरिक गोड वरण',
              'वाफेवरचा जिरा राईस',
              'मऊ फुलके / चपाती किंवा गरमागरम पुरी',
              '१ गोड पदार्थ (गुलाबजामुन किंवा शिरा) + कोशिंबीर, पापड व लोणचे',
            ],
          },
          {
            name: 'गोल्ड',
            tagline: 'साखरपुडा, वाढदिवस व सणासुदीच्या समारंभांसाठी सर्वाधिक पसंतीचे',
            dishes: [
              'वेलकम ड्रिंक + २ गरम स्टार्टर्स (हराभरा कबाब व पनीर टिक्का)',
              '१ खास पनीर डिश (पनीर बटर मसाला / कढई पनीर)',
              '१ रस्सा भाजी + १ सुकी भाजी',
              'मंद आचेवर शिजवलेली दाल मखनी किंवा दाल फ्राय',
              'सुगंधी व्हेज पुलाव आणि बुंदी रायता',
              'ब्रेड्सचे प्रकार (बटर नान, फुलका व पुरी)',
              '२ गोड पदार्थ (गरम गुलाबजामुन व मूग डाळ हलवा) + हिरवी कोशिंबीर व पापड',
            ],
          },
          {
            name: 'प्लॅटिनम',
            tagline: 'लाईव्ह काउंटर्ससह संपूर्ण लग्न व रिसेप्शन शाही मेजवानी',
            dishes: [
              '२ वेलकम मॉकटेल्स + ३ खास शाकाहारी स्टार्टर्स',
              'ताज्या चटणीसह लाईव्ह चाट किंवा डोसा काउंटर',
              '२ शाही मुख्य भाज्या (शाही पनीर व मलाई कोफ्ता)',
              '१ पारंपरिक खास पदार्थ (पुरणपोळी / व्हेज कोल्हापुरी) + दाल मखनी',
              'केशर व्हेज दम बिर्याणी आणि बुरानी रायता',
              'लाईव्ह तंदूर ब्रेड्स (गार्लिक नान, लच्छा पराठा व फुलका)',
              '२ प्रीमियम मिठाई (केशर रसमलाई व गरम जिलेबी रबडी)',
              'ताजे फ्रूट सॅलड, भाजलेला पापड, लोणचे व मुखवास',
            ],
          },
        ],
      },
      gallerySection: {
        kicker: 'आमच्या स्वयंपाकघर व कार्यक्रमांमधून',
        title: 'आमच्या शुद्ध शाकाहारी मेजवानीची झलक',
        subtitle:
          'कोणताही फोटो मोठा पाहण्यासाठी व स्वाइप करण्यासाठी त्यावर टॅप करा.',
        items: [
          {
            alt: 'तांब्याच्या हांड्या व झेंडूच्या फुलांनी सजवलेला लग्न बुफे काउंटर',
            caption: 'लग्न बुफे मांडणी — चकचकीत तांब्याची भांडी व झेंडूची फुलांची सजावट',
          },
          {
            alt: 'पितळी भांड्यांमध्ये पनीर बटर मसाला, दाल मखनी, व्हेज दम बिर्याणी आणि बटर नान',
            caption: 'शाही उत्तर भारतीय मेजवानी — पनीर मखनी, दाल मखनी व व्हेज दम बिर्याणी',
          },
          {
            alt: 'हिरव्या केळीच्या पानावर पुरणपोळी, मोदक, श्रीखंड आणि वरण-भाताचे सात्विक पूजा जेवण',
            caption: 'पूजा व सात्विक पंगत — केळीच्या पानावर पुरणपोळी, मोदक, श्रीखंड व वरण-भात',
          },
          {
            alt: 'गुलाबजामुन, केशर रसमलाई, मोतीचूर लाडू आणि काजू कतलीची पारंपरिक मिठाई थाळी',
            caption: 'पारंपरिक मिठाई काउंटर — गरम गुलाबजामुन, रसमलाई, लाडू व काजू कतली',
          },
          {
            alt: 'तूप लावलेले फुलके, मटार पनीर, जिरा बटाटा आणि पिवळ्या डाळीचे घरगुती ताट',
            caption: 'घरगुती कॉर्पोरेट व कौटुंबिक थाळी — दररोज ताजी तयारी',
          },
          {
            alt: 'काजू केशर पुलाव, टम्म फुगलेल्या पुऱ्या, पनीर भाजी, रायता व पापडाचे उत्सव ताट',
            caption: 'समारंभाचे पारंपरिक ताट — केशर पुलाव, पुऱ्या व चविष्ट पनीर ग्रेव्ही',
          },
          {
            alt: 'सजवलेल्या टेबलवर पितळी वाटीत गरम गुलाबजामुन व उत्सवाचे पदार्थ',
            caption: 'संध्याकाळचे रिसेप्शन — गरम गुलाबजामुन आणि खास स्टार्टर्स',
          },
          {
            alt: 'केळीच्या पानावर तडका डाळ, काकडी कोशिंबीर, हिरवी चटणी आणि हंगामी भाजी',
            caption: 'ताजे हंगामी पदार्थ — तडका डाळ, मिक्स भाजी व पुदिना चटणी',
          },
          {
            alt: 'भाजलेले काजू, मनुका व पुदिन्याने सजवलेली सुगंधी केशर व्हेज दम बिर्याणी',
            caption: 'खास व्हेज दम बिर्याणी — लांब बासमती तांदूळ व भाजलेल्या काजूंसह',
          },
        ],
      },
      reviewsSection: {
        kicker: 'पाहुण्यांचे प्रेम',
        title: 'पनवेलमधील कुटुंबांचा विश्वास',
        items: [
          {
            name: 'स्नेहल व रोहित कुलकर्णी',
            eventType: 'लग्न रिसेप्शन · न्यू पनवेल',
            rating: 5,
            text: 'प्रत्येक पाहुण्याने पनीर मखनी, दाल मखनी आणि गरम गुलाबजामुनचे भरभरून कौतुक केले. संपूर्ण मांडणी अतिशय स्वच्छ आणि वेळेआधी तयार होती.',
          },
          {
            name: 'राजेश्वरी देशमुख',
            eventType: 'सत्यनारायण पूजा · नेरे, पनवेल',
            rating: 5,
            text: 'आम्ही १२० पाहुण्यांसाठी बिना कांदा-लसूण सात्विक मेनू बुक केला होता. पुरणपोळी, वरण-भात आणि श्रीखंड अगदी घरच्यासारखे शुद्ध व चविष्ट होते.',
          },
          {
            name: 'अमित मेहता',
            eventType: 'कॉर्पोरेट मासिक जेवण · तळोजा MIDC',
            rating: 5,
            text: 'दररोज वेळेवर डिलिव्हरी आणि संतुलित घरगुती जेवण ज्याची आमची संपूर्ण टीम वाट पाहते. वर्षभरापासून स्वच्छ पॅकिंग आणि कधीही उशीर नाही.',
          },
          {
            name: 'प्रिया व निलेश जोशी',
            eventType: '५० वा वाढदिवस डिनर · खारघर',
            rating: 5,
            text: 'सात्विक टीमने ज्येष्ठांसाठी कमी तिखट आणि स्वतंत्र जैन काउंटर अगदी सहज तयार केला. नम्र कर्मचारी आणि भरपूर वाढप यामुळे कार्यक्रम यशस्वी झाला.',
          },
        ],
      },
      enquiry: {
        kicker: 'त्वरित व्हॉट्सॲप कोटेशन',
        title: 'तुमचा मेनू आमच्यासोबत ठरवा',
        intro:
          'तुमच्या कार्यक्रमाची तारीख, अंदाजे पाहुणे आणि आवडते पदार्थ कळवा. "व्हॉट्सॲपवर कोटेशन पाठवा" वर टॅप केल्यावर तुमची माहिती व्यवस्थित संदेश रूपात व्हॉट्सॲपवर उघडेल आणि आम्ही त्वरित उत्तर देऊ.',
        highlight1: 'दररोज सकाळी ८:०० ते रात्री ९:०० त्वरित प्रतिसाद',
        highlight2: 'आवडीनुसार चव व बिना कांदा-लसूण काउंटर उपलब्ध',
        highlight3: 'थेट व्हॉट्सॲप संदेश — कोणतेही खाते किंवा स्पॅम नाही',
        labelName: 'पूर्ण नाव',
        placeholderName: 'उदा. स्नेहल कुलकर्णी',
        labelPhone: 'फोन / व्हॉट्सॲप नंबर',
        placeholderPhone: 'उदा. 98200 12345',
        labelEvent: 'कार्यक्रमाचा प्रकार',
        eventPlaceholder: 'कार्यक्रम निवडा',
        eventOptions: [
          'लग्न व स्वागत समारंभ',
          'कॉर्पोरेट मासिक जेवण',
          'वाढदिवस व कौटुंबिक समारंभ',
          'पूजा व धार्मिक कार्यक्रम',
          'मोठ्या ऑर्डर्स / पार्टी ऑर्डर्स',
          'जैन व बिना कांदा-लसूण मेनू',
          'इतर समारंभ',
        ],
        labelDate: 'कार्यक्रमाची तारीख',
        labelGuests: 'अंदाजे पाहुण्यांची संख्या',
        placeholderGuests: 'उदा. 150 (बुफे पॅकेजसाठी किमान ५० ताटे)',
        labelMessage: 'संदेश / मेनू पसंती',
        placeholderMessage:
          'पसंतीचे पॅकेज (सिल्व्हर / गोल्ड / प्लॅटिनम), पनवेल किंवा नवी मुंबईतील ठिकाण, जैन मेनू आवश्यकता इ.',
        submit: 'व्हॉट्सॲपवर कोटेशन पाठवा',
        errors: {
          name: 'कृपया तुमचे पूर्ण नाव लिहा (किमान २ अक्षरे).',
          phone: 'कृपया वैध १०-अंकी मोबाईल नंबर टाका.',
          eventType: 'कृपया कार्यक्रमाचा प्रकार निवडा.',
          date: 'कृपया कार्यक्रमाची तारीख निवडा.',
          guests: 'कृपया ५० ते ५,००० दरम्यान अंदाजे पाहुण्यांची संख्या टाका.',
        },
        feedbackTitle: 'तुमचा चौकशी संदेश व्हॉट्सॲपसाठी तयार आहे.',
        feedbackBody:
          'कोणतीही माहिती कोणत्याही सर्व्हरवर पाठवली गेली नाही. व्हॉट्सॲप आपोआप न उघडल्यास खालील बटणावर टॅप करा.',
        feedbackBtn: 'व्हॉट्सॲपवर उघडा',
        waIntro: 'नमस्कार सात्विक फूड्स अँड केटरिंग सर्व्हिसेस,\nमला केटरिंग कोटेशन हवे आहे:',
        waName: 'नाव',
        waPhone: 'फोन',
        waEvent: 'कार्यक्रम',
        waDate: 'तारीख',
        waGuests: 'अंदाजे पाहुणे',
        waNotes: 'सूचना / मेनू पसंती',
      },
      contactSection: {
        kicker: 'भेट द्या किंवा कॉल करा',
        title: 'नेरे–पनवेल व नवी मुंबईत सेवेसाठी तत्पर',
        labelAddress: 'किचन व कार्यालयाचा पत्ता',
        address: 'नेरे, पनवेल, नवी मुंबई, महाराष्ट्र ४१०२०६',
        labelHours: 'कामाची वेळ',
        hours: 'सोमवार–रविवार, सकाळी ८:०० – रात्री ९:००',
        labelPhone: 'फोन व व्हॉट्सॲप',
        labelEmail: 'ईमेल',
        allLinks: 'सर्व क्विक लिंक्स',
      },
      footer: {
        fssaiLabel: 'FSSAI परवाना क्र.:',
        quickLinks: 'क्विक लिंक्स',
        bioLinks: 'सोशल व बायो लिंक्स',
        connect: 'आमच्याशी जोडून घ्या',
        copyright: '© २०२६ सात्विक फूड्स अँड केटरिंग सर्व्हिसेस',
      },
      bio: {
        whatsapp: 'व्हॉट्सॲप करा',
        call: 'आता कॉल करा',
        menu: 'मेनू पहा',
        quote: 'कोटेशन घ्या',
        instagram: 'इंस्टाग्राम',
        facebook: 'फेसबुक',
        maps: 'गुगल मॅप्स',
        fullWebsite: 'पूर्ण वेबसाइट पहा',
      },
      menuActions: {
        shareWhatsApp: 'व्हॉट्सॲपवर मेनू शेअर करा',
        printPdf: 'मेनू PDF सेव्ह / प्रिंट करा',
        shareIntro: 'सात्विक फूड्स अँड केटरिंग सर्व्हिसेस (नेरे–पनवेल, नवी मुंबई) — १००% शुद्ध शाकाहारी पॅकेजेस:',
        shareFooter: 'किमान ५० ताटे (दर अंदाजे आहेत). जैन व सानुकूल मेनू उपलब्ध. कॉल/व्हॉट्सॲप:',
      },
      cuisineTabs: {
        all: 'सर्व पॅकेजेस',
        maharashtrian: 'महाराष्ट्रीयन',
        northIndian: 'उत्तर भारतीय',
        jain: 'जैन / बिना कांदा-लसूण',
        pooja: 'पूजा महाप्रसाद',
        startingFrom: 'अंदाजे दर',
        enquireMenu: 'या मेनूसाठी व्हॉट्सॲपवर चौकशी करा',
        spotlights: {
          maharashtrian: {
            title: 'पारंपरिक महाराष्ट्रीयन सणवार थाळी',
            price: '₹300 / ताट',
            summary: 'पनवेल व कोकणच्या अस्सल घरगुती चवीची पारंपरिक पंगत व उत्सवाची मेजवानी.',
            dishes: [
              'कोकम सरबत किंवा मसाला ताक',
              'कोथिंबीर वडी व बटाटा भजी',
              'साजूक तूप व लिंबासह वरण-भात',
              'मसाले भात व भरली वांगी (किंवा फ्लॉवर मटार)',
              'कटाच्या आमटीसह गरमागरम पुरणपोळी',
              'कोशिंबीर, कुरडई, भाजलेला पापड व आंब्याचे लोणचे',
              'केशर श्रीखंड किंवा उकडीचे मोदक (हंगामानुसार)',
            ],
            waText: 'नमस्कार सात्विक फूड्स, मला पारंपरिक महाराष्ट्रीयन सणवार थाळी मेनूसाठी कोटेशन हवे आहे.',
          },
          northIndian: {
            title: 'शाही उत्तर भारतीय बँक्वेट मेनू',
            price: '₹350 / ताट',
            summary: 'रिसेप्शन व पार्टीसाठी चविष्ट पनीर ग्रेव्ही, दाल मखनी, सुगंधी बिर्याणी व गरम तंदूर रोटी.',
            dishes: [
              'मिंट मोजितो किंवा फ्रेश लाईम सोडा',
              'हराभरा कबाब व तंदूरी पनीर टिक्का',
              'पनीर बटर मसाला व कढई व्हेज',
              'मंद आचेवर शिजवलेली दाल मखनी',
              'केशर व्हेज दम बिर्याणी आणि बुंदी रायता',
              'बटर नान, तंदूरी रोटी व मऊ फुलके',
              'गरम गुलाबजामुन व मूग डाळ हलवा',
            ],
            waText: 'नमस्कार सात्विक फूड्स, मला शाही उत्तर भारतीय बँक्वेट मेनूसाठी कोटेशन हवे आहे.',
          },
          jain: {
            title: 'संपूर्ण जैन व बिना कांदा-लसूण मेनू',
            price: '₹320 / ताट',
            summary: 'स्वतंत्र भांड्यांमध्ये कांदा, लसूण किंवा कंदमुळे न वापरता बनवलेले अस्सल रुचकर पदार्थ.',
            dishes: [
              'गुलाब सरबत किंवा जिरा ताक',
              'जैन पनीर टिक्का व क्रिस्पी कॉर्न कबाब',
              'जैन शाही पनीर (काजू-टोमॅटो ग्रेव्ही)',
              'काजू मटार किंवा भेंडी मसाला + दाल तडका',
              'तूप जिरा राईस किंवा ड्राय-फ्रूट पुलाव',
              'तूप लावलेले फुलके व टम्म फुगलेल्या पुऱ्या',
              'केशर रसमलाई किंवा गरम गुलाबजामुन',
            ],
            waText: 'नमस्कार सात्विक फूड्स, मला संपूर्ण जैन व बिना कांदा-लसूण मेनूसाठी कोटेशन हवे आहे.',
          },
          pooja: {
            title: 'सात्विक पूजा व धार्मिक महाप्रसाद जेवण',
            price: '₹260 / ताट',
            summary: 'सत्यनारायण पूजा, वास्तुशांती व धार्मिक कार्यक्रमांसाठी शुद्ध बिना कांदा-लसूण सात्विक जेवण.',
            dishes: [
              'पंचामृत व पारंपरिक केळीच्या पानावर पंगत',
              'ताज्या खोबऱ्याच्या चटणीसह साबुदाणा वडा',
              'सात्विक बटाटा भाजी व हंगामी सुकी भाजी',
              'शुद्ध गाईच्या तुपासह वरण-भात',
              'मऊ फुलके किंवा गरमागरम पुरी',
              'प्रसादाचा शिरा (रवा केसरी) व केशर खीर',
              'ताजी काकडी कोशिंबीर व भाजलेला पापड',
            ],
            waText: 'नमस्कार सात्विक फूड्स, मला सात्विक पूजा व धार्मिक महाप्रसाद जेवणासाठी कोटेशन हवे आहे.',
          },
        },
      },
      estimator: {
        kicker: 'झटपट बजेट कॅल्क्युलेटर',
        title: 'तुमच्या कार्यक्रमाचा अंदाजे खर्च मोजा',
        subtitle:
          'पॅकेज, पाहुण्यांची संख्या व अतिरिक्त काउंटर्स निवडा आणि तुमचा अंदाज थेट व्हॉट्सॲपवर पाठवा.',
        stepPackage: '१. पॅकेज निवडा',
        stepGuests: '२. पाहुण्यांची संख्या',
        platesUnit: 'ताटे',
        stepAddons: '३. अतिरिक्त सुविधा (प्रति ताट)',
        addons: {
          jain: 'जैन / बिना कांदा-लसूण काउंटर',
          liveCounter: 'लाईव्ह चाट किंवा डोसा काउंटर',
          bananaLeaf: 'पारंपरिक केळीच्या पानावर पंगत',
          staffCrockery: 'गणवेशधारी स्टाफ व क्रॉकरी',
        },
        selectedPkgLabel: 'निवडलेले पॅकेज',
        perPlateLabel: 'अंदाजे दर',
        guestsLabel: 'पाहुण्यांची संख्या',
        totalLabel: 'अंदाजे एकूण रक्कम',
        disclaimer: 'हा केवळ अंदाजे खर्च आहे. अंतिम दर मेनू व ठिकाणानुसार निश्चित होतील.',
        cta: 'हा अंदाज व्हॉट्सॲपवर पाठवा',
        waTitle: 'नमस्कार सात्विक फूड्स अँड केटरिंग सर्व्हिसेस,\nतुमच्या वेबसाइटवरील माझा केटरिंग बजेट अंदाज:',
        waPkg: 'पॅकेज',
        waGuests: 'अंदाजे पाहुणे',
        waAddons: 'निवडलेल्या सुविधा',
        waNone: 'कोणतेही नाही',
        waRate: 'अंदाजे दर',
        waTotal: 'अंदाजे एकूण रक्कम',
      },
      faqSection: {
        kicker: 'नेहमीचे प्रश्न',
        title: 'केटरिंगबद्दल वारंवार विचारले जाणारे प्रश्न',
        subtitle:
          'बुकिंग करण्यापूर्वी पनवेल व नवी मुंबईतील कुटुंबे आणि ऑफिसेस जे प्रश्न विचारतात त्याची उत्तरे.',
        items: [
          {
            q: 'केटरिंगसाठी किमान किती ताटांची ऑर्डर आवश्यक असते?',
            a: 'आमची बुफे पॅकेजेस किमान ५० ताटांपासून सुरू होतात. २५–४५ पाहुण्यांच्या घरगुती कार्यक्रमांसाठी किंवा पूजेसाठी आम्ही स्वच्छ पॅकिंगमध्ये गरम बल्क फूड ट्रे घरी पोहोचवतो.',
          },
          {
            q: 'कार्यक्रमाच्या किती दिवस आधी बुकिंग करावे?',
            a: 'वाढदिवस, पूजा व कौटुंबिक समारंभांसाठी किमान ५–७ दिवस आधी, तर लग्न व मोठ्या रिसेप्शनसाठी ३–४ आठवडे आधी बुकिंग करणे सोयीचे ठरते.',
          },
          {
            q: 'पनवेल व नवी मुंबईतील कोणत्या भागात तुम्ही सेवा देता?',
            a: 'आमचे स्वयंपाकघर नेरे, पनवेल येथे असून आम्ही पनवेल, न्यू पनवेल, खांदा कॉलनी, कळंबोली, कामोठे, खारघर, उलवे आणि तळोजा MIDC मध्ये नियमित सेवा देतो.',
          },
          {
            q: 'लग्नाच्या ऑर्डरपूर्वी फूड टेस्टिंगची सोय आहे का?',
            a: 'होय, १५०+ ताटांच्या लग्न किंवा मोठ्या ऑर्डरसाठी तुम्ही व्हॉट्सॲपवर वेळ ठरवून आमच्या नेरे–पनवेल किचनमध्ये सॅम्पल टेस्टिंग करू शकता.',
          },
          {
            q: 'वाढपी स्टाफ, बुफे काउंटर व क्रॉकरी पॅकेजमध्ये समाविष्ट असते का?',
            a: '५०+ ताटांच्या कार्यक्रमांसाठी स्टँडर्ड बुफे सेटअप व चॅफिंग डिशेस समाविष्ट असतात. गणवेशधारी वाढपी, प्रीमियम क्रॉकरी, लाईव्ह काउंटर्स व केळीच्या पानांची सेवा गरजेनुसार जोडता येते.',
          },
          {
            q: 'तुम्ही १००% शुद्ध शाकाहारी आणि जैन जेवणाची शुद्धता कशी जपता?',
            a: 'आमचे स्वयंपाकघर पूर्णतः १००% शुद्ध शाकाहारी आहे—येथे मांसाहार किंवा अंडी कधीही वापरली जात नाहीत. जैन व सात्विक पूजा ऑर्डर्ससाठी स्वतंत्र भांडी आणि बिना कांदा-लसूण ताजे मसाले वापरले जातात.',
          },
        ],
      },
    },
  },
};

(function initSatvikSite() {
  'use strict';

  const STORAGE_KEY = 'satvik_lang';
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let currentLang = SITE_CONFIG.defaultLanguage;
  let activeCuisine = 'all';
  let estimatorState = {
    pkgIndex: 1, // Gold (Most Popular) default
    guests: 150,
    addons: new Set(),
  };
  let swiperInstance = null;
  let lightboxInstance = null;
  let hasInitialBooted = false;

  function getTranslation(lang) {
    return SITE_CONFIG.translations[lang] || SITE_CONFIG.translations[SITE_CONFIG.defaultLanguage];
  }

  function resolveKey(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  function buildWhatsAppUrl(message) {
    const cleanNum = String(SITE_CONFIG.contact.whatsappNumber).replace(/[^\d]/g, '');
    const t = getTranslation(currentLang);
    const encoded = encodeURIComponent(message || t.whatsappGreeting);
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

  function detectInitialLanguage() {
    const supported = SITE_CONFIG.supportedLanguages;
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = (params.get('lang') || '').toLowerCase();
      if (supported.includes(urlLang)) {
        return urlLang;
      }
    } catch (_) {
      // Ignore URLSearchParams issues
    }

    try {
      const saved = (localStorage.getItem(STORAGE_KEY) || '').toLowerCase();
      if (supported.includes(saved)) {
        return saved;
      }
    } catch (_) {
      // Ignore storage access restrictions
    }

    return SITE_CONFIG.defaultLanguage;
  }

  function saveLanguagePreference(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors in private browsing
    }
  }

  /**
   * 1. Hydrate Non-Language-Specific Contact Info & Images
   */
  function hydrateStaticContactAndImages() {
    const { contact, social, images } = SITE_CONFIG;
    const t = getTranslation(currentLang);

    const textBindings = {
      'contact.phoneDisplay': contact.phoneDisplay,
      'contact.email': contact.email,
      'contact.fssai': contact.fssai,
      'social.instagramHandle': social.instagramHandle,
      'social.facebookHandle': social.facebookHandle,
    };

    document.querySelectorAll('[data-config-text]').forEach((el) => {
      const key = el.getAttribute('data-config-text');
      if (key && Object.prototype.hasOwnProperty.call(textBindings, key)) {
        el.textContent = textBindings[key];
      }
    });

    const hrefBindings = {
      whatsapp: buildWhatsAppUrl(t.whatsappGreeting),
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
      heroImg.setAttribute('alt', t.hero.imgAlt);
      heroImg.setAttribute('width', String(images.hero.width));
      heroImg.setAttribute('height', String(images.hero.height));
    }

    const aboutImg = document.querySelector('[data-config-img="about"]');
    if (aboutImg && images.about) {
      aboutImg.setAttribute('src', images.about.src);
      aboutImg.setAttribute('alt', t.about.imgAlt);
      aboutImg.setAttribute('width', String(images.about.width));
      aboutImg.setAttribute('height', String(images.about.height));
    }

    const mapIframe = document.querySelector('[data-config-iframe="maps"]');
    if (mapIframe && contact.mapsEmbedUrl && !mapIframe.getAttribute('src')) {
      mapIframe.setAttribute('src', contact.mapsEmbedUrl);
    }
  }

  /**
   * 2. Apply Translations to Static DOM Nodes, Meta Tags & Switcher Buttons
   */
  function applyStaticTranslations(lang) {
    const t = getTranslation(lang);
    document.documentElement.setAttribute('lang', lang);

    const isLinksPage = document.body.getAttribute('data-page') === 'links';
    document.title = isLinksPage ? t.pageTitleLinks : t.pageTitleIndex;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', isLinksPage ? t.pageDescLinks : t.pageDescIndex);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = key ? resolveKey(t, key) : null;
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = key ? resolveKey(t, key) : null;
      if (typeof val === 'string') {
        el.setAttribute('placeholder', val);
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    // Update Event Type select options while preserving index if user already chose one
    const eventSelect = document.getElementById('enquiry-event-type');
    if (eventSelect && Array.isArray(t.enquiry.eventOptions)) {
      const prevIndex = eventSelect.selectedIndex;
      eventSelect.innerHTML = [
        `<option value="">${escapeHtml(t.enquiry.eventPlaceholder)}</option>`,
        ...t.enquiry.eventOptions.map(
          (opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`
        ),
      ].join('');
      if (prevIndex > 0 && prevIndex <= t.enquiry.eventOptions.length) {
        eventSelect.selectedIndex = prevIndex;
      }
    }

    // Clear stale validation errors when switching languages
    document.querySelectorAll('.field-error').forEach((el) => {
      el.textContent = '';
    });
    document.querySelectorAll('.is-invalid').forEach((el) => {
      el.classList.remove('is-invalid');
      el.removeAttribute('aria-invalid');
    });
  }

  /**
   * 3. Sync JSON-LD FoodEstablishment Schema
   */
  function syncJsonLdSchema() {
    const schemaScript = document.getElementById('food-establishment-schema');
    if (!schemaScript) return;

    const { contact, social, images } = SITE_CONFIG;
    const t = getTranslation(currentLang);
    const baseUrl =
      window.location.origin && window.location.origin !== 'null'
        ? `${window.location.origin}${window.location.pathname.replace(/\/[^/]*$/, '/')}`
        : 'https://abhinavkmahaseth-boop.github.io/Satvik/';

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FoodEstablishment',
      name: t.brand.fullName,
      description: t.brand.heroSubtext,
      slogan: t.brand.tagline,
      inLanguage: ['en', 'hi', 'mr'],
      servesCuisine: [
        'Indian Vegetarian',
        'Maharashtrian Pure Veg',
        'North Indian Pure Veg',
        'Jain Food',
      ],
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
   * 4. Render Config-Driven Sections in Current Language
   */
  function aosAttrs(delay) {
    if (hasInitialBooted || prefersReducedMotion) return '';
    return ` data-aos="fade-up" data-aos-delay="${delay}"`;
  }

  function renderWhyChooseUs() {
    const container = document.getElementById('why-grid');
    if (!container) return;
    const t = getTranslation(currentLang);

    container.innerHTML = t.why.items
      .map((item, idx) => {
        const icon = SITE_CONFIG.whyIcons[idx] || 'leaf';
        return `
      <article class="why-card"${aosAttrs(idx * 75)}>
        <div class="icon-badge icon-badge--green" aria-hidden="true">
          <i data-lucide="${escapeHtml(icon)}"></i>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
      </article>
    `;
      })
      .join('');
  }

  function renderServices() {
    const container = document.getElementById('services-grid');
    if (!container) return;
    const t = getTranslation(currentLang);

    container.innerHTML = t.servicesSection.items
      .map((service, idx) => {
        const icon = SITE_CONFIG.serviceIcons[idx] || 'sparkles';
        const waUrl = buildWhatsAppUrl(service.whatsappText);
        return `
        <article class="service-card"${aosAttrs((idx % 3) * 75)}>
          <div class="icon-badge icon-badge--saffron" aria-hidden="true">
            <i data-lucide="${escapeHtml(icon)}"></i>
          </div>
          <h3>${escapeHtml(service.title)}</h3>
          <p>${escapeHtml(service.description)}</p>
          <a
            href="${escapeHtml(waUrl)}"
            class="service-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="${escapeHtml(t.cta.enquire)} — ${escapeHtml(service.title)}"
          >
            <span>${escapeHtml(t.cta.enquire)}</span>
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
    const t = getTranslation(currentLang);

    container.innerHTML = t.menuSection.packages
      .map((pkg, idx) => {
        const meta = SITE_CONFIG.packageMeta[idx] || { price: '₹250', popular: false };
        const waMsg = t.menuSection.whatsappTemplate
          .replace('{name}', pkg.name)
          .replace('{price}', meta.price);
        const waUrl = buildWhatsAppUrl(waMsg);
        const popularClass = meta.popular ? ' package-card--popular' : '';
        const popularBadge = meta.popular
          ? `<span class="package-badge">${escapeHtml(t.menuSection.mostPopular)}</span>`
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
        <article class="package-card${popularClass}"${aosAttrs(idx * 90)}>
          <div class="package-header">
            <div class="package-title-row">
              <h3>${escapeHtml(pkg.name)}</h3>
              ${popularBadge}
            </div>
            <p class="package-tagline">${escapeHtml(pkg.tagline)}</p>
            <div class="package-price">
              <span class="price-amount">${escapeHtml(meta.price)}</span>
              <span class="price-unit">/ ${escapeHtml(t.menuSection.perPlate)}</span>
            </div>
          </div>
          <ul class="package-list">
            ${dishesHtml}
          </ul>
          <div class="package-footer">
            <a
              href="${escapeHtml(waUrl)}"
              class="btn ${meta.popular ? 'btn--primary' : 'btn--outline-green'} btn--full"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>${escapeHtml(t.cta.enquireFor)} ${escapeHtml(pkg.name)}</span>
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
    const t = getTranslation(currentLang);

    container.innerHTML = SITE_CONFIG.images.gallery
      .map((imgMeta, idx) => {
        const copy = t.gallerySection.items[idx] || { alt: '', caption: '' };
        return `
      <a
        href="${escapeHtml(imgMeta.src)}"
        class="glightbox gallery-item"
        data-gallery="satvik-catering"
        data-glightbox="description: ${escapeHtml(copy.caption)}"${aosAttrs((idx % 3) * 60)}
        aria-label="${escapeHtml(t.a11y.openPhoto)}: ${escapeHtml(copy.caption)}"
      >
        <img
          src="${escapeHtml(imgMeta.src)}"
          alt="${escapeHtml(copy.alt)}"
          width="${imgMeta.width}"
          height="${imgMeta.height}"
          loading="lazy"
          decoding="async"
        />
        <span class="gallery-overlay" aria-hidden="true">
          <i data-lucide="zoom-in"></i>
        </span>
      </a>
    `;
      })
      .join('');
  }

  function renderTestimonials() {
    const container = document.getElementById('reviews-wrapper');
    if (!container) return;
    const t = getTranslation(currentLang);

    container.innerHTML = t.reviewsSection.items
      .map((review) => {
        const stars = Array.from({ length: review.rating })
          .map(() => '<i data-lucide="star" class="star-icon" aria-hidden="true"></i>')
          .join('');
        return `
        <div class="swiper-slide">
          <article class="review-card">
            <div class="review-stars" aria-label="${review.rating} ${escapeHtml(t.a11y.starsOutOfFive)}">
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
   * 4B. Cuisine Filter Tabs, Menu Share / Print, Budget Estimator & FAQ Accordion
   */
  function formatInr(amount) {
    try {
      return `₹${Number(amount).toLocaleString('en-IN')}`;
    } catch (_) {
      return `₹${amount}`;
    }
  }

  function renderCuisineTabs() {
    const tabsEl = document.getElementById('cuisine-tabs');
    if (!tabsEl) return;
    const ct = getTranslation(currentLang).cuisineTabs;
    const keys = ['all', 'maharashtrian', 'northIndian', 'jain', 'pooja'];

    tabsEl.innerHTML = keys
      .map((key) => {
        const isActive = activeCuisine === key;
        return `
        <button
          type="button"
          role="tab"
          class="cuisine-tab${isActive ? ' is-active' : ''}"
          data-cuisine="${key}"
          aria-selected="${isActive ? 'true' : 'false'}"
        >
          ${escapeHtml(ct[key])}
        </button>
      `;
      })
      .join('');

    tabsEl.querySelectorAll('.cuisine-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-cuisine');
        if (next && next !== activeCuisine) {
          activeCuisine = next;
          renderCuisineTabs();
          renderCuisineSpotlight();
          refreshIcons();
        }
      });
    });
  }

  function renderCuisineSpotlight() {
    const panel = document.getElementById('cuisine-spotlight');
    if (!panel) return;

    if (activeCuisine === 'all') {
      panel.hidden = true;
      panel.innerHTML = '';
      return;
    }

    const ct = getTranslation(currentLang).cuisineTabs;
    const spot = ct.spotlights && ct.spotlights[activeCuisine];
    if (!spot) {
      panel.hidden = true;
      return;
    }

    const waUrl = buildWhatsAppUrl(spot.waText);
    const dishesHtml = spot.dishes
      .map(
        (dish) => `
      <li>
        <i data-lucide="check" aria-hidden="true"></i>
        <span>${escapeHtml(dish)}</span>
      </li>
    `
      )
      .join('');

    panel.innerHTML = `
      <div class="spotlight-inner">
        <div class="spotlight-head">
          <div>
            <h3>${escapeHtml(spot.title)}</h3>
            <p>${escapeHtml(spot.summary)}</p>
          </div>
          <div class="spotlight-price">
            <span>${escapeHtml(ct.startingFrom)}</span>
            <strong>${escapeHtml(spot.price)}</strong>
          </div>
        </div>
        <ul class="spotlight-dishes">
          ${dishesHtml}
        </ul>
        <div class="spotlight-actions">
          <a href="${escapeHtml(waUrl)}" class="btn btn--primary" target="_blank" rel="noopener noreferrer">
            <i data-lucide="message-circle" aria-hidden="true"></i>
            <span>${escapeHtml(ct.enquireMenu)}</span>
          </a>
        </div>
      </div>
    `;
    panel.hidden = false;
  }

  function initMenuShareAndPrint() {
    const shareBtn = document.getElementById('share-menu-whatsapp');
    const printBtn = document.getElementById('print-menu-btn');

    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        const t = getTranslation(currentLang);
        const pkgs = t.menuSection.packages
          .map((pkg, idx) => {
            const meta = SITE_CONFIG.packageMeta[idx];
            return `• *${pkg.name}* — ${meta.price}/${t.menuSection.perPlate}: ${pkg.tagline}`;
          })
          .join('\n');

        const pageUrl =
          window.location.href && window.location.href.startsWith('http')
            ? `\n${window.location.href.split('#')[0]}#menu`
            : '';

        const shareMessage = [
          t.menuActions.shareIntro,
          '',
          pkgs,
          '',
          `${t.menuActions.shareFooter} ${SITE_CONFIG.contact.phoneDisplay}${pageUrl}`,
        ].join('\n');

        // wa.me/?text=... opens WhatsApp contact / family group picker directly
        const shareUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
        const link = document.createElement('a');
        link.href = shareUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
    }

    if (printBtn) {
      printBtn.addEventListener('click', () => {
        window.print();
      });
    }
  }

  function renderEstimator() {
    const pkgWrap = document.getElementById('estimator-packages');
    const addonsWrap = document.getElementById('estimator-addons');
    if (!pkgWrap || !addonsWrap) return;

    const t = getTranslation(currentLang);
    const est = t.estimator;

    pkgWrap.innerHTML = t.menuSection.packages
      .map((pkg, idx) => {
        const meta = SITE_CONFIG.packageMeta[idx];
        const active = estimatorState.pkgIndex === idx;
        return `
        <button
          type="button"
          role="radio"
          class="est-pkg-btn${active ? ' is-selected' : ''}"
          data-pkg-index="${idx}"
          aria-checked="${active ? 'true' : 'false'}"
        >
          <span class="est-pkg-name">${escapeHtml(pkg.name)}</span>
          <span class="est-pkg-price tabular-num">${escapeHtml(meta.price)}</span>
        </button>
      `;
      })
      .join('');

    pkgWrap.querySelectorAll('.est-pkg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        estimatorState.pkgIndex = Number(btn.getAttribute('data-pkg-index')) || 0;
        renderEstimator();
        updateEstimatorSummary();
      });
    });

    addonsWrap.innerHTML = SITE_CONFIG.estimatorAddons
      .map((addon) => {
        const checked = estimatorState.addons.has(addon.key);
        const label = est.addons[addon.key] || addon.key;
        return `
        <label class="est-addon-item${checked ? ' is-checked' : ''}">
          <input
            type="checkbox"
            value="${escapeHtml(addon.key)}"
            ${checked ? 'checked' : ''}
          />
          <span class="est-addon-text">${escapeHtml(label)}</span>
          <span class="est-addon-price tabular-num">+₹${addon.amount}</span>
        </label>
      `;
      })
      .join('');

    addonsWrap.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const key = cb.value;
        if (cb.checked) {
          estimatorState.addons.add(key);
        } else {
          estimatorState.addons.delete(key);
        }
        cb.closest('.est-addon-item')?.classList.toggle('is-checked', cb.checked);
        updateEstimatorSummary();
      });
    });

    updateEstimatorSummary();
  }

  function updateEstimatorSummary() {
    const pkgEl = document.getElementById('est-summary-pkg');
    const rateEl = document.getElementById('est-per-plate');
    const guestsEl = document.getElementById('est-guests-count');
    const totalEl = document.getElementById('est-total-amount');
    const ctaEl = document.getElementById('est-whatsapp-cta');
    if (!pkgEl || !rateEl || !guestsEl || !totalEl || !ctaEl) return;

    const t = getTranslation(currentLang);
    const est = t.estimator;
    const pkgMeta = SITE_CONFIG.packageMeta[estimatorState.pkgIndex] || SITE_CONFIG.packageMeta[1];
    const pkgCopy = t.menuSection.packages[estimatorState.pkgIndex] || t.menuSection.packages[1];

    let addonPerPlate = 0;
    const selectedAddonLabels = [];
    SITE_CONFIG.estimatorAddons.forEach((addon) => {
      if (estimatorState.addons.has(addon.key)) {
        addonPerPlate += addon.amount;
        selectedAddonLabels.push(`${est.addons[addon.key]} (+₹${addon.amount})`);
      }
    });

    const perPlate = pkgMeta.amount + addonPerPlate;
    const guests = Math.max(50, Math.min(1000, Number(estimatorState.guests) || 150));
    const total = perPlate * guests;

    pkgEl.textContent = `${pkgCopy.name} (${pkgMeta.price})`;
    rateEl.textContent = `${formatInr(perPlate)} / ${t.menuSection.perPlate}`;
    guestsEl.textContent = `${guests.toLocaleString('en-IN')} ${est.platesUnit}`;
    totalEl.textContent = formatInr(total);

    const waLines = [
      est.waTitle,
      '',
      `*${est.waPkg}:* ${pkgCopy.name} (${pkgMeta.price})`,
      `*${est.waGuests}:* ${guests}`,
      `*${est.waAddons}:* ${selectedAddonLabels.length ? selectedAddonLabels.join(', ') : est.waNone}`,
      `*${est.waRate}:* ${formatInr(perPlate)} / ${t.menuSection.perPlate}`,
      `*${est.waTotal}:* ${formatInr(total)}`,
    ];

    ctaEl.setAttribute('href', buildWhatsAppUrl(waLines.join('\n')));
  }

  function initEstimatorInputs() {
    const rangeInput = document.getElementById('estimator-guests-range');
    const numInput = document.getElementById('estimator-guests-input');
    if (!rangeInput || !numInput) return;

    const syncGuests = (val) => {
      const clamped = Math.max(50, Math.min(1000, Number(val) || 50));
      estimatorState.guests = clamped;
      rangeInput.value = String(clamped);
      numInput.value = String(clamped);
      updateEstimatorSummary();
    };

    rangeInput.addEventListener('input', () => syncGuests(rangeInput.value));
    numInput.addEventListener('input', () => {
      const raw = Number(numInput.value);
      if (!Number.isNaN(raw) && raw >= 50 && raw <= 1000) {
        estimatorState.guests = raw;
        rangeInput.value = String(raw);
        updateEstimatorSummary();
      }
    });
    numInput.addEventListener('blur', () => syncGuests(numInput.value));
  }

  function renderFaqAccordion() {
    const container = document.getElementById('faq-list');
    if (!container) return;
    const faqItems = getTranslation(currentLang).faqSection.items || [];

    container.innerHTML = faqItems
      .map(
        (item, idx) => `
      <div class="faq-item${idx === 0 ? ' is-open' : ''}">
        <button
          type="button"
          class="faq-trigger"
          aria-expanded="${idx === 0 ? 'true' : 'false'}"
          aria-controls="faq-panel-${idx}"
          id="faq-btn-${idx}"
        >
          <span>${escapeHtml(item.q)}</span>
          <i data-lucide="chevron-down" class="faq-chevron" aria-hidden="true"></i>
        </button>
        <div
          id="faq-panel-${idx}"
          class="faq-panel"
          role="region"
          aria-labelledby="faq-btn-${idx}"
          ${idx === 0 ? '' : 'hidden'}
        >
          <p>${escapeHtml(item.a)}</p>
        </div>
      </div>
    `
      )
      .join('');

    container.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!item || !panel) return;

        const isOpen = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        item.classList.toggle('is-open', !isOpen);
        panel.hidden = isOpen;
      });
    });

    syncFaqSchema(faqItems);
  }

  function syncFaqSchema(faqItems) {
    const script = document.getElementById('faq-schema');
    if (!script) return;
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    };
    script.textContent = JSON.stringify(schema, null, 2);
  }

  /**
   * 5. Language Switcher Controller
   */
  function setLanguage(lang, persist) {
    if (!SITE_CONFIG.supportedLanguages.includes(lang)) {
      lang = SITE_CONFIG.defaultLanguage;
    }
    currentLang = lang;
    if (persist) {
      saveLanguagePreference(lang);
    }

    applyStaticTranslations(lang);
    hydrateStaticContactAndImages();
    syncJsonLdSchema();
    renderWhyChooseUs();
    renderServices();
    renderCuisineTabs();
    renderCuisineSpotlight();
    renderPackages();
    renderEstimator();
    renderGallery();
    renderTestimonials();
    renderFaqAccordion();
    initDynamicLibraries();
  }

  function initLanguageSwitchers() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-lang');
        if (nextLang && nextLang !== currentLang) {
          setLanguage(nextLang, true);
        }
      });
    });
  }

  /**
   * 6. Sticky Header & Mobile Full-Screen Menu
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
   * 7. Trust Strip Count-Up Animation on Scroll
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
   * 8. Enquiry Form Validation & Localized WhatsApp Redirect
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
      const errMsgs = getTranslation(currentLang).enquiry.errors;

      if (key === 'name' && val.length < 2) {
        setFieldError(input, errMsgs.name);
        return false;
      }

      if (key === 'phone') {
        const digits = val.replace(/\D/g, '');
        const isValidIndian =
          (digits.length === 10 && /^[6-9]/.test(digits)) ||
          (digits.length === 12 && digits.startsWith('91') && /^[6-9]/.test(digits.slice(2)));
        if (!isValidIndian) {
          setFieldError(input, errMsgs.phone);
          return false;
        }
      }

      if (key === 'eventType' && !val) {
        setFieldError(input, errMsgs.eventType);
        return false;
      }

      if (key === 'date' && !val) {
        setFieldError(input, errMsgs.date);
        return false;
      }

      if (key === 'guests') {
        const count = Number(val);
        if (!val || Number.isNaN(count) || count < 50 || count > 5000) {
          setFieldError(input, errMsgs.guests);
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
      const t = getTranslation(currentLang);
      const eq = t.enquiry;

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
        ? new Date(`${dateVal}T00:00:00`).toLocaleDateString(t.locale, {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })
        : dateVal;

      const lines = [
        eq.waIntro,
        '',
        `*${eq.waName}:* ${nameVal}`,
        `*${eq.waPhone}:* ${phoneVal}`,
        `*${eq.waEvent}:* ${eventVal}`,
        `*${eq.waDate}:* ${formattedDate}`,
        `*${eq.waGuests}:* ${guestsVal}`,
      ];

      if (msgVal) {
        lines.push(`*${eq.waNotes}:* ${msgVal}`);
      }

      const waUrl = buildWhatsAppUrl(lines.join('\n'));

      if (feedbackBox) {
        feedbackBox.innerHTML = `
          <div class="feedback-content">
            <strong>${escapeHtml(eq.feedbackTitle)}</strong>
            <p>${escapeHtml(eq.feedbackBody)}</p>
            <a href="${escapeHtml(waUrl)}" class="btn btn--green btn--sm" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(eq.feedbackBtn)}
            </a>
          </div>
        `;
        feedbackBox.hidden = false;
      }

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
   * 9. Keep Floating WhatsApp Button Clear of Form Submit & Footer Links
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
   * 10. Initialise / Re-Initialise CDN Libraries (Lucide, GLightbox, Swiper, AOS)
   */
  function initDynamicLibraries() {
    refreshIcons();

    if (lightboxInstance && typeof lightboxInstance.destroy === 'function') {
      lightboxInstance.destroy();
      lightboxInstance = null;
    }
    if (typeof window.GLightbox === 'function' && document.querySelector('.glightbox')) {
      lightboxInstance = window.GLightbox({
        selector: '.glightbox',
        touchNavigation: true,
        loop: true,
        zoomable: true,
        closeOnOutsideClick: true,
      });
    }

    if (swiperInstance && typeof swiperInstance.destroy === 'function') {
      swiperInstance.destroy(true, true);
      swiperInstance = null;
    }
    if (typeof window.Swiper === 'function' && document.querySelector('.reviews-swiper')) {
      swiperInstance = new window.Swiper('.reviews-swiper', {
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

    if (!hasInitialBooted && window.AOS && typeof window.AOS.init === 'function') {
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
    const initialLang = detectInitialLanguage();
    setLanguage(initialLang, false);
    hasInitialBooted = true;
    initLanguageSwitchers();
    initMenuShareAndPrint();
    initEstimatorInputs();
    initNavigation();
    initTrustCountUp();
    initEnquiryForm();
    initFloatingWhatsAppSafety();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

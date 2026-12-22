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
  /* Public address of the site, used for canonical links and structured data.
     Change it (and re-run tools/build.py) when the client's own domain goes live. */
  siteUrl: 'https://abhinavkmahaseth-boop.github.io/Satvik/',
  defaultLanguage: 'en',
  supportedLanguages: ['en', 'hi', 'mr'],

  /**
   * DEMO MODE
   * While `enabled` is true the site treats every contact detail below as SAMPLE data:
   *  - no link ever points to the sample phone, WhatsApp, email or social accounts;
   *  - enquiries are shown as a local message preview instead of opening WhatsApp;
   *  - sample reviews and FAQ answers are labelled, and structured data omits unverified facts.
   * To go live: enter the real details in `contact` and `social`, then set `enabled: false`.
   * The WhatsApp flow switches on only when `contact.whatsappNumber` is a valid Indian
   * mobile number (91 followed by 10 digits starting 6–9) that is not the sample number.
   */
  demo: {
    enabled: true,
    sampleWhatsappNumbers: ['919000000000'],
  },

  /**
   * Set to true only after the owner has supplied real content:
   *  - reviews: genuine customer reviews (with permission) replace the samples;
   *  - faq: the FAQ answers describe the business's actual policies.
   * Sample reviews are never shown on a live site; FAQ structured data is added only when faq is verified.
   */
  verified: {
    reviews: false,
    faq: false,
  },

  brand: {
    name: 'Satvik Foods and Catering Services',
    copyrightYear: '2026',
  },

  /* SAMPLE contact data — hidden from visitors while demo.enabled is true. */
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
    heroThali: { src: 'assets/images/about-thali.webp', width: 1200, height: 900 },
    wedding: { src: 'assets/images/hero-catering.webp', width: 1600, height: 900 },
    about: { src: 'assets/images/gallery-03-sattvik-leaf.webp', width: 960, height: 720 },
    /* Gallery photos in SITE_CONFIG.translations.<lang>.gallerySection.items order. */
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

  /* Which gallery photos the curated grid shows, by index (gallery-05 repeats the hero thali). */
  galleryFeatured: [0, 2, 1, 3, 5, 7],

  /**
   * Occasions (event types). Order = display order. `icon` is a symbol id in
   * assets/images/icons.svg. Copy lives in translations.<lang>.ui.occasions.items.
   */
  occasions: [
    { key: 'wedding', icon: 'i-mandap' },
    { key: 'pooja', icon: 'i-diya' },
    { key: 'family', icon: 'i-thali' },
    { key: 'corporate', icon: 'i-tiffin' },
    { key: 'bulk', icon: 'i-handi' },
  ],
  /* Dietary preferences are separate from event types and never change the price. */
  diets: ['none', 'jain', 'noOnionGarlic'],

  /* Guest limits: the calculator quotes 50–1,000; custom enquiries accept up to 5,000. */
  guestLimits: { min: 50, estimateMax: 1000, enquiryMax: 5000, defaultGuests: 150 },
  packageMeta: [
    /* SAMPLE per-plate rates. `suggested` marks the package highlighted by default. */
    { key: 'silver', price: '₹250', amount: 250, suggested: false },
    { key: 'gold', price: '₹350', amount: 350, suggested: true },
    { key: 'platinum', price: '₹500', amount: 500, suggested: false },
  ],
  /* SAMPLE optional extras, charged per plate only when the visitor ticks them. */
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
      /* Redesign copy (hero, occasions, wedding, planner, enquiry, demo notices). */
      ui: {
        brand: { sub: 'Pure veg · Panvel' },
        nav: {
          home: 'Satvik — home',
          occasions: 'Occasions',
          weddings: 'Weddings',
          menu: 'Packages',
          plan: 'Plan',
          gallery: 'Gallery',
          faq: 'FAQ',
          contact: 'Contact',
          planCta: 'Plan my menu',
          enquire: 'Send an enquiry',
          enquireShort: 'Enquire',
          openMenu: 'Open menu',
          closeMenu: 'Close menu',
          menuTitle: 'Menu',
          languageGroup: 'Choose language',
        },
        hero: {
          eyebrow: 'Pure vegetarian catering in Nere–Panvel and Navi Mumbai',
          title: 'A feast for every occasion.',
          lead: 'From a family pooja to a wedding buffet or office lunch, plan a meal for your guests.',
          primary: 'Plan my menu',
          secondary: 'Explore packages',
          imgAlt: 'Brass thali with phulka, dal, paneer sabzi, raita and kheer',
        },
        occasions: {
          kicker: 'Occasions',
          title: 'What are you celebrating?',
          lead: 'Choose an occasion to start your plan. You can change it at any time.',
          planFor: 'Plan a menu for {occasion}',
          items: {
            wedding: { title: 'Weddings & receptions', desc: 'Buffets and live counters for the wedding feast.' },
            pooja: { title: 'Poojas & religious events', desc: 'Sattvik prasad meals and banana-leaf dining.' },
            family: { title: 'Family celebrations', desc: 'Birthdays, anniversaries and get-togethers at home or in a hall.' },
            corporate: { title: 'Office & corporate meals', desc: 'Office lunches, meetings and monthly meal plans.' },
            bulk: { title: 'Bulk & party orders', desc: 'Hot food in trays for society halls and house parties.' },
            other: { title: 'Another occasion', desc: '' },
          },
          dietTitle: 'Jain or no onion, no garlic',
          dietLead:
            'A dietary preference, not an event type, so it goes with any occasion. Choosing it adds nothing to the price; a dedicated counter is a separate optional extra.',
          planWith: 'Plan with: {diet}',
        },
        diets: {
          none: 'Standard pure veg',
          jain: 'Jain',
          noOnionGarlic: 'No onion, no garlic',
        },
        wedding: {
          kicker: 'Weddings & receptions',
          title1: 'Your wedding,',
          title2: 'beautifully served.',
          lead: 'Buffets, live counters and a menu shaped around both families. Start with your guest count and build the rest from there.',
          cta: 'Plan my wedding menu',
          imgAlt: 'Wedding buffet with polished copper serving vessels and marigold garlands',
        },
        packages: {
          kicker: 'Packages',
          title: 'Three menus, one simple price per plate.',
          lead: 'Every package can be adapted to Maharashtrian, North Indian or Jain preferences.',
          suggested: 'Suggested',
          perPlate: 'per plate',
          choose: 'Choose {name}',
          chosen: '{name} chosen',
          sampleNote: 'Sample menus and indicative prices. Minimum 50 guests.',
          share: 'Share menu',
          print: 'Save / print menu',
          cuisineTitle: 'Looking for a particular style?',
          tabsLabel: 'Menus by cuisine',
          spotlightFrom: 'Indicative from',
          spotlightPlan: 'Use this menu in my enquiry',
          spotlightAdded: 'Added to your enquiry',
          shareIntro: 'Satvik Foods and Catering Services — sample pure-veg packages (Nere–Panvel, Navi Mumbai):',
          shareFooter: 'Sample menus with indicative prices. Minimum 50 guests.',
        },
        planner: {
          kicker: 'Plan your menu',
          title: 'Build a sample estimate.',
          lead: 'Choose an occasion, guests, package and any extras. The estimate updates as you go.',
          stepOccasion: 'Occasion',
          stepGuests: 'Guests',
          stepPackage: 'Package',
          stepAddons: 'Optional extras, per plate',
          occasionLabel: 'Occasion',
          occasionPlaceholder: 'Choose an occasion',
          dietLabel: 'Dietary preference',
          guestsLabel: 'Number of guests',
          decrease: '10 fewer guests',
          increase: '10 more guests',
          guestsRange: 'Guests slider',
          guestsHint: 'Whole guests, from 50 to 1,000.',
          errEmpty: 'Enter the number of guests.',
          errWhole: 'Enter a whole number of guests, such as 155.',
          errMin: 'Estimates start at 50 guests.',
          errMax: 'Estimates go up to 1,000 guests.',
          customLink: 'Send a custom enquiry',
          summaryTitle: 'Your sample estimate',
          occasion: 'Occasion',
          guests: 'Guests',
          package: 'Package',
          baseRate: 'Base rate',
          extras: 'Extras',
          none: 'None',
          notChosen: 'Not chosen',
          perPlate: 'Per-plate rate',
          total: 'Indicative total',
          perPlateUnit: 'per plate',
          disclaimer:
            'Indicative sample estimate: guests × (base rate + selected extras). No taxes, delivery fees or discounts are included. This is not a booking or a final quote.',
          invalid: 'Enter a whole number of guests from 50 to 1,000 to see an estimate.',
          continue: 'Continue to enquiry',
        },
        about: {
          kicker: 'Our story',
          title: 'Cooked the way a family kitchen cooks for a festival.',
          body: 'Satvik is a pure-vegetarian caterer based in Nere–Panvel, cooking for homes, halls and offices across Panvel and Navi Mumbai. Menus are planned around your guests, from a small pooja to a full wedding buffet.',
          imgAlt: 'Maharashtrian sattvik meal on a banana leaf with puran poli, modak and varan bhat',
        },
        why: { title: 'What we take care of' },
        gallery: {
          kicker: 'From the kitchen',
          title: 'A glimpse of the table',
          lead: 'Sample photographs. Tap a photo to see it larger.',
        },
        reviews: {
          kicker: 'Guest notes',
          title: 'What a good meal leaves behind',
        },
        enquiry: {
          kicker: 'Enquiry',
          title: 'Send us your plan.',
          lead: 'Check your details, then preview the message before anything is sent.',
          notBooking: 'An enquiry is not a booking. Availability and the final menu are confirmed only in reply.',
          guestsLabel: 'Guests',
          guestsHint: '50 to 5,000 guests. Estimates cover up to 1,000.',
          notesLabel: 'Notes',
          notesPlaceholder: 'Venue area, timing, favourite dishes, anything else we should know',
          estimateTitle: 'Your sample estimate',
          estimateNone: 'No estimate added. Build one in the planner, or send your enquiry without it.',
          estimateOutOfRange:
            'Your guest count is outside the 50–1,000 calculator range, so no estimate will be included. We will reply with a custom quote.',
          estimateInvalid: 'Your guest count needs fixing before an estimate can be included.',
          addEstimate: 'Add an estimate in the planner',
          removeEstimate: 'Remove estimate',
          editPlan: 'Change in planner',
          menuInterest: 'Menu of interest',
          removeMenu: 'Remove menu',
          preview: 'Preview message',
          previewTitle: 'Message preview',
          previewLead: 'This is the message that would be sent. Nothing has been sent yet.',
          openWa: 'Open WhatsApp to send',
          copy: 'Copy message',
          copied: 'Message copied.',
          copyFailed: 'Copying is not available here. Select the text above to copy it.',
          edit: 'Edit details',
          privacyNote: 'When you preview, we save these details to reply to your enquiry and plan your event. We never sell them.',
          saving: 'Saving your enquiry…',
          saved: 'Your enquiry has been saved. Satvik will reply to confirm availability and the menu.',
          saveFailed: 'We could not save your enquiry online. Please send the message below so it reaches us.',
          rateLimited: 'Too many enquiries from this number in the last hour. Please try again later.',
          availability: {
            checking: 'Checking this date…',
            open: 'This date currently has availability.',
            limited: 'This date is filling up — enquire soon.',
            full: 'This date looks fully booked. You can still enquire or choose another date.',
            closed: 'This date is too soon to plan online. Please enquire and we will check.',
          },
          errors: {
            occasion: 'Choose an occasion.',
            guests: 'Enter a whole number of guests from 50 to 5,000.',
            date: 'Choose today or a later date.',
          },
          wa: {
            intro: 'Hello Satvik Foods and Catering Services,\nI would like to enquire about catering:',
            name: 'Name',
            phone: 'Phone',
            occasion: 'Occasion',
            date: 'Event date',
            guests: 'Guests',
            diet: 'Dietary preference',
            menu: 'Menu of interest',
            estimate: 'Sample estimate from your website',
            package: 'Package',
            extras: 'Extras',
            rate: 'Per-plate rate',
            total: 'Indicative total',
            customQuote: 'Please share a custom quote for this guest count.',
            notes: 'Notes',
            closing: 'I understand this is an enquiry, not a confirmed booking.',
          },
        },
        contact: {
          kicker: 'Contact',
          title: 'Serving Nere–Panvel and Navi Mumbai',
          areaLabel: 'Service area',
          area: 'Nere–Panvel and Navi Mumbai',
          detailsLabel: 'Phone, WhatsApp and email',
          mapTitle: 'Map of Nere, Panvel, Navi Mumbai',
        },
        demo: {
          banner: 'Demo website: sample menus, prices and reviews. Messages are previewed but not sent.',
          sampleReviews: 'Sample reviews for demonstration — not from real customers.',
          sampleFaq: 'Sample answers for demonstration.',
          contactHidden: 'Shown here once the business confirms them.',
          draftTitle: 'Demo website',
          draftBody:
            'Sending is switched off because no business WhatsApp number has been confirmed. You can copy the message to see how it works.',
        },
        links: {
          lead: 'Pure vegetarian catering in Nere–Panvel and Navi Mumbai',
          plan: 'Plan my menu',
          packages: 'See packages',
          wedding: 'Wedding menus',
          enquire: 'Send an enquiry',
          gallery: 'Photo gallery',
          maps: 'Nere–Panvel on the map',
          whatsapp: 'WhatsApp',
          call: 'Call',
          site: 'Visit the full website',
        },
      },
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
        services: 'Our services',
        wedding: 'Wedding catering in Panvel',
        pooja: 'Pooja & Jain catering',
        corporate: 'Office meals in Navi Mumbai',
        legal: 'Policies',
        privacy: 'Privacy policy',
        terms: 'Terms of service',
        refunds: 'Cancellation & refunds',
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
      /* नए डिज़ाइन की सामग्री */
      ui: {
        brand: { sub: 'शुद्ध शाकाहारी · पनवेल' },
        nav: {
          home: 'सात्विक — मुखपृष्ठ',
          occasions: 'अवसर',
          weddings: 'शादी',
          menu: 'पैकेज',
          plan: 'योजना',
          gallery: 'गैलरी',
          faq: 'सवाल-जवाब',
          contact: 'संपर्क',
          planCta: 'मेरा मेनू बनाएँ',
          enquire: 'पूछताछ भेजें',
          enquireShort: 'पूछताछ',
          openMenu: 'मेनू खोलें',
          closeMenu: 'मेनू बंद करें',
          menuTitle: 'मेनू',
          languageGroup: 'भाषा चुनें',
        },
        hero: {
          eyebrow: 'नेरे–पनवेल और नवी मुंबई में शुद्ध शाकाहारी कैटरिंग',
          title: 'हर अवसर के लिए एक दावत।',
          lead: 'घर की पूजा से लेकर शादी के बुफ़े या ऑफ़िस लंच तक, अपने मेहमानों के लिए भोजन की योजना बनाएँ।',
          primary: 'मेरा मेनू बनाएँ',
          secondary: 'पैकेज देखें',
          imgAlt: 'फुलका, दाल, पनीर सब्ज़ी, रायता और खीर के साथ पीतल की थाली',
        },
        occasions: {
          kicker: 'अवसर',
          title: 'आप क्या मना रहे हैं?',
          lead: 'योजना शुरू करने के लिए अवसर चुनें। आप इसे कभी भी बदल सकते हैं।',
          planFor: '{occasion} के लिए मेनू बनाएँ',
          items: {
            wedding: { title: 'शादी व रिसेप्शन', desc: 'शादी की दावत के लिए बुफ़े और लाइव काउंटर।' },
            pooja: { title: 'पूजा व धार्मिक आयोजन', desc: 'सात्विक प्रसाद भोजन और केले के पत्ते पर भोजन।' },
            family: { title: 'पारिवारिक समारोह', desc: 'घर या हॉल में जन्मदिन, सालगिरह और मिलन समारोह।' },
            corporate: { title: 'ऑफ़िस व कॉर्पोरेट भोजन', desc: 'ऑफ़िस लंच, मीटिंग और मासिक भोजन योजना।' },
            bulk: { title: 'बल्क व पार्टी ऑर्डर', desc: 'सोसायटी हॉल और घर की पार्टियों के लिए ट्रे में गरम भोजन।' },
            other: { title: 'अन्य अवसर', desc: '' },
          },
          dietTitle: 'जैन या बिना प्याज़-लहसुन',
          dietLead:
            'यह भोजन की पसंद है, आयोजन का प्रकार नहीं, इसलिए किसी भी अवसर के साथ चुनी जा सकती है। इसे चुनने से कीमत नहीं बढ़ती; अलग काउंटर एक वैकल्पिक अतिरिक्त सेवा है।',
          planWith: 'इसके साथ योजना: {diet}',
        },
        diets: {
          none: 'सामान्य शुद्ध शाकाहारी',
          jain: 'जैन',
          noOnionGarlic: 'बिना प्याज़-लहसुन',
        },
        wedding: {
          kicker: 'शादी व रिसेप्शन',
          title1: 'आपकी शादी,',
          title2: 'सुंदरता से परोसी गई।',
          lead: 'बुफ़े, लाइव काउंटर और दोनों परिवारों की पसंद से बना मेनू। मेहमानों की संख्या से शुरुआत करें, बाकी योजना वहीं से आगे बढ़ेगी।',
          cta: 'मेरी शादी का मेनू बनाएँ',
          imgAlt: 'तांबे के चमकते बर्तनों और गेंदे की मालाओं से सजा शादी का बुफ़े',
        },
        packages: {
          kicker: 'पैकेज',
          title: 'तीन मेनू, प्रति प्लेट एक सीधी कीमत।',
          lead: 'हर पैकेज को महाराष्ट्रीयन, उत्तर भारतीय या जैन पसंद के अनुसार बदला जा सकता है।',
          suggested: 'सुझाया गया',
          perPlate: 'प्रति प्लेट',
          choose: '{name} चुनें',
          chosen: '{name} चुना गया',
          sampleNote: 'सैंपल मेनू और अनुमानित कीमतें। कम से कम 50 मेहमान।',
          share: 'मेनू शेयर करें',
          print: 'मेनू सेव / प्रिंट करें',
          cuisineTitle: 'कोई खास शैली चाहिए?',
          tabsLabel: 'व्यंजन शैली के अनुसार मेनू',
          spotlightFrom: 'अनुमानित शुरुआत',
          spotlightPlan: 'यह मेनू मेरी पूछताछ में जोड़ें',
          spotlightAdded: 'आपकी पूछताछ में जोड़ा गया',
          shareIntro: 'सात्विक फ़ूड्स एंड कैटरिंग सर्विसेज़ — सैंपल शुद्ध शाकाहारी पैकेज (नेरे–पनवेल, नवी मुंबई):',
          shareFooter: 'सैंपल मेनू और अनुमानित कीमतें। कम से कम 50 मेहमान।',
        },
        planner: {
          kicker: 'अपना मेनू बनाएँ',
          title: 'एक सैंपल अनुमान तैयार करें।',
          lead: 'अवसर, मेहमान, पैकेज और अतिरिक्त सेवाएँ चुनें। अनुमान साथ-साथ बदलता रहेगा।',
          stepOccasion: 'अवसर',
          stepGuests: 'मेहमान',
          stepPackage: 'पैकेज',
          stepAddons: 'वैकल्पिक अतिरिक्त सेवाएँ, प्रति प्लेट',
          occasionLabel: 'अवसर',
          occasionPlaceholder: 'अवसर चुनें',
          dietLabel: 'भोजन की पसंद',
          guestsLabel: 'मेहमानों की संख्या',
          decrease: '10 मेहमान कम',
          increase: '10 मेहमान ज़्यादा',
          guestsRange: 'मेहमानों का स्लाइडर',
          guestsHint: 'पूरी संख्या, 50 से 1,000 मेहमान।',
          errEmpty: 'मेहमानों की संख्या लिखें।',
          errWhole: 'मेहमानों की पूरी संख्या लिखें, जैसे 155।',
          errMin: 'अनुमान 50 मेहमानों से शुरू होता है।',
          errMax: 'अनुमान 1,000 मेहमानों तक है।',
          customLink: 'अलग पूछताछ भेजें',
          summaryTitle: 'आपका सैंपल अनुमान',
          occasion: 'अवसर',
          guests: 'मेहमान',
          package: 'पैकेज',
          baseRate: 'मूल दर',
          extras: 'अतिरिक्त',
          none: 'कोई नहीं',
          notChosen: 'नहीं चुना',
          perPlate: 'प्रति प्लेट दर',
          total: 'अनुमानित कुल',
          perPlateUnit: 'प्रति प्लेट',
          disclaimer:
            'सैंपल अनुमान: मेहमान × (मूल दर + चुनी गई अतिरिक्त सेवाएँ)। इसमें कोई टैक्स, डिलीवरी शुल्क या छूट शामिल नहीं है। यह बुकिंग या अंतिम कोटेशन नहीं है।',
          invalid: 'अनुमान देखने के लिए 50 से 1,000 के बीच मेहमानों की पूरी संख्या लिखें।',
          continue: 'पूछताछ की ओर बढ़ें',
        },
        about: {
          kicker: 'हमारी कहानी',
          title: 'वैसा ही पकाया, जैसा घर की रसोई त्योहार पर पकाती है।',
          body: 'सात्विक नेरे–पनवेल का शुद्ध शाकाहारी कैटरर है, जो पनवेल और नवी मुंबई में घरों, हॉल और ऑफ़िसों के लिए भोजन बनाता है। छोटी पूजा से लेकर पूरे शादी के बुफ़े तक, मेनू आपके मेहमानों को ध्यान में रखकर तय होता है।',
          imgAlt: 'केले के पत्ते पर पूरन पोली, मोदक और वरण भात के साथ महाराष्ट्रीयन सात्विक भोजन',
        },
        why: { title: 'हम किन बातों का ध्यान रखते हैं' },
        gallery: {
          kicker: 'रसोई से',
          title: 'हमारी थाली की एक झलक',
          lead: 'सैंपल तस्वीरें। बड़ा देखने के लिए तस्वीर पर टैप करें।',
        },
        reviews: {
          kicker: 'मेहमानों की बातें',
          title: 'अच्छा भोजन जो याद छोड़ जाता है',
        },
        enquiry: {
          kicker: 'पूछताछ',
          title: 'अपनी योजना हमें भेजें।',
          lead: 'अपनी जानकारी जाँचें, फिर भेजने से पहले संदेश देख लें।',
          notBooking: 'पूछताछ बुकिंग नहीं है। उपलब्धता और अंतिम मेनू की पुष्टि जवाब में ही होगी।',
          guestsLabel: 'मेहमान',
          guestsHint: '50 से 5,000 मेहमान। अनुमान 1,000 तक उपलब्ध है।',
          notesLabel: 'टिप्पणी',
          notesPlaceholder: 'स्थान, समय, पसंदीदा व्यंजन, या कुछ और जो हमें जानना चाहिए',
          estimateTitle: 'आपका सैंपल अनुमान',
          estimateNone: 'कोई अनुमान नहीं जोड़ा गया। योजना में अनुमान बनाएँ, या उसके बिना पूछताछ भेजें।',
          estimateOutOfRange:
            'मेहमानों की संख्या 50–1,000 की सीमा से बाहर है, इसलिए अनुमान शामिल नहीं होगा। हम अलग कोटेशन के साथ जवाब देंगे।',
          estimateInvalid: 'अनुमान जोड़ने से पहले मेहमानों की संख्या ठीक करें।',
          addEstimate: 'योजना में अनुमान जोड़ें',
          removeEstimate: 'अनुमान हटाएँ',
          editPlan: 'योजना में बदलें',
          menuInterest: 'पसंद का मेनू',
          removeMenu: 'मेनू हटाएँ',
          preview: 'संदेश देखें',
          previewTitle: 'संदेश का पूर्वावलोकन',
          previewLead: 'यही संदेश भेजा जाएगा। अभी तक कुछ भी नहीं भेजा गया है।',
          openWa: 'भेजने के लिए व्हाट्सएप खोलें',
          copy: 'संदेश कॉपी करें',
          copied: 'संदेश कॉपी हो गया।',
          copyFailed: 'यहाँ कॉपी उपलब्ध नहीं है। ऊपर का टेक्स्ट चुनकर कॉपी करें।',
          edit: 'जानकारी बदलें',
          privacyNote: 'प्रीव्यू करते ही हम ये जानकारी सेव करते हैं, ताकि आपकी पूछताछ का जवाब दे सकें और कार्यक्रम की योजना बना सकें। हम इसे कभी बेचते नहीं।',
          saving: 'आपकी पूछताछ सेव हो रही है…',
          saved: 'आपकी पूछताछ सेव हो गई है। सात्विक उपलब्धता और मेनू की पुष्टि के लिए जवाब देगा।',
          saveFailed: 'पूछताछ ऑनलाइन सेव नहीं हो सकी। कृपया नीचे दिया संदेश भेजें ताकि यह हम तक पहुँचे।',
          rateLimited: 'इस नंबर से पिछले एक घंटे में बहुत सारी पूछताछ आई हैं। कृपया बाद में कोशिश करें।',
          availability: {
            checking: 'तारीख जाँची जा रही है…',
            open: 'इस तारीख पर अभी जगह उपलब्ध है।',
            limited: 'यह तारीख भर रही है — जल्दी पूछताछ करें।',
            full: 'यह तारीख पूरी तरह बुक लगती है। आप फिर भी पूछताछ कर सकते हैं या दूसरी तारीख चुनें।',
            closed: 'यह तारीख ऑनलाइन योजना के लिए बहुत जल्दी है। पूछताछ भेजें, हम जाँच करेंगे।',
          },
          errors: {
            occasion: 'अवसर चुनें।',
            guests: '50 से 5,000 के बीच मेहमानों की पूरी संख्या लिखें।',
            date: 'आज या आगे की तारीख चुनें।',
          },
          wa: {
            intro: 'नमस्ते सात्विक फ़ूड्स एंड कैटरिंग सर्विसेज़,\nमुझे कैटरिंग के बारे में जानकारी चाहिए:',
            name: 'नाम',
            phone: 'फ़ोन',
            occasion: 'अवसर',
            date: 'आयोजन की तारीख',
            guests: 'मेहमान',
            diet: 'भोजन की पसंद',
            menu: 'पसंद का मेनू',
            estimate: 'आपकी वेबसाइट से सैंपल अनुमान',
            package: 'पैकेज',
            extras: 'अतिरिक्त',
            rate: 'प्रति प्लेट दर',
            total: 'अनुमानित कुल',
            customQuote: 'कृपया इतने मेहमानों के लिए अलग कोटेशन भेजें।',
            notes: 'टिप्पणी',
            closing: 'मैं समझता/समझती हूँ कि यह पूछताछ है, पक्की बुकिंग नहीं।',
          },
        },
        contact: {
          kicker: 'संपर्क',
          title: 'नेरे–पनवेल और नवी मुंबई में सेवा',
          areaLabel: 'सेवा क्षेत्र',
          area: 'नेरे–पनवेल और नवी मुंबई',
          detailsLabel: 'फ़ोन, व्हाट्सएप और ईमेल',
          mapTitle: 'नेरे, पनवेल, नवी मुंबई का नक्शा',
        },
        demo: {
          banner: 'डेमो वेबसाइट: सैंपल मेनू, कीमतें और समीक्षाएँ। संदेश दिखाए जाते हैं, भेजे नहीं जाते।',
          sampleReviews: 'डेमो के लिए सैंपल समीक्षाएँ — असली ग्राहकों की नहीं।',
          sampleFaq: 'डेमो के लिए सैंपल जवाब।',
          contactHidden: 'व्यवसाय की पुष्टि के बाद यहाँ दिखाए जाएँगे।',
          draftTitle: 'डेमो वेबसाइट',
          draftBody:
            'भेजना बंद है क्योंकि व्यवसाय का व्हाट्सएप नंबर अभी पक्का नहीं है। यह कैसे काम करता है, देखने के लिए आप संदेश कॉपी कर सकते हैं।',
        },
        links: {
          lead: 'नेरे–पनवेल और नवी मुंबई में शुद्ध शाकाहारी कैटरिंग',
          plan: 'मेरा मेनू बनाएँ',
          packages: 'पैकेज देखें',
          wedding: 'शादी के मेनू',
          enquire: 'पूछताछ भेजें',
          gallery: 'फ़ोटो गैलरी',
          maps: 'नक्शे पर नेरे–पनवेल',
          whatsapp: 'व्हाट्सएप',
          call: 'कॉल करें',
          site: 'पूरी वेबसाइट देखें',
        },
      },
      pageTitleIndex: 'पनवेल में शुद्ध शाकाहारी कैटरिंग | सात्विक फ़ूड्स एंड कैटरिंग',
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
        services: 'हमारी सेवाएँ',
        wedding: 'पनवेल में शादी की कैटरिंग',
        pooja: 'पूजा व जैन कैटरिंग',
        corporate: 'नवी मुंबई में ऑफ़िस भोजन',
        legal: 'नीतियाँ',
        privacy: 'गोपनीयता नीति',
        terms: 'सेवा की शर्तें',
        refunds: 'रद्दीकरण व रिफ़ंड',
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
      /* नव्या डिझाइनचा मजकूर */
      ui: {
        brand: { sub: 'शुद्ध शाकाहारी · पनवेल' },
        nav: {
          home: 'सात्विक — मुखपृष्ठ',
          occasions: 'प्रसंग',
          weddings: 'लग्न',
          menu: 'पॅकेजेस',
          plan: 'नियोजन',
          gallery: 'गॅलरी',
          faq: 'प्रश्नोत्तरे',
          contact: 'संपर्क',
          planCta: 'माझा मेनू ठरवा',
          enquire: 'चौकशी पाठवा',
          enquireShort: 'चौकशी',
          openMenu: 'मेनू उघडा',
          closeMenu: 'मेनू बंद करा',
          menuTitle: 'मेनू',
          languageGroup: 'भाषा निवडा',
        },
        hero: {
          eyebrow: 'नेरे–पनवेल आणि नवी मुंबईत शुद्ध शाकाहारी केटरिंग',
          title: 'प्रत्येक प्रसंगासाठी एक मेजवानी.',
          lead: 'घरच्या पूजेपासून लग्नाच्या बुफेपर्यंत किंवा ऑफिसच्या जेवणापर्यंत, तुमच्या पाहुण्यांसाठी जेवणाचे नियोजन करा.',
          primary: 'माझा मेनू ठरवा',
          secondary: 'पॅकेजेस पाहा',
          imgAlt: 'फुलके, वरण, पनीर भाजी, रायते आणि खीर असलेले पितळी ताट',
        },
        occasions: {
          kicker: 'प्रसंग',
          title: 'तुम्ही कोणता आनंद साजरा करताय?',
          lead: 'नियोजन सुरू करण्यासाठी प्रसंग निवडा. तो कधीही बदलता येईल.',
          planFor: '{occasion} साठी मेनू ठरवा',
          items: {
            wedding: { title: 'लग्न व स्वागत समारंभ', desc: 'लग्नाच्या मेजवानीसाठी बुफे आणि लाईव्ह काउंटर्स.' },
            pooja: { title: 'पूजा व धार्मिक कार्यक्रम', desc: 'सात्विक प्रसाद भोजन आणि केळीच्या पानावरचे जेवण.' },
            family: { title: 'कौटुंबिक समारंभ', desc: 'घरी किंवा हॉलमध्ये वाढदिवस, लग्नाचे वाढदिवस आणि स्नेहमेळावे.' },
            corporate: { title: 'ऑफिस व कॉर्पोरेट जेवण', desc: 'ऑफिसचे जेवण, बैठका आणि मासिक जेवण योजना.' },
            bulk: { title: 'मोठ्या व पार्टी ऑर्डर्स', desc: 'सोसायटी हॉल आणि घरगुती पार्टीसाठी ट्रेमध्ये गरम जेवण.' },
            other: { title: 'इतर प्रसंग', desc: '' },
          },
          dietTitle: 'जैन किंवा बिना कांदा-लसूण',
          dietLead:
            'ही जेवणाची आवड आहे, कार्यक्रमाचा प्रकार नाही, त्यामुळे कोणत्याही प्रसंगासोबत निवडता येते. ती निवडल्याने किंमत वाढत नाही; वेगळा काउंटर ही ऐच्छिक अतिरिक्त सेवा आहे.',
          planWith: 'यासह नियोजन: {diet}',
        },
        diets: {
          none: 'नेहमीचे शुद्ध शाकाहारी',
          jain: 'जैन',
          noOnionGarlic: 'बिना कांदा-लसूण',
        },
        wedding: {
          kicker: 'लग्न व स्वागत समारंभ',
          title1: 'तुमचे लग्न,',
          title2: 'सुंदरतेने वाढलेले.',
          lead: 'बुफे, लाईव्ह काउंटर्स आणि दोन्ही कुटुंबांच्या आवडीनुसार ठरलेला मेनू. पाहुण्यांच्या संख्येपासून सुरुवात करा, पुढचे नियोजन तिथूनच होईल.',
          cta: 'माझ्या लग्नाचा मेनू ठरवा',
          imgAlt: 'तांब्याची चकचकीत भांडी आणि झेंडूच्या माळांनी सजलेला लग्नाचा बुफे',
        },
        packages: {
          kicker: 'पॅकेजेस',
          title: 'तीन मेनू, प्रति ताट एक सोपी किंमत.',
          lead: 'प्रत्येक पॅकेज महाराष्ट्रीयन, उत्तर भारतीय किंवा जैन आवडीनुसार बदलता येते.',
          suggested: 'सुचवलेले',
          perPlate: 'प्रति ताट',
          choose: '{name} निवडा',
          chosen: '{name} निवडले',
          sampleNote: 'नमुना मेनू आणि अंदाजे किमती. किमान ५० पाहुणे.',
          share: 'मेनू शेअर करा',
          print: 'मेनू सेव्ह / प्रिंट करा',
          cuisineTitle: 'एखादी खास पद्धत हवी आहे?',
          tabsLabel: 'पाककृतीनुसार मेनू',
          spotlightFrom: 'अंदाजे सुरुवात',
          spotlightPlan: 'हा मेनू माझ्या चौकशीत जोडा',
          spotlightAdded: 'तुमच्या चौकशीत जोडले',
          shareIntro: 'सात्विक फूड्स अँड केटरिंग सर्व्हिसेस — नमुना शुद्ध शाकाहारी पॅकेजेस (नेरे–पनवेल, नवी मुंबई):',
          shareFooter: 'नमुना मेनू आणि अंदाजे किमती. किमान ५० पाहुणे.',
        },
        planner: {
          kicker: 'तुमचा मेनू ठरवा',
          title: 'नमुना अंदाज तयार करा.',
          lead: 'प्रसंग, पाहुणे, पॅकेज आणि अतिरिक्त सेवा निवडा. अंदाज लगेच बदलत जाईल.',
          stepOccasion: 'प्रसंग',
          stepGuests: 'पाहुणे',
          stepPackage: 'पॅकेज',
          stepAddons: 'ऐच्छिक अतिरिक्त सेवा, प्रति ताट',
          occasionLabel: 'प्रसंग',
          occasionPlaceholder: 'प्रसंग निवडा',
          dietLabel: 'जेवणाची आवड',
          guestsLabel: 'पाहुण्यांची संख्या',
          decrease: '१० पाहुणे कमी',
          increase: '१० पाहुणे जास्त',
          guestsRange: 'पाहुण्यांचा स्लायडर',
          guestsHint: 'पूर्ण संख्या, ५० ते १,००० पाहुणे.',
          errEmpty: 'पाहुण्यांची संख्या लिहा.',
          errWhole: 'पाहुण्यांची पूर्ण संख्या लिहा, उदा. १५५.',
          errMin: 'अंदाज ५० पाहुण्यांपासून सुरू होतो.',
          errMax: 'अंदाज १,००० पाहुण्यांपर्यंत आहे.',
          customLink: 'वेगळी चौकशी पाठवा',
          summaryTitle: 'तुमचा नमुना अंदाज',
          occasion: 'प्रसंग',
          guests: 'पाहुणे',
          package: 'पॅकेज',
          baseRate: 'मूळ दर',
          extras: 'अतिरिक्त',
          none: 'काहीही नाही',
          notChosen: 'निवडले नाही',
          perPlate: 'प्रति ताट दर',
          total: 'अंदाजे एकूण',
          perPlateUnit: 'प्रति ताट',
          disclaimer:
            'नमुना अंदाज: पाहुणे × (मूळ दर + निवडलेल्या अतिरिक्त सेवा). यात कोणताही कर, वाहतूक शुल्क किंवा सवलत समाविष्ट नाही. हे बुकिंग किंवा अंतिम कोटेशन नाही.',
          invalid: 'अंदाज पाहण्यासाठी ५० ते १,००० दरम्यान पाहुण्यांची पूर्ण संख्या लिहा.',
          continue: 'चौकशीकडे पुढे जा',
        },
        about: {
          kicker: 'आमची ओळख',
          title: 'घरचे स्वयंपाकघर सणाला करते, तसेच शिजवलेले.',
          body: 'सात्विक हे नेरे–पनवेलमधील शुद्ध शाकाहारी केटरर आहे, जे पनवेल आणि नवी मुंबईतील घरे, हॉल आणि ऑफिसांसाठी जेवण बनवते. लहान पूजेपासून संपूर्ण लग्नाच्या बुफेपर्यंत, मेनू तुमच्या पाहुण्यांचा विचार करून ठरतो.',
          imgAlt: 'केळीच्या पानावर पुरणपोळी, मोदक आणि वरणभात असलेले महाराष्ट्रीयन सात्विक जेवण',
        },
        why: { title: 'आम्ही कशाची काळजी घेतो' },
        gallery: {
          kicker: 'स्वयंपाकघरातून',
          title: 'आमच्या पंगतीची झलक',
          lead: 'नमुना छायाचित्रे. मोठे पाहण्यासाठी फोटोवर टॅप करा.',
        },
        reviews: {
          kicker: 'पाहुण्यांचे शब्द',
          title: 'चांगले जेवण जे आठवणीत राहते',
        },
        enquiry: {
          kicker: 'चौकशी',
          title: 'तुमचे नियोजन आम्हाला पाठवा.',
          lead: 'तुमची माहिती तपासा, आणि पाठवण्यापूर्वी संदेश पाहून घ्या.',
          notBooking: 'चौकशी म्हणजे बुकिंग नाही. उपलब्धता आणि अंतिम मेनूची खात्री उत्तरातच केली जाईल.',
          guestsLabel: 'पाहुणे',
          guestsHint: '५० ते ५,००० पाहुणे. अंदाज १,००० पर्यंत उपलब्ध.',
          notesLabel: 'टीप',
          notesPlaceholder: 'ठिकाण, वेळ, आवडते पदार्थ, किंवा आम्हाला माहीत असावे असे काहीही',
          estimateTitle: 'तुमचा नमुना अंदाज',
          estimateNone: 'अंदाज जोडलेला नाही. नियोजनात अंदाज तयार करा, किंवा त्याशिवाय चौकशी पाठवा.',
          estimateOutOfRange:
            'पाहुण्यांची संख्या ५०–१,००० या मर्यादेबाहेर आहे, त्यामुळे अंदाज समाविष्ट होणार नाही. आम्ही वेगळ्या कोटेशनसह उत्तर देऊ.',
          estimateInvalid: 'अंदाज जोडण्यापूर्वी पाहुण्यांची संख्या दुरुस्त करा.',
          addEstimate: 'नियोजनात अंदाज जोडा',
          removeEstimate: 'अंदाज काढा',
          editPlan: 'नियोजनात बदला',
          menuInterest: 'आवडीचा मेनू',
          removeMenu: 'मेनू काढा',
          preview: 'संदेश पाहा',
          previewTitle: 'संदेशाचे पूर्वावलोकन',
          previewLead: 'हाच संदेश पाठवला जाईल. अजून काहीही पाठवलेले नाही.',
          openWa: 'पाठवण्यासाठी व्हॉट्सॲप उघडा',
          copy: 'संदेश कॉपी करा',
          copied: 'संदेश कॉपी झाला.',
          copyFailed: 'येथे कॉपी उपलब्ध नाही. वरचा मजकूर निवडून कॉपी करा.',
          edit: 'माहिती बदला',
          privacyNote: 'प्रीव्ह्यू करताच आम्ही ही माहिती सेव्ह करतो, जेणेकरून तुमच्या चौकशीला उत्तर देता येईल आणि कार्यक्रमाचे नियोजन करता येईल. आम्ही ती कधीही विकत नाही.',
          saving: 'तुमची चौकशी सेव्ह होत आहे…',
          saved: 'तुमची चौकशी सेव्ह झाली आहे. सात्विक उपलब्धता आणि मेनूची खात्री करण्यासाठी उत्तर देईल.',
          saveFailed: 'चौकशी ऑनलाइन सेव्ह होऊ शकली नाही. कृपया खालील संदेश पाठवा म्हणजे तो आमच्यापर्यंत पोहोचेल.',
          rateLimited: 'या नंबरवरून गेल्या तासात खूप चौकशा आल्या आहेत. कृपया नंतर प्रयत्न करा.',
          availability: {
            checking: 'तारीख तपासत आहोत…',
            open: 'या तारखेला सध्या जागा उपलब्ध आहे.',
            limited: 'ही तारीख भरत आहे — लवकर चौकशी करा.',
            full: 'ही तारीख पूर्ण बुक दिसते. तरीही चौकशी करू शकता किंवा दुसरी तारीख निवडा.',
            closed: 'ही तारीख ऑनलाइन नियोजनासाठी खूप जवळ आहे. चौकशी पाठवा, आम्ही तपासू.',
          },
          errors: {
            occasion: 'प्रसंग निवडा.',
            guests: '५० ते ५,००० दरम्यान पाहुण्यांची पूर्ण संख्या लिहा.',
            date: 'आजची किंवा पुढची तारीख निवडा.',
          },
          wa: {
            intro: 'नमस्कार सात्विक फूड्स अँड केटरिंग सर्व्हिसेस,\nमला केटरिंगबद्दल चौकशी करायची आहे:',
            name: 'नाव',
            phone: 'फोन',
            occasion: 'प्रसंग',
            date: 'कार्यक्रमाची तारीख',
            guests: 'पाहुणे',
            diet: 'जेवणाची आवड',
            menu: 'आवडीचा मेनू',
            estimate: 'तुमच्या वेबसाइटवरील नमुना अंदाज',
            package: 'पॅकेज',
            extras: 'अतिरिक्त',
            rate: 'प्रति ताट दर',
            total: 'अंदाजे एकूण',
            customQuote: 'कृपया एवढ्या पाहुण्यांसाठी वेगळे कोटेशन पाठवा.',
            notes: 'टीप',
            closing: 'ही चौकशी आहे, निश्चित बुकिंग नाही, याची मला कल्पना आहे.',
          },
        },
        contact: {
          kicker: 'संपर्क',
          title: 'नेरे–पनवेल आणि नवी मुंबईत सेवा',
          areaLabel: 'सेवा क्षेत्र',
          area: 'नेरे–पनवेल आणि नवी मुंबई',
          detailsLabel: 'फोन, व्हॉट्सॲप आणि ईमेल',
          mapTitle: 'नेरे, पनवेल, नवी मुंबईचा नकाशा',
        },
        demo: {
          banner: 'डेमो वेबसाइट: नमुना मेनू, किमती आणि अभिप्राय. संदेश दाखवले जातात, पाठवले जात नाहीत.',
          sampleReviews: 'डेमोसाठी नमुना अभिप्राय — खऱ्या ग्राहकांचे नाहीत.',
          sampleFaq: 'डेमोसाठी नमुना उत्तरे.',
          contactHidden: 'व्यवसायाने खात्री केल्यानंतर येथे दिसतील.',
          draftTitle: 'डेमो वेबसाइट',
          draftBody:
            'पाठवणे बंद आहे कारण व्यवसायाचा व्हॉट्सॲप नंबर अजून निश्चित नाही. हे कसे चालते ते पाहण्यासाठी तुम्ही संदेश कॉपी करू शकता.',
        },
        links: {
          lead: 'नेरे–पनवेल आणि नवी मुंबईत शुद्ध शाकाहारी केटरिंग',
          plan: 'माझा मेनू ठरवा',
          packages: 'पॅकेजेस पाहा',
          wedding: 'लग्नाचे मेनू',
          enquire: 'चौकशी पाठवा',
          gallery: 'फोटो गॅलरी',
          maps: 'नकाशावर नेरे–पनवेल',
          whatsapp: 'व्हॉट्सॲप',
          call: 'कॉल करा',
          site: 'संपूर्ण वेबसाइट पाहा',
        },
      },
      pageTitleIndex: 'पनवेलमधील शुद्ध शाकाहारी केटरिंग | सात्विक फूड्स अँड केटरिंग',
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
        services: 'आमच्या सेवा',
        wedding: 'पनवेलमध्ये लग्नाचे केटरिंग',
        pooja: 'पूजा व जैन केटरिंग',
        corporate: 'नवी मुंबईत ऑफिस जेवण',
        legal: 'धोरणे',
        privacy: 'गोपनीयता धोरण',
        terms: 'सेवेच्या अटी',
        refunds: 'रद्द करणे व परतावा',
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

  /* ------------------------------------------------------------------------
     Constants & shared state
     ------------------------------------------------------------------------ */
  const STORAGE_KEY = 'satvik_lang';
  /* Pages inside a folder (hi/, mr/, services) set data-root="../" so asset paths still resolve. */
  const ROOT = document.documentElement.getAttribute('data-root') || '';
  const withRoot = (p) => (!p || /^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(p) ? p : ROOT + p);
  /* Each language has its own URL (/, /hi/, /mr/); the page states which one it is. */
  const PAGE_LANG = document.documentElement.getAttribute('data-page-lang');
  const ICONS = withRoot('assets/images/icons.svg');
  const LIMITS = SITE_CONFIG.guestLimits;
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CUISINE_KEYS = ['maharashtrian', 'northIndian', 'jain', 'pooja'];

  let currentLang = SITE_CONFIG.defaultLanguage;
  let activeCuisine = CUISINE_KEYS[0];
  let lightboxInstance = null;
  let draftOpen = false;
  let lastDraftText = '';

  const suggestedPkg = SITE_CONFIG.packageMeta.find((p) => p.suggested) || SITE_CONFIG.packageMeta[0];

  /**
   * One selection state shared by the occasion rows, packages, planner and enquiry.
   * Everything is stored by stable keys, so switching language redraws labels
   * without losing a choice.
   */
  const estimatorState = {
    occasion: '', // a key from SITE_CONFIG.occasions, 'other', or ''
    diet: 'none', // a key from SITE_CONFIG.diets
    guestsRaw: String(LIMITS.defaultGuests), // exactly what the visitor typed
    pkgKey: suggestedPkg.key,
    addons: new Set(), // keys from SITE_CONFIG.estimatorAddons, only ever added by an explicit tick
    includeEstimate: false, // set by "Continue to enquiry"
    menuInterest: '', // a cuisine spotlight key, set only by its own button
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function getTranslation(lang) {
    return SITE_CONFIG.translations[lang || currentLang] || SITE_CONFIG.translations[SITE_CONFIG.defaultLanguage];
  }

  function resolveKey(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fill(template, values) {
    return String(template).replace(/\{(\w+)\}/g, (m, key) => (key in values ? values[key] : m));
  }

  function icon(id, cls) {
    return `<svg class="${cls || 'icon'}" aria-hidden="true" focusable="false"><use href="${ICONS}#${id}"></use></svg>`;
  }

  /** Indian rupee formatting with Indian digit grouping, e.g. ₹6,50,000. */
  function formatInr(amount) {
    try {
      return `₹${Number(amount).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
    } catch (_) {
      return `₹${amount}`;
    }
  }

  function formatCount(n) {
    try {
      return Number(n).toLocaleString('en-IN');
    } catch (_) {
      return String(n);
    }
  }

  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  }

  /* ------------------------------------------------------------------------
     Demo safeguards
     ------------------------------------------------------------------------ */
  function whatsappDigits() {
    return String(SITE_CONFIG.contact.whatsappNumber || '').replace(/\D/g, '');
  }

  /** True only when the owner has turned demo mode off and supplied a valid, non-sample number. */
  function isLive() {
    const digits = whatsappDigits();
    const samples = (SITE_CONFIG.demo && SITE_CONFIG.demo.sampleWhatsappNumbers) || [];
    return (
      !(SITE_CONFIG.demo && SITE_CONFIG.demo.enabled) &&
      /^91[6-9]\d{9}$/.test(digits) &&
      !samples.includes(digits)
    );
  }

  /** Returns a wa.me link, or null while the site is in demo mode. */
  function buildWhatsAppUrl(message) {
    if (!isLive()) return null;
    return `https://wa.me/${whatsappDigits()}?text=${encodeURIComponent(message || getTranslation().whatsappGreeting)}`;
  }

  /* ------------------------------------------------------------------------
     Guests & estimate (one calculation for the whole site)
     ------------------------------------------------------------------------ */
  function parseGuests(raw, max) {
    const s = String(raw == null ? '' : raw).trim();
    if (!s) return { ok: false, code: 'empty' };
    if (!/^-?\d+(\.\d+)?$/.test(s)) return { ok: false, code: 'whole' };
    const n = Number(s);
    if (!Number.isInteger(n)) return { ok: false, code: 'whole' };
    if (n < LIMITS.min) return { ok: false, code: 'min', value: n };
    if (n > max) return { ok: false, code: 'max', value: n };
    return { ok: true, value: n };
  }

  /** guests × (base rate + sum of selected per-plate extras); null when inputs are not valid. */
  function computeEstimate() {
    const g = parseGuests(estimatorState.guestsRaw, LIMITS.estimateMax);
    const pkg = SITE_CONFIG.packageMeta.find((p) => p.key === estimatorState.pkgKey);
    if (!g.ok || !pkg) return null;
    const extras = SITE_CONFIG.estimatorAddons.filter((a) => estimatorState.addons.has(a.key));
    const extrasPerPlate = extras.reduce((sum, a) => sum + a.amount, 0);
    const perPlate = pkg.amount + extrasPerPlate;
    return { guests: g.value, pkg, extras, extrasPerPlate, perPlate, total: g.value * perPlate };
  }

  function packageName(key) {
    const idx = SITE_CONFIG.packageMeta.findIndex((p) => p.key === key);
    const pkg = getTranslation().menuSection.packages[idx];
    return pkg ? pkg.name : key;
  }

  function occasionLabel(key) {
    const items = getTranslation().ui.occasions.items;
    return key && items[key] ? items[key].title : '';
  }

  function dietLabel(key) {
    return getTranslation().ui.diets[key] || '';
  }

  function addonLabel(key) {
    return getTranslation().estimator.addons[key] || key;
  }

  /* ------------------------------------------------------------------------
     Language
     ------------------------------------------------------------------------ */
  function detectInitialLanguage() {
    const supported = SITE_CONFIG.supportedLanguages;
    if (supported.includes(PAGE_LANG)) return PAGE_LANG;
    try {
      const urlLang = (new URLSearchParams(window.location.search).get('lang') || '').toLowerCase();
      if (supported.includes(urlLang)) return urlLang;
    } catch (_) {
      /* ignore */
    }
    try {
      const saved = (localStorage.getItem(STORAGE_KEY) || '').toLowerCase();
      if (supported.includes(saved)) return saved;
    } catch (_) {
      /* storage blocked */
    }
    return SITE_CONFIG.defaultLanguage;
  }

  function saveLanguagePreference(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      /* storage blocked */
    }
  }

  function applyStaticTranslations(lang) {
    const t = getTranslation(lang);
    document.documentElement.setAttribute('lang', lang);

    const isLinksPage = document.body.getAttribute('data-page') === 'links';
    document.title = isLinksPage ? t.pageTitleLinks : t.pageTitleIndex;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isLinksPage ? t.pageDescLinks : t.pageDescIndex);

    const bind = (attr, apply) => {
      document.querySelectorAll(`[${attr}]`).forEach((el) => {
        const val = resolveKey(t, el.getAttribute(attr));
        if (typeof val === 'string') apply(el, val);
      });
    };
    bind('data-i18n', (el, v) => {
      el.textContent = v;
    });
    bind('data-i18n-placeholder', (el, v) => el.setAttribute('placeholder', v));
    bind('data-i18n-aria', (el, v) => el.setAttribute('aria-label', v));
    bind('data-i18n-title', (el, v) => el.setAttribute('title', v));

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
  }

  /* ------------------------------------------------------------------------
     Contact, images and demo-only / live-only content
     ------------------------------------------------------------------------ */
  function hydrateStaticContactAndImages() {
    const { contact, social, images } = SITE_CONFIG;
    const t = getTranslation();
    const live = isLive();

    const banner = document.getElementById('demo-notice');
    if (banner) banner.hidden = live;
    document.querySelectorAll('[data-live-only]').forEach((el) => {
      el.hidden = !live;
    });
    document.querySelectorAll('[data-demo-only]').forEach((el) => {
      el.hidden = live;
    });

    const liveHrefs = {
      whatsapp: buildWhatsAppUrl(t.whatsappGreeting),
      phone: `tel:${contact.phoneRaw}`,
      email: `mailto:${contact.email}`,
      instagram: social.instagramUrl,
      facebook: social.facebookUrl,
    };
    document.querySelectorAll('[data-live-href]').forEach((el) => {
      const href = live ? liveHrefs[el.getAttribute('data-live-href')] : null;
      if (href) {
        el.setAttribute('href', href);
        el.hidden = false;
      } else {
        // Hidden until live; points at the contact section so no sample number is ever linked.
        el.setAttribute('href', '#contact');
        el.hidden = true;
      }
    });

    const liveText = {
      'contact.phoneDisplay': contact.phoneDisplay,
      'contact.email': contact.email,
      'contact.fssai': contact.fssai,
    };
    document.querySelectorAll('[data-config-text]').forEach((el) => {
      el.textContent = live ? liveText[el.getAttribute('data-config-text')] || '' : '';
    });

    // The area map is not a sample business detail, so it stays in demo mode.
    document.querySelectorAll('[data-href="maps"]').forEach((el) => el.setAttribute('href', contact.mapsLink));
    const mapIframe = document.querySelector('[data-config-iframe="maps"]');
    if (mapIframe && contact.mapsEmbedUrl && !mapIframe.getAttribute('src')) {
      mapIframe.setAttribute('src', contact.mapsEmbedUrl);
    }

    const imgAlts = { heroThali: t.ui.hero.imgAlt, wedding: t.ui.wedding.imgAlt, about: t.ui.about.imgAlt };
    document.querySelectorAll('[data-config-img]').forEach((img) => {
      const key = img.getAttribute('data-config-img');
      const meta = images[key];
      if (!meta) return;
      if (img.getAttribute('src') !== withRoot(meta.src)) img.setAttribute('src', withRoot(meta.src));
      img.setAttribute('width', String(meta.width));
      img.setAttribute('height', String(meta.height));
      if (imgAlts[key]) img.setAttribute('alt', imgAlts[key]);
    });

    const reviews = document.getElementById('reviews');
    const reviewsVerified = SITE_CONFIG.verified && SITE_CONFIG.verified.reviews;
    if (reviews) reviews.hidden = live && !reviewsVerified; // sample reviews never appear on a live site
    const reviewTag = document.getElementById('reviews-sample-tag');
    if (reviewTag) reviewTag.hidden = !!reviewsVerified;
    const faqTag = document.getElementById('faq-sample-tag');
    if (faqTag) faqTag.hidden = !!(SITE_CONFIG.verified && SITE_CONFIG.verified.faq);
  }

  /** Structured data only describes facts that are visible and verified. */
  function syncJsonLdSchema() {
    const script = document.getElementById('food-establishment-schema');
    if (!script) return;
    const { contact, social, images } = SITE_CONFIG;
    const t = getTranslation('en');
    const baseUrl = SITE_CONFIG.siteUrl;
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FoodEstablishment',
      '@id': `${baseUrl}#business`,
      name: t.brand.fullName,
      description: t.pageDescIndex,
      servesCuisine: ['Indian Vegetarian', 'Maharashtrian', 'North Indian', 'Jain'],
      areaServed: ['Nere', 'Panvel', 'Navi Mumbai'].map((name) => ({ '@type': 'Place', name })),
      url: baseUrl,
      image: new URL(images.wedding.src, baseUrl).href,
      knowsLanguage: ['en', 'hi', 'mr'],
    };
    if (isLive()) {
      const rates = (SITE_CONFIG.packageMeta || []).map((m) => m.amount).filter((n) => n > 0);
      if (rates.length) schema.priceRange = `₹${Math.min(...rates)}–₹${Math.max(...rates)} per plate`;
      if (contact.mapsLink) schema.hasMap = contact.mapsLink;
      if (Array.isArray(contact.openingHours) && contact.openingHours.length) {
        schema.openingHoursSpecification = contact.openingHours;
      }
      Object.assign(schema, {
        telephone: contact.phoneRaw,
        email: contact.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: contact.streetAddress,
          addressLocality: contact.city,
          addressRegion: contact.region,
          postalCode: contact.postalCode,
          addressCountry: contact.country,
        },
        sameAs: [social.instagramUrl, social.facebookUrl].filter(Boolean),
      });
    }
    script.textContent = JSON.stringify(schema, null, 2);
  }

  function syncFaqSchema(faqItems) {
    const existing = document.getElementById('faq-schema');
    const verified = isLive() && SITE_CONFIG.verified && SITE_CONFIG.verified.faq;
    if (!verified) {
      if (existing) existing.remove();
      return;
    }
    const script = existing || document.head.appendChild(Object.assign(document.createElement('script'), { id: 'faq-schema', type: 'application/ld+json' }));
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }

  /* ------------------------------------------------------------------------
     Occasions & dietary preferences
     ------------------------------------------------------------------------ */
  function renderOccasions() {
    const list = document.getElementById('occasion-list');
    if (list) {
      const oc = getTranslation().ui.occasions;
      list.innerHTML = SITE_CONFIG.occasions
        .map(({ key, icon: iconId }) => {
          const item = oc.items[key];
          return `
          <li>
            <a class="occasion-row" href="#budget-estimator" data-action="plan-occasion" data-occasion="${key}"
               aria-label="${escapeHtml(fill(oc.planFor, { occasion: item.title }))}">
              ${icon(iconId, 'occasion-icon')}
              <span>
                <span class="occasion-title">${escapeHtml(item.title)}</span>
                <span class="occasion-desc">${escapeHtml(item.desc)}</span>
              </span>
              ${icon('i-arrow', 'occasion-arrow')}
            </a>
          </li>`;
        })
        .join('');
    }

    const dietWrap = document.getElementById('diet-actions');
    if (dietWrap) {
      const oc = getTranslation().ui.occasions;
      dietWrap.innerHTML = SITE_CONFIG.diets
        .filter((d) => d !== 'none')
        .map(
          (d) => `
          <a class="btn btn--quiet btn--block" href="#budget-estimator" data-action="plan-diet" data-diet="${d}">
            <span>${escapeHtml(fill(oc.planWith, { diet: dietLabel(d) }))}</span>${icon('i-arrow')}
          </a>`
        )
        .join('');
    }
  }

  function renderSelects() {
    const t = getTranslation();
    const occasionOptions = [
      `<option value="">${escapeHtml(t.ui.planner.occasionPlaceholder)}</option>`,
      ...SITE_CONFIG.occasions.map(({ key }) => `<option value="${key}">${escapeHtml(occasionLabel(key))}</option>`),
      `<option value="other">${escapeHtml(occasionLabel('other'))}</option>`,
    ].join('');
    const dietOptions = SITE_CONFIG.diets
      .map((d) => `<option value="${d}">${escapeHtml(dietLabel(d))}</option>`)
      .join('');

    ['planner-occasion', 'enquiry-occasion'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = occasionOptions;
      el.value = estimatorState.occasion;
    });
    ['planner-diet', 'enquiry-diet'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = dietOptions;
      el.value = estimatorState.diet;
    });
  }

  function syncSelectValues() {
    ['planner-occasion', 'enquiry-occasion'].forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.value !== estimatorState.occasion) el.value = estimatorState.occasion;
    });
    ['planner-diet', 'enquiry-diet'].forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.value !== estimatorState.diet) el.value = estimatorState.diet;
    });
  }

  /* ------------------------------------------------------------------------
     Packages, cuisine tabs & spotlight
     ------------------------------------------------------------------------ */
  function renderPackages() {
    const container = document.getElementById('packages-grid');
    if (!container) return;
    const t = getTranslation();
    const pk = t.ui.packages;

    container.innerHTML = t.menuSection.packages
      .map((pkg, idx) => {
        const meta = SITE_CONFIG.packageMeta[idx];
        if (!meta) return '';
        const selected = estimatorState.pkgKey === meta.key;
        const dishes = pkg.dishes.map((d) => `<li>${escapeHtml(d)}</li>`).join('');
        return `
        <div class="pkg${selected ? ' is-selected' : ''}" role="listitem" data-pkg="${meta.key}">
          <div class="pkg-head">
            <h3 class="pkg-name">${escapeHtml(pkg.name)}</h3>
            ${meta.suggested ? `<span class="pkg-tag">${escapeHtml(pk.suggested)}</span>` : ''}
          </div>
          <p class="pkg-line">${escapeHtml(pkg.tagline)}</p>
          <p class="pkg-price"><strong class="num">${formatInr(meta.amount)}</strong><span>${escapeHtml(pk.perPlate)}</span></p>
          <ul class="pkg-dishes">${dishes}</ul>
          <button type="button" class="btn btn--quiet btn--block pkg-choose" data-action="choose-package"
                  data-pkg="${meta.key}" aria-pressed="${selected ? 'true' : 'false'}">
            ${escapeHtml(fill(selected ? pk.chosen : pk.choose, { name: pkg.name }))}
          </button>
        </div>`;
      })
      .join('');
  }

  function renderCuisineTabs() {
    const tabsEl = document.getElementById('cuisine-tabs');
    if (!tabsEl) return;
    const ct = getTranslation().cuisineTabs;
    tabsEl.innerHTML = CUISINE_KEYS.map((key) => {
      const active = activeCuisine === key;
      return `<button type="button" role="tab" class="cuisine-tab" id="cuisine-tab-${key}" data-cuisine="${key}"
        aria-selected="${active}" aria-controls="cuisine-spotlight" tabindex="${active ? '0' : '-1'}">${escapeHtml(ct[key])}</button>`;
    }).join('');
  }

  function renderCuisineSpotlight() {
    const panel = document.getElementById('cuisine-spotlight');
    if (!panel) return;
    const t = getTranslation();
    const spot = t.cuisineTabs.spotlights && t.cuisineTabs.spotlights[activeCuisine];
    if (!spot) {
      panel.hidden = true;
      return;
    }
    const added = estimatorState.menuInterest === activeCuisine;
    panel.setAttribute('aria-labelledby', `cuisine-tab-${activeCuisine}`);
    panel.innerHTML = `
      <div class="spotlight">
        <div>
          <h4 class="spotlight-title">${escapeHtml(spot.title)}</h4>
          <p class="spotlight-summary">${escapeHtml(spot.summary)}</p>
          <p class="spotlight-price">${escapeHtml(t.ui.packages.spotlightFrom)} <strong class="num">${escapeHtml(spot.price)}</strong></p>
          <button type="button" class="btn btn--quiet btn--sm" data-action="spotlight-interest" data-menu="${activeCuisine}" aria-pressed="${added}">
            ${added ? icon('i-check', 'icon icon--sm') : ''}<span>${escapeHtml(added ? t.ui.packages.spotlightAdded : t.ui.packages.spotlightPlan)}</span>
          </button>
        </div>
        <ul class="spotlight-dishes">${spot.dishes.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
      </div>`;
    panel.hidden = false;
  }

  function spotlightTitle(key) {
    const spot = getTranslation().cuisineTabs.spotlights[key];
    return spot ? spot.title : '';
  }

  /* ------------------------------------------------------------------------
     Planner
     ------------------------------------------------------------------------ */
  function renderEstimator() {
    const pkgWrap = document.getElementById('estimator-packages');
    const addonsWrap = document.getElementById('estimator-addons');
    if (!pkgWrap || !addonsWrap) return;
    const t = getTranslation();

    pkgWrap.innerHTML = SITE_CONFIG.packageMeta
      .map((meta) => {
        const checked = estimatorState.pkgKey === meta.key;
        return `
        <label class="choice">
          <input type="radio" name="pkg" value="${meta.key}"${checked ? ' checked' : ''} />
          <span class="choice-name">${escapeHtml(packageName(meta.key))}${
            meta.suggested ? `<span class="choice-meta">${escapeHtml(t.ui.packages.suggested)}</span>` : ''
          }</span>
          <span class="choice-price">${formatInr(meta.amount)}</span>
        </label>`;
      })
      .join('');

    addonsWrap.innerHTML = SITE_CONFIG.estimatorAddons
      .map((addon) => {
        const checked = estimatorState.addons.has(addon.key);
        return `
        <label class="choice">
          <input type="checkbox" name="addon" value="${addon.key}"${checked ? ' checked' : ''} />
          <span class="choice-name">${escapeHtml(addonLabel(addon.key))}</span>
          <span class="choice-price">+${formatInr(addon.amount)}</span>
        </label>`;
      })
      .join('');

    updateEstimatorSummary();
  }

  function guestErrorMessage(result) {
    const p = getTranslation().ui.planner;
    return { empty: p.errEmpty, whole: p.errWhole, min: p.errMin, max: p.errMax }[result.code] || '';
  }

  /** Keeps every guest control in step with estimatorState.guestsRaw. */
  function syncGuestInputs(source) {
    const num = document.getElementById('estimator-guests-input');
    const range = document.getElementById('estimator-guests-range');
    const enq = document.getElementById('enquiry-guests');
    const raw = estimatorState.guestsRaw;

    if (num && source !== num && num.value !== raw) num.value = raw;
    if (enq && source !== enq && enq.value !== raw) enq.value = raw;
    if (range && source !== range) {
      const n = Number(raw);
      if (raw.trim() !== '' && Number.isFinite(n)) {
        range.value = String(Math.min(LIMITS.estimateMax, Math.max(LIMITS.min, Math.round(n))));
      }
    }

    // Planner validation message (the enquiry field validates on blur / submit).
    const errEl = document.getElementById('planner-guests-error');
    const result = parseGuests(raw, LIMITS.estimateMax);
    if (num) {
      if (result.ok) num.removeAttribute('aria-invalid');
      else num.setAttribute('aria-invalid', 'true');
    }
    if (errEl) {
      if (result.ok) {
        errEl.textContent = '';
      } else {
        const custom =
          result.code === 'min' || result.code === 'max'
            ? ` <a class="text-link" href="#enquiry">${escapeHtml(getTranslation().ui.planner.customLink)}</a>`
            : '';
        errEl.innerHTML = `${escapeHtml(guestErrorMessage(result))}${custom}`;
      }
    }
    const enqErr = document.getElementById('enquiry-guests-error');
    if (enq && enqErr && enqErr.textContent) validateEnquiryField('guests');
  }

  function setGuests(raw, source) {
    estimatorState.guestsRaw = String(raw);
    syncGuestInputs(source);
    updateEstimatorSummary();
  }

  function stepGuests(delta) {
    const n = Number(estimatorState.guestsRaw);
    const base = estimatorState.guestsRaw.trim() !== '' && Number.isFinite(n) ? Math.round(n) : LIMITS.min;
    const next = Math.min(LIMITS.estimateMax, Math.max(LIMITS.min, base + delta));
    setGuests(String(next), null);
  }

  function updateEstimatorSummary() {
    const t = getTranslation();
    const p = t.ui.planner;
    const est = computeEstimate();
    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    const wrap = document.getElementById('estimator-summary');
    const invalid = document.getElementById('est-invalid');
    const pkg = SITE_CONFIG.packageMeta.find((m) => m.key === estimatorState.pkgKey);

    set('est-summary-occasion', occasionLabel(estimatorState.occasion) || p.notChosen);
    set('est-summary-pkg', pkg ? packageName(pkg.key) : p.notChosen);
    set('est-base-rate', pkg ? formatInr(pkg.amount) : '—');

    const extras = SITE_CONFIG.estimatorAddons.filter((a) => estimatorState.addons.has(a.key));
    set(
      'est-extras',
      extras.length ? extras.map((a) => `${addonLabel(a.key)} +${formatInr(a.amount)}`).join(', ') : p.none
    );

    if (est) {
      set('est-guests-count', formatCount(est.guests));
      set('est-per-plate', `${formatInr(est.perPlate)} ${p.perPlateUnit}`);
      set('est-total-amount', formatInr(est.total));
      if (invalid) invalid.hidden = true;
      if (wrap) wrap.classList.remove('is-estimate-invalid');
    } else {
      set('est-guests-count', '—');
      set('est-per-plate', '—');
      set('est-total-amount', '—');
      if (invalid) {
        invalid.textContent = p.invalid;
        invalid.hidden = false;
      }
      if (wrap) wrap.classList.add('is-estimate-invalid');
    }

    renderEnquiryEstimate();
    if (draftOpen) refreshDraft();
  }

  /* ------------------------------------------------------------------------
     Enquiry: estimate carry-over, validation and message preview
     ------------------------------------------------------------------------ */
  function renderEnquiryEstimate() {
    const box = document.getElementById('enquiry-estimate');
    if (!box) return;
    const t = getTranslation();
    const e = t.ui.enquiry;
    const p = t.ui.planner;
    const parts = [];

    if (estimatorState.includeEstimate) {
      const est = computeEstimate();
      if (est) {
        const extras = est.extras.length
          ? est.extras.map((a) => `${escapeHtml(addonLabel(a.key))} <span class="nowrap">(+${formatInr(a.amount)})</span>`).join(', ')
          : escapeHtml(p.none);
        parts.push(`
          <h3>${escapeHtml(e.estimateTitle)}</h3>
          <ul class="estimate-lines">
            <li>${escapeHtml(p.package)}: <strong>${escapeHtml(packageName(est.pkg.key))}</strong> · ${escapeHtml(p.baseRate)} ${formatInr(est.pkg.amount)}</li>
            <li>${escapeHtml(p.guests)}: <strong class="num">${formatCount(est.guests)}</strong></li>
            <li>${escapeHtml(p.extras)}: ${extras}</li>
            <li>${escapeHtml(p.perPlate)}: <strong class="num">${formatInr(est.perPlate)}</strong></li>
            <li>${escapeHtml(p.total)}: <strong class="num">${formatInr(est.total)}</strong></li>
          </ul>`);
      } else {
        const enquiryRange = parseGuests(estimatorState.guestsRaw, LIMITS.enquiryMax);
        const msg = enquiryRange.ok || enquiryRange.code === 'min' ? e.estimateOutOfRange : e.estimateInvalid;
        parts.push(`<h3>${escapeHtml(e.estimateTitle)}</h3><p class="estimate-warning">${escapeHtml(msg)}</p>`);
      }
      parts.push(`
        <div class="estimate-actions">
          <a class="link-btn" href="#budget-estimator">${escapeHtml(e.editPlan)}</a>
          <button type="button" class="link-btn" data-action="remove-estimate">${escapeHtml(e.removeEstimate)}</button>
        </div>`);
    } else {
      parts.push(`<p>${escapeHtml(e.estimateNone)}</p>
        <div class="estimate-actions"><a class="link-btn" href="#budget-estimator">${escapeHtml(e.addEstimate)}</a></div>`);
    }

    if (estimatorState.menuInterest) {
      parts.push(`
        <p style="margin-top:12px">${escapeHtml(e.menuInterest)}: <strong>${escapeHtml(spotlightTitle(estimatorState.menuInterest))}</strong></p>
        <div class="estimate-actions"><button type="button" class="link-btn" data-action="remove-menu">${escapeHtml(e.removeMenu)}</button></div>`);
    }
    box.innerHTML = parts.join('');
  }

  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  const enquiryFieldIds = {
    name: 'enquiry-name',
    phone: 'enquiry-phone',
    occasion: 'enquiry-occasion',
    date: 'enquiry-date',
    guests: 'enquiry-guests',
  };

  function setFieldError(input, message) {
    if (!input) return;
    const errorEl = document.getElementById(`${input.id}-error`);
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = message;
    } else {
      input.removeAttribute('aria-invalid');
      if (errorEl) errorEl.textContent = '';
    }
  }

  function validateEnquiryField(key) {
    const input = document.getElementById(enquiryFieldIds[key]);
    if (!input) return true;
    const t = getTranslation();
    const legacy = t.enquiry.errors;
    const errs = t.ui.enquiry.errors;
    const val = input.value.trim();
    let msg = '';

    if (key === 'name' && val.length < 2) msg = legacy.name;
    if (key === 'phone') {
      const digits = val.replace(/\D/g, '');
      const ok =
        (digits.length === 10 && /^[6-9]/.test(digits)) ||
        (digits.length === 12 && digits.startsWith('91') && /^[6-9]/.test(digits.slice(2)));
      if (!ok) msg = legacy.phone;
    }
    if (key === 'occasion' && !val) msg = errs.occasion;
    if (key === 'date') {
      if (!val) msg = legacy.date;
      else if (val < todayIso()) msg = errs.date;
    }
    if (key === 'guests') {
      const raw = input.validity && input.validity.badInput ? 'x' : input.value;
      if (!parseGuests(raw, LIMITS.enquiryMax).ok) msg = errs.guests;
    }
    setFieldError(input, msg);
    return !msg;
  }

  function buildDraftMessage() {
    const t = getTranslation();
    const w = t.ui.enquiry.wa;
    const p = t.ui.planner;
    const val = (id) => {
      const el = document.getElementById(id);
      return el ? el.value.trim() : '';
    };
    const dateVal = val('enquiry-date');
    let dateText = dateVal;
    try {
      if (dateVal) {
        dateText = new Date(`${dateVal}T00:00:00`).toLocaleDateString(t.locale, {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        });
      }
    } catch (_) {
      dateText = dateVal;
    }

    const lines = [w.intro, ''];
    lines.push(`*${w.name}:* ${val('enquiry-name')}`);
    lines.push(`*${w.phone}:* ${val('enquiry-phone')}`);
    lines.push(`*${w.occasion}:* ${occasionLabel(estimatorState.occasion)}`);
    lines.push(`*${w.date}:* ${dateText}`);
    lines.push(`*${w.guests}:* ${formatCount(Number(estimatorState.guestsRaw))}`);
    if (estimatorState.diet && estimatorState.diet !== 'none') {
      lines.push(`*${w.diet}:* ${dietLabel(estimatorState.diet)}`);
    }
    if (estimatorState.menuInterest) {
      lines.push(`*${w.menu}:* ${spotlightTitle(estimatorState.menuInterest)}`);
    }

    if (estimatorState.includeEstimate) {
      const est = computeEstimate();
      lines.push('');
      if (est) {
        const extras = est.extras.length
          ? est.extras.map((a) => `${addonLabel(a.key)} (+${formatInr(a.amount)})`).join(', ')
          : p.none;
        lines.push(`*${w.estimate}*`);
        lines.push(`${w.package}: ${packageName(est.pkg.key)} (${formatInr(est.pkg.amount)} ${p.perPlateUnit})`);
        lines.push(`${w.extras}: ${extras}`);
        lines.push(`${w.rate}: ${formatInr(est.perPlate)}`);
        lines.push(`${w.total}: ${formatInr(est.total)}`);
      } else {
        lines.push(w.customQuote);
      }
    }

    const notes = val('enquiry-message');
    if (notes) {
      lines.push('');
      lines.push(`*${w.notes}:* ${notes}`);
    }
    lines.push('');
    lines.push(w.closing);
    return lines.join('\n');
  }

  function refreshDraft() {
    const pre = document.getElementById('draft-text');
    const open = document.getElementById('draft-open');
    const demoBox = document.getElementById('draft-demo');
    if (!pre) return;
    lastDraftText = buildDraftMessage();
    pre.textContent = lastDraftText;
    const url = buildWhatsAppUrl(lastDraftText);
    if (open) {
      if (url) {
        open.setAttribute('href', url);
        open.hidden = false;
      } else {
        open.removeAttribute('href');
        open.hidden = true;
      }
    }
    if (demoBox) demoBox.hidden = !!url;
  }

  function showDraft() {
    const form = document.getElementById('enquiry-form');
    const preview = document.getElementById('enquiry-preview');
    if (!form || !preview) return;
    draftOpen = true;
    refreshDraft();
    saveEnquiry();
    form.hidden = true;
    preview.hidden = false;
    const status = document.getElementById('copy-status');
    if (status) status.textContent = '';
    preview.focus({ preventScroll: true });
    preview.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function hideDraft() {
    const form = document.getElementById('enquiry-form');
    const preview = document.getElementById('enquiry-preview');
    draftOpen = false;
    if (preview) preview.hidden = true;
    if (form) {
      form.hidden = false;
      const first = document.getElementById('enquiry-name');
      if (first) first.focus();
    }
  }

  function copyDraft() {
    const status = document.getElementById('copy-status');
    const e = getTranslation().ui.enquiry;
    const done = (ok) => {
      if (status) status.textContent = ok ? e.copied : e.copyFailed;
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lastDraftText).then(() => done(true), () => done(false));
    } else {
      done(false);
    }
  }

  function initEnquiryForm() {
    const form = document.getElementById('enquiry-form');
    if (!form) return;
    const dateInput = document.getElementById('enquiry-date');
    if (dateInput) {
      dateInput.setAttribute('min', todayIso());
      dateInput.addEventListener('change', checkDateAvailability);
    }

    Object.keys(enquiryFieldIds).forEach((key) => {
      const input = document.getElementById(enquiryFieldIds[key]);
      if (!input) return;
      input.addEventListener('blur', () => validateEnquiryField(key));
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') validateEnquiryField(key);
      });
    });

    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      let firstInvalid = null;
      Object.keys(enquiryFieldIds).forEach((key) => {
        if (!validateEnquiryField(key) && !firstInvalid) firstInvalid = document.getElementById(enquiryFieldIds[key]);
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      showDraft();
    });
  }


  /* ------------------------------------------------------------------------
     Live content from the database (falls back to SITE_CONFIG if unreachable)
     ------------------------------------------------------------------------ */
  const LANGS = SITE_CONFIG.supportedLanguages;
  let lastSavedSignature = '';
  let availabilityTimer = null;
  let activeOffer = null;

  function pickLang(obj, lang) {
    if (!obj || typeof obj !== 'object') return obj || '';
    return obj[lang] || obj.en || '';
  }

  function applyRemoteContent(data) {
    const { settings, packages, addons, gallery, offers, reviews } = data;
    if (settings) {
      SITE_CONFIG.demo.enabled = !!settings.demo_enabled;
      const c = SITE_CONFIG.contact;
      if (settings.phone_display) c.phoneDisplay = settings.phone_display;
      if (settings.phone_raw) c.phoneRaw = settings.phone_raw;
      if (settings.whatsapp_number) c.whatsappNumber = settings.whatsapp_number;
      if (settings.email) c.email = settings.email;
      if (settings.fssai) c.fssai = settings.fssai;
      if (settings.street_address) c.streetAddress = settings.street_address;
      if (settings.city) c.city = settings.city;
      if (settings.postal_code) c.postalCode = settings.postal_code;
      if (settings.maps_link) c.mapsLink = settings.maps_link;
      if (settings.maps_embed_url) c.mapsEmbedUrl = settings.maps_embed_url;
      if (settings.instagram_url) SITE_CONFIG.social.instagramUrl = settings.instagram_url;
      if (settings.facebook_url) SITE_CONFIG.social.facebookUrl = settings.facebook_url;
      if (Array.isArray(settings.hours)) c.openingHours = settings.hours;
      SITE_CONFIG.verified = { reviews: !!settings.reviews_verified, faq: !!settings.faq_verified };
      LIMITS.min = settings.min_guests || LIMITS.min;
      LIMITS.estimateMax = settings.estimate_max_guests || LIMITS.estimateMax;
      LIMITS.enquiryMax = settings.enquiry_max_guests || LIMITS.enquiryMax;
    }
    if (Array.isArray(packages) && packages.length) {
      SITE_CONFIG.packageMeta = packages.map((p) => ({ key: p.key, amount: p.rate, price: formatInr(p.rate), suggested: !!p.suggested }));
      LANGS.forEach((lang) => {
        SITE_CONFIG.translations[lang].menuSection.packages = packages.map((p) => ({
          name: pickLang(p.name, lang),
          tagline: pickLang(p.tagline, lang),
          dishes: (p.dishes && (p.dishes[lang] || p.dishes.en)) || [],
        }));
      });
      if (!SITE_CONFIG.packageMeta.some((m) => m.key === estimatorState.pkgKey)) {
        const sug = SITE_CONFIG.packageMeta.find((m) => m.suggested) || SITE_CONFIG.packageMeta[0];
        estimatorState.pkgKey = sug.key;
      }
    }
    if (Array.isArray(addons)) {
      SITE_CONFIG.estimatorAddons = addons.map((a) => ({ key: a.key, amount: a.rate }));
      LANGS.forEach((lang) => {
        const labels = {};
        addons.forEach((a) => (labels[a.key] = pickLang(a.label, lang)));
        SITE_CONFIG.translations[lang].estimator.addons = labels;
      });
      Array.from(estimatorState.addons).forEach((k) => {
        if (!addons.some((a) => a.key === k)) estimatorState.addons.delete(k);
      });
    }
    if (Array.isArray(gallery) && gallery.length) {
      SITE_CONFIG.images.gallery = gallery.map((g) => ({ src: g.image_url, width: g.width || 960, height: g.height || 720 }));
      SITE_CONFIG.galleryFeatured = gallery.map((_, i) => i);
      LANGS.forEach((lang) => {
        SITE_CONFIG.translations[lang].gallerySection.items = gallery.map((g) => ({
          caption: pickLang(g.caption, lang),
          alt: pickLang(g.alt, lang),
        }));
      });
    }
    const real = Array.isArray(reviews) ? reviews.filter((r) => !r.is_sample) : [];
    if (real.length) {
      LANGS.forEach((lang) => {
        SITE_CONFIG.translations[lang].reviewsSection.items = real.map((r) => ({ name: r.name, eventType: r.event_type || '', text: r.text }));
      });
      SITE_CONFIG.verified.reviews = true;
    }
    activeOffer = Array.isArray(offers) && offers.length ? offers[0] : null;
  }

  async function loadRemoteContent() {
    if (!window.SatvikAPI) return false;
    const api = window.SatvikAPI;
    try {
      const [settings, packages, addons, gallery, offers, reviews] = await Promise.all([
        api.rpc('get_public_settings'), // safe subset only; contact details appear once live
        api.select('packages', { order: 'sort.asc' }),
        api.select('addons', { order: 'sort.asc' }),
        api.select('gallery', { order: 'sort.asc', featured: 'eq.true' }),
        api.select('offers', { order: 'created_at.desc', limit: '1' }),
        api.select('reviews', { select: 'id,name,event_type,text,rating,language,is_sample,created_at', order: 'created_at.desc', limit: '12' }),
      ]);
      applyRemoteContent({ settings, packages, addons, gallery, offers, reviews });
      return true;
    } catch (err) {
      return false; // keep the built-in SITE_CONFIG content
    }
  }

  function renderOffer() {
    const el = document.getElementById('offer-banner');
    if (!el) return;
    if (!activeOffer) {
      el.hidden = true;
      return;
    }
    const text = pickLang(activeOffer.text, currentLang);
    const safeLink = /^(#[\w-]*|\/(?!\/)\S*|https:\/\/\S+)$/.test(activeOffer.link || '') ? activeOffer.link : '';
    el.innerHTML = safeLink
      ? `<a href="${escapeHtml(withRoot(safeLink.startsWith('/') ? safeLink.slice(1) : safeLink))}">${escapeHtml(text)}</a>`
      : `<span>${escapeHtml(text)}</span>`;
    el.hidden = !text;
  }

  /* Save the enquiry when it is previewed, so it is never lost. */
  async function saveEnquiry() {
    const status = document.getElementById('save-status');
    const e = getTranslation().ui.enquiry;
    if (!window.SatvikAPI) return;
    const val = (id) => {
      const el = document.getElementById(id);
      return el ? el.value.trim() : '';
    };
    const est = estimatorState.includeEstimate ? computeEstimate() : null;
    const payload = {
      name: val('enquiry-name'),
      phone: val('enquiry-phone'),
      occasion: estimatorState.occasion,
      date: val('enquiry-date'),
      guests: Number(estimatorState.guestsRaw),
      diet: estimatorState.diet,
      package: est ? est.pkg.key : estimatorState.includeEstimate ? estimatorState.pkgKey : null,
      addons: est ? est.extras.map((a) => a.key) : [],
      includeEstimate: !!est,
      menuInterest: estimatorState.menuInterest || null,
      notes: val('enquiry-message'),
      language: currentLang,
      source: (new URLSearchParams(window.location.search).get('utm_source') || document.referrer || '').slice(0, 120),
      pageUrl: window.location.href.slice(0, 300),
      website: val('enquiry-website'),
    };
    const signature = JSON.stringify(payload);
    if (signature === lastSavedSignature) return;
    if (status) status.textContent = e.saving;
    try {
      await window.SatvikAPI.rpc('submit_enquiry', { p: payload });
      lastSavedSignature = signature;
      if (status) status.textContent = e.saved;
    } catch (err) {
      if (status) status.textContent = /rate_limited/.test(err.message) ? e.rateLimited : e.saveFailed;
    }
  }

  function checkDateAvailability() {
    const input = document.getElementById('enquiry-date');
    const out = document.getElementById('enquiry-date-status');
    if (!input || !out || !window.SatvikAPI) return;
    clearTimeout(availabilityTimer);
    const day = input.value;
    const a = getTranslation().ui.enquiry.availability;
    if (!day || day < todayIso()) {
      out.textContent = '';
      out.removeAttribute('data-status');
      return;
    }
    out.textContent = a.checking;
    availabilityTimer = setTimeout(async () => {
      try {
        const rows = await window.SatvikAPI.rpc('get_availability', { p_from: day, p_to: day });
        const st = rows && rows[0] ? rows[0].status : null;
        if (input.value !== day) return;
        out.textContent = st ? a[st] : '';
        if (st) out.setAttribute('data-status', st);
      } catch (_) {
        out.textContent = '';
      }
    }, 250);
  }

  /* ------------------------------------------------------------------------
     Supporting sections
     ------------------------------------------------------------------------ */
  function renderWhyChooseUs() {
    const container = document.getElementById('why-grid');
    if (!container) return;
    container.innerHTML = getTranslation()
      .why.items.map((item) => `<li class="why-item"><h4>${escapeHtml(item.title)}</h4><p>${escapeHtml(item.description)}</p></li>`)
      .join('');
  }

  function renderGallery() {
    const container = document.getElementById('gallery-grid');
    if (!container) return;
    const t = getTranslation();
    const order = SITE_CONFIG.galleryFeatured || SITE_CONFIG.images.gallery.map((_, i) => i);
    container.innerHTML = order
      .map((idx, pos) => {
        const meta = SITE_CONFIG.images.gallery[idx];
        const copy = t.gallerySection.items[idx] || { alt: '', caption: '' };
        if (!meta) return '';
        return `
        <a href="${escapeHtml(withRoot(meta.src))}" class="glightbox gallery-item" data-gallery="satvik"
           data-glightbox="description: ${escapeHtml(copy.caption)}"
           aria-label="${escapeHtml(t.a11y.openPhoto)}: ${escapeHtml(copy.caption)}">
          <img src="${escapeHtml(withRoot(meta.src))}" alt="${escapeHtml(copy.alt)}" width="${meta.width}" height="${meta.height}"
               loading="lazy" decoding="async"${pos === 0 ? ' sizes="(min-width: 900px) 66vw, 100vw"' : ''} />
        </a>`;
      })
      .join('');
  }

  function renderTestimonials() {
    const container = document.getElementById('reviews-wrapper');
    if (!container) return;
    container.innerHTML = getTranslation()
      .reviewsSection.items.map(
        (r) => `
        <figure class="review">
          <blockquote>“${escapeHtml(r.text)}”</blockquote>
          <figcaption><strong>${escapeHtml(r.name)}</strong> · ${escapeHtml(r.eventType)}</figcaption>
        </figure>`
      )
      .join('');
  }

  function renderFaqAccordion() {
    const container = document.getElementById('faq-list');
    if (!container) return;
    const items = getTranslation().faqSection.items || [];
    const openIdx = new Set(
      Array.from(container.querySelectorAll('.faq-trigger[aria-expanded="true"]')).map((b) => b.dataset.idx)
    );
    container.innerHTML = items
      .map((item, idx) => {
        const open = openIdx.has(String(idx));
        return `
        <div class="faq-item">
          <h3>
            <button type="button" class="faq-trigger" id="faq-btn-${idx}" data-idx="${idx}"
                    aria-expanded="${open}" aria-controls="faq-panel-${idx}">
              <span>${escapeHtml(item.q)}</span>${icon('i-chevron')}
            </button>
          </h3>
          <div class="faq-panel" id="faq-panel-${idx}" role="region" aria-labelledby="faq-btn-${idx}"${open ? '' : ' hidden'}>
            <p>${escapeHtml(item.a)}</p>
          </div>
        </div>`;
      })
      .join('');
    syncFaqSchema(items);
  }

  function initLightbox() {
    if (lightboxInstance && typeof lightboxInstance.destroy === 'function') {
      lightboxInstance.destroy();
      lightboxInstance = null;
    }
    if (typeof window.GLightbox === 'function' && document.querySelector('.glightbox')) {
      lightboxInstance = window.GLightbox({ selector: '.glightbox', touchNavigation: true, loop: true });
    }
  }

  /* ------------------------------------------------------------------------
     Menu share & print (share goes to a contact the visitor picks; no business number)
     ------------------------------------------------------------------------ */
  function shareMenu() {
    const t = getTranslation();
    const pk = t.ui.packages;
    const lines = [pk.shareIntro, ''];
    t.menuSection.packages.forEach((pkg, idx) => {
      const meta = SITE_CONFIG.packageMeta[idx];
      if (meta) lines.push(`• *${pkg.name}* — ${formatInr(meta.amount)} ${pk.perPlate}: ${pkg.tagline}`);
    });
    lines.push('', pk.shareFooter);
    if (isLive()) lines.push(SITE_CONFIG.contact.phoneDisplay);
    if (/^https?:/.test(window.location.href)) {
      const url = new URL(window.location.href);
      url.hash = 'menu';
      url.search = `?lang=${currentLang}`;
      lines.push(url.href);
    }
    const link = document.createElement('a');
    link.href = `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  /* ------------------------------------------------------------------------
     Event wiring — every listener is attached once, at boot.
     Rendering only replaces markup, so language switches never add handlers.
     ------------------------------------------------------------------------ */
  function initEstimatorInputs() {
    const num = document.getElementById('estimator-guests-input');
    const range = document.getElementById('estimator-guests-range');
    const enq = document.getElementById('enquiry-guests');
    const planner = document.getElementById('planner-form');

    const readRaw = (input) => (input.validity && input.validity.badInput ? 'x' : input.value);
    if (num) num.addEventListener('input', () => setGuests(readRaw(num), num));
    if (range) range.addEventListener('input', () => setGuests(range.value, range));
    if (enq) enq.addEventListener('input', () => setGuests(readRaw(enq), enq));

    if (planner) {
      planner.addEventListener('submit', (e) => e.preventDefault());
      planner.addEventListener('change', (e) => {
        const target = e.target;
        if (target.name === 'pkg') {
          estimatorState.pkgKey = target.value;
          renderPackages();
          updateEstimatorSummary();
        } else if (target.name === 'addon') {
          if (target.checked) estimatorState.addons.add(target.value);
          else estimatorState.addons.delete(target.value);
          updateEstimatorSummary();
        }
      });
    }

    ['planner-occasion', 'enquiry-occasion'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('change', () => {
        estimatorState.occasion = el.value;
        syncSelectValues();
        updateEstimatorSummary();
        if (id === 'enquiry-occasion' && el.getAttribute('aria-invalid') === 'true') validateEnquiryField('occasion');
      });
    });
    ['planner-diet', 'enquiry-diet'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('change', () => {
        estimatorState.diet = el.value;
        syncSelectValues();
        updateEstimatorSummary();
      });
    });
  }

  function handleAction(el, ev) {
    const action = el.getAttribute('data-action');
    switch (action) {
      case 'plan-occasion':
        estimatorState.occasion = el.getAttribute('data-occasion') || '';
        syncSelectValues();
        updateEstimatorSummary();
        break; // the link itself moves to #budget-estimator
      case 'plan-diet':
        estimatorState.diet = el.getAttribute('data-diet') || 'none';
        syncSelectValues();
        updateEstimatorSummary();
        break;
      case 'choose-package':
        estimatorState.pkgKey = el.getAttribute('data-pkg');
        renderPackages();
        renderEstimator();
        scrollToId('budget-estimator');
        break;
      case 'guests-step':
        stepGuests(Number(el.getAttribute('data-step')) || 0);
        break;
      case 'continue-to-enquiry':
        estimatorState.includeEstimate = true;
        renderEnquiryEstimate();
        break;
      case 'remove-estimate':
        estimatorState.includeEstimate = false;
        renderEnquiryEstimate();
        break;
      case 'spotlight-interest': {
        const key = el.getAttribute('data-menu');
        estimatorState.menuInterest = estimatorState.menuInterest === key ? '' : key;
        renderCuisineSpotlight();
        renderEnquiryEstimate();
        break;
      }
      case 'remove-menu':
        estimatorState.menuInterest = '';
        renderCuisineSpotlight();
        renderEnquiryEstimate();
        break;
      case 'copy-draft':
        copyDraft();
        break;
      case 'edit-draft':
        hideDraft();
        break;
      default:
        return;
    }
    if (ev && el.tagName === 'BUTTON') ev.preventDefault();
  }

  function initDelegatedEvents() {
    document.addEventListener('click', (ev) => {
      const langBtn = ev.target.closest('.lang-btn');
      if (langBtn) {
        const next = langBtn.getAttribute('data-lang');
        const href = langBtn.getAttribute('data-href');
        if (next && next !== currentLang) {
          if (href) {
            // Separate URL per language: go there and keep the section the visitor was on,
            // carrying the planner choices and anything typed in the enquiry form.
            saveLanguagePreference(next);
            carryStateForLanguageSwitch();
            window.location.href = href + (window.location.hash || '');
          } else {
            setLanguage(next, true);
          }
        }
        return;
      }
      const tab = ev.target.closest('.cuisine-tab');
      if (tab) {
        activeCuisine = tab.getAttribute('data-cuisine');
        renderCuisineTabs();
        renderCuisineSpotlight();
        const again = document.getElementById(`cuisine-tab-${activeCuisine}`);
        if (again) again.focus();
        return;
      }
      const faq = ev.target.closest('.faq-trigger');
      if (faq) {
        const open = faq.getAttribute('aria-expanded') === 'true';
        faq.setAttribute('aria-expanded', open ? 'false' : 'true');
        const panel = document.getElementById(faq.getAttribute('aria-controls'));
        if (panel) panel.hidden = open;
        return;
      }
      const actionEl = ev.target.closest('[data-action]');
      if (actionEl) handleAction(actionEl, ev);
    });

    // Arrow keys move between cuisine tabs (WAI-ARIA tabs pattern).
    document.addEventListener('keydown', (ev) => {
      const tab = ev.target.closest && ev.target.closest('.cuisine-tab');
      if (!tab || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) return;
      ev.preventDefault();
      const idx = CUISINE_KEYS.indexOf(tab.getAttribute('data-cuisine'));
      let next = idx;
      if (ev.key === 'ArrowRight') next = (idx + 1) % CUISINE_KEYS.length;
      if (ev.key === 'ArrowLeft') next = (idx - 1 + CUISINE_KEYS.length) % CUISINE_KEYS.length;
      if (ev.key === 'Home') next = 0;
      if (ev.key === 'End') next = CUISINE_KEYS.length - 1;
      activeCuisine = CUISINE_KEYS[next];
      renderCuisineTabs();
      renderCuisineSpotlight();
      const el = document.getElementById(`cuisine-tab-${activeCuisine}`);
      if (el) el.focus();
    });

    const shareBtn = document.getElementById('share-menu-whatsapp');
    if (shareBtn) shareBtn.addEventListener('click', shareMenu);
    const printBtn = document.getElementById('print-menu-btn');
    if (printBtn) printBtn.addEventListener('click', () => window.print());
  }

  /* ------------------------------------------------------------------------
     Navigation drawer (focus trap, Escape, background made inert)
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-nav');
    const closeBtn = document.getElementById('mobile-nav-close');
    if (!toggle || !drawer) return;
    const background = ['site-header', 'main-content', 'site-footer', 'floating-action']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const focusables = () =>
      Array.from(drawer.querySelectorAll('a[href], button:not([disabled])')).filter((el) => el.offsetParent !== null);

    const open = () => {
      drawer.hidden = false;
      drawer.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('nav-open');
      background.forEach((el) => el.setAttribute('inert', ''));
      (closeBtn || focusables()[0]).focus();
    };
    const close = (restoreFocus) => {
      if (drawer.hidden) return;
      drawer.hidden = true;
      drawer.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
      background.forEach((el) => el.removeAttribute('inert'));
      if (restoreFocus) toggle.focus();
    };

    toggle.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', () => close(true));
    drawer.addEventListener('click', (ev) => {
      if (ev.target === drawer) close(true);
      if (ev.target.closest('a[href]')) close(false);
    });
    document.addEventListener('keydown', (ev) => {
      if (drawer.hidden) return;
      if (ev.key === 'Escape') {
        ev.preventDefault();
        close(true);
      } else if (ev.key === 'Tab') {
        const items = focusables();
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (ev.shiftKey && document.activeElement === first) {
          ev.preventDefault();
          last.focus();
        } else if (!ev.shiftKey && document.activeElement === last) {
          ev.preventDefault();
          first.focus();
        }
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1100) close(false);
    });
  }

  /* ------------------------------------------------------------------------
     Floating action: tucked away near the hero, planner, enquiry and footer
     ------------------------------------------------------------------------ */
  function initFloatingAction() {
    const btn = document.getElementById('floating-action');
    if (!btn) return;
    btn.hidden = false;
    btn.classList.add('is-tucked');
    if (!('IntersectionObserver' in window)) return;
    const watched = ['top', 'budget-estimator', 'enquiry', 'site-footer']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const visible = new Set();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => (en.isIntersecting ? visible.add(en.target) : visible.delete(en.target)));
        const tucked = visible.size > 0;
        btn.classList.toggle('is-tucked', tucked);
        if (tucked) btn.setAttribute('tabindex', '-1');
        else btn.removeAttribute('tabindex');
      },
      { threshold: 0 }
    );
    watched.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------------
     Language switch & boot
     ------------------------------------------------------------------------ */
  function setLanguage(lang, persist) {
    if (!SITE_CONFIG.supportedLanguages.includes(lang)) lang = SITE_CONFIG.defaultLanguage;
    currentLang = lang;
    if (persist) saveLanguagePreference(lang);

    applyStaticTranslations(lang);
    hydrateStaticContactAndImages();
    syncJsonLdSchema();
    renderOccasions();
    renderSelects();
    renderPackages();
    renderCuisineTabs();
    renderCuisineSpotlight();
    renderEstimator(); // also refreshes the summary, enquiry estimate and an open draft
    syncGuestInputs(null);
    renderWhyChooseUs();
    renderGallery();
    renderTestimonials();
    renderFaqAccordion();
    renderOffer();
    initLightbox();
    const dateStatus = document.getElementById('enquiry-date-status');
    if (dateStatus && dateStatus.getAttribute('data-status')) {
      dateStatus.textContent = getTranslation().ui.enquiry.availability[dateStatus.getAttribute('data-status')];
    }

    // Re-translate any visible enquiry errors without clearing the visitor's input.
    Object.keys(enquiryFieldIds).forEach((key) => {
      const input = document.getElementById(enquiryFieldIds[key]);
      if (input && input.getAttribute('aria-invalid') === 'true') validateEnquiryField(key);
    });
  }

  const CARRY_KEY = 'satvik_carry';
  const CARRY_FIELDS = ['enquiry-name', 'enquiry-phone', 'enquiry-occasion', 'enquiry-date', 'enquiry-guests', 'enquiry-diet', 'enquiry-message'];

  function carryStateForLanguageSwitch() {
    try {
      const form = {};
      CARRY_FIELDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.value) form[id] = el.value;
      });
      const est = Object.assign({}, estimatorState, { addons: Array.from(estimatorState.addons) });
      sessionStorage.setItem(CARRY_KEY, JSON.stringify({ est, form, at: Date.now() }));
    } catch (_) {
      /* storage blocked: the new page simply starts fresh */
    }
  }

  function restoreCarriedState() {
    let data = null;
    try {
      data = JSON.parse(sessionStorage.getItem(CARRY_KEY) || 'null');
      sessionStorage.removeItem(CARRY_KEY);
    } catch (_) {
      return;
    }
    if (!data || Date.now() - (data.at || 0) > 5 * 60 * 1000) return;
    const est = data.est || {};
    ['occasion', 'diet', 'guestsRaw', 'pkgKey', 'includeEstimate', 'menuInterest'].forEach((k) => {
      if (k in est) estimatorState[k] = est[k];
    });
    if (Array.isArray(est.addons)) estimatorState.addons = new Set(est.addons);
    Object.entries(data.form || {}).forEach(([id, value]) => {
      const el = document.getElementById(id);
      if (el && CARRY_FIELDS.includes(id)) el.value = value;
    });
  }

  /** Old links such as /?lang=mr go to that language's own page. */
  function redirectLanguageQuery() {
    if (!PAGE_LANG) return false;
    let urlLang = '';
    try {
      urlLang = (new URLSearchParams(window.location.search).get('lang') || '').toLowerCase();
    } catch (_) {
      return false;
    }
    if (!urlLang || urlLang === PAGE_LANG || !SITE_CONFIG.supportedLanguages.includes(urlLang)) return false;
    const btn = document.querySelector(`.lang-btn[data-lang="${urlLang}"][data-href]`);
    if (!btn) return false;
    window.location.replace(btn.getAttribute('data-href') + (window.location.hash || ''));
    return true;
  }

  function boot() {
    if (redirectLanguageQuery()) return;
    initDelegatedEvents();
    initEstimatorInputs();
    initEnquiryForm();
    initNavigation();
    restoreCarriedState();
    setLanguage(detectInitialLanguage(), false);
    initFloatingAction();
    loadRemoteContent().then((ok) => {
      if (ok) setLanguage(currentLang, false);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

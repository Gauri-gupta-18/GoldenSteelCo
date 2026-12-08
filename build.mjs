import { writeFileSync } from 'node:fs';

const out = new URL('./dist/', import.meta.url);
const write = (name, content) => writeFileSync(new URL(name, out), content);

const products = [
  {
    slug: 'hr-coils',
    name: 'HR Coils',
    label: 'Hot rolled steel',
    photo: 'coils',
    alt: 'Rolled steel coil with layers of strip visible around its centre',
    short: 'Hot rolled strip in continuous coil form.',
    overview: 'Hot rolled coils are lengths of steel strip wound into compact rolls. The continuous format suits processes that feed steel from a coil, including levelling, cutting and roll forming.',
    uses: 'Formed sections, fabricated components and further processing into flat sheets.',
    specs: ['Steel grade', 'Strip width and thickness', 'Coil weight and quantity']
  },
  {
    slug: 'sheets',
    name: 'Sheets',
    label: 'Flat steel',
    photo: 'sheets',
    alt: 'Flat steel sheets stacked with their edges aligned',
    short: 'Flat steel sheets for forming and fabrication.',
    overview: 'Steel sheets provide a flat starting point for cutting, bending and forming parts. Choosing the right thickness, surface condition and grade helps match the sheet to the job.',
    uses: 'Bent profiles, panels, enclosures and general fabrication.',
    specs: ['Steel grade and finish', 'Sheet length, width and thickness', 'Number of sheets']
  },
  {
    slug: 'plates',
    name: 'Plates',
    label: 'Flat steel',
    photo: 'plates',
    alt: 'Thick steel plates stacked in parallel layers',
    short: 'Steel plate for heavier fabrication work.',
    overview: 'Steel plate is a flat product used where a design calls for a thicker section. The required grade and dimensions depend on the drawing, loading and fabrication process.',
    uses: 'Base plates, brackets, frames and fabricated equipment parts.',
    specs: ['Steel grade or drawing reference', 'Plate length, width and thickness', 'Number of plates']
  },
  {
    slug: 'ctl-sheets',
    name: 'CTL Sheets',
    label: 'Cut-to-length steel',
    photo: 'ctl',
    alt: 'Steel sheet passing through a cut-to-length processing line',
    short: 'Coil steel cut into sheets of a specified length.',
    overview: 'Cut-to-length (CTL) sheets are made by unwinding and levelling coil steel, then cutting it across its width. Specifying the finished sheet length can reduce secondary cutting and simplify handling.',
    uses: 'Production runs that need repeat sheet lengths and blanks ready for the next fabrication step.',
    specs: ['Steel grade and thickness', 'Finished width, length and tolerance', 'Number of sheets']
  }
];

const symbols = {
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  phone: '<path d="m7 3 3 5-2.2 2.3a14 14 0 0 0 5.9 5.9L16 14l5 3-1.1 3.3c-.3.8-1.2 1.3-2 1.1C10.3 19.8 4.2 13.7 2.6 6.1c-.2-.8.3-1.7 1.1-2z"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  prev: '<path d="m14.5 5-7 7 7 7"/>',
  next: '<path d="m9.5 5 7 7-7 7"/>',
  mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="1.5"/><path d="m3 6 9 7 9-7"/>',
  pin: '<path d="M19.5 10c0 5-7.5 11.5-7.5 11.5S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  external: '<path d="M14 4h6v6M10 14 20 4M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="1.5"/><path d="M5 15H4a1.5 1.5 0 0 1-1.5-1.5V4A1.5 1.5 0 0 1 4 2.5h9.5A1.5 1.5 0 0 1 15 4v1"/>',
  chat: '<path d="M20 11.5a8 8 0 0 1-11.6 7.1L3.5 20l1.4-4.7A8 8 0 1 1 20 11.5Z"/><path d="M9.5 9.2c.2 2.9 2.4 5.1 5.3 5.3"/>'
};

const icon = name =>
  '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
  symbols[name] +
  '</svg>';

const monogram =
  '<svg aria-hidden="true" viewBox="0 0 64 58" fill="none" class="monogram"><path d="M54 15A25 25 0 1 0 57 32H16a16 16 0 0 1 30-10M47 32a16 16 0 0 1-28 8" stroke="currentColor" stroke-width="4.8"/></svg>';

const brand =
  '<a class="brand" href="index.html" aria-label="Golden Steel Co. home">' +
  monogram +
  '<span>GOLDEN STEEL <b>CO.</b></span></a>';

const mail = 'steel.golden.2@gmail.com';
const phone = '+919811477400';
const whatsappNumber = '919811477400';
const address = 'Plot No. 64/4, MCF-64/51-1, Industrial Area, Near Pyali Chowk, N.I.T. Faridabad – 121001, Haryana';
const maps = 'https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent('Golden Steel Co., ' + address);
const mapsEmbed =
  'https://maps.google.com/maps?q=' +
  encodeURIComponent('Golden Steel Co., ' + address) +
  '&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=&amp;output=embed';
const whatsappLink = productName =>
  'https://wa.me/' +
  whatsappNumber +
  '?text=' +
  encodeURIComponent(
    productName
      ? 'Hello Amit, I would like to enquire about ' + productName + ' from Golden Steel Co.'
      : 'Hello Amit, I would like to enquire about steel products from Golden Steel Co.'
  );

const schemaJson = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Golden Steel Co.',
  telephone: '+91-98114-77400',
  email: mail,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Plot No. 64/4, MCF-64/51-1, Industrial Area, Near Pyali Chowk, N.I.T.',
    addressLocality: 'Faridabad',
    addressRegion: 'Haryana',
    postalCode: '121001',
    addressCountry: 'IN'
  }
});

function head(title, desc) {
  return (
    '<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#151716"><title>' +
    title +
    ' | Golden Steel Co.</title><meta name="description" content="' +
    desc +
    '"><meta property="og:title" content="' +
    title +
    ' | Golden Steel Co."><meta property="og:description" content="' +
    desc +
    '"><meta property="og:type" content="website"><link rel="icon" href="assets/mark.svg"><link rel="stylesheet" href="styles.css"><script type="application/ld+json">' +
    schemaJson +
    '</script><script defer src="site.js"></script></head><body><a class="skip" href="#main">Skip to content</a>'
  );
}

function header(active) {
  const links = [
    ['Home', 'index.html'],
    ['Products', 'products.html'],
    ['About us', 'index.html#about']
  ];
  return (
    '<header class="site-header"><div class="wrap bar">' +
    brand +
    '<nav class="desktop-nav" aria-label="Main navigation">' +
    links
      .map(
        ([n, u]) =>
          '<a href="' + u + '"' + (active === n ? ' class="current" aria-current="page"' : '') + '>' + n + '</a>'
      )
      .join('') +
    '</nav><div class="header-actions"><a class="header-contact" href="index.html#contact">' +
    icon('phone') +
    'Get in touch</a><button type="button" class="menu-toggle" aria-label="Open navigation" aria-controls="mobile-nav" aria-expanded="false">' +
    icon('menu') +
    '</button></div></div><nav id="mobile-nav" aria-label="Mobile navigation" hidden>' +
    links
      .concat([['Get in touch', 'index.html#contact']])
      .map(([n, u]) => '<a href="' + u + '">' + n + '</a>')
      .join('') +
    '</nav></header>'
  );
}

const eyebrow = s => '<div class="eyebrow"><i></i>' + s + '</div>';

const card = p =>
  '<a class="product-card" href="' +
  p.slug +
  '.html"><div class="card-image"><img loading="lazy" width="700" height="480" src="assets/' +
  p.photo +
  '.webp" alt="' +
  p.alt +
  '"></div><div class="card-body"><span class="card-tag">' +
  p.label +
  '</span><h3>' +
  p.name +
  '</h3>' +
  icon('plus') +
  '<p>' +
  p.short +
  '</p></div></a>';

const footer =
  '<footer><div class="wrap foot">' +
  brand +
  '<a class="foot-map" href="' +
  maps +
  '" target="_blank" rel="noopener">' +
  icon('pin') +
  'Faridabad, Haryana · Google Maps</a>' +
  '<a href="#top">Back to top</a></div></footer>';

const mobileBar = (productName, startVisible) =>
  '<nav class="mobile-action-bar' +
  (startVisible ? ' is-visible' : '') +
  '" aria-label="Quick contact actions"' +
  (startVisible ? ' data-always-visible="true"' : '') +
  '>' +
  '<a href="tel:' +
  phone +
  '">' +
  icon('phone') +
  '<span>Call</span></a>' +
  '<a href="' +
  whatsappLink(productName) +
  '" target="_blank" rel="noopener">' +
  icon('chat') +
  '<span>WhatsApp</span></a>' +
  '<a href="' +
  maps +
  '" target="_blank" rel="noopener">' +
  icon('pin') +
  '<span>Directions</span></a>' +
  '</nav>';

const quickEnquiry =
  '<form class="enquiry-form" data-email="' +
  mail +
  '" data-whatsapp="' +
  whatsappNumber +
  '" aria-label="Quick steel enquiry">' +
  '<div class="enquiry-head"><strong>Quick enquiry builder</strong><span>Send specs to Amit Gupta</span></div>' +
  '<div class="enquiry-fields">' +
  '<label><span>Product</span><select name="product">' +
  products.map(p => '<option value="' + p.name + '">' + p.name + '</option>').join('') +
  '</select></label>' +
  '<label><span>Grade / Specs</span><input type="text" name="specs" placeholder="e.g. IS 2062 E250, 4mm × 1250mm"></label>' +
  '<label><span>Quantity</span><input type="text" name="qty" placeholder="e.g. 10 MT or 25 sheets"></label>' +
  '</div>' +
  '<div class="enquiry-actions">' +
  '<button type="submit" class="primary enquiry-submit">' +
  icon('mail') +
  'Send via email</button>' +
  '<button type="button" class="enquiry-wa">' +
  icon('chat') +
  'Send via WhatsApp</button>' +
  '</div>' +
  '<p class="enquiry-note" aria-live="polite"></p>' +
  '</form>';

const mapPanel =
  '<div class="map-panel" id="location">' +
  '<div class="map-bar">' +
  '<div class="map-title">' +
  icon('pin') +
  '<div><strong>Golden Steel Co. — Faridabad</strong><span>' +
  address +
  '</span></div></div>' +
  '<div class="map-actions">' +
  '<button type="button" class="map-btn" data-copy-text="' +
  address +
  '">' +
  icon('copy') +
  '<span>Copy address</span></button>' +
  '<a class="map-btn map-btn-accent" href="' +
  maps +
  '" target="_blank" rel="noopener">' +
  icon('external') +
  '<span>Open in Google Maps</span></a>' +
  '</div></div>' +
  '<div class="map-frame-wrap">' +
  '<iframe class="map-frame" title="Golden Steel Co. location on Google Maps in Faridabad" src="' +
  mapsEmbed +
  '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>' +
  '</div></div>';

const contact =
  '<section id="contact" class="contact"><div class="wrap contact-grid"><div>' +
  eyebrow('Contact us') +
  '<h2>Let’s talk steel.</h2><p>Share your grade, dimensions and quantity with Amit Gupta to discuss availability.</p>' +
  quickEnquiry +
  '</div><div class="contact-links"><a href="tel:+919811477400">' +
  icon('phone') +
  '<span><small>Call Amit Gupta</small>+91 98114 77400</span></a><a href="mailto:' +
  mail +
  '">' +
  icon('mail') +
  '<span><small>Email our team</small>' +
  mail +
  '</span></a><a href="' +
  maps +
  '" target="_blank" rel="noopener">' +
  icon('pin') +
  '<span><small>Find us in Faridabad</small>' +
  address +
  '</span></a></div></div><div class="wrap">' +
  mapPanel +
  '</div></section>';

const buttons =
  '<div class="hero-links"><a class="primary" href="#products">' +
  icon('grid') +
  'Explore products</a><a class="hero-secondary" href="#about">About our company</a></div>';

const hero =
  '<section class="hero" aria-label="Featured steel products"><div class="hero-images" aria-hidden="true">' +
  ['hero', 'sheets', 'plates', 'ctl']
    .map(
      (n, i) =>
        '<img class="hero-image' +
        (i === 0 ? ' shown' : '') +
        '" ' +
        (i === 0 ? 'fetchpriority="high"' : 'loading="lazy"') +
        ' src="assets/' +
        n +
        '.webp" alt="">'
    )
    .join('') +
  '</div><div class="wrap hero-inner"><div class="hero-content">' +
  eyebrow('Steel product catalogue') +
  '<h1>Strength in<br><em>every form.</em></h1><p>HR coils, sheets, plates and cut-to-length steel<br class="wide-break"> for fabrication, construction and industry.</p>' +
  buttons +
  '</div><div class="hero-foot"><a class="location" href="#location">' +
  icon('pin') +
  'Faridabad, Haryana</a><div class="slide-controls"><div class="slide-dots" role="group" aria-label="Select featured product">' +
  products
    .map(
      (p, i) =>
        '<button type="button" class="slide-dot' +
        (i === 0 ? ' active' : '') +
        '" data-slide-to="' +
        i +
        '" aria-label="Show ' +
        p.name +
        '" aria-pressed="' +
        (i === 0 ? 'true' : 'false') +
        '"></button>'
    )
    .join('') +
  '</div><span class="slide-title" aria-live="polite">HR Coils</span><span class="counter"><b id="slide-count">01</b> / 04</span><button type="button" aria-label="Previous material" data-step="-1">' +
  icon('prev') +
  '</button><button type="button" aria-label="Next material" data-step="1">' +
  icon('next') +
  '</button></div></div></div></section>';

const homeRange =
  '<section id="products" class="products-section"><div class="wrap">' +
  eyebrow('Our catalogue') +
  '<div class="section-heading"><h2>Product range<span class="gold-dot">.</span></h2><a class="text-link" href="products.html">' +
  icon('grid') +
  'View full catalogue</a></div><div class="cards">' +
  products.map(card).join('') +
  '</div></div></section>';

const highlights =
  '<div class="wrap highlights">' +
  [
    ['Continuous coils', 'Hot rolled steel strip ready for roll forming and downstream processing.'],
    ['Flat sheets & plates', 'Consistent flat steel options for bending, panels, brackets and heavier frames.'],
    ['Cut-to-length precision', 'Coil steel levelled and cut across width to repeat sheet lengths.'],
    ['Faridabad dispatch', 'Located in N.I.T. Industrial Area near Pyali Chowk for direct coordination.']
  ]
    .map(([t, d]) => '<div class="highlight-item"><strong>' + t + '</strong><p>' + d + '</p></div>')
    .join('') +
  '</div>';

const about =
  '<section id="about" class="about"><div class="wrap about-grid"><div class="about-photo"><img src="assets/hero.webp" loading="lazy" alt="Industrial steel coils"></div><div>' +
  eyebrow('About Golden Steel Co.') +
  '<h2>Steel from<br>Faridabad.</h2><p>Based in the N.I.T. Industrial Area near Pyali Chowk, Golden Steel Co. deals in flat steel products, from hot rolled coils to plates and cut-to-length sheets.</p><p>Whether you work from coil or need individual sheets for fabrication, contact Amit Gupta to discuss the material and dimensions your project calls for.</p><a class="text-link" href="#contact">' +
  icon('phone') +
  'Contact the company</a></div></div>' +
  highlights +
  '</section>';

write(
  'index.html',
  head(
    'Steel products in Faridabad',
    'Explore HR coils, sheets, plates and CTL sheets from Golden Steel Co. in Faridabad, Haryana.'
  ) +
    '<div id="top"></div>' +
    header('Home') +
    '<main id="main">' +
    hero +
    homeRange +
    about +
    contact +
    '</main>' +
    footer +
    mobileBar('', false) +
    '</body></html>'
);

write(
  'products.html',
  head(
    'Product catalogue',
    'Browse the Golden Steel Co. range of hot rolled coils, steel sheets, plates and cut-to-length sheets.'
  ) +
    '<div id="top"></div>' +
    header('Products') +
    '<main id="main"><section class="catalogue"><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / Products</div>' +
    eyebrow('Material catalogue') +
    '<h1>Steel products<span class="gold-dot">.</span></h1><p class="intro">Explore the range by material form. Select a product for uses, details and enquiries.</p><div class="cards catalogue-cards">' +
    products.map(card).join('') +
    '</div></div></section>' +
    contact +
    '</main>' +
    footer +
    mobileBar('', true) +
    '</body></html>'
);

for (const p of products) {
  const enquiry =
    'mailto:' +
    mail +
    '?subject=' +
    encodeURIComponent(p.name + ' enquiry – Golden Steel Co.') +
    '&amp;body=' +
    encodeURIComponent(
      'Hello Amit,\n\nI would like to enquire about ' +
        p.name +
        '.\n\n' +
        p.specs.map(x => x + ': ').join('\n') +
        '\n\nName and company: \nContact number: '
    );
  const detail =
    '<section class="detail"><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / <a href="products.html">Products</a> / ' +
    p.name +
    '</div><div class="detail-grid"><div class="detail-photo"><img src="assets/' +
    p.photo +
    '.webp" alt="' +
    p.alt +
    '"></div><div class="detail-copy">' +
    eyebrow(p.label) +
    '<h1>' +
    p.name +
    '<span class="gold-dot">.</span></h1><p class="intro">' +
    p.overview +
    '</p><h2>Common uses</h2><p>' +
    p.uses +
    '</p><h2>For your enquiry</h2><ul>' +
    p.specs.map(x => '<li>' + x + '</li>').join('') +
    '</ul><a class="primary" href="' +
    enquiry +
    '">' +
    icon('mail') +
    'Enquire about ' +
    p.name +
    '</a><a class="text-link call-link" href="tel:+919811477400">' +
    icon('phone') +
    'Call Amit Gupta</a></div></div></div></section>';
  write(
    p.slug + '.html',
    head(p.name, p.short + ' Explore applications and contact Golden Steel Co. about availability.') +
      '<div id="top"></div>' +
      header('Products') +
      '<main id="main">' +
      detail +
      '<section class="related"><div class="wrap">' +
      eyebrow('Explore the range') +
      '<h2>Related products</h2><div class="cards related-cards">' +
      products
        .filter(x => x !== p)
        .map(card)
        .join('') +
      '</div></div></section></main>' +
      footer +
      mobileBar(p.name, true) +
      '</body></html>'
  );
}

write(
  'assets/mark.svg',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="8" fill="#191b19"/><g transform="translate(0 3)" fill="none" stroke="#edba45" stroke-width="4.8"><path d="M54 15A25 25 0 1 0 57 32H16a16 16 0 0 1 30-10M47 32a16 16 0 0 1-28 8"/></g></svg>'
);

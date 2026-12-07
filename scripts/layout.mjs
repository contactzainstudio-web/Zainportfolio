import { SITE, CONTACT, SERVICES, waLink } from './data.mjs'

export const NAV = [
  ['/', 'Home', 'home'],
  ['/services', 'Services', 'services'],
  ['/work', 'Work', 'work'],
  ['/about', 'About', 'about'],
  ['/contact', 'Contact', 'contact']
]

let uid = 0
export const logoMark = (cls = '') => {
  const id = 'lg' + ++uid
  return `<svg class="logo-mark ${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d6ccff"/><stop offset="1" stop-color="#6d4aff"/></linearGradient></defs><rect x="1.5" y="1.5" width="45" height="45" rx="14" fill="#0b0b12" stroke="url(#${id})" stroke-width="1.5"/><path class="lm-z" d="M14 15h20L14 33h20" fill="none" stroke="url(#${id})" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><circle class="lm-dot" cx="37" cy="12" r="3" fill="#c4b5ff"/></svg>`
}

export const wordmark = () => `<span class="wordmark">Zain<b>Studio</b><i>.</i></span>`

const cleanPath = (file) => (file === 'index.html' ? '/' : '/' + file.replace('.html', ''))

export function head({ file, title, desc, ld = [], css = [], importmap = false }) {
  const url = SITE + cleanPath(file)
  const ldTags = ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#050505">
<meta name="color-scheme" content="dark">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Zain Studio">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/static/brand/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${SITE}/static/brand/og-image.jpg">
<link rel="icon" href="/static/brand/icon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="/static/brand/logo-mark.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/static/brand/icon-180.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/static/fonts/syne-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/static/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" href="/static/css/site.css">
${css.map((c) => `<link rel="stylesheet" href="/static/css/${c}.css">`).join('\n')}
${importmap ? `<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"}}</script>` : ''}
<script>window.tailwind={config:{corePlugins:{preflight:false},theme:{extend:{fontFamily:{display:['Syne','sans-serif'],body:['Inter','sans-serif']},colors:{acc:'#7c5cff'}}}}}</script>
<script defer src="https://cdn.tailwindcss.com"></script>
${ldTags}
<script>(function(d){d.classList.add('js','is-loading');if(matchMedia('(prefers-reduced-motion:reduce)').matches)d.classList.add('reduce')})(document.documentElement)</script>
<noscript><style>#loader{display:none!important}.cursor{display:none!important}</style></noscript>
</head>`
}

export const loader = () => `
<div id="loader" class="loader" aria-hidden="true">
  <div class="ld-cols"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="ld-inner">
    <div class="ld-logo">${logoMark('ld-mark')}<span class="ld-word">Zain <em>Studio</em></span></div>
    <div class="ld-count"><span class="ld-num" id="ldNum">00</span><span class="ld-pct">%</span></div>
    <div class="ld-meta"><span>Loading experience</span><span>Karachi &mdash; Worldwide</span></div>
    <div class="ld-bar"><i id="ldBar"></i></div>
  </div>
</div>`

export const nav = (active) => `
<a class="skip" href="#main">Skip to content</a>
<header class="nav" id="nav">
  <div class="nav-pill">
    <a class="nav-logo" href="/" aria-label="Zain Studio home" data-cursor="Home">${logoMark()}${wordmark()}</a>
    <nav class="nav-links" aria-label="Primary">
      ${NAV.map(([h, l, k]) => `<a href="${h}" class="nav-link${k === active ? ' is-active' : ''}"${k === active ? ' aria-current="page"' : ''}><span>${l}</span></a>`).join('\n      ')}
    </nav>
    <div class="nav-right">
      <a class="btn btn-primary btn-sm nav-cta" href="/contact?intent=call" data-magnetic><span>Book a call</span><i data-lucide="arrow-up-right"></i></a>
      <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>
    </div>
  </div>
</header>
<div class="menu" id="menu" aria-hidden="true">
  <div class="menu-bg"></div>
  <nav class="menu-in" aria-label="Mobile">
    ${NAV.map(([h, l, k], i) => `<a href="${h}" class="menu-link${k === active ? ' is-active' : ''}"><small>0${i + 1}</small><span>${l}</span></a>`).join('\n    ')}
    <div class="menu-foot">
      <a href="mailto:${CONTACT.email}">${CONTACT.email}</a>
      <a href="${waLink('Hello Zain Studio, I would like to discuss a project.')}" target="_blank" rel="noopener">WhatsApp ${CONTACT.phone}</a>
    </div>
  </nav>
</div>
<div class="cursor" id="cursor" aria-hidden="true"><i class="cursor-dot"></i><i class="cursor-ring"><b></b></i></div>`

export const cta = (title = 'Let\u2019s build something <em>unreal.</em>', sub = 'Tell us about your product, brand or campaign. We reply within one business day with a clear next step.') => `
<section class="cta section-solid" id="cta" aria-labelledby="cta-h">
  <div class="cta-glow" aria-hidden="true"></div>
  <div class="container cta-in">
    <p class="eyebrow" data-reveal>Start a project</p>
    <h2 id="cta-h" class="cta-title" data-split="lines">${title}</h2>
    <p class="cta-sub" data-reveal>${sub}</p>
    <div class="cta-actions" data-stagger>
      <a class="btn btn-primary btn-lg" href="/contact" data-magnetic><span>Start a project</span><i data-lucide="arrow-up-right"></i></a>
      <a class="btn btn-ghost btn-lg" href="/contact?intent=call" data-magnetic><i data-lucide="calendar-check"></i><span>Book a call</span></a>
      <a class="btn btn-ghost btn-lg" href="${waLink('Hello Zain Studio, I would like to discuss a project.')}" target="_blank" rel="noopener" data-magnetic><i data-lucide="message-circle"></i><span>WhatsApp</span></a>
    </div>
  </div>
</section>`

export const footer = () => `
<footer class="footer" id="footer">
  <div class="container">
    <div class="foot-top">
      <div class="foot-brand">
        <a class="nav-logo" href="/" aria-label="Zain Studio home">${logoMark()}${wordmark()}</a>
        <p>A full-spectrum creative and product team in Karachi. AI, web, apps, video, marketing and design under one roof.</p>
        <a class="foot-mail" href="mailto:${CONTACT.email}" data-magnetic>${CONTACT.email}<i data-lucide="arrow-up-right"></i></a>
      </div>
      <div class="foot-col"><h3>Studio</h3>
        ${NAV.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}
      </div>
      <div class="foot-col"><h3>Services</h3>
        ${SERVICES.map((s) => `<a href="/services#${s.id}">${s.short}</a>`).join('')}
      </div>
      <div class="foot-col"><h3>Connect</h3>
        <a href="${waLink('Hello Zain Studio, I would like to discuss a project.')}" target="_blank" rel="noopener">WhatsApp</a>
        <a href="tel:${CONTACT.tel}">${CONTACT.phone}</a>
        <a href="${CONTACT.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
        <a href="/contact?intent=call">Book a call</a>
        <span class="foot-loc"><i data-lucide="map-pin"></i>${CONTACT.city}</span>
        <span class="foot-loc"><i data-lucide="clock"></i><span id="khiTime">--:--</span> PKT</span>
      </div>
    </div>
    <div class="foot-mega" aria-hidden="true" data-mega><span>ZAIN</span><span>STUDIO</span></div>
    <div class="foot-bottom">
      <span>&copy; ${new Date().getFullYear()} Zain Studio. All rights reserved.</span>
      <span>Designed &amp; built in Karachi</span>
      <button class="to-top" id="toTop" data-magnetic aria-label="Back to top"><i data-lucide="arrow-up"></i></button>
    </div>
  </div>
</footer>`

export function scripts({ page, libs = [], extra = [] }) {
  const L = {
    gsap: 'https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js',
    st: 'https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js',
    split: 'https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js',
    flip: 'https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/Flip.min.js',
    lenis: 'https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js',
    lucide: 'https://cdn.jsdelivr.net/npm/lucide@0.469.0/dist/umd/lucide.min.js'
  }
  const order = ['lucide', 'gsap', 'st', 'split', ...libs, 'lenis']
  return `${order.map((k) => `<script defer src="${L[k]}"></script>`).join('\n')}
<script defer src="/static/js/core.js"></script>
${extra.map((s) => (s.startsWith('module:') ? `<script type="module" src="/static/js/${s.slice(7)}.js"></script>` : `<script defer src="/static/js/${s}.js"></script>`)).join('\n')}`
}

export function shell({ file, active, title, desc, ld, css, importmap, body, libs, extra, bodyClass = '' }) {
  return `${head({ file, title, desc, ld, css, importmap })}
<body class="${bodyClass}" data-page="${active}">
${loader()}
${nav(active)}
<main id="main">
${body}
</main>
${footer()}
${scripts({ page: active, libs, extra })}
</body>
</html>
`
}

export const orgLD = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': SITE + '/#org',
      name: 'Zain Studio',
      url: SITE + '/',
      logo: SITE + '/static/brand/icon-512.png',
      image: SITE + '/static/brand/og-image.jpg',
      email: CONTACT.email,
      telephone: CONTACT.phone,
      address: { '@type': 'PostalAddress', addressLocality: 'Karachi', addressCountry: 'PK' },
      sameAs: [CONTACT.linkedin],
      description: 'Digital agency in Karachi: AI agents & automation, web & e-commerce, mobile apps & SaaS, video & motion, digital marketing & SEO, UI/UX & graphic design.'
    },
    { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'Zain Studio', publisher: { '@id': SITE + '/#org' } }
  ]
})

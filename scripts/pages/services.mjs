import { SERVICES, WORK, REELS, SITE } from '../data.mjs'
import { shell, cta, orgLD } from '../layout.mjs'
import { media } from '../visuals.mjs'

const W = (id) => WORK.find((w) => w.id === id)
const reel = (n, cls = '') => `<div class="reel ${cls}"><img src="/static/img/posters/reels-reel-${n}.webp" alt="Video edit ${n}" width="${n === '10' ? 800 : 432}" height="${n === '10' ? 450 : 768}" loading="lazy" decoding="async"><video muted loop playsinline preload="none" data-lazy-video data-src="/static/video/reels/reel-${n}.mp4" aria-hidden="true" tabindex="-1"></video></div>`

const VISUAL = {
  ai: () => `<div class="sv-frame sv-wide" data-hoverplay>${media(W('dental'))}</div><span class="chip c1"><i data-lucide="check-circle-2"></i>Staff approval step</span><span class="chip c2"><i data-lucide="zap"></i>Instant draft</span>`,
  web: () => `<div class="sv-frame sv-wide" data-hoverplay>${media(W('okair'))}</div><span class="chip c1"><i data-lucide="gauge"></i>Fast &amp; SEO-ready</span><span class="chip c2"><i data-lucide="shield-check"></i>Secure checkout</span>`,
  app: () => `<div class="sv-frame sv-phones">${media(W('hundo'))}</div><span class="chip c1"><i data-lucide="map-pin"></i>Live tracking</span><span class="chip c2"><i data-lucide="store"></i>On Google Play</span>`,
  video: () => `<div class="sv-reels" data-hoverplay>${reel('04')}${reel('01')}${reel('06')}</div><span class="chip c1"><i data-lucide="captions"></i>Animated captions</span><span class="chip c2"><i data-lucide="scissors"></i>Cut for retention</span>`,
  seo: () => `<div class="sv-frame sv-wide sv-ig">${media(W('flipliper'))}</div><span class="chip c1"><i data-lucide="trending-up"></i>Tracked growth</span><span class="chip c2"><i data-lucide="search"></i>Technical SEO</span>`,
  design: () => `<div class="sv-frame sv-wide">${media(W('averion-pack'))}</div><span class="chip c1"><i data-lucide="package"></i>Packaging system</span><span class="chip c2"><i data-lucide="pen-tool"></i>Print-ready</span>`
}

// extra showcase strips under the video and design sections
const EXTRA = {
  video: () => `<div class="container"><div class="strip-head" data-reveal><h3>Recent edits</h3><a class="link-arrow" href="/work?cat=video">All video work <i data-lucide="arrow-right"></i></a></div></div>
  <div class="strip" data-strip data-hoverplay>${REELS.map((r) => `<figure class="strip-item reel-card">${reel(r.n)}<figcaption><b>${r.t}</b><small>${r.s}</small></figcaption></figure>`).join('')}</div>`,
  design: () => {
    const g = ['befoodie', 'zakne', 'areum', 'albasan', 'growpure', 'befoodie-menu', 'aug14', 'ikhlas', 'befoodie-post', 'growpure2'].map(W)
    return `<div class="container"><div class="strip-head" data-reveal><h3>Selected designs</h3><a class="link-arrow" href="/work?cat=design">All design work <i data-lucide="arrow-right"></i></a></div></div>
  <div class="strip strip-gfx" data-strip>${g.map((w) => `<figure class="strip-item gfx-card"><div class="gfx-frame">${media(w)}</div><figcaption><b>${w.title}</b><small>${w.sub}</small></figcaption></figure>`).join('')}</div>`
  }
}

export function services() {
  const body = `
<section class="phero" aria-labelledby="ph-h">
  <div class="phero-glow" aria-hidden="true"></div><div class="phero-grid" aria-hidden="true"></div>
  <div class="container">
    <nav class="crumbs" aria-label="Breadcrumb" data-reveal><a href="/">Home</a><span>/</span><span>Services</span></nav>
    <p class="eyebrow" data-reveal>What we do</p>
    <h1 id="ph-h" class="h-xl" data-split="lines" data-hero>Services built to <em>move</em> your business.</h1>
    <p class="lead" data-reveal data-delay="0.4">Six disciplines under one roof: AI, web, apps, video, marketing and design. Choose one, or let us run the whole stack.</p>
    <div class="svc-chips" data-stagger="0.06">${SERVICES.map((s) => `<a class="svc-chip" href="#${s.id}" style="--c:${s.color}"><i data-lucide="${s.icon}"></i>${s.short}</a>`).join('')}</div>
  </div>
</section>

<div class="svc-wrap">
  <aside class="svc-index" id="svcIndex" aria-label="Services index"><ol>${SERVICES.map((s) => `<li><a href="#${s.id}" style="--c:${s.color}" aria-label="${s.title}"><b>${s.n}</b><span>${s.short}</span></a></li>`).join('')}</ol></aside>
  ${SERVICES.map((s, i) => `
<section class="svc ${i % 2 ? 'rev' : ''}" id="${s.id}" aria-labelledby="${s.id}-h" style="--c:${s.color}">
  <div class="svc-bg" aria-hidden="true"><span class="svc-num" data-num>${s.n}</span></div>
  <div class="container svc-grid">
    <div class="svc-text">
      <p class="eyebrow" data-reveal>${s.n} / 06</p>
      <span class="svc-icon" data-reveal="scale"><i data-lucide="${s.icon}"></i></span>
      <h2 id="${s.id}-h" class="h-lg" data-split="lines">${s.title}</h2>
      <p class="lead" data-reveal>${s.desc}</p>
      <div class="svc-block" data-reveal><h3>What&rsquo;s included</h3>
        <ul class="svc-list" data-stagger="0.07">${s.includes.map((x) => `<li><i data-lucide="check"></i><span>${x}</span></li>`).join('')}</ul></div>
      <div class="svc-block" data-reveal><h3>Tools</h3><div class="tags">${s.tools.map((t) => `<span class="tag">${t}</span>`).join('')}</div></div>
      <div class="svc-actions" data-reveal>
        <a class="btn btn-primary" href="/contact?service=${s.id}" data-magnetic><span>Discuss this service</span><i data-lucide="arrow-up-right"></i></a>
        <a class="link-arrow" href="/work?cat=${s.id}">See related work <i data-lucide="arrow-right"></i></a>
      </div>
    </div>
    <div class="svc-visual"><div class="sv-stage" data-sv>${VISUAL[s.id]()}<span class="sv-ring" aria-hidden="true"></span></div></div>
  </div>
  ${EXTRA[s.id] ? EXTRA[s.id]() : ''}
</section>`).join('')}
</div>

${cta('Not sure where to <em>start?</em>', 'Tell us the outcome you want. We will recommend the smallest, fastest path to get there.')}
`
  return shell({
    file: 'services.html',
    active: 'services',
    title: 'Services | AI Agents, Web, Apps, Video, SEO & Design | Zain Studio',
    desc: 'Six services under one roof: AI agents & automation, website & e-commerce, mobile app & SaaS, video & motion, digital marketing & SEO, UI/UX & graphic design.',
    ld: [orgLD(), { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Zain Studio services', itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Service', name: s.title, description: s.desc, provider: { '@id': SITE + '/#org' }, areaServed: 'Worldwide' } })) }],
    css: ['media', 'services'],
    body,
    extra: ['media', 'services'],
    bodyClass: 'pg-services'
  })
}

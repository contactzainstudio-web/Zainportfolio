import { TEAM, STATS, SERVICES, SITE, CONTACT } from '../data.mjs'
import { shell, cta, orgLD } from '../layout.mjs'

const VALUES = [
  ['eye', 'Clarity first', 'Plain-English scopes, honest timelines and one point of contact. You always know what is shipping next.'],
  ['gauge', 'Speed with craft', 'Weekly demos and tight sprints, without cutting the details that make work feel premium.'],
  ['shield-check', 'Built to last', 'Clean code, documented handover and systems your team can run without us.'],
  ['sparkles', 'Taste matters', 'We obsess over type, motion and spacing because people feel quality before they can explain it.']
]
const SKILLS = [
  ['AI & automation', 92], ['Web & e-commerce', 96], ['Mobile & SaaS', 88], ['Video & motion', 94], ['SEO & marketing', 90], ['UI/UX & brand design', 95]
]
const STORY = 'Zain Studio started in Karachi with a simple belief: most businesses do not need five different vendors, they need one team that understands strategy, design, code and content together. Today we build AI agents that handle real enquiries, websites and apps that people enjoy using, videos that hold attention and brands that look as good on a shop standee as on a screen. We keep the team small, the communication direct and the standards high.'

export function about() {
  const body = `
<section class="phero" aria-labelledby="ph-h">
  <div class="phero-glow" aria-hidden="true"></div><div class="phero-grid" aria-hidden="true"></div>
  <div class="container">
    <nav class="crumbs" aria-label="Breadcrumb" data-reveal><a href="/">Home</a><span>/</span><span>About</span></nav>
    <p class="eyebrow" data-reveal>About Zain Studio</p>
    <h1 id="ph-h" class="h-xl" data-split="lines" data-hero>A small team with <em>big</em> standards.</h1>
    <p class="lead" data-reveal data-delay="0.4">Based in Karachi, working with brands worldwide. Strategy, design, code and content under one roof.</p>
  </div>
</section>

<section class="section story" id="story" aria-labelledby="story-h">
  <div class="container">
    <p class="eyebrow" data-reveal>Our story</p>
    <h2 id="story-h" class="sr-only">Our story</h2>
    <p class="word-scrub" id="wordScrub">${STORY}</p>
  </div>
</section>

<section class="section mission" id="mission" aria-labelledby="mis-h">
  <div class="container mission-grid">
    <div class="glass mission-card glow-card" data-reveal="left">
      <i class="mi" data-lucide="target"></i>
      <p class="eyebrow">Mission</p>
      <h2 id="mis-h" class="h-md">Make premium digital work accessible to ambitious businesses.</h2>
      <p class="muted">We bring agency-level craft to founders and growing teams, at a pace and price that makes sense.</p>
    </div>
    <div class="glass mission-card glow-card" data-reveal="right">
      <i class="mi" data-lucide="telescope"></i>
      <p class="eyebrow">Vision</p>
      <h2 class="h-md">A studio where every project is something we would proudly put our name on.</h2>
      <p class="muted">Not the biggest agency. The one clients recommend to a friend.</p>
    </div>
  </div>
</section>

<section class="section stats" id="stats" aria-label="Studio numbers">
  <div class="container"><div class="stat-grid" data-stagger="0.1">
    ${STATS.map((s) => `<div class="stat"><strong><span data-count="${s.v}" data-suffix="${s.s}">0</span></strong><p>${s.l}</p></div>`).join('')}
  </div></div>
</section>

<section class="section values" id="values" aria-labelledby="val-h">
  <div class="container">
    <div class="sec-head"><p class="eyebrow" data-reveal>What we believe</p><h2 id="val-h" class="h-lg" data-split="lines">Values we <em>work by.</em></h2></div>
    <div class="val-grid" data-stagger="0.1">
      ${VALUES.map(([i, t, d], n) => `<article class="val glow-card glass"><span class="val-n">0${n + 1}</span><i data-lucide="${i}"></i><h3>${t}</h3><p>${d}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="section skills" id="skills" aria-labelledby="sk-h">
  <div class="container skills-grid">
    <div class="sk-head">
      <p class="eyebrow" data-reveal>Capabilities</p>
      <h2 id="sk-h" class="h-lg" data-split="lines">Depth across <em>six</em> disciplines.</h2>
      <p class="lead" data-reveal>Self-assessed strengths of the team across the services we offer.</p>
      <a class="link-arrow" href="/services" data-reveal>Explore all services <i data-lucide="arrow-right"></i></a>
    </div>
    <ul class="sk-list">
      ${SKILLS.map(([n, v], i) => `<li style="--c:${SERVICES[i].color}"><div class="sk-top"><span><i data-lucide="${SERVICES[i].icon}"></i>${n}</span><b><span data-count="${v}" data-suffix="%">0</span></b></div><div class="sk-bar"><i data-w="${v}"></i></div></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section team" id="team" aria-labelledby="tm-h">
  <div class="container">
    <div class="sec-head split"><div><p class="eyebrow" data-reveal>The team</p><h2 id="tm-h" class="h-lg" data-split="lines">People behind <em>the work.</em></h2></div>
    <p class="lead" data-reveal>Five specialists covering strategy, engineering, design, post-production and growth.</p></div>
    <div class="team-grid" data-stagger="0.08">
      ${TEAM.map((m, i) => `<article class="member glow-card glass"><div class="av-lg" style="--h:${250 + i * 22}"><span>${m.n.split(' ').map((x) => x[0]).slice(0, 2).join('')}</span></div><h3>${m.n}</h3><p class="role">${m.r}</p><p class="muted sm">${m.s}</p></article>`).join('')}
    </div>
  </div>
</section>

${cta('Let\u2019s work <em>together.</em>', 'Tell us what you are building. We will tell you honestly if we are the right team for it.')}
`
  return shell({
    file: 'about.html',
    active: 'about',
    title: 'About Zain Studio | Karachi Creative & Technology Team',
    desc: 'Meet Zain Studio: a Karachi team of developers, designers, editors and marketers building AI, web, app, video and brand work for ambitious businesses.',
    ld: [orgLD(), { '@context': 'https://schema.org', '@type': 'AboutPage', url: SITE + '/about', name: 'About Zain Studio', mainEntity: { '@id': SITE + '/#org' } }],
    css: ['home', 'about'],
    body,
    extra: ['about'],
    bodyClass: 'pg-about'
  })
}

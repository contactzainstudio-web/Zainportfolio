import { SERVICES, WORK, STATS, PROCESS, TESTIMONIALS, TOOLS } from '../data.mjs'
import { shell, orgLD, cta } from '../layout.mjs'
import { media, art } from '../visuals.mjs'

const W = (id) => WORK.find((w) => w.id === id)
const FEATURED = ['okair', 'hundo', 'merigari', 'grossmargin', 'dental', 'averion-pack'].map(W)
const BENTO_SPAN = { ai: 'b7', web: 'b5', app: 'b5', video: 'b7', seo: 'b7', design: 'b5' }

export function home() {
  const words = ['AI Agents', 'Websites', 'Mobile Apps', 'Video & Motion', 'Marketing & SEO', 'Brand & UI/UX']
  const mq = words.map((w) => `<span class="mq-big">${w}</span>`).join('')
  const tools = TOOLS.map((t) => `<span class="mq-tool">${t}</span>`).join('')

  const body = `
<section class="hero" id="hero" aria-labelledby="hero-h">
  <div class="hero-bg" aria-hidden="true">
    <div class="hero-grid"></div>
    <div class="orb-css" id="orbCss" style="--c:#7c5cff"><i></i><b></b></div>
  </div>
  <div class="container hero-in">
    <p class="eyebrow" data-reveal>Digital agency &middot; Karachi, Pakistan</p>
    <h1 id="hero-h" class="h-xl hero-title" data-split="lines" data-hero>Digital experiences<br>that feel <em>unreal.</em></h1>
    <p class="lead hero-sub" data-reveal data-delay="0.5">Zain Studio is a creative-technology team building AI agents, websites, mobile apps, video and brands that people remember and that move the numbers that matter.</p>
    <div class="hero-cta" data-reveal data-delay="0.65">
      <a class="btn btn-primary btn-lg" href="/contact" data-magnetic><span>Start a project</span><i data-lucide="arrow-up-right"></i></a>
      <a class="btn btn-ghost btn-lg" href="/work" data-magnetic><span>See our work</span><i data-lucide="play"></i></a>
    </div>
    <div class="hero-foot" data-reveal data-delay="0.8">
      <span class="scroll-cue"><i></i>Scroll to explore</span>
      <div class="hero-chip glass"><span class="badge live">Now booking</span><p>Taking on new projects this quarter</p></div>
    </div>
  </div>
</section>

<section class="mq-sec" aria-label="Capabilities">
  <div class="marquee" role="presentation"><div class="marquee-track">${mq}</div><div class="marquee-track" aria-hidden="true">${mq}</div></div>
</section>

<section class="section bento-sec" id="services" aria-labelledby="svc-h">
  <div class="container">
    <div class="sec-head split">
      <div><p class="eyebrow" data-reveal>What we do</p>
      <h2 id="svc-h" class="h-lg" data-split="lines">Six disciplines.<br><em>One team.</em></h2></div>
      <p class="lead" data-reveal>Strategy, code, motion and design under one roof, so your brand feels consistent from the first ad to the last pixel.</p>
    </div>
    <div class="bento" data-stagger="0.08">
      ${SERVICES.map((s) => `<a class="bento-card glow-card ${BENTO_SPAN[s.id]}" href="/services#${s.id}" data-cursor="Explore" style="--c:${s.color}">
        <span class="bc-num">${s.n}</span>
        <span class="bc-icon"><i data-lucide="${s.icon}"></i></span>
        <h3>${s.title}</h3>
        <p>${s.blurb}</p>
        <span class="bc-more">Explore <i data-lucide="arrow-up-right"></i></span>
        ${art(s.id)}
      </a>`).join('')}
    </div>
  </div>
</section>

<section class="morph" id="morph" aria-label="Services showcase">
  <div class="morph-pin">
    <div class="container morph-grid">
      <div class="morph-left">
        <p class="eyebrow">Scroll through our craft</p>
        <div class="morph-steps">
          ${SERVICES.map((s, i) => `<article class="mstep${i === 0 ? ' on' : ''}" data-i="${i}" style="--c:${s.color}">
            <span class="mn">${s.n}<small> / 06</small></span>
            <h2 class="mt">${s.title}</h2>
            <p>${s.desc}</p>
            <a class="link-arrow" href="/services#${s.id}">Explore ${s.short} <i data-lucide="arrow-right"></i></a>
          </article>`).join('')}
        </div>
        <div class="morph-dots" aria-hidden="true">${SERVICES.map((s, i) => `<i class="${i === 0 ? 'on' : ''}" style="--c:${s.color}"></i>`).join('')}<span class="morph-prog"><b id="morphProg"></b></span></div>
      </div>
      <div class="morph-stage" aria-hidden="true">
        <div class="orb-css morph-orb" id="morphOrb" style="--c:${SERVICES[0].color}"><i></i><b><i data-lucide="${SERVICES[0].icon}"></i></b></div>
      </div>
    </div>
  </div>
</section>

<section class="hs" id="featured" aria-labelledby="feat-h">
  <div class="hs-pin">
    <div class="hs-track" id="hsTrack">
      <div class="hs-intro">
        <p class="eyebrow">Featured work</p>
        <h2 id="feat-h" class="h-lg" data-split="lines">Selected<br><em>projects.</em></h2>
        <p class="lead">Live products, campaigns and systems we designed, built and shipped. Keep scrolling.</p>
        <span class="hs-hint"><i data-lucide="arrow-right"></i></span>
      </div>
      ${FEATURED.map((w, i) => `<a class="hcard glow-card" href="/work#${w.id}" data-cursor="View" aria-label="${w.title}">
        <div class="hc-media">${media(w)}</div>
        <div class="hc-meta"><span class="hc-n">0${i + 1}</span>
          <div><h3>${w.title}</h3><p>${w.sub}</p></div>
          <div class="tags">${w.tags.slice(0, 3).map((t) => `<span class="tag">${t}</span>`).join('')}</div>
        </div>
        ${w.demo ? '<span class="badge hc-badge">Demo project</span>' : ''}
      </a>`).join('')}
      <div class="hs-end">
        <h2 class="h-lg">There&rsquo;s <em>more.</em></h2>
        <p class="lead">Websites, apps, AI demos, reels, packaging, brochures and social campaigns.</p>
        <a class="btn btn-primary btn-lg" href="/work" data-magnetic><span>View all work</span><i data-lucide="arrow-up-right"></i></a>
      </div>
    </div>
    <div class="hs-bar" aria-hidden="true"><b id="hsBar"></b></div>
  </div>
</section>

<section class="section proc" id="process" aria-labelledby="proc-h">
  <div class="container proc-grid">
    <div class="proc-head">
      <p class="eyebrow" data-reveal>How we work</p>
      <h2 id="proc-h" class="h-lg" data-split="lines">From idea<br>to <em>launch.</em></h2>
      <p class="lead" data-reveal>A transparent four-step process with weekly demos and one point of contact.</p>
    </div>
    <ol class="proc-list" id="procList">
      <span class="proc-line" aria-hidden="true"><b id="procLine"></b></span>
      ${PROCESS.map((p) => `<li class="proc-item"><span class="pn">${p.n}</span><div class="glass pc glow-card"><h3>${p.t}</h3><p>${p.d}</p></div></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section stats" id="stats" aria-label="Studio numbers">
  <div class="container">
    <div class="stat-grid" data-stagger="0.1">
      ${STATS.map((s) => `<div class="stat"><strong><span data-count="${s.v}" data-suffix="${s.s}">0</span></strong><p>${s.l}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section testi" id="testimonials" aria-labelledby="t-h">
  <div class="container">
    <div class="sec-head split">
      <div><p class="eyebrow" data-reveal>Kind words</p><h2 id="t-h" class="h-lg" data-split="lines">What clients<br><em>say.</em></h2></div>
      <div class="testi-nav" data-reveal>
        <button class="round-btn" id="tPrev" aria-label="Previous testimonial" data-magnetic><i data-lucide="arrow-left"></i></button>
        <button class="round-btn" id="tNext" aria-label="Next testimonial" data-magnetic><i data-lucide="arrow-right"></i></button>
      </div>
    </div>
    <div class="testi-view" id="tView" data-cursor="Drag" aria-roledescription="carousel" aria-label="Testimonials">
      <div class="testi-track" id="tTrack">
        ${TESTIMONIALS.map((t, i) => `<figure class="tcard glass" role="group" aria-label="${i + 1} of ${TESTIMONIALS.length}"><i class="tq" data-lucide="quote"></i><blockquote>${t.q}</blockquote><figcaption><span class="av">${t.a[0]}</span><div><b>${t.a}</b><small>${t.r}</small></div></figcaption></figure>`).join('')}
      </div>
    </div>
    <div class="testi-dots" id="tDots">${TESTIMONIALS.map((_, i) => `<button aria-label="Go to testimonial ${i + 1}" class="${i === 0 ? 'on' : ''}"></button>`).join('')}</div>
  </div>
</section>

<section class="tools-sec" aria-label="Tools we use">
  <p class="eyebrow tools-eb" data-reveal>Tools &amp; technologies</p>
  <div class="marquee"><div class="marquee-track">${tools}</div><div class="marquee-track" aria-hidden="true">${tools}</div></div>
  <div class="marquee rev"><div class="marquee-track">${tools}</div><div class="marquee-track" aria-hidden="true">${tools}</div></div>
</section>

${cta()}
`
  return shell({
    file: 'index.html',
    active: 'home',
    title: 'Zain Studio | AI, Web, App, Video & Design Agency in Karachi',
    desc: 'Zain Studio is a Karachi digital agency building AI agents, websites, mobile apps, video, marketing and brand design. See our work and start a project.',
    ld: [orgLD()],
    css: ['media', 'home'],
    importmap: true,
    body,
    libs: [],
    extra: ['media', 'module:gl', 'home'],
    bodyClass: 'pg-home'
  })
}

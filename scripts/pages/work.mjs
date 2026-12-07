import { WORK, REELS, CATS, SERVICES, SITE } from '../data.mjs'
import { shell, cta, orgLD } from '../layout.mjs'
import { media } from '../visuals.mjs'

const reelItems = REELS.map((r) => ({
  id: 'reel-' + r.n, cats: ['video'], title: r.t, sub: 'Video edit \u00b7 ' + r.s, year: '2025', type: 'video',
  video: 'reels/reel-' + r.n, poster: 'reels-reel-' + r.n, ratio: r.n === '10' ? '16/9' : '9/16', tags: ['Video editing', 'Captions', 'Sound design'],
  blurb: r.s + '. Short-form edit cut for retention, with captions for sound-off viewing.'
}))

// interleave so the "All" view mixes disciplines instead of long same-type runs
const pool = [...WORK, ...reelItems]
const ORDER = ['okair', 'reel-04', 'averion-pack', 'hundo', 'bf-zinger', 'dental', 'reel-01', 'growpure', 'merigari', 'ikhlas-14', 'reel-06', 'fliplip', 'ui-fleet', 'befoodie', 'property', 'reel-02', 'zakne', 'grossmargin', 'bf-broast', 'ui-nourish', 'reel-08', 'royal', 'flipliper', 'gp-industries', 'reel-05', 'ikhlas-adm', 'ui-pulse', 'bf-soup', 'reel-03', 'areum', 'gp-cover', 'reel-07', 'albasan', 'aug14', 'reel-09', 'bf-bite', 'gp-flavours', 'ikhlas-jumma', 'reel-10', 'bf-menu1', 'gp-herbs', 'befoodie-post', 'bf-roll', 'gp-why', 'befoodie-menu', 'bf-menu-std', 'gp-sustain', 'aug14b', 'ikhlas', 'ikhlas2', 'growpure2', 'bf-banner', 'fb-cover']
const rank = (id) => { const i = ORDER.indexOf(id); return i < 0 ? 999 : i }
const items = pool.slice().sort((a, b) => rank(a.id) - rank(b.id))

const catLabel = (id) => SERVICES.find((s) => s.id === id)?.short || id
const count = (c) => (c === 'all' ? items.length : items.filter((w) => w.cats.includes(c)).length)

function card(w, i) {
  const a = w.shots ? ` data-shots="${w.shots.join(',')}"` : ''
  const v = w.video ? ` data-video="/static/video/${w.video}.mp4"` : ''
  return `<article class="card glow-card" id="${w.id}" data-id="${w.id}" data-cats="${w.cats.join(' ')}" data-type="${w.type}"${a}${v} data-ratio="${w.ratio || (w.ui === 'meal' ? '4/5' : w.type === 'phone' ? '16/9' : '16/10')}" tabindex="0" role="button" aria-label="Open ${w.title}" data-cursor="${w.type === 'video' ? 'Play' : 'View'}">
  <div class="card-media">${media(w)}<span class="card-hover" aria-hidden="true"><i data-lucide="maximize-2"></i></span>${w.demo ? '<span class="badge card-badge">Demo project</span>' : w.concept ? '<span class="badge card-badge">UI concept</span>' : ''}</div>
  <div class="card-body"><div><h3>${w.title}</h3><p>${w.sub}</p></div><span class="card-cat">${catLabel(w.cats[0])}</span></div>
  <script type="application/json" class="card-data">${JSON.stringify({ t: w.title, s: w.sub, y: w.year, b: w.blurb, tags: w.tags, url: w.url || '', l: w.linkLabel || 'Visit live site', c: w.cats, concept: !!w.concept, demo: !!w.demo })}</script>
</article>`
}

export function work() {
  const body = `
<section class="phero" aria-labelledby="ph-h">
  <div class="phero-glow" aria-hidden="true"></div><div class="phero-grid" aria-hidden="true"></div>
  <div class="container">
    <nav class="crumbs" aria-label="Breadcrumb" data-reveal><a href="/">Home</a><span>/</span><span>Work</span></nav>
    <p class="eyebrow" data-reveal>Portfolio</p>
    <h1 id="ph-h" class="h-xl" data-split="lines" data-hero>Work that <em>speaks</em> for itself.</h1>
    <p class="lead" data-reveal data-delay="0.4">Live websites, a Play Store app, AI agent demos, video edits, packaging, brochures and social campaigns. Filter by discipline, hover to preview, click to open.</p>
  </div>
</section>

<section class="work-sec" aria-label="Projects">
  <div class="filter-bar" id="filterBar">
    <div class="container filter-in">
      <div class="filters" role="tablist" aria-label="Filter projects by category">
        ${CATS.map((c, i) => `<button class="wfilter${i === 0 ? ' on' : ''}" role="tab" aria-selected="${i === 0}" data-cat="${c.id}"><span>${c.label}</span><sup>${count(c.id)}</sup></button>`).join('')}
        <i class="filter-pill" aria-hidden="true"></i>
      </div>
      <p class="filter-count" aria-live="polite"><b id="wCount">${items.length}</b> projects</p>
    </div>
  </div>
  <div class="container">
    <div class="work-grid" id="workGrid">
      ${items.map(card).join('\n')}
    </div>
    <p class="empty" id="wEmpty" hidden>Nothing here yet. Try another category.</p>
  </div>
</section>

<div class="wm" id="wm" role="dialog" aria-modal="true" aria-labelledby="wmT" aria-hidden="true">
  <div class="wm-bg" data-close></div>
  <div class="wm-panel glass">
    <button class="wm-x" data-close aria-label="Close project"><i data-lucide="x"></i></button>
    <div class="wm-media" id="wmMedia"></div>
    <div class="wm-info">
      <p class="eyebrow" id="wmCat"></p>
      <h2 id="wmT" class="h-md"></h2>
      <p class="wm-sub" id="wmSub"></p>
      <p class="wm-blurb" id="wmBlurb"></p>
      <div class="tags" id="wmTags"></div>
      <div class="wm-actions"><a class="btn btn-primary" id="wmLink" target="_blank" rel="noopener" hidden><span>Visit</span><i data-lucide="arrow-up-right"></i></a>
        <a class="btn btn-ghost" href="/contact" id="wmCta"><span>Start something similar</span></a></div>
      <div class="wm-nav"><button class="round-btn" id="wmPrev" aria-label="Previous project"><i data-lucide="arrow-left"></i></button><button class="round-btn" id="wmNext" aria-label="Next project"><i data-lucide="arrow-right"></i></button></div>
    </div>
  </div>
</div>

${cta('Want work like <em>this?</em>', 'Share your idea and we will come back with a plan, timeline and quote within one business day.')}
`
  return shell({
    file: 'work.html',
    active: 'work',
    title: 'Our Work | Websites, Apps, AI Demos, Video & Design | Zain Studio',
    desc: 'Selected Zain Studio projects: e-commerce sites, a Google Play app, AI agent demos, video edits, pharma packaging, brochures and social campaigns.',
    ld: [orgLD(), { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Zain Studio portfolio', url: SITE + '/work', isPartOf: { '@id': SITE + '/#site' } }],
    css: ['media', 'work'],
    body,
    extra: ['media', 'work'],
    bodyClass: 'pg-work'
  })
}

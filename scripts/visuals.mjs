// Shared HTML fragments for media cards, bento art and coded UI/UX concepts.
export const dims = (r) => {
  const [a, b] = String(r).split('/').map(Number)
  return [1200, Math.round((1200 * b) / a)]
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;')

export function media(w, { large = false } = {}) {
  const cls = large ? ' m-lg' : ''
  switch (w.type) {
    case 'video': {
      const [W, H] = dims(w.ratio)
      return `<div class="m m-video${cls}" style="aspect-ratio:${w.ratio}"><img src="/static/img/posters/${w.poster}.webp" alt="${esc(w.title)} preview" width="${W}" height="${H}" loading="lazy" decoding="async"><video muted loop playsinline preload="none" data-lazy-video data-src="/static/video/${w.video}.mp4" aria-hidden="true" tabindex="-1"></video></div>`
    }
    case 'phone': {
      const s = large ? w.shots : w.shots.slice(0, 3)
      return `<div class="m m-phones${cls}" style="aspect-ratio:${large ? '16/9' : '4/5'}">${s
        .map((k, i) => `<img class="ph ph${i + 1}" src="/static/img/shots/${k}.webp" alt="${esc(w.title)} app screen ${i + 1}" width="540" height="960" loading="lazy" decoding="async">`)
        .join('')}</div>`
    }
    case 'shot': {
      const [W, H] = dims(w.ratio)
      return `<div class="m m-shot${cls}" style="aspect-ratio:${w.ratio}"><img src="/static/img/shots/${w.shot}.webp" alt="${esc(w.title)} screenshot" width="${W}" height="${H}" loading="lazy" decoding="async"></div>`
    }
    case 'gfx': {
      const [W, H] = dims(w.ratio)
      return `<div class="m m-gfx${cls}" style="aspect-ratio:${w.ratio}"><img src="/static/img/gfx/${w.img}.webp" alt="${esc(w.title)}: ${esc(w.sub)}" width="${W}" height="${H}" loading="lazy" decoding="async"></div>`
    }
    case 'ui':
      return `<div class="m m-ui${cls}" style="aspect-ratio:${w.ui === 'meal' ? '4/5' : '16/10'}" role="img" aria-label="${esc(w.title)} UI concept">${ui(w.ui)}</div>`
  }
  return ''
}

/* ---------- coded UI/UX concepts (container-query scaled) ---------- */
export function ui(kind) {
  if (kind === 'fleet')
    return `<div class="ui ui-fleet"><aside class="ui-side"><i class="ui-logo"></i><b></b><b class="on"></b><b></b><b></b><b></b></aside>
<div class="ui-main"><div class="ui-top"><span>Fleetline <small>/ Overview</small></span><em class="ui-pill">&bull; Live</em></div>
<div class="ui-kpis"><div><small>Active loads</small><strong>248</strong><u>+12%</u></div><div><small>On-time</small><strong>96.4%</strong><u>+2.1%</u></div><div><small>Open bids</small><strong>73</strong><u class="dn">-4</u></div></div>
<div class="ui-row"><div class="ui-chart"><small>Deliveries / week</small><div class="ui-bars"><i style="--h:42%"></i><i style="--h:58%"></i><i style="--h:47%"></i><i style="--h:72%"></i><i style="--h:64%"></i><i style="--h:88%"></i><i style="--h:76%"></i></div></div>
<ul class="ui-list"><li><span>KHI &rarr; LHE</span><em>On time</em></li><li><span>LHE &rarr; ISB</span><em>Bidding</em></li><li><span>KHI &rarr; QTA</span><em class="warn">Delayed</em></li><li><span>FSD &rarr; KHI</span><em>On time</em></li></ul></div></div></div>`
  if (kind === 'meal')
    return `<div class="ui ui-meal"><div class="ui-phone"><div class="ui-notch"></div>
<div class="ui-head"><small>Good morning</small><strong>Your week</strong></div>
<div class="ui-days"><i>M</i><i class="on">T</i><i>W</i><i>T</i><i>F</i></div>
<div class="ui-meals"><div><span class="dish d1"></span><b>Grilled chicken bowl</b><small>520 kcal &middot; 38g protein</small></div><div><span class="dish d2"></span><b>Quinoa &amp; greens</b><small>410 kcal &middot; 18g protein</small></div><div><span class="dish d3"></span><b>Berry oat jar</b><small>330 kcal &middot; 12g protein</small></div></div>
<div class="ui-cta">Confirm week &middot; Rs 9,800</div></div></div>`
  if (kind === 'pulse')
    return `<div class="ui ui-pulse"><div class="ui-top"><span>Pulse <small>/ Revenue</small></span><div class="ui-tabs"><i class="on">7d</i><i>30d</i><i>90d</i></div></div>
<div class="ui-hero"><div><small>Total revenue</small><strong>$128,430</strong><u>+18.2% vs last period</u></div>
<svg viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b6dff" stop-opacity=".5"/><stop offset="1" stop-color="#8b6dff" stop-opacity="0"/></linearGradient></defs><path d="M0 70 C30 60 45 72 75 52 S120 58 150 38 S210 48 235 24 S280 20 300 10 V90 H0Z" fill="url(#pg)"/><path d="M0 70 C30 60 45 72 75 52 S120 58 150 38 S210 48 235 24 S280 20 300 10" fill="none" stroke="#b9a7ff" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></div>
<div class="ui-cards"><div><small>Users</small><b>12.4k</b></div><div><small>Conv.</small><b>4.8%</b></div><div><small>MRR</small><b>$18k</b></div></div></div>`
  return ''
}

/* ---------- small animated art for bento cards ---------- */
export function art(id) {
  switch (id) {
    case 'ai':
      return `<div class="art art-ai" aria-hidden="true"><span class="b b1">New enquiry received</span><span class="b b2">Draft ready for review</span><span class="b b3"><i></i><i></i><i></i></span></div>`
    case 'web':
      return `<div class="art art-web" aria-hidden="true"><div class="bar"><i></i><i></i><i></i></div><div class="blk b1"></div><div class="blk b2"></div><div class="row"><div class="blk"></div><div class="blk"></div><div class="blk"></div></div></div>`
    case 'app':
      return `<div class="art art-app" aria-hidden="true"><div class="ph"><i></i><b></b><b></b><b class="s"></b></div></div>`
    case 'video':
      return `<div class="art art-video" aria-hidden="true"><div class="tl"><i style="--w:38%;--l:4%"></i><i style="--w:26%;--l:44%"></i><i style="--w:22%;--l:72%"></i></div><div class="tl t2"><i style="--w:20%;--l:10%"></i><i style="--w:44%;--l:32%"></i></div><span class="head"></span></div>`
    case 'seo':
      return `<div class="art art-seo" aria-hidden="true"><svg viewBox="0 0 200 80" preserveAspectRatio="none"><path class="ln" d="M0 66 C25 60 35 70 60 50 S100 52 120 34 S165 38 185 14 L200 8" fill="none" stroke="#ffb02e" stroke-width="3" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg><span>#1</span></div>`
    case 'design':
      return `<div class="art art-design" aria-hidden="true"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="sq"></i></div>`
  }
  return ''
}

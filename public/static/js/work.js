(function () {
  var ZS = window.ZS, gsap = window.gsap, ST = window.ScrollTrigger
  if (!ZS || !gsap) return
  var $ = ZS.$, $$ = ZS.$$
  var CATNAME = { ai: 'AI & Automation', web: 'Web & E-commerce', app: 'Mobile & SaaS', video: 'Video & Motion', seo: 'Marketing & SEO', design: 'UI/UX & Graphics' }

  function init() {
    var grid = $('#workGrid'), cards = $$('.card', grid), filters = $$('.wfilter'), pill = $('.filter-pill'), countEl = $('#wCount'), empty = $('#wEmpty')
    var cat = 'all'

    function movePill(btn, instant) {
      if (!pill || !btn) return
      var x = btn.offsetLeft, w = btn.offsetWidth
      if (instant) pill.style.transition = 'none'
      pill.style.width = w + 'px'; pill.style.transform = 'translateX(' + x + 'px)'
      if (instant) { void pill.offsetWidth; pill.style.transition = '' }
    }
    function visibleCards() { return cards.filter(function (c) { return !c.classList.contains('is-hidden') }) }

    function applyFilter(c, opts) {
      opts = opts || {}
      cat = c
      filters.forEach(function (b) { var on = b.dataset.cat === c; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); if (on) movePill(b, opts.instant) })
      var show = cards.filter(function (el) { return c === 'all' || el.dataset.cats.split(' ').indexOf(c) > -1 })
      var swap = function () {
        cards.forEach(function (el) { el.classList.toggle('is-hidden', show.indexOf(el) < 0) })
        countEl.textContent = show.length
        empty.hidden = show.length > 0
        if (ZS.reduce || opts.instant) { ST.refresh(); return }
        gsap.fromTo(show, { opacity: 0, y: 50, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'expo.out', stagger: { each: 0.035, amount: 0.7 }, clearProps: 'transform,opacity', overwrite: true, onComplete: function () { ST.refresh() } })
        if (window.ZSMedia) window.ZSMedia.scan(grid)
      }
      if (ZS.reduce || opts.instant) swap()
      else gsap.to(visibleCards(), { opacity: 0, y: -20, scale: 0.96, duration: 0.3, ease: 'power2.in', stagger: { each: 0.01, amount: 0.15 }, onComplete: swap })
      if (!opts.noUrl) { var u = new URL(location.href); if (c === 'all') u.searchParams.delete('cat'); else u.searchParams.set('cat', c); history.replaceState(null, '', u.pathname + u.search + u.hash) }
    }
    filters.forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.cat !== cat) applyFilter(b.dataset.cat) }) })
    window.addEventListener('resize', function () { movePill($('.wfilter.on'), true) })

    /* initial: ?cat= */
    var qc = new URLSearchParams(location.search).get('cat')
    if (qc && CATNAME[qc]) applyFilter(qc, { instant: true, noUrl: true }); else movePill($('.wfilter.on'), true)

    /* entrance for first cards */
    if (!ZS.reduce) {
      var first = visibleCards().slice(0, 9)
      gsap.from(first, { opacity: 0, y: 70, scale: 0.95, duration: 1.1, ease: 'expo.out', stagger: 0.07, clearProps: 'transform,opacity', delay: 0.1 })
      visibleCards().slice(9).forEach(function (c) { gsap.from(c, { opacity: 0, y: 60, duration: 1, ease: 'expo.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: c, start: 'top 94%', once: true } }) })
    }

    /* ---- modal ---- */
    var wm = $('#wm'), panel = $('.wm-panel', wm), bg = $('.wm-bg', wm), mediaBox = $('#wmMedia')
    var cur = -1, lastFocus = null
    function dataOf(card) { try { return JSON.parse($('.card-data', card).textContent) } catch (e) { return {} } }
    function fit() {
      var m = $('.m', mediaBox); if (!m || !m.dataset.ratio) return
      var r = m.dataset.ratio.split('/').map(Number), ratio = r[0] / r[1]
      var maxH = Math.min(window.innerHeight * 0.82, 900) - 40
      var maxW = mediaBox.clientWidth - 40
      var w = Math.min(maxW, maxH * ratio)
      m.style.width = w + 'px'; m.style.height = 'auto'
    }
    function fill(i) {
      var card = visibleCards()[i], d = dataOf(card)
      mediaBox.innerHTML = ''
      var type = card.dataset.type, node
      if (type === 'phone') {
        var wrap = document.createElement('div'); wrap.className = 'm m-phones m-lg'; wrap.dataset.ratio = '16/8'
        wrap.innerHTML = card.dataset.shots.split(',').map(function (k, n) { return '<img class="ph ph' + (n + 1) + '" src="/static/img/shots/' + k + '.webp" alt="' + d.t + ' screen ' + (n + 1) + '" width="540" height="960">' }).join('')
        wrap.style.aspectRatio = '16/8'; node = wrap
      } else {
        node = $('.m', card).cloneNode(true)
        node.dataset.ratio = card.dataset.ratio
        node.style.aspectRatio = card.dataset.ratio
        var v = $('video', node)
        if (v) { v.removeAttribute('data-lazy-video'); v.src = card.dataset.video; v.muted = true; v.loop = true; v.autoplay = true; v.controls = true; v.playsInline = true; v.style.opacity = 1; v.setAttribute('aria-hidden', 'false'); v.setAttribute('aria-label', d.t + ' video'); v.removeAttribute('tabindex'); v.play().catch(function () {}) }
        $$('img', node).forEach(function (im) { im.removeAttribute('loading') })
      }
      mediaBox.appendChild(node)
      $('#wmCat').textContent = d.c.map(function (c) { return CATNAME[c] }).join(' \u00b7 ') + ' \u00b7 ' + d.y
      $('#wmT').textContent = d.t
      $('#wmSub').textContent = d.s
      $('#wmBlurb').textContent = d.b
      $('#wmTags').innerHTML = (d.tags || []).map(function (t) { return '<span class="tag">' + t + '</span>' }).join('') + (d.demo ? '<span class="badge">Demo project</span>' : '') + (d.concept ? '<span class="badge">UI concept</span>' : '')
      var a = $('#wmLink'); if (d.url) { a.href = d.url; $('span', a).textContent = d.l; a.hidden = false } else a.hidden = true
      $('#wmCta').href = '/contact?service=' + d.c[0]
      cur = i; fit()
      history.replaceState(null, '', '#' + card.id)
    }
    function open(card) {
      var list = visibleCards(); var i = list.indexOf(card); if (i < 0) return
      lastFocus = document.activeElement
      fill(i)
      wm.classList.add('open'); wm.setAttribute('aria-hidden', 'false')
      if (ZS.lenis) ZS.lenis.stop(); else document.documentElement.style.overflow = 'hidden'
      gsap.fromTo(bg, { opacity: 0 }, { opacity: 1, duration: 0.5 })
      gsap.fromTo(panel, { opacity: 0, y: 60, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'expo.out' })
      gsap.fromTo($$('.wm-info > *'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.05, delay: 0.2, ease: 'expo.out' })
      setTimeout(function () { var x = $('.wm-x'); x && x.focus() }, 60)
    }
    function close() {
      if (!wm.classList.contains('open')) return
      gsap.to(panel, { opacity: 0, y: 40, scale: 0.96, duration: 0.4, ease: 'power3.in' })
      gsap.to(bg, { opacity: 0, duration: 0.45, onComplete: function () { wm.classList.remove('open'); wm.setAttribute('aria-hidden', 'true'); mediaBox.innerHTML = ''; if (ZS.lenis) ZS.lenis.start(); else document.documentElement.style.overflow = '' } })
      history.replaceState(null, '', location.pathname + location.search)
      lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true })
    }
    function step(dir) { var n = visibleCards().length; var i = (cur + dir + n) % n; gsap.fromTo(mediaBox, { opacity: 0, x: dir * 40 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }); fill(i) }
    cards.forEach(function (c) {
      c.addEventListener('click', function (e) { if (e.target.closest('a')) return; open(c) })
      c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(c) } })
    })
    $$('[data-close]', wm).forEach(function (b) { b.addEventListener('click', close) })
    $('#wmPrev').addEventListener('click', function () { step(-1) })
    $('#wmNext').addEventListener('click', function () { step(1) })
    document.addEventListener('keydown', function (e) {
      if (!wm.classList.contains('open')) return
      if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1)
      else if (e.key === 'Tab') { var f = $$('button,a[href]:not([hidden]),video', wm).filter(function (n) { return n.offsetParent !== null }); if (!f.length) return; var first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() } }
    })
    window.addEventListener('resize', fit)

    /* deep link #id */
    if (location.hash) {
      var t = document.getElementById(location.hash.slice(1))
      if (t && t.classList.contains('card')) {
        if (t.classList.contains('is-hidden')) applyFilter('all', { instant: true })
        setTimeout(function () { ZS.scrollTo(t, { offset: -120, duration: 1.2 }); setTimeout(function () { open(t) }, 900) }, 500)
      }
    }
    ST.refresh()
  }
  if (ZS.isReady) init(); else document.addEventListener('zs:ready', init, { once: true })
})()

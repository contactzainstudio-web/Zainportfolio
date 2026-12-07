/* Zain Studio - core runtime (loader, smooth scroll, cursor, transitions, reveals) */
(function () {
  'use strict'
  var doc = document.documentElement
  var body = document.body
  var reduce = doc.classList.contains('reduce') || window.matchMedia('(prefers-reduced-motion: reduce)').matches
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches
  var isMobile = window.matchMedia('(max-width: 820px)').matches || !fine
  var $ = function (s, c) { return (c || document).querySelector(s) }
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)) }

  var readyResolve
  var ZS = (window.ZS = { reduce: reduce, fine: fine, isMobile: isMobile, lenis: null, $: $, $$: $$, ready: new Promise(function (r) { readyResolve = r }), isReady: false })

  if (!window.gsap) {
    // hard fallback: libs failed to load, never trap the user behind the loader
    doc.classList.remove('is-loading', 'js')
    var l = $('#loader'); if (l) l.style.display = 'none'
    readyResolve(); return
  }
  var gsap = window.gsap
  var ST = window.ScrollTrigger
  gsap.registerPlugin(ST)
  if (window.SplitText) gsap.registerPlugin(window.SplitText)
  if (window.Flip) gsap.registerPlugin(window.Flip)
  gsap.defaults({ ease: 'power3.out' })
  ST.config({ ignoreMobileResize: true })
  if (history.scrollRestoration) history.scrollRestoration = 'manual'

  /* ---------- icons ---------- */
  function icons() { if (window.lucide) window.lucide.createIcons({ attrs: { 'stroke-width': 1.8 } }) }
  ZS.icons = icons
  icons()

  /* ---------- smooth scroll ---------- */
  var lenis = null
  if (!reduce && window.Lenis) {
    lenis = new window.Lenis({ duration: 1.15, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)) }, smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.4 })
    ZS.lenis = lenis
    lenis.on('scroll', ST.update)
    gsap.ticker.add(function (t) { lenis.raf(t * 1000) })
    gsap.ticker.lagSmoothing(0)
    lenis.stop()
  }
  ZS.scrollTo = function (target, opts) {
    opts = opts || {}
    if (lenis) lenis.scrollTo(target, { offset: opts.offset || 0, duration: opts.duration || 1.4, immediate: !!opts.immediate })
    else { var y = typeof target === 'number' ? target : (target.getBoundingClientRect().top + window.scrollY + (opts.offset || 0)); window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }) }
  }

  /* ---------- progress bar ---------- */
  var prog = document.createElement('div'); prog.className = 'progress'; body.appendChild(prog)
  gsap.to(prog, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })

  /* ---------- page curtain (leave transition) ---------- */
  var curtain = document.createElement('div'); curtain.className = 'curtain'; curtain.setAttribute('aria-hidden', 'true')
  curtain.innerHTML = '<i></i><i></i><i></i><i></i><i></i>'; body.appendChild(curtain)
  var leaving = false
  function go(href) {
    if (leaving) return; leaving = true
    try { sessionStorage.setItem('zs-nav', '1') } catch (e) {}
    if (reduce) { location.href = href; return }
    if (lenis) lenis.stop()
    curtain.classList.add('on')
    closeMenu(true)
    gsap.to($$('i', curtain), { scaleY: 1, duration: 0.7, ease: 'expo.inOut', stagger: { each: 0.06, from: 'center' }, onComplete: function () { location.href = href } })
    gsap.to('main', { y: -40, opacity: 0.4, duration: 0.7, ease: 'power2.in' })
  }
  ZS.go = go
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    var a = e.target.closest && e.target.closest('a[href]')
    if (!a) return
    var href = a.getAttribute('href')
    if (!href || a.target === '_blank' || a.hasAttribute('download') || /^(mailto:|tel:|javascript:)/i.test(href)) return
    var u
    try { u = new URL(a.href, location.href) } catch (err) { return }
    if (u.origin !== location.origin) return
    var samePage = u.pathname.replace(/\/$/, '').replace(/\.html$/, '') === location.pathname.replace(/\/$/, '').replace(/\.html$/, '')
    if (samePage && u.hash) {
      var t = document.getElementById(u.hash.slice(1))
      if (t) { e.preventDefault(); closeMenu(); ZS.scrollTo(t, { offset: -20 }); history.pushState(null, '', u.hash) }
      return
    }
    if (samePage && !u.hash && u.search === location.search) { e.preventDefault(); closeMenu(); ZS.scrollTo(0); return }
    e.preventDefault(); go(u.href)
  })
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) { leaving = false; curtain.classList.remove('on'); gsap.set($$('i', curtain), { scaleY: 0 }); gsap.set('main', { clearProps: 'all' }); if (lenis) lenis.start() }
  })

  /* ---------- menu ---------- */
  var burger = $('#burger'), menu = $('#menu')
  var menuOpen = false
  function setMenu(open, instant) {
    if (!menu || menuOpen === open) return
    menuOpen = open
    burger.setAttribute('aria-expanded', String(open))
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
    menu.setAttribute('aria-hidden', String(!open))
    var bg = $('.menu-bg', menu), links = $$('.menu-link span, .menu-link small', menu), foot = $('.menu-foot', menu)
    if (open) {
      menu.classList.add('open'); if (lenis) lenis.stop(); else doc.style.overflow = 'hidden'
      gsap.to(bg, { clipPath: 'circle(150% at calc(100% - 44px) 44px)', duration: instant ? 0 : 0.9, ease: 'expo.inOut' })
      gsap.fromTo(links, { yPercent: 120 }, { yPercent: 0, duration: 1, ease: 'expo.out', stagger: 0.045, delay: 0.25 })
      gsap.fromTo(foot, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.6 })
    } else {
      gsap.to(bg, { clipPath: 'circle(0% at calc(100% - 44px) 44px)', duration: instant ? 0 : 0.7, ease: 'expo.inOut', onComplete: function () { menu.classList.remove('open') } })
      if (lenis) lenis.start(); else doc.style.overflow = ''
    }
  }
  function closeMenu(instant) { setMenu(false, instant) }
  if (burger) burger.addEventListener('click', function () { setMenu(!menuOpen) })
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu() })
  window.addEventListener('resize', function () { if (window.innerWidth > 900) closeMenu(true) })

  /* ---------- nav behaviour ---------- */
  var nav = $('#nav')
  var lastY = 0
  ST.create({ start: 0, end: 'max', onUpdate: function (s) {
    var y = s.scroll()
    if (nav) {
      nav.classList.toggle('solid', y > 40)
      if (!menuOpen) nav.classList.toggle('hide', y > 320 && y > lastY + 4 ? true : (y < lastY - 4 ? false : nav.classList.contains('hide')))
    }
    lastY = y
  } })

  /* ---------- cursor ---------- */
  var cursor = $('#cursor')
  if (cursor && fine && !reduce) {
    doc.classList.add('has-cursor')
    var mx = innerWidth / 2, my = innerHeight / 2
    var dotX = gsap.quickTo(cursor.firstElementChild, 'x', { duration: 0.08, ease: 'none' })
    var dotY = gsap.quickTo(cursor.firstElementChild, 'y', { duration: 0.08, ease: 'none' })
    var ring = $('.cursor-ring', cursor), label = $('b', ring)
    var rx = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' })
    var ry = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' })
    window.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; dotX(mx); dotY(my); rx(mx); ry(my); cursor.classList.remove('is-hidden') }, { passive: true })
    doc.addEventListener('mouseleave', function () { cursor.classList.add('is-hidden') })
    window.addEventListener('pointerdown', function () { cursor.classList.add('is-down') })
    window.addEventListener('pointerup', function () { cursor.classList.remove('is-down') })
    document.addEventListener('pointerover', function (e) {
      var t = e.target.closest ? e.target.closest('[data-cursor],a,button,input,select,textarea,label,[data-hover]') : null
      if (!t) { cursor.classList.remove('is-link', 'is-label'); return }
      var txt = t.getAttribute && t.getAttribute('data-cursor')
      if (txt) { label.textContent = txt; cursor.classList.add('is-label'); cursor.classList.remove('is-link') }
      else { cursor.classList.add('is-link'); cursor.classList.remove('is-label') }
    })
  }

  /* ---------- magnetic ---------- */
  function magnetic(scope) {
    if (!fine || reduce) return
    $$('[data-magnetic]', scope).forEach(function (el) {
      if (el._mag) return; el._mag = true
      var xTo = gsap.quickTo(el, 'x', { duration: 0.9, ease: 'elastic.out(1,0.4)' })
      var yTo = gsap.quickTo(el, 'y', { duration: 0.9, ease: 'elastic.out(1,0.4)' })
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect()
        xTo((e.clientX - (r.left + r.width / 2)) * 0.32); yTo((e.clientY - (r.top + r.height / 2)) * 0.4)
      })
      el.addEventListener('pointerleave', function () { xTo(0); yTo(0) })
    })
  }
  ZS.magnetic = magnetic

  /* ---------- glow cards ---------- */
  function glowCards(scope) {
    if (!fine) return
    $$('.glow-card', scope).forEach(function (el) {
      if (el._glow) return; el._glow = true
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect()
        el.style.setProperty('--mx', e.clientX - r.left + 'px'); el.style.setProperty('--my', e.clientY - r.top + 'px')
      })
    })
  }
  ZS.glowCards = glowCards

  /* ---------- reveals ---------- */
  var splits = []
  function splitReveal(el) {
    var mode = el.getAttribute('data-split') || 'lines'
    var delay = parseFloat(el.getAttribute('data-delay') || 0)
    var hero = el.hasAttribute('data-hero')
    if (!window.SplitText || reduce) { el.classList.add('is-split'); return }
    var type = mode === 'chars' ? 'chars,words' : mode === 'words' ? 'words' : 'lines'
    var s = window.SplitText.create(el, {
      type: type,
      mask: mode === 'chars' ? undefined : mode,
      linesClass: 'split-line', wordsClass: 'split-word', charsClass: 'ch',
      autoSplit: true,
      onSplit: function (self) {
        (self.masks || []).forEach(function (m) { m.style.paddingBottom = '.16em'; m.style.marginBottom = '-.16em'; m.style.paddingRight = '.06em' })
        el.classList.add('is-split')
        var targets = mode === 'chars' ? self.chars : mode === 'words' ? self.words : self.lines
        var vars = mode === 'chars'
          ? { yPercent: 110, rotate: 8, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: { each: 0.025 }, delay: delay }
          : { yPercent: 115, duration: 1.15, ease: 'expo.out', stagger: 0.09, delay: delay }
        if (mode === 'chars') { self.words.forEach(function (w) { w.style.display = 'inline-block'; w.style.overflow = 'hidden'; w.style.paddingBottom = '.16em'; w.style.marginBottom = '-.16em' }) }
        vars.scrollTrigger = hero ? undefined : { trigger: el, start: 'top 90%', once: true }
        return gsap.from(targets, vars)
      }
    })
    splits.push(s)
  }
  function reveals(scope) {
    scope = scope || document
    $$('[data-split]', scope).forEach(function (el) { if (!el._sp) { el._sp = true; splitReveal(el) } })
    if (reduce) { $$('[data-reveal],[data-stagger]>*', scope).forEach(function (e) { e.style.opacity = 1 }); return }
    $$('[data-reveal]', scope).forEach(function (el) {
      if (el._rv) return; el._rv = true
      var k = el.getAttribute('data-reveal') || ''
      var d = parseFloat(el.getAttribute('data-delay') || 0)
      var from = { opacity: 0, y: 48 }
      if (k === 'left') from = { opacity: 0, x: -70 }
      else if (k === 'right') from = { opacity: 0, x: 70 }
      else if (k === 'scale') from = { opacity: 0, scale: 0.88, y: 30 }
      else if (k === 'fade') from = { opacity: 0 }
      else if (k === 'clip') from = { opacity: 1, clipPath: 'inset(0 0 100% 0)', y: 0 }
      var to = { opacity: 1, x: 0, y: 0, scale: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.2, delay: d, ease: 'expo.out', clearProps: k === 'clip' ? 'clipPath' : 'transform', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }
      gsap.fromTo(el, from, to)
    })
    $$('[data-stagger]', scope).forEach(function (wrap) {
      if (wrap._st) return; wrap._st = true
      var kids = Array.prototype.slice.call(wrap.children)
      var each = parseFloat(wrap.getAttribute('data-stagger')) || 0.09
      gsap.fromTo(kids, { opacity: 0, y: 60, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: 'expo.out', stagger: each, clearProps: 'transform', scrollTrigger: { trigger: wrap, start: 'top 88%', once: true } })
    })
    $$('[data-parallax]', scope).forEach(function (el) {
      if (reduce || el._px) return; el._px = true
      var amt = parseFloat(el.getAttribute('data-parallax')) || 0.15
      var host = el.closest('[data-parallax-host]') || el.parentElement
      gsap.fromTo(el, { yPercent: -amt * 100 }, { yPercent: amt * 100, ease: 'none', scrollTrigger: { trigger: host, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
    $$('[data-count]', scope).forEach(function (el) {
      if (el._ct) return; el._ct = true
      var end = parseFloat(el.getAttribute('data-count')), suf = el.getAttribute('data-suffix') || ''
      var o = { v: 0 }
      var set = function () { el.textContent = Math.round(o.v) + suf }
      if (reduce) { o.v = end; set(); return }
      set()
      gsap.to(o, { v: end, duration: 2.2, ease: 'power3.out', onUpdate: set, scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
    })
    magnetic(scope); glowCards(scope)
  }
  ZS.reveals = reveals

  /* ---------- word scrub text ---------- */
  ZS.wordScrub = function (el, opts) {
    opts = opts || {}
    if (!el) return
    var words = el.textContent.trim().split(/\s+/)
    el.innerHTML = words.map(function (w) { return '<span class="ws">' + w + '</span>' }).join(' ')
    var spans = $$('.ws', el)
    if (reduce) { spans.forEach(function (s) { s.style.opacity = 1 }); return }
    gsap.set(spans, { opacity: 0.14 })
    gsap.to(spans, { opacity: 1, ease: 'none', stagger: 0.5, scrollTrigger: { trigger: el, start: opts.start || 'top 80%', end: opts.end || 'bottom 45%', scrub: 0.6 } })
  }

  /* ---------- footer: mega text + clock + to-top ---------- */
  function footerFx() {
    var mega = $('[data-mega]')
    if (mega) {
      $$('span', mega).forEach(function (sp) {
        var t = sp.textContent; sp.textContent = ''
        t.split('').forEach(function (c) { var s = document.createElement('span'); s.className = 'ch'; s.textContent = c; sp.appendChild(s) })
      })
      if (!reduce) gsap.from($$('.ch', mega), { yPercent: 70, opacity: 0, stagger: 0.04, ease: 'power3.out', duration: 1, scrollTrigger: { trigger: mega, start: 'top 95%', end: 'bottom 80%', scrub: 0.8 } })
    }
    var clk = $('#khiTime')
    if (clk) {
      var tick = function () { try { clk.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit' }) } catch (e) { clk.textContent = '--:--' } }
      tick(); setInterval(tick, 20000)
    }
    var tt = $('#toTop'); if (tt) tt.addEventListener('click', function () { ZS.scrollTo(0, { duration: 1.8 }) })
  }

  /* ---------- loader ---------- */
  var loader = $('#loader')
  var seen = false
  try { seen = sessionStorage.getItem('zs-seen') === '1'; sessionStorage.setItem('zs-seen', '1') } catch (e) {}
  var started = performance.now()
  var num = $('#ldNum'), bar = $('#ldBar')
  var done = false
  function finish() {
    if (done) return; done = true
    var cols = $$('.ld-cols i', loader), inner = $('.ld-inner', loader)
    var tl = gsap.timeline({ onComplete: function () {
      loader.remove(); doc.classList.remove('is-loading'); ZS.isReady = true; readyResolve()
      document.dispatchEvent(new CustomEvent('zs:ready'))
      ST.refresh()
      if (lenis) lenis.start()
      if (location.hash && document.getElementById(location.hash.slice(1))) setTimeout(function () { ZS.scrollTo(document.getElementById(location.hash.slice(1)), { offset: -20, duration: 1.6 }) }, 250)
    } })
    tl.to(inner, { opacity: 0, y: -40, duration: 0.5, ease: 'power2.in' })
      .add(function () { doc.classList.remove('is-loading'); window.scrollTo(0, 0); if (lenis) lenis.scrollTo(0, { immediate: true }); reveals(); footerFx(); icons(); document.dispatchEvent(new CustomEvent('zs:reveal')) }, '-=0.05')
      .to(cols, { scaleY: 0, duration: 1, ease: 'expo.inOut', stagger: { each: 0.07, from: 'edges' } }, '-=0.02')
  }
  function runLoader() {
    if (!loader) { doc.classList.remove('is-loading'); reveals(); footerFx(); ZS.isReady = true; readyResolve(); document.dispatchEvent(new CustomEvent('zs:ready')); document.dispatchEvent(new CustomEvent('zs:reveal')); return }
    var o = { v: 0 }
    var dur = reduce ? 0.2 : (seen ? 1.1 : 2.1)
    var paint = function () { var n = Math.min(100, Math.round(o.v)); if (num) num.textContent = String(n).padStart(2, '0'); if (bar) bar.style.transform = 'scaleX(' + (o.v / 100) + ')' }
    var loaded = document.readyState === 'complete'
    var fontsOk = false
    window.addEventListener('load', function () { loaded = true })
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fontsOk = true }); else fontsOk = true
    var ramp = gsap.to(o, { v: 92, duration: dur, ease: 'power2.inOut', onUpdate: paint, onComplete: function () {
      var wait = function () {
        if ((loaded && fontsOk) || performance.now() - started > 6500) {
          gsap.to(o, { v: 100, duration: 0.45, ease: 'power1.out', onUpdate: paint, onComplete: function () { setTimeout(finish, 120) } })
        } else setTimeout(wait, 80)
      }; wait()
    } })
    // safety net
    setTimeout(function () { if (!done) { o.v = 100; paint(); finish() } }, 9000)
  }
  runLoader()

  window.addEventListener('load', function () { setTimeout(function () { ST.refresh() }, 300) })
})()

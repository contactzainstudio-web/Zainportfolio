/* Home page interactions */
(function () {
  var ZS = window.ZS, gsap = window.gsap, ST = window.ScrollTrigger
  if (!ZS || !gsap) return
  var $ = ZS.$, $$ = ZS.$$
  var mm = gsap.matchMedia()

  function init() {
    /* ---- hero parallax out ---- */
    if (!ZS.reduce) {
      gsap.to('.hero-in', { yPercent: -12, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.hero-bg', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } })
    }

    /* ---- morph section ---- */
    var morph = $('#morph')
    var steps = $$('.mstep'), dots = $$('.morph-dots i'), orb = $('#morphOrb'), prog = $('#morphProg')
    var icons = ['bot', 'monitor-smartphone', 'smartphone', 'clapperboard', 'trending-up', 'palette']
    var colors = steps.map(function (s) { return getComputedStyle(s).getPropertyValue('--c').trim() })
    ZS.morph = { i: 0, p: 0 }
    function setStep(i) {
      if (ZS.morph.i === i && steps[i].classList.contains('on')) return
      steps.forEach(function (s, k) {
        var on = k === i
        if (on && !s.classList.contains('on')) {
          s.classList.add('on')
          gsap.fromTo(s.children, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.07, ease: 'expo.out', overwrite: true })
        } else if (!on && s.classList.contains('on')) {
          s.classList.remove('on')
        }
      })
      dots.forEach(function (d, k) { d.classList.toggle('on', k === i) })
      ZS.morph.i = i
      morph.style.setProperty('--mc', colors[i])
      if (orb) {
        orb.style.setProperty('--c', colors[i])
        var b = orb.querySelector('b'); if (b) { b.innerHTML = '<i data-lucide="' + icons[i] + '"></i>'; ZS.icons() }
        if (!ZS.reduce) gsap.fromTo(orb, { scale: 0.86 }, { scale: 1, duration: 1, ease: 'elastic.out(1,.5)' })
      }
      var pin = $('.morph-pin'); if (pin) pin.style.setProperty('--mc', colors[i])
    }
    if (morph) {
      mm.add('(min-width: 1px)', function () {
        if (ZS.reduce) {
          // no pin: show all steps stacked
          steps.forEach(function (s) { s.style.cssText = 'position:relative;opacity:1;visibility:visible;margin-bottom:3rem'; })
          $('.morph-steps').style.minHeight = '0'; $('.morph-pin').style.height = 'auto'; $('.morph-pin').style.padding = '5rem 0'
          return
        }
        ST.create({
          trigger: morph, start: 'top top', end: '+=' + (steps.length * 90) + '%', pin: '.morph-pin', scrub: true, anticipatePin: 1,
          onUpdate: function (self) {
            var p = self.progress
            ZS.morph.p = p
            if (prog) prog.style.transform = 'scaleX(' + p + ')'
            setStep(Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999)))
          }
        })
      })
    }

    /* ---- horizontal scroll ---- */
    var hs = $('#featured'), track = $('#hsTrack'), bar = $('#hsBar')
    if (hs && track) {
      mm.add('(min-width: 1px)', function () {
        if (ZS.reduce) {
          $('.hs-pin').style.cssText = 'height:auto;overflow-x:auto;padding:4rem 0'
          return
        }
        var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth) }
        var tw = gsap.to(track, { x: function () { return -dist() }, ease: 'none', scrollTrigger: {
          trigger: hs, start: 'top top', end: function () { return '+=' + dist() }, pin: '.hs-pin', scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: function (s) { if (bar) bar.style.transform = 'scaleX(' + s.progress + ')' }
        } })
        // parallax inside cards
        $$('.hcard .hc-media .m > img, .hcard .m-phones .ph', hs).forEach(function (img) {
          if (img.classList.contains('ph')) return
          gsap.fromTo(img, { xPercent: -6, scale: 1.12 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: img.closest('.hcard'), containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } })
        })
        $$('.hcard', hs).forEach(function (c) {
          gsap.from(c, { opacity: 0.3, scale: 0.94, scrollTrigger: { trigger: c, containerAnimation: tw, start: 'left 105%', end: 'left 70%', scrub: true } })
        })
      })
    }

    /* ---- process timeline ---- */
    var list = $('#procList'), line = $('#procLine')
    if (list && !ZS.reduce) {
      gsap.to(line, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 65%', end: 'bottom 70%', scrub: 0.4 } })
      $$('.proc-item').forEach(function (it) {
        ST.create({ trigger: it, start: 'top 62%', end: 'bottom 40%', onToggle: function (s) { it.classList.toggle('on', s.isActive) }, onEnterBack: function () { it.classList.add('on') } })
        gsap.from(it.querySelector('.pc'), { x: 70, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: it, start: 'top 85%', once: true } })
      })
    } else $$('.proc-item').forEach(function (i) { i.classList.add('on') })

    /* ---- testimonials ---- */
    var view = $('#tView'), tt = $('#tTrack')
    if (view && tt) {
      var cards = $$('.tcard', tt), dots2 = $$('#tDots button'), idx = 0, x = 0
      var gap = 19.2
      function pos(i) { var c = cards[i]; return -(c.offsetLeft - (view.clientWidth - c.offsetWidth) / 2) }
      function clampI(i) { return Math.max(0, Math.min(cards.length - 1, i)) }
      function go(i, instant) {
        idx = clampI(i)
        cards.forEach(function (c, k) { c.classList.toggle('on', k === idx) })
        dots2.forEach(function (d, k) { d.classList.toggle('on', k === idx) })
        gsap.to(tt, { x: pos(idx), duration: instant ? 0 : 0.9, ease: 'expo.out' })
      }
      go(0, true)
      $('#tPrev').addEventListener('click', function () { go(idx - 1) })
      $('#tNext').addEventListener('click', function () { go(idx + 1) })
      dots2.forEach(function (d, k) { d.addEventListener('click', function () { go(k) }) })
      window.addEventListener('resize', function () { go(idx, true) })
      var sx = 0, dx = 0, drag = false
      view.addEventListener('pointerdown', function (e) { drag = true; sx = e.clientX; dx = 0 })
      window.addEventListener('pointermove', function (e) { if (!drag) return; dx = e.clientX - sx; gsap.set(tt, { x: pos(idx) + dx }) })
      window.addEventListener('pointerup', function () { if (!drag) return; drag = false; if (dx < -60) go(idx + 1); else if (dx > 60) go(idx - 1); else go(idx) })
      var auto = setInterval(function () { if (!document.hidden && !drag) go(idx + 1 >= cards.length ? 0 : idx + 1) }, 6500)
      view.addEventListener('pointerenter', function () { clearInterval(auto) })
    }
    ST.refresh()
  }
  if (ZS.isReady) init(); else document.addEventListener('zs:ready', init, { once: true })
})()

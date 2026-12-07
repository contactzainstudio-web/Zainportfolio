(function () {
  var ZS = window.ZS, gsap = window.gsap, ST = window.ScrollTrigger
  if (!ZS || !gsap) return
  var $ = ZS.$, $$ = ZS.$$
  function init() {
    var secs = $$('.svc'), idx = $('#svcIndex'), links = $$('#svcIndex a')
    secs.forEach(function (s, i) {
      ST.create({ trigger: s, start: 'top 55%', end: 'bottom 55%', onToggle: function (self) { if (self.isActive) links.forEach(function (a, k) { a.classList.toggle('on', k === i) }) } })
      if (ZS.reduce) return
      gsap.fromTo($('[data-num]', s), { yPercent: 25 }, { yPercent: -25, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'bottom top', scrub: true } })
      var st = $('[data-sv]', s), fr = $('.sv-frame, .sv-reels', st)
      if (fr) {
        var rev = s.classList.contains('rev')
        gsap.fromTo(fr, { scale: 0.82, rotate: rev ? 4 : -4, opacity: 0.2 }, { scale: 1, rotate: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: s, start: 'top 85%', end: 'top 25%', scrub: 0.6 } })
        gsap.to(fr, { yPercent: -4, rotate: rev ? -1.5 : 1.5, ease: 'none', scrollTrigger: { trigger: s, start: 'top 25%', end: 'bottom 30%', scrub: 0.8 } })
      }
      $$('.chip', st).forEach(function (c, k) { gsap.from(c, { scale: 0, opacity: 0, duration: 0.8, ease: 'back.out(2)', delay: 0.2 + k * 0.15, scrollTrigger: { trigger: s, start: 'top 55%', once: true } }) })
      gsap.fromTo($('.svc-bg', s), { opacity: 0.2 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: s, start: 'top 90%', end: 'top 40%', scrub: true } })
    })
    if (idx) ST.create({ trigger: '.svc-wrap', start: 'top 40%', end: 'bottom 60%', onToggle: function (s) { idx.classList.toggle('on', s.isActive) } })
    // strips: stagger-in + drag to scroll (mouse) + vertical wheel stays page scroll
    $$('[data-strip]').forEach(function (strip) {
      if (!ZS.reduce) gsap.from(strip.children, { opacity: 0, x: 80, duration: 1, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: strip, start: 'top 90%', once: true } })
      var down = false, sx = 0, sl = 0, moved = 0
      strip.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = strip.scrollLeft; moved = 0 })
      window.addEventListener('pointermove', function (e) { if (!down) return; var d = e.clientX - sx; moved = Math.abs(d); strip.scrollLeft = sl - d })
      window.addEventListener('pointerup', function () { down = false })
      strip.setAttribute('data-cursor', 'Drag')
    })
    ST.refresh()
  }
  if (ZS.isReady) init(); else document.addEventListener('zs:ready', init, { once: true })
})()

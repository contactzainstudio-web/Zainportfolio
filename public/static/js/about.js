(function () {
  var ZS = window.ZS, gsap = window.gsap, ST = window.ScrollTrigger
  if (!ZS || !gsap) return
  var $ = ZS.$, $$ = ZS.$$
  function init() {
    var ws = $('#wordScrub')
    if (ws) ZS.wordScrub(ws, { start: 'top 78%', end: 'bottom 55%' })
    $$('.sk-bar i').forEach(function (b) {
      var w = b.dataset.w + '%'
      if (ZS.reduce) { b.style.width = w; return }
      gsap.to(b, { width: w, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 92%', once: true } })
    })
    if (!ZS.reduce) $$('.av-lg').forEach(function (a) { gsap.fromTo(a, { yPercent: 6 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: a, start: 'top bottom', end: 'bottom top', scrub: true } }) })
    ST.refresh()
  }
  if (ZS.isReady) init(); else document.addEventListener('zs:ready', init, { once: true })
})()

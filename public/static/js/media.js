/* Lazy video tiles: load on approach, play on hover (desktop) or when in view (touch) */
(function () {
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches
  var reduce = document.documentElement.classList.contains('reduce')
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(onIO, { rootMargin: '300px 300px' }) : null
  var vis = new WeakSet()
  function load(v) {
    if (v.src || !v.dataset.src) return
    v.src = v.dataset.src; v.preload = 'metadata'
  }
  function play(v) {
    if (reduce) return
    load(v)
    var p = v.play(); var box = v.closest('.m')
    if (p && p.then) p.then(function () { box && box.classList.add('playing') }).catch(function () {})
  }
  function pause(v) { v.pause(); var box = v.closest('.m'); box && box.classList.remove('playing') }
  function onIO(entries) {
    entries.forEach(function (e) {
      var v = e.target
      if (e.isIntersecting) { vis.add(v); load(v); if (!fine || v.closest('[data-autoplay]')) { var vh = v.getBoundingClientRect(); if (vh.top < innerHeight && vh.bottom > 0 && vh.left < innerWidth && vh.right > 0) play(v) } }
      else { vis.delete(v); if (!v.paused) pause(v) }
    })
  }
  function scan(scope) {
    Array.prototype.forEach.call((scope || document).querySelectorAll('video[data-lazy-video]'), function (v) {
      if (v._mv) return; v._mv = true
      io && io.observe(v)
      var host = v.closest('.card, .hcard, .reel, [data-hoverplay], a') || v.parentElement
      if (fine) {
        host.addEventListener('pointerenter', function () { play(v) })
        host.addEventListener('pointerleave', function () { pause(v) })
        host.addEventListener('focusin', function () { play(v) })
        host.addEventListener('focusout', function () { pause(v) })
      }
    })
  }
  window.ZSMedia = { scan: scan, play: play, pause: pause, load: load }
  if (document.readyState !== 'loading') scan(); else document.addEventListener('DOMContentLoaded', function () { scan() })
  /* re-check on horizontal/pinned scroll for touch devices */
  if (!fine) window.addEventListener('scroll', function () { document.querySelectorAll('video[data-lazy-video]').forEach(function (v) { if (!vis.has(v)) return; var r = v.getBoundingClientRect(); var inV = r.top < innerHeight && r.bottom > 0 && r.left < innerWidth && r.right > 0; if (inV && v.paused) play(v); else if (!inV && !v.paused) pause(v) }) }, { passive: true })
})()

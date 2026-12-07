(function () {
  var ZS = window.ZS, gsap = window.gsap
  if (!ZS || !gsap) return
  var $ = ZS.$, $$ = ZS.$$
  var WA = '923132167463', EMAIL = 'contact.zainstudio@gmail.com'
  var SVC = { ai: 'AI Agents & Business Automation', web: 'Website & E-commerce Development', app: 'Mobile App & SaaS Development', video: 'Video Editing & Motion Graphics', seo: 'Digital Marketing & SEO', design: 'UI/UX & Graphic Design', other: 'Something else' }
  function init() {
    var form = $('#cform'), q = new URLSearchParams(location.search)
    var sv = q.get('service'); if (sv && SVC[sv]) { $('#f-service').value = sv }
    // Book a call intent: scroll to + pulse the call card
    if (q.get('intent') === 'call') {
      var card = $('#callCard')
      setTimeout(function () { ZS.scrollTo(card, { offset: -140, duration: 1.4 }); card.classList.add('pulse') }, 700)
      var first = $('#slots button'); if (first) first.click()
    }
    // slots
    var slot = '', go = $('#callGo')
    $$('#slots button').forEach(function (b) {
      b.setAttribute('aria-pressed', 'false')
      b.addEventListener('click', function () {
        $$('#slots button').forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false') })
        b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); slot = b.dataset.slot
        go.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Hello Zain Studio, I would like to book a call. Preferred time: ' + slot + '.')
      })
    })
    // validation
    function check(el) {
      var f = el.closest('.field'), err = $('.err', f), v = (el.value || '').trim(), msg = ''
      if (el.required && !v) msg = 'This field is required.'
      else if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = 'Enter a valid email address.'
      else if (el.name === 'message' && v.length < 10) msg = 'Please add a little more detail (10+ characters).'
      f.classList.toggle('bad', !!msg); if (err) err.textContent = msg
      if (msg) { f.style.animation = 'none'; void f.offsetWidth; f.style.animation = '' }
      return !msg
    }
    $$('input[required],select[required],textarea[required]', form).forEach(function (el) {
      el.addEventListener('blur', function () { check(el) })
      el.addEventListener('input', function () { if (el.closest('.field').classList.contains('bad')) check(el) })
    })
    form.addEventListener('submit', function (e) {
      e.preventDefault()
      if ($('[name=company]', form).value) return // honeypot
      var ok = true; $$('input[required],select[required],textarea[required]', form).forEach(function (el) { if (!check(el)) ok = false })
      if (!ok) { var bad = $('.field.bad input, .field.bad select, .field.bad textarea', form); bad && bad.focus(); return }
      var d = { name: $('#f-name').value.trim(), email: $('#f-email').value.trim(), service: SVC[$('#f-service').value] || '', budget: $('#f-budget').value || 'Not specified', msg: $('#f-msg').value.trim() }
      var text = 'Hello Zain Studio,\n\nName: ' + d.name + '\nEmail: ' + d.email + '\nService: ' + d.service + '\nBudget: ' + d.budget + '\n\nProject details:\n' + d.msg
      var mail = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('New project enquiry: ' + d.service) + '&body=' + encodeURIComponent(text)
      var wa = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text)
      $('#okMail').href = mail; $('#okWa').href = wa
      var btn = $('#fSubmit'); btn.disabled = true
      var ok2 = $('#formOk'); ok2.hidden = false; ZS.icons()
      if (!ZS.reduce) {
        gsap.fromTo(ok2, { opacity: 0 }, { opacity: 1, duration: 0.5 })
        gsap.from($$('.form-ok > *'), { y: 30, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'expo.out', delay: 0.1 })
        gsap.from('.ok-ring', { scale: 0, rotate: -90, duration: 1, ease: 'back.out(2)' })
      }
      setTimeout(function () { window.location.href = mail }, 600)
    })
    ZS.icons()
  }
  if (ZS.isReady) init(); else document.addEventListener('zs:ready', init, { once: true })
})()

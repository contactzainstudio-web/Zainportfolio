import { CONTACT, SERVICES, SITE, waLink } from '../data.mjs'
import { shell, orgLD } from '../layout.mjs'

const BUDGETS = ['Under $500', '$500 - $1,500', '$1,500 - $5,000', '$5,000 - $15,000', '$15,000+', 'Not sure yet']

export function contact() {
  const body = `
<section class="phero contact-hero" aria-labelledby="ph-h">
  <div class="phero-glow" aria-hidden="true"></div><div class="phero-grid" aria-hidden="true"></div>
  <div class="container">
    <nav class="crumbs" aria-label="Breadcrumb" data-reveal><a href="/">Home</a><span>/</span><span>Contact</span></nav>
    <p class="eyebrow" data-reveal>Let&rsquo;s talk</p>
    <h1 id="ph-h" class="h-xl" data-split="lines" data-hero>Tell us what you&rsquo;re <em>building.</em></h1>
    <p class="lead" data-reveal data-delay="0.4">Share a few details and we will reply within one business day with a clear next step. Prefer a quick chat? WhatsApp or book a call.</p>
  </div>
</section>

<section class="section contact" id="contact-main" aria-label="Contact">
  <div class="container contact-grid">
    <form class="cform glass" id="cform" novalidate aria-labelledby="cf-h" data-reveal="scale">
      <h2 id="cf-h" class="h-md">Project brief</h2>
      <div class="field"><input id="f-name" name="name" type="text" required autocomplete="name" placeholder=" "><label for="f-name">Your name</label><span class="err" aria-live="polite"></span><i class="fbar"></i></div>
      <div class="field"><input id="f-email" name="email" type="email" required autocomplete="email" placeholder=" "><label for="f-email">Email address</label><span class="err" aria-live="polite"></span><i class="fbar"></i></div>
      <div class="row2">
        <div class="field sel"><select id="f-service" name="service" required><option value="" disabled selected></option>${SERVICES.map((s) => `<option value="${s.id}">${s.title}</option>`).join('')}<option value="other">Something else / not sure</option></select><label for="f-service">Service</label><i data-lucide="chevron-down"></i><span class="err" aria-live="polite"></span><i class="fbar"></i></div>
        <div class="field sel"><select id="f-budget" name="budget"><option value="" selected>Select a range</option>${BUDGETS.map((b) => `<option>${b}</option>`).join('')}</select><label for="f-budget">Budget (optional)</label><i data-lucide="chevron-down"></i><i class="fbar"></i></div>
      </div>
      <div class="field"><textarea id="f-msg" name="message" rows="5" required placeholder=" "></textarea><label for="f-msg">Tell us about your project</label><span class="err" aria-live="polite"></span><i class="fbar"></i></div>
      <input type="text" name="company" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
      <div class="form-foot">
        <button class="btn btn-primary btn-lg" type="submit" id="fSubmit" data-magnetic><span>Send message</span><i data-lucide="send"></i></button>
        <p class="form-note">Opens your email app with the brief filled in, or send it straight to WhatsApp.</p>
      </div>
      <div class="form-ok" id="formOk" role="status" aria-live="polite" hidden>
        <span class="ok-ring"><i data-lucide="check"></i></span>
        <h3>Brief ready to send</h3>
        <p>Your email app should open now. If it did not, use one of the buttons below.</p>
        <div class="ok-actions"><a class="btn btn-primary" id="okMail" href="#"><span>Open email</span><i data-lucide="mail"></i></a><a class="btn btn-ghost" id="okWa" target="_blank" rel="noopener" href="#"><i data-lucide="message-circle"></i><span>Send on WhatsApp</span></a></div>
      </div>
    </form>

    <aside class="cside" aria-label="Other ways to reach us">
      <a class="cc glow-card glass" href="${waLink('Hello Zain Studio, I would like to discuss a project.')}" target="_blank" rel="noopener" data-cursor="Chat" data-reveal="right"><span class="cc-i wa"><i data-lucide="message-circle"></i></span><div><h3>WhatsApp</h3><p>${CONTACT.phone}</p></div><i class="cc-go" data-lucide="arrow-up-right"></i></a>
      <a class="cc glow-card glass" href="mailto:${CONTACT.email}" data-cursor="Email" data-reveal="right" data-delay="0.08"><span class="cc-i"><i data-lucide="mail"></i></span><div><h3>Email</h3><p>${CONTACT.email}</p></div><i class="cc-go" data-lucide="arrow-up-right"></i></a>
      <div class="cc glow-card glass call" id="callCard" data-reveal="right" data-delay="0.16"><span class="cc-i"><i data-lucide="calendar-check"></i></span><div><h3>Book a call</h3><p>Pick a slot. We confirm on WhatsApp.</p></div>
        <div class="slots" id="slots" role="group" aria-label="Preferred call time">
          <button type="button" data-slot="Today, evening (PKT)">Today evening</button>
          <button type="button" data-slot="Tomorrow, morning (PKT)">Tomorrow AM</button>
          <button type="button" data-slot="Tomorrow, evening (PKT)">Tomorrow PM</button>
          <button type="button" data-slot="This week, any time (PKT)">This week</button>
        </div>
        <a class="btn btn-primary btn-sm" id="callGo" href="${waLink('Hello Zain Studio, I would like to book a call.')}" target="_blank" rel="noopener"><span>Request this slot</span><i data-lucide="arrow-up-right"></i></a>
      </div>
      <div class="cc glass social" data-reveal="right" data-delay="0.24"><div><h3>Follow &amp; connect</h3><p>${CONTACT.city}</p></div>
        <div class="soc"><a href="${CONTACT.linkedin}" target="_blank" rel="noopener" aria-label="Zain Studio on LinkedIn" data-magnetic><i data-lucide="linkedin"></i></a>
        <a href="${waLink('Hello Zain Studio')}" target="_blank" rel="noopener" aria-label="WhatsApp" data-magnetic><i data-lucide="message-circle"></i></a>
        <a href="mailto:${CONTACT.email}" aria-label="Email" data-magnetic><i data-lucide="mail"></i></a>
        <a href="tel:${CONTACT.tel}" aria-label="Call" data-magnetic><i data-lucide="phone"></i></a></div></div>
    </aside>
  </div>
</section>
`
  return shell({
    file: 'contact.html',
    active: 'contact',
    title: 'Contact Zain Studio | Start a Project or Book a Call',
    desc: 'Contact Zain Studio in Karachi. Send a project brief, WhatsApp us, email or book a call. We reply within one business day.',
    ld: [orgLD(), { '@context': 'https://schema.org', '@type': 'ContactPage', url: SITE + '/contact', name: 'Contact Zain Studio', mainEntity: { '@id': SITE + '/#org' } }],
    css: ['contact'],
    body,
    extra: ['contact'],
    bodyClass: 'pg-contact'
  })
}

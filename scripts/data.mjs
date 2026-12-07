// Central content for Zain Studio. Edit here, then run `npm run build`.
export const SITE = process.env.SITE_URL || 'https://zain-studio.vercel.app'
export const CONTACT = {
  email: 'contact.zainstudio@gmail.com',
  phone: '+92 313 2167463',
  tel: '+923132167463',
  wa: '923132167463',
  linkedin: 'https://www.linkedin.com/company/zainstudio-co/',
  city: 'Karachi, Pakistan'
}
export const waLink = (t) => `https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(t)}`

export const SERVICES = [
  {
    id: 'ai', n: '01', icon: 'bot', color: '#8b5cff', short: 'AI Agents',
    title: 'AI Agents & Business Automation',
    blurb: 'Agents and workflows that answer, match, follow up and report while your team sleeps.',
    desc: 'We design AI assistants and automations around your real operations: inbound enquiries, scheduling, lead qualification, follow-ups and reporting. Every agent has guard-rails, human approval steps and a clear audit trail.',
    includes: ['Conversational agents for web, WhatsApp & email', 'Lead capture, qualification & routing', 'CRM, Sheets & calendar integrations', 'Human-in-the-loop approval flows', 'Monitoring, logs & monthly tuning'],
    tools: ['OpenAI', 'Claude', 'n8n', 'Make', 'WhatsApp API', 'Google Sheets', 'LangChain']
  },
  {
    id: 'web', n: '02', icon: 'monitor-smartphone', color: '#4f8bff', short: 'Web & E-commerce',
    title: 'Website & E-commerce Development',
    blurb: 'Fast, search-ready websites and stores that look expensive and convert.',
    desc: 'From brand sites to full-stack stores with custom databases, secure checkout and admin dashboards. Built for speed, accessibility and SEO from the first commit, then handed over with documentation.',
    includes: ['Custom marketing sites & landing pages', 'E-commerce with secure checkout', 'Admin dashboards & CMS', 'Performance, SEO & accessibility built in', 'Hosting, analytics & launch support'],
    tools: ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Cloudflare']
  },
  {
    id: 'app', n: '03', icon: 'smartphone', color: '#22d3ee', short: 'Mobile & SaaS',
    title: 'Mobile App & SaaS Development',
    blurb: 'Cross-platform apps and SaaS products, from first prototype to the store listing.',
    desc: 'iOS and Android apps with real-time features, payments, maps and vendor dashboards, plus the cloud back-ends that run them. We ship in tight sprints with weekly demos so you always see progress.',
    includes: ['iOS & Android apps from one codebase', 'Real-time tracking, chat & notifications', 'Payments & multi-currency billing', 'Admin / vendor dashboards', 'Store submission & post-launch support'],
    tools: ['React Native', 'Expo', 'Node.js', 'PostgreSQL', 'Stripe', 'Maps APIs', 'Firebase']
  },
  {
    id: 'video', n: '04', icon: 'clapperboard', color: '#ff4d6d', short: 'Video & Motion',
    title: 'Video Editing & Motion Graphics',
    blurb: 'Scroll-stopping reels, explainers and ads cut for retention, not just looks.',
    desc: 'Short-form reels, talking-head edits, kinetic typography and explainer motion. We edit for the first three seconds, caption for sound-off viewing and deliver in every platform ratio.',
    includes: ['Reels, Shorts & TikTok edits', 'Talking-head edits with animated captions', 'Motion graphics & kinetic type', 'Colour grading & sound design', 'Ad cut-downs in every ratio'],
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Photoshop', 'Audition']
  },
  {
    id: 'seo', n: '05', icon: 'trending-up', color: '#ffb02e', short: 'Marketing & SEO',
    title: 'Digital Marketing & SEO',
    blurb: 'Search, social and paid campaigns tied to numbers you can actually read.',
    desc: 'Technical SEO audits and fixes, content calendars, social growth and performance ads. We set up proper tracking first, so every rupee or dollar is measured and every report is plain English.',
    includes: ['Technical SEO audits & fixes', 'Social media strategy & management', 'Meta & Google ad campaigns', 'Landing pages & funnels', 'Analytics & monthly reporting'],
    tools: ['Search Console', 'GA4', 'Meta Business Suite', 'Google Ads', 'Lighthouse', 'Looker Studio']
  },
  {
    id: 'design', n: '06', icon: 'palette', color: '#2ee6a6', short: 'UI/UX & Graphics',
    title: 'UI/UX & Graphic Design',
    blurb: 'Brand systems, interfaces, packaging and social creatives with a point of view.',
    desc: 'Identity systems, product interfaces and the print and social assets around them. From pharma packaging to restaurant menus, we design clearly, consistently and ready for production.',
    includes: ['Brand identity & logo systems', 'UI design systems & prototypes', 'Packaging & print literature', 'Social media creatives', 'Pitch decks & brochures'],
    tools: ['Figma', 'Photoshop', 'Illustrator', 'After Effects', 'InDesign']
  }
]

export const CATS = [
  { id: 'all', label: 'All work' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'web', label: 'Web & E-commerce' },
  { id: 'app', label: 'Mobile & SaaS' },
  { id: 'video', label: 'Video & Motion' },
  { id: 'seo', label: 'Marketing & SEO' },
  { id: 'design', label: 'UI/UX & Graphics' }
]

// type: video | shot | gfx | phone | ui-concept
export const WORK = [
  { id: 'okair', cats: ['web'], title: 'Okair Jewels', sub: 'Full-stack e-commerce jewellery platform', year: '2025', type: 'video', video: 'sites/okair', poster: 'sites-okair', ratio: '16/10', span: 'w8', url: 'https://www.okair.store/', tags: ['React', 'Node.js', 'Express', 'Tailwind'], blurb: 'A premium, fully functional store with custom database architecture, secure checkout, product management and a high-conversion interface.' },
  { id: 'hundo', cats: ['app'], title: 'Hundo', sub: 'Meal-plan & food delivery app', year: '2025', type: 'phone', shots: ['hundo-1', 'hundo-2', 'hundo-3', 'hundo-4'], span: 'w4', url: 'https://play.google.com/store/apps/details?id=com.hundo.app&hl=en', tags: ['React Native', 'Cloud backend', 'Geolocation'], blurb: 'A cross-platform meal-plan and delivery app live on Google Play, with real-time tracking, multi-currency payments and vendor dashboards.', linkLabel: 'View on Google Play' },
  { id: 'merigari', cats: ['app', 'web'], title: 'Meri Gari', sub: 'Road-freight marketplace app & website', year: '2025', type: 'shot', shot: 'merigari-d', ratio: '16/10', span: 'w6', url: 'https://www.merigari.com/', tags: ['Mobile app', 'Web', 'Logistics'], blurb: 'Pakistan\u2019s road-freight marketplace: bid or offer on loads, transparent rates and in-app tracking, paired with a lead-generating website.' },
  { id: 'grossmargin', cats: ['web', 'design'], title: 'The Gross Margin', sub: 'Tax & accounting for US small businesses', year: '2024', type: 'video', video: 'sites/grossmargin', poster: 'sites-grossmargin', ratio: '16/10', span: 'w6', url: 'https://www.thegrossmargin.com/', tags: ['Next.js', 'Node.js', 'MongoDB', 'UI/UX'], blurb: 'A conversion-focused platform with fixed-price plans, onboarding flows and a dark, product-style interface.' },
  { id: 'royal', cats: ['web'], title: 'Royal Fumigation Services', sub: 'Pest-control website for a 35-year Karachi business', year: '2025', type: 'video', video: 'sites/royal', poster: 'sites-royal', ratio: '16/10', span: 'w6', url: 'https://www.royalfumigation.services/', tags: ['Website', 'Local SEO', 'Lead forms'], blurb: 'A clear, trust-first service site built to turn local searches into calls and estimate requests.' },
  { id: 'dental', cats: ['ai'], title: 'Dental Waitlist Assistant', sub: 'Fills cancelled appointment slots automatically', year: '2026', type: 'video', video: 'ai/dental', poster: 'ai-dental', ratio: '1000/880', span: 'w6', demo: true, tags: ['AI agent', 'Rules + templates', 'Scheduling'], blurb: 'Demo project. Finds eligible waitlist patients for a cancelled slot, drafts the message, and waits for staff confirmation before anything is sent.' },
  { id: 'property', cats: ['ai'], title: 'Property Inquiry Assistant', sub: 'Turns buyer enquiries into reviewed follow-ups', year: '2026', type: 'video', video: 'ai/property', poster: 'ai-property', ratio: '1000/880', span: 'w6', demo: true, tags: ['AI agent', 'Lead handling', 'Sheets sync'], blurb: 'Demo project. Captures buyer questions, summarises intent and drafts a follow-up for an agent to review and approve.' },
  { id: 'flipliper', cats: ['seo'], title: 'Flip Liper', sub: 'Footwear brand \u00b7 Instagram growth & content', year: '2025', type: 'shot', shot: 'ig-flipliper', ratio: '1000/825', span: 'w6', url: 'https://www.instagram.com/flipliper/', tags: ['Instagram', 'Content', 'Social growth'], blurb: 'Content direction, reels and consistent posting for a footwear brand: 1.2K+ followers across 90 posts.', linkLabel: 'Open on Instagram' },
  { id: 'fliplip', cats: ['seo'], title: 'Flip Lip Studios', sub: 'Streetwear label \u00b7 Instagram growth & content', year: '2025', type: 'shot', shot: 'ig-fliplip', ratio: '1000/825', span: 'w6', url: 'https://www.instagram.com/fliplip.studios/', tags: ['Instagram', 'Lookbooks', 'Social growth'], blurb: 'Lookbook-style content and a cohesive feed for a streetwear label: 1.2K+ followers across 72 posts.', linkLabel: 'Open on Instagram' },
  { id: 'averion-pack', cats: ['design'], title: 'Averion Pharmaceutical', sub: 'Packaging system \u00b7 Anagix, Areum, Mitof, Z-Akne', year: '2025', type: 'gfx', img: 'averion-lineup', ratio: '4/3', span: 'w6', tags: ['Packaging', 'Pharma', 'Mockups'], blurb: 'A cohesive packaging family for four skin and hair-care products, each with its own colour world but one clear brand system.' },
  { id: 'zakne', cats: ['design'], title: 'Z-AKNE Literature', sub: 'Anti-acne serum \u00b7 product sheet', year: '2025', type: 'gfx', img: 'z-akne-curved', ratio: '1200/1701', span: 'w3', tags: ['Print', 'Infographic'], blurb: 'Clinical information made scannable: skin-challenge stats, active ingredients and benefits in one sheet.' },
  { id: 'areum', cats: ['design'], title: 'Areum Literature', sub: 'Acne-free & whitening facewash', year: '2025', type: 'gfx', img: 'areum-litrature', ratio: '1200/1717', span: 'w3', tags: ['Print', 'Pharma'], blurb: 'A teal literature sheet pairing active-ingredient explainers with the pack shot.' },
  { id: 'albasan', cats: ['design'], title: 'Albasan Anti-Ageing', sub: 'Serum literature', year: '2025', type: 'gfx', img: 'albasan-litrature', ratio: '1200/1702', span: 'w3', tags: ['Print', 'Pharma'], blurb: 'A warm gold-and-cream treatment for a premium anti-ageing serum.' },
  { id: 'growpure', cats: ['design'], title: 'GrowPure Ingredients', sub: 'Company profile brochure', year: '2025', type: 'gfx', img: '002', ratio: '4/3', span: 'w6', tags: ['Brochure', 'Layout', 'B2B'], blurb: 'A B2B company profile covering flavours, essential oils, seasonings and fragrances, designed to read at a glance.' },
  { id: 'growpure2', cats: ['design'], title: 'GrowPure Portfolio Spread', sub: 'Industries & product tables', year: '2025', type: 'gfx', img: '006', ratio: '4/3', span: 'w6', tags: ['Brochure', 'Data layout'], blurb: 'Dense product and certification data turned into clear, branded tables and cards.' },
  { id: 'befoodie', cats: ['design'], title: 'Be Foodie', sub: 'Restaurant brand identity', year: '2025', type: 'gfx', img: 'be-foodie-logo', ratio: '4/3', span: 'w6', tags: ['Logo', 'Identity'], blurb: 'A confident red-and-saffron identity with the tagline \u201cA Taste You\u2019ll Remember\u201d.' },
  { id: 'befoodie-menu', cats: ['design'], title: 'Be Foodie Menu & Deals', sub: 'Print menu, deals & standees', year: '2025', type: 'gfx', img: 'deal-broucher-menu-a5-03', ratio: '1200/1717', span: 'w3', tags: ['Menu', 'Print'], blurb: 'Menus and deal brochures that make pricing easy to scan.' },
  { id: 'befoodie-post', cats: ['design'], title: 'Be Foodie Social', sub: 'Offer posts & cover', year: '2025', type: 'gfx', img: '3-x-3', ratio: '1/1', span: 'w3', tags: ['Social', 'Food'], blurb: 'High-appetite promotional creatives for Instagram and Facebook.' },
  { id: 'ikhlas', cats: ['design', 'seo'], title: 'Ikhlas International Academy', sub: 'Social creatives for an online Quran academy', year: '2025', type: 'gfx', img: 'ikhlas-basic-tajweed-course-post-17', ratio: '1/1', span: 'w3', tags: ['Social', 'Education'], blurb: 'A calm blue campaign system for course launches and admissions.' },
  { id: 'ikhlas2', cats: ['design'], title: 'Ikhlas \u00b7 Why Choose Us', sub: 'Admission campaign', year: '2025', type: 'gfx', img: 'ikhlas-why-choose-ikhlass-academy-post-49', ratio: '1200/1500', span: 'w3', tags: ['Social', 'Education'], blurb: 'Benefit-led creative with a friendly human focus.' },
  { id: 'aug14', cats: ['design'], title: '14th August Campaign', sub: 'Independence Day posts for 3 organisations', year: '2025', type: 'gfx', img: 'al-amafhh-14-august-post-5', ratio: '1/1', span: 'w3', tags: ['Social', '3D type'], blurb: 'Dimensional 3D typography for Al-Amafhh Foundation, The Bright Future and Ikhlas.' },
  { id: 'aug14b', cats: ['design'], title: 'The Bright Future \u00b7 14 August', sub: 'Independence Day post', year: '2025', type: 'gfx', img: 'bright-future-14-august-post-02', ratio: '1/1', span: 'w3', tags: ['Social', '3D type'], blurb: 'Gold-and-green 3D numerals with a draped flag.' },
  { id: 'fb-cover', cats: ['design'], title: 'Be Foodie \u00b7 Facebook Cover', sub: 'Cover & promotional banner', year: '2025', type: 'gfx', img: 'facebook-cover-be-foodie', ratio: '1200/457', span: 'w6', tags: ['Banner', 'Social'], blurb: 'Banner artwork with delivery call-outs.' },
  { id: 'gp-cover', cats: ['design'], title: 'GrowPure Brochure Cover', sub: 'Company profile \u00b7 cover mockup', year: '2025', type: 'gfx', img: '001', ratio: '4/3', tags: ['Brochure', 'Mockup'], blurb: 'Cover design for the GrowPure company profile, presented as a printed mockup.' },
  { id: 'gp-industries', cats: ['design'], title: 'GrowPure Industries', sub: 'Portfolio & industries spread', year: '2025', type: 'gfx', img: '003', ratio: '4/3', tags: ['Brochure', 'Layout'], blurb: 'Industries served and product portfolio laid out as clean, icon-led cards.' },
  { id: 'gp-flavours', cats: ['design'], title: 'GrowPure Flavours & Oils', sub: 'Essential oils & seasonings spread', year: '2025', type: 'gfx', img: '004', ratio: '4/3', tags: ['Brochure', 'Print'], blurb: 'Product families grouped by category with clear visual hierarchy.' },
  { id: 'gp-herbs', cats: ['design'], title: 'GrowPure Herbs & Nutrition', sub: 'Pharma & nutrition spread', year: '2025', type: 'gfx', img: '005', ratio: '4/3', tags: ['Brochure', 'Photography'], blurb: 'Editorial spread pairing product lists with lifestyle photography.' },
  { id: 'gp-why', cats: ['design'], title: 'GrowPure Why Choose Us', sub: 'Company strengths spread', year: '2025', type: 'gfx', img: '007', ratio: '4/3', tags: ['Brochure', 'B2B'], blurb: 'Trust-building spread with certifications, numbers and a clear call to action.' },
  { id: 'gp-sustain', cats: ['design'], title: 'GrowPure Sustainability', sub: 'Closing spread & contact', year: '2025', type: 'gfx', img: '009', ratio: '4/3', tags: ['Brochure', 'Print'], blurb: 'Back-of-brochure spread with sustainability story and contact QR.' },
  { id: 'bf-zinger', cats: ['design'], title: 'Zinger Deal Standee', sub: 'Be Foodie \u00b7 2x5 ft standee', year: '2025', type: 'gfx', img: '2-x-5-buy-3-zinger-in-just-600', ratio: '2/5', tags: ['Standee', 'Print'], blurb: 'Large-format standee built around one irresistible offer.' },
  { id: 'bf-soup', cats: ['design'], title: 'Soup Menu Standee', sub: 'Be Foodie \u00b7 2x5 ft standee', year: '2025', type: 'gfx', img: '2-x-5-soup-menue-standee-2', ratio: '2/5', tags: ['Standee', 'Menu'], blurb: 'Bilingual soup menu with warm, appetising colour blocking.' },
  { id: 'bf-bite', cats: ['design'], title: 'Delicious Bite \u00b7 Weekend Offer', sub: 'Be Foodie \u00b7 2x5 ft standee', year: '2025', type: 'gfx', img: '2-x-5', ratio: '2/5', tags: ['Standee', 'Promo'], blurb: 'Double-the-joy weekend promotion for in-store display.' },
  { id: 'bf-menu-std', cats: ['design'], title: 'Menu Standee', sub: 'Be Foodie \u00b7 3x5 ft', year: '2025', type: 'gfx', img: '3-x-5', ratio: '3/5', tags: ['Standee', 'Menu'], blurb: 'Full menu on a single scannable standee.' },
  { id: 'bf-roll', cats: ['design'], title: 'Rolls & Sandwiches Standee', sub: 'Be Foodie \u00b7 3x7.5 ft', year: '2025', type: 'gfx', img: '3-x-7-5', ratio: '2/5', tags: ['Standee', 'Menu'], blurb: 'Menu list with product photography for counter display.' },
  { id: 'bf-banner', cats: ['design'], title: 'Be Foodie Banner', sub: '12x4 ft shop banner', year: '2025', type: 'gfx', img: '12-x4', ratio: '1200/399', tags: ['Banner', 'Signage'], blurb: 'Storefront banner with logo, tagline and contact number.' },
  { id: 'bf-broast', cats: ['design'], title: 'Crispy Leg Broast Poster', sub: 'Be Foodie \u00b7 28x40 poster', year: '2025', type: 'gfx', img: '28-x-40', ratio: '1200/1714', tags: ['Poster', 'Typography'], blurb: 'Bold typographic poster with the product bursting through the headline.' },
  { id: 'bf-menu1', cats: ['design'], title: 'Menu Brochure \u00b7 Page 1', sub: 'Be Foodie \u00b7 A5 deals menu', year: '2025', type: 'gfx', img: 'deal-broucher-menu-a5-01', ratio: '1200/1717', tags: ['Menu', 'Print'], blurb: 'Burgers, fries and platters with clear pricing columns.' },
  { id: 'ikhlas-adm', cats: ['design', 'seo'], title: 'Admission Open', sub: 'Ikhlas International Academy', year: '2025', type: 'gfx', img: 'ikhlas-post-02', ratio: '1/1', tags: ['Social', 'Education'], blurb: 'Admission campaign post with a glass-card layout and a friendly learner photo.' },
  { id: 'ikhlas-jumma', cats: ['design'], title: 'Jumma Mubarak', sub: 'Ikhlas International Academy', year: '2025', type: 'gfx', img: 'ikhlas-jumma-mubarak-post-29', ratio: '1/1', tags: ['Social', 'Greeting'], blurb: 'Calm blue greeting post with a geometric mosque motif.' },
  { id: 'ikhlas-14', cats: ['design'], title: '14 August \u00b7 Pakistan', sub: 'Ikhlas International Academy', year: '2025', type: 'gfx', img: 'ikhlas-independence-day-post-05', ratio: '1/1', tags: ['Social', '3D type'], blurb: 'Independence Day post with dimensional green numerals.' },
  { id: 'ui-fleet', cats: ['design', 'app'], title: 'Fleetline', sub: 'Logistics dashboard \u00b7 UI concept', year: '2026', type: 'ui', ui: 'fleet', span: 'w6', concept: true, tags: ['Dashboard', 'Data viz', 'Figma'], blurb: 'Concept: a live fleet dashboard with route status, load bidding and delivery KPIs.' },
  { id: 'ui-nourish', cats: ['design', 'app'], title: 'Nourish', sub: 'Meal-plan app \u00b7 UI concept', year: '2026', type: 'ui', ui: 'meal', span: 'w3', concept: true, tags: ['Mobile UI', 'Prototype'], blurb: 'Concept: onboarding-to-checkout flow for a weekly meal-plan app.' },
  { id: 'ui-pulse', cats: ['design', 'web'], title: 'Pulse Analytics', sub: 'SaaS analytics \u00b7 UI concept', year: '2026', type: 'ui', ui: 'pulse', span: 'w3', concept: true, tags: ['SaaS', 'Design system'], blurb: 'Concept: a dark analytics workspace with a reusable component system.' }
]

export const REELS = [
  { n: '01', t: 'Renovation story', s: 'Hook, b-roll & captions' },
  { n: '02', t: 'Home build walk-through', s: 'Vertical storytelling' },
  { n: '03', t: 'Finishes close-up', s: 'Texture & detail cuts' },
  { n: '04', t: 'Presenter explainer', s: 'Talking head + motion' },
  { n: '05', t: 'Crew introduction', s: 'Documentary style' },
  { n: '06', t: 'Kinetic explainer', s: 'Map & type animation' },
  { n: '07', t: 'Academy lesson clip', s: 'Captions & call-outs' },
  { n: '08', t: 'Cinematic travel', s: 'Night b-roll grade' },
  { n: '09', t: 'Design course motion', s: 'Illustrated motion' },
  { n: '10', t: 'Market explainer', s: 'Screen + sound design' }
]

export const TESTIMONIALS = [
  { q: 'The team brought clarity, speed, and premium execution to every touchpoint. We saw better engagement within weeks of launch.', a: 'Founder', r: 'Brand launch client' },
  { q: 'Weekly demos meant no surprises. We always knew where the project stood and what was shipping next.', a: 'Operations lead', r: 'Web platform client' },
  { q: 'They turned a messy brief into a clean, confident brand, and the content has been easy to scale ever since.', a: 'Marketing manager', r: 'Brand & social client' }
]

export const TEAM = [
  { n: 'Zain Azad', r: 'Founder & Agency Director', s: 'Strategy \u00b7 Operations' },
  { n: 'Syed Muhammad Saad', r: 'Lead Web & Mobile Developer', s: 'React \u00b7 Next.js \u00b7 Architecture' },
  { n: 'Sheikh Muzammil', r: 'Lead Graphic Designer', s: 'Brand \u00b7 UI/UX \u00b7 Visuals' },
  { n: 'Asadullah Iftekhar', r: 'Senior Video Editor', s: 'Post-production \u00b7 Motion \u00b7 VFX' },
  { n: 'Hasnain Siddiqui', r: 'Lead Digital Marketer', s: 'Performance \u00b7 SEO \u00b7 Growth funnels' }
]

export const TOOLS = ['React', 'Next.js', 'Node.js', 'React Native', 'Three.js', 'GSAP', 'Tailwind CSS', 'OpenAI', 'n8n', 'Figma', 'Premiere Pro', 'After Effects', 'Photoshop', 'Illustrator', 'Cloudflare', 'Vercel', 'GA4', 'Search Console']

export const STATS = [
  { v: 120, s: '+', l: 'Projects delivered' },
  { v: 42, s: '', l: 'Brands launched' },
  { v: 96, s: '%', l: 'Client retention' },
  { v: 8, s: '+', l: 'Years of execution' }
]

export const PROCESS = [
  { n: '01', t: 'Discover', d: 'We map your goals, audience and constraints, then agree a clear scope, timeline and success metric.' },
  { n: '02', t: 'Design', d: 'Wireframes become pixel-perfect interfaces, motion and brand systems you approve before a line of code.' },
  { n: '03', t: 'Develop', d: 'Clean, tested builds in weekly sprints with live demos, so there are no black boxes and no surprises.' },
  { n: '04', t: 'Deliver', d: 'We launch, measure and support. Handover docs, training and a growth plan for what comes next.' }
]

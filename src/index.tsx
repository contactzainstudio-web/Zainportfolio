import { Hono } from 'hono'

// The site is a set of static, pre-rendered pages in /public (served by Cloudflare Pages
// with clean URLs: /services -> services.html). The Worker only handles dynamic edge routes.
const app = new Hono()

app.get('/api/health', (c) => c.json({ ok: true, service: 'zain-studio' }))

export default app

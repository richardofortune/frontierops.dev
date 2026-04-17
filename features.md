# Features — FrontierOps Static Site

## Pages & Routes
- `/` — Home: hero with featured guide callout, intro band, three-path navigation cards, four-tile feature grid, capabilities list, testimonials, latest articles grid, consultation CTA
- `/framework` — Core FrontierOps methodology (redirected from `/frontier-operations`)
- `/services` — Four consulting service offerings with engagement model
- `/manifesto` — Seven-point manifesto on human-AI operational design
- `/about` — Project focus, audience, and background
- `/articles` — Articles hub: lead article card, usage guide, 3-column grid of recent pieces, top-6 topic pills
- `/articles/[slug]` — Individual article with metadata, tags, and related navigation
- `/articles/topics/[topic]` — Dynamic topic filter: 2-column grid of articles matching a tag
- `/contact` — Contact page with email link and pre-filled subject line
- `404` — Custom error page with navigation

## Articles Content System
- Astro content collections with Zod schema validation
- Article metadata: title, description, publishedAt, author, tags array
- Dynamic slug generation from filenames
- Articles sorted by publish date (newest first)
- Lead article auto-selected (most recent) on articles hub
- Topic extraction from all article tags; top 6 shown on articles hub
- Topic pages dynamically generated from tag values
- Tags rendered as clickable pills linking to topic pages

## Home Page Sections
- Featured guide callout (latest article)
- Intro band: Ops Grid, Model Risk, Human Review, Audit Trail, Escalation concepts
- Three-path navigation: New to FrontierOps / Need operational help / Research patterns
- Four-tile feature grid: Seam Architecture, Operational Controls, Escalation Design, Execution Playbooks
- Dark capabilities section with feature list
- Testimonials section with image and quotes
- Image story section demonstrating workflow
- Latest three articles grid
- Ocean-themed consultation CTA
- Giant FRONTIEROPS logotype mark at page bottom

## Design System
- Typography: Cormorant Garamond (headings), Outfit (display), Plus Jakarta Sans (body)
- Colour palette: dark earth tones (`#0a130f`, `#0b2318`), cream/beige accents (`#f7f3ea`, `#e9e6dc`), teal accent (`#1aa6a8`)
- CSS Grid layouts with 980px responsive breakpoint
- Card system with consistent borders, padding, and shadow
- Topic pills with borders and hover states
- Primary and ghost CTA button variants
- Page fade-in animation, responsive single-column below 820px

## Performance & Deployment
- 100% static output — zero client-side framework or runtime JavaScript
- Astro v5.6.1 with MDX support
- Cloudflare Pages CDN delivery
- Build: `npm run build` → `dist/`
- Node.js 20+ required

# Southam Bros Electrical – Astro site

The southamelectrical.co.uk site rebuilt in Astro 7. It's a fully static site served from Cloudflare (Workers static assets). The design, layout, fonts, image placement and copy are carried over from the original site.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs ./dist
npm run preview    # build + serve exactly as Cloudflare will (wrangler dev)
```

Requires Node 22.12+ (`.node-version` pins 24 for Cloudflare builds). Fonts (Plus Jakarta Sans 700/800, Lato 400/700) are downloaded and self-hosted at build time, so the build machine needs internet access.

## Deploy to Cloudflare

**Option A – Git (recommended).** Push this folder to GitHub, then go to Cloudflare dashboard → Workers & Pages → Create → Import a repository.
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

Every push then redeploys the site.

**Option B – CLI.** Run `npx wrangler login`, then `npm run deploy`.

**Custom domain.** Uncomment `routes` in `wrangler.jsonc`, or add the domain under the Worker's Settings → Domains & Routes. If the domain is attached to the old Pages project, remove it there first. Then add a Cloudflare **Redirect Rule** that sends `www.southamelectrical.co.uk/*` to `https://southamelectrical.co.uk/${1}` (301).

- `public/_redirects` sends the old `/guides/*.html` URLs to `/blog/…` with 301 redirects, so existing rankings carry over.
- `public/_headers` sets security headers and long-lived caching for hashed assets.

## Where things live

| What | File |
|---|---|
| Phone, address, hours, reviews (NAP) | `src/data/site.ts` |
| Service pages (11) | `src/data/services.ts` → `/services/<slug>/` |
| Location pages (25) | `src/data/areas.ts` → `/electricians/<slug>/` |
| Blog posts | `src/content/blog/*.md` → `/blog/<slug>/` |
| Schema (LocalBusiness/ElectricalContractor, Service, FAQ, Breadcrumb, BlogPosting) | `src/lib/schema.ts` |
| Styles (original design tokens) | `src/styles/` |
| Sitemap / RSS / AI summaries | `/sitemap.xml`, `/rss.xml`, `/llms.txt`, `/llms-full.txt` (all generated from the data – nothing to maintain by hand) |

**Add a blog post.** Copy an existing `.md` file in `src/content/blog/`, change the frontmatter and write the post in Markdown. The post is added automatically to the blog index, the sitemap, the RSS feed, the related-guide links and the schema.

**Add a town.** Add an entry to `AREAS` with its own unique copy (don't copy and paste another town's text). The page, footer links, nearby-area links, schema and sitemap all update automatically.

## Before go-live checklist

- [ ] Confirm `SITE.geo` coordinates in `src/data/site.ts` match the Google Business Profile pin.
- [ ] Confirm accreditations listed (NICEIC, MCS, RECC, OZEV) are current.
- [ ] Make sure the NAP (name, address, phone) in `site.ts` matches Google Business Profile, Facebook, Checkatrade, Yell and any other listings, character for character.
- [ ] Submit `https://southamelectrical.co.uk/sitemap.xml` in Google Search Console.
- [ ] Run PageSpeed Insights on `/`, one `/services/` page, one `/electricians/` page and one `/blog/` post (mobile and desktop).

## PageSpeed notes

What's done to reach 100:
- Zero render-blocking requests: CSS is inlined, and fonts are self-hosted, preloaded and given metric-matched fallbacks (no CLS).
- AVIF/WebP responsive images with explicit dimensions. The only below-fold animation is on elements that start off-screen.
- JavaScript is only around 1 KB, inline: the form submit and the scroll reveal. No third-party scripts load until the form is submitted.
- Contrast fixes for WCAG AA. Small amber text on white now uses `#9a5b00`, and the review stars are SVG instead of text characters. Everything else is visually unchanged.

Anything added later can drop the score below 100. That includes analytics, chat widgets, Google Maps embeds and the Facebook pixel. If you need analytics, Cloudflare Web Analytics is the lightest option.

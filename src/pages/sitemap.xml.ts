import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SERVICES } from '../data/services';
import { AREAS_BY_DISTANCE } from '../data/areas';
import { abs } from '../data/site';

// Hand-rolled sitemap: no integration dependency, and lastmod for blog posts.
export const GET: APIRoute = async () => {
  const today = new Date().toISOString().slice(0, 10);
  const posts = await getCollection('blog', ({ data }) => !data.draft);

  const urls: { loc: string; lastmod: string; priority: string }[] = [
    { loc: abs('/'), lastmod: today, priority: '1.0' },
    { loc: abs('/services/'), lastmod: today, priority: '0.9' },
    ...SERVICES.map((s) => ({ loc: abs(`/services/${s.slug}/`), lastmod: today, priority: '0.9' })),
    { loc: abs('/electricians/'), lastmod: today, priority: '0.8' },
    ...AREAS_BY_DISTANCE.map((a) => ({ loc: abs(`/electricians/${a.slug}/`), lastmod: today, priority: a.tier === 1 ? '0.8' : '0.7' })),
    { loc: abs('/blog/'), lastmod: today, priority: '0.7' },
    ...posts.map((p) => ({
      loc: abs(`/blog/${p.id}/`),
      lastmod: (p.data.updatedDate ?? p.data.pubDate).toISOString().slice(0, 10),
      priority: '0.6',
    })),
    { loc: abs('/contact/'), lastmod: today, priority: '0.6' },
    { loc: abs('/privacy/'), lastmod: today, priority: '0.2' },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

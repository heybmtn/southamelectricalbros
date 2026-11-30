import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { abs, SITE } from '../data/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<title>${esc(SITE.name)} – Guides</title>
<link>${abs('/blog/')}</link>
<description>Practical electrical guides for homes and businesses in Carterton, Witney and West Oxfordshire.</description>
<language>en-gb</language>
${posts
  .map(
    (p) => `<item>
<title>${esc(p.data.title)}</title>
<link>${abs(`/blog/${p.id}/`)}</link>
<guid>${abs(`/blog/${p.id}/`)}</guid>
<pubDate>${p.data.pubDate.toUTCString()}</pubDate>
<description>${esc(p.data.description)}</description>
</item>`,
  )
  .join('\n')}
</channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};

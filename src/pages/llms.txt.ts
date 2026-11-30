import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SERVICES } from '../data/services';
import { AREAS_BY_DISTANCE, milesLabel } from '../data/areas';
import { SITE, abs } from '../data/site';

// llms.txt (https://llmstxt.org) – a concise, link-rich summary of the site for AI assistants.
export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  const body = `# ${SITE.name}

> Family-run, NICEIC-approved electrical contractors based in ${SITE.address.locality}, Oxfordshire (${SITE.address.postcode}), serving homes and businesses within about ${SITE.radiusMiles} miles for over 17 years. Domestic and commercial electrical work, rewiring, consumer unit upgrades, EICRs, lighting, EV chargers, solar PV and battery storage.

- Business: ${SITE.legalName} (registered in England, company no. ${SITE.companyNumber})
- Address: ${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.region}, ${SITE.address.postcode}
- Phone: ${SITE.phoneDisplay}
- Email: ${SITE.email}
- Hours: ${SITE.hours.map((h) => h.label).join('; ')}
- Accreditations: ${SITE.accreditations.join(', ')}
- Service area: about ${SITE.radiusMiles} miles around Carterton – West Oxfordshire, the Vale of White Horse and the edge of the Cotswolds
- Free quotes: ${abs('/contact/')}

## Services

${SERVICES.map((s) => `- [${s.name}](${abs(`/services/${s.slug}/`)}): ${s.cardDesc}`).join('\n')}

## Areas covered

${AREAS_BY_DISTANCE.map((a) => `- [Electrician in ${a.name}](${abs(`/electricians/${a.slug}/`)}): ${a.slug === 'carterton' ? 'our home town' : `about ${milesLabel(a)} from Carterton`} (${a.postcodes}, ${a.council})`).join('\n')}

## Guides

${posts.map((p) => `- [${p.data.title}](${abs(`/blog/${p.id}/`)}): ${p.data.cardText}`).join('\n')}

## Optional

- [Full text version for AI assistants](${abs('/llms-full.txt')})
- [All areas we cover](${abs('/electricians/')})
- [Privacy notice](${abs('/privacy/')})
- [XML sitemap](${abs('/sitemap.xml')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

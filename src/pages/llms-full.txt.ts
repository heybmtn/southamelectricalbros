import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SERVICES } from '../data/services';
import { AREAS_BY_DISTANCE, milesLabel } from '../data/areas';
import { SITE, abs } from '../data/site';

// llms-full.txt – the site's key content as plain Markdown, so AI assistants can answer
// questions about the business accurately without crawling every page.
const text = (html: string) =>
  html
    .replace(/<\/t[dh]>\s*<\/tr>/g, '\n')
    .replace(/<\/t[dh]>/g, ' | ')
    .replace(/<li[^>]*>/g, '\n- ')
    .replace(/<\/(p|ul|ol|tr|div|h\d)>/g, '\n')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n\s*\n+/g, '\n\n')
    .trim();

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  const services = SERVICES.map(
    (s) => `## ${s.name}

URL: ${abs(`/services/${s.slug}/`)}

${text(s.quickAnswer)}

${s.sections.map((sec) => `### ${sec.heading}\n\n${text(sec.html)}`).join('\n\n')}

### FAQs

${s.faqs.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}`,
  ).join('\n\n---\n\n');

  const areas = AREAS_BY_DISTANCE.map(
    (a) => `## Electrician in ${a.name}

URL: ${abs(`/electricians/${a.slug}/`)}
Distance: ${a.slug === 'carterton' ? 'home town' : `about ${milesLabel(a)} from Carterton`} · Postcodes: ${a.postcodes} · Council: ${a.council}
Nearby villages also covered: ${a.villages.join(', ')}

${text(a.intro)}

${text(a.homes)}

${text(a.local)}

${a.faqs.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}`,
  ).join('\n\n---\n\n');

  const guides = posts
    .map(
      (p) => `## ${p.data.title}

URL: ${abs(`/blog/${p.id}/`)}
Updated: ${(p.data.updatedDate ?? p.data.pubDate).toISOString().slice(0, 10)}

${text(p.data.quickAnswer)}

${(p.body ?? '').trim()}

${p.data.faqs.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}`,
    )
    .join('\n\n---\n\n');

  const body = `# ${SITE.name} – full site content

> Family-run, NICEIC-approved electrical contractors based in ${SITE.address.locality}, Oxfordshire, serving homes and businesses within about ${SITE.radiusMiles} miles for over 17 years. Run by brothers Mark and Tom.

## Contact

- Phone: ${SITE.phoneDisplay}
- Email: ${SITE.email}
- Address: ${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.region}, ${SITE.address.postcode}
- Hours: ${SITE.hours.map((h) => h.label).join('; ')}
- Accreditations: ${SITE.accreditations.join(', ')}
- Company: ${SITE.legalName}, registered in England no. ${SITE.companyNumber}
- Quote form: ${abs('/contact/')}

# Services

${services}

# Areas covered

${areas}

# Guides

${guides}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

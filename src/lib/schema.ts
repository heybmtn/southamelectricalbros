// JSON-LD builders. Every page outputs one @graph that references the business by @id.
import { SITE, abs } from '../data/site';
import { AREAS, type Area } from '../data/areas';
import { SERVICES, type Service, type Faq } from '../data/services';

export const BUSINESS_ID = `${SITE.url}/#business`;
export const WEBSITE_ID = `${SITE.url}/#website`;

const cityNode = (a: Area) => ({
  '@type': 'City',
  name: a.name,
  containedInPlace: { '@type': 'AdministrativeArea', name: a.county },
});

export function businessNode(opts: { logo: string; images: string[] }) {
  return {
    '@type': ['ElectricalContractor', 'LocalBusiness'],
    '@id': BUSINESS_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    url: `${SITE.url}/`,
    logo: opts.logo,
    image: opts.images,
    telephone: SITE.phoneE164,
    email: SITE.email,
    description:
      'Family-run, NICEIC-approved electrical contractors based in Carterton, Oxfordshire, serving homes and businesses within 15 miles for over 17 years. Domestic and commercial electrical work, rewiring, consumer units, EICRs, lighting, EV chargers, solar PV and battery storage.',
    priceRange: '££',
    currenciesAccepted: 'GBP',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postcode,
      addressCountry: SITE.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    areaServed: [
      {
        '@type': 'GeoCircle',
        geoMidpoint: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
        geoRadius: Math.round(SITE.radiusMiles * 1609.34),
      },
      ...AREAS.map(cityNode),
    ],
    openingHoursSpecification: SITE.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    hasCredential: SITE.accreditations.map((name) => ({ '@type': 'EducationalOccupationalCredential', name })),
    knowsAbout: SERVICES.map((s) => s.name),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Electrical services',
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: abs(`/services/${s.slug}/`) },
      })),
    },
    sameAs: [SITE.facebook],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.phoneE164,
      contactType: 'customer service',
      areaServed: 'GB',
      availableLanguage: 'en-GB',
    },
  };
}

export const websiteNode = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE.url}/`,
  name: SITE.name,
  publisher: { '@id': BUSINESS_ID },
  inLanguage: 'en-GB',
});

export const webPageNode = (opts: { url: string; name: string; description: string; type?: string }) => ({
  '@type': opts.type ?? 'WebPage',
  '@id': `${opts.url}#webpage`,
  url: opts.url,
  name: opts.name,
  description: opts.description,
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': BUSINESS_ID },
  inLanguage: 'en-GB',
});

export type Crumb = { name: string; path?: string };
export const breadcrumbNode = (crumbs: Crumb[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    ...(c.path ? { item: abs(c.path) } : {}),
  })),
});

const stripTags = (html: string) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

export const faqNode = (faqs: Faq[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: stripTags(f.q),
    acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) },
  })),
});

export const serviceNode = (s: Service) => ({
  '@type': 'Service',
  '@id': abs(`/services/${s.slug}/#service`),
  name: s.name,
  serviceType: s.serviceType,
  url: abs(`/services/${s.slug}/`),
  provider: { '@id': BUSINESS_ID },
  areaServed: AREAS.map(cityNode),
});

export const areaServiceNode = (area: Area) => ({
  '@type': 'Service',
  '@id': abs(`/electricians/${area.slug}/#service`),
  name: `Electrician in ${area.name}`,
  serviceType: 'Electrician',
  url: abs(`/electricians/${area.slug}/`),
  provider: { '@id': BUSINESS_ID },
  areaServed: cityNode(area),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: `Electrical services in ${area.name}`,
    itemListElement: SERVICES.map((x) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: `${x.name} in ${area.name}`, url: abs(`/services/${x.slug}/`) },
    })),
  },
});

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
export { stripTags };

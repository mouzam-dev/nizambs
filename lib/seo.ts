import { site } from './site';

/**
 * Canonical URL for a page. Next resolves these against metadataBase, so a
 * path is enough. Every page should set one — without it Google is free to
 * treat the apex, www and any query-string variant as separate pages.
 */
export const canonical = (path: string) => ({ alternates: { canonical: path } });

/** Trim a description to what search engines actually display. */
export const clamp = (text: string, max = 158) =>
  text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;

const org = {
  '@type': 'ProfessionalService',
  '@id': `${site.url}/#organization`,
  name: site.legalName,
  alternateName: site.name,
  url: site.url,
  logo: `${site.url}/nbs-logo-wordmark.png`,
  image: `${site.url}/nbs-logo-wordmark.png`,
  email: site.email,
  telephone: site.phones,
  slogan: site.motto,
  description: site.description,
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Hyderabad' },
    { '@type': 'State', name: 'Telangana' },
    { '@type': 'Country', name: 'India' },
  ],
  knowsLanguage: ['en', 'hi', 'te', 'ur'],
};

export const organisationLd = {
  '@context': 'https://schema.org',
  '@graph': [
    org,
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: site.url,
      name: site.legalName,
      publisher: { '@id': `${site.url}/#organization` },
      inLanguage: 'en-IN',
    },
  ],
};

export const breadcrumbLd = (trail: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: `${site.url}${c.path === '/' ? '' : c.path}`,
  })),
});

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const itemListLd = (
  name: string,
  items: { name: string; path: string }[],
) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    url: `${site.url}${it.path}`,
  })),
});

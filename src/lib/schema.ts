import { site, apps, studio, credentials } from './site';

/** Schema.org structured data — rendered as JSON-LD in the layout and the homepage. */

const studioRef = {
  '@type': 'Organization',
  '@id': `${studio.url}/#organization`,
  name: studio.name,
  url: studio.url,
};

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${site.url}/#person`,
  name: site.name,
  url: site.url,
  image: `${site.url}${site.portrait}`,
  email: site.email,
  jobTitle: 'Mobile app developer and founder of DawnSpar',
  description: site.description,
  worksFor: studioRef,
  knowsAbout: [
    'Mobile app development',
    'Android apps',
    'AI-assisted software development',
    'Cybersecurity',
    'Flutter',
    'App publishing on Google Play',
  ],
  knowsLanguage: credentials.languages.map((l) => l.name),
  sameAs: [site.social.github, site.social.linkedin, studio.url],
  address: { '@type': 'PostalAddress', addressCountry: 'MA' },
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: site.url,
  name: site.name,
  description: site.description,
  publisher: { '@id': `${site.url}/#person` },
  inLanguage: 'en',
};

/** No ratings or download counts: the store listings publish none worth quoting. */
export const appsSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Published mobile apps',
  itemListElement: apps.map((a, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'MobileApplication',
      name: a.name,
      description: a.summary,
      operatingSystem: a.platform,
      applicationCategory: 'SportsApplication',
      url: a.storeUrl,
      installUrl: a.storeUrl,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author: { '@id': `${site.url}/#person` },
      publisher: studioRef,
    },
  })),
};

import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { App } from './App';
import { COMPANY } from './data/consultancyData';
import { origin, pages, pageMetadata } from './seo';

export const paths = Object.keys(pages);
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': origin + '/#organization',
      name: COMPANY.name,
      alternateName: 'Vaayu Consultants',
      url: origin + '/',
      logo: origin + '/vaayu-icon-512.png',
      telephone: COMPANY.phone,
      email: COMPANY.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'PL No 632, Vasanth Nagar, Kukatpally',
        addressLocality: 'Hyderabad',
        addressRegion: 'Telangana',
        postalCode: '500085',
        addressCountry: 'IN',
      },
    },
    {
      '@type': 'WebSite',
      '@id': origin + '/#website',
      name: 'Vaayu Consultants',
      alternateName: COMPANY.name,
      url: origin + '/',
      publisher: { '@id': origin + '/#organization' },
    },
  ],
};

export function render(path: string) {
  const { title, description, url, openGraph } = pageMetadata(path);
  const head = renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:site_name" content="Vaayu Consultants" />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      {Object.entries(openGraph).map(([property, content]) => (
        <meta key={property} property={property} content={content} />
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
      }} />
    </>
  );
  const body = renderToString(<StaticRouter location={path}><App /></StaticRouter>);
  return { url, head, body };
}

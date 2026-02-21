import { Helmet } from 'react-helmet-async';

const defaults = {
  title: 'Portfolio — Graphic Design',
  description:
    'Creative Graphic Design Portfolio — Branding, Print, Digital Art & Visual Identity',
  image: '/og-image.png',
  siteUrl: 'https://portfolio.design',
};

/**
 * Per-page SEO component using React Helmet Async.
 * @param {object} props - { title, description, image, url }
 */
function SEO({ title, description, image, url }) {
  const pageTitle = title ? `${title} — Portfolio` : defaults.title;
  const pageDesc = description || defaults.description;
  const pageImage = image || defaults.image;
  const pageUrl = url || defaults.siteUrl;

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDesc} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDesc} />
      <meta property="og:image" content={pageImage} />
      <meta property="og:url" content={pageUrl} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDesc} />
      <meta name="twitter:image" content={pageImage} />
    </Helmet>
  );
}

export default SEO;

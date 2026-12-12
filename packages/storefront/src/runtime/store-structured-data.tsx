import { designPath, type DesignId } from '@conce/storefront/shared/designs/registry';
import { requestLanguage } from '@conce/storefront/shared/i18n/request-language';
import { documentLanguages, loadDictionary } from '@conce/storefront/shared/i18n/resources';
import { languageRoot } from '@conce/storefront/shared/i18n/static-language';
import { siteOrigin } from '@conce/storefront/shared/seo/site';

export async function StoreStructuredData({
  design,
  includeQuestions = true,
}: {
  design?: DesignId;
  includeQuestions?: boolean;
}) {
  const language = await requestLanguage();
  const { common, artwork } = await loadDictionary(language);
  const origin = siteOrigin();
  const storeId = (origin ?? languageRoot('es')) + '/#store';
  const path = design ? designPath(design) + '/' : '/';
  const pageUrl = origin
    ? new URL(path + (language === 'es' ? '' : '?lang=' + language), origin).href
    : languageRoot(language) + path;
  const questions = [
    [artwork.minimumQuestion, artwork.minimumAnswer],
    [artwork.sizesQuestion, artwork.sizesAnswer],
    [artwork.deliveryQuestion, artwork.deliveryAnswer],
  ];
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ClothingStore',
        '@id': storeId,
        name: 'Conce Outlet',
        url: origin,
        image: origin && origin + '/design/campaign-1200.webp',
        description: common.pageDescription,
        telephone: '+56999295569',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Lincoyán 877',
          addressLocality: 'Concepción',
          addressRegion: 'Biobío',
          addressCountry: 'CL',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '10:00',
            closes: '18:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Saturday',
            opens: '10:00',
            closes: '15:00',
          },
        ],
        sameAs: [
          'https://instagram.com/conce.outlet',
          'https://tiktok.com/@conceoutlet',
          'https://facebook.com/conceoutlet',
        ],
      },
      ...(includeQuestions
        ? [
            {
              '@type': 'FAQPage',
              '@id': pageUrl + '#questions',
              inLanguage: documentLanguages[language],
              about: { '@id': storeId },
              mainEntity: questions.map(([name, text]) => ({
                '@type': 'Question',
                name,
                acceptedAnswer: { '@type': 'Answer', text },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
    />
  );
}

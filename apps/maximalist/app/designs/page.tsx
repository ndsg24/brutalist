import { languageRoot, pagesBase } from '@conce/storefront/shared/i18n/static-language';
import Image from 'next/image';
import Link from 'next/link';
import { designIds, designPath } from '@conce/storefront/shared/designs/registry';
import { designMetadata } from '@conce/storefront/shared/designs/metadata';
import { loadDictionary } from '@conce/storefront/shared/i18n/resources';
import { requestLanguage } from '@conce/storefront/shared/i18n/request-language';
import { coverPhotos, Photo } from '@conce/storefront/shared/ui/atoms/design-photo';
import '@conce/storefront/views/proposals/gallery.css';

export const generateMetadata = () => designMetadata();

export default async function Gallery() {
  const language = await requestLanguage();
  const { directions, campaign } = await loadDictionary(language);
  const root = pagesBase ? languageRoot(language) : process.env.NEXT_PUBLIC_DESIGN_ORIGIN || '';

  return (
    <main className="design-gallery">
      <header>
        <Link href="/">CONCE.OUTLET</Link>
        <h1>{directions.gallery}</h1>
      </header>
      <div className="gallery-grid">
        <Link href="/">
          <Image unoptimized src="/design/campaign-800.webp" width="800" height="533" alt="" />
          <h2>
            {directions.maximalist} <span>↗</span>
          </h2>
          <p>
            {campaign.first} {campaign.last}
          </p>
        </Link>
        {designIds.map((id) => (
          <a key={id} href={root + designPath(id) + '/'}>
            <Photo name={coverPhotos[id]} sizes="(max-width: 700px) 90vw, 28vw" />
            <h2>
              {directions[id].name} <span>↗</span>
            </h2>
            <p>
              {directions[id].first} {directions[id].last}
            </p>
          </a>
        ))}
      </div>
    </main>
  );
}

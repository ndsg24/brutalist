import Image from 'next/image';
import Link from 'next/link';
import { designIds, designPath } from '@/shared/designs/registry';
import { designMetadata } from '@/shared/designs/metadata';
import { loadDictionary } from '@/shared/i18n/resources';
import { requestLanguage } from '@/shared/i18n/request-language';
import { coverPhotos, Photo } from '@/shared/ui/atoms/design-photo';
import '@/views/proposals/gallery.css';

export const generateMetadata = () => designMetadata();

export default async function Gallery() {
  const { directions, campaign } = await loadDictionary(await requestLanguage());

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
          <Link key={id} href={designPath(id)}>
            <Photo name={coverPhotos[id]} sizes="(max-width: 700px) 90vw, 28vw" />
            <h2>
              {directions[id].name} <span>↗</span>
            </h2>
            <p>
              {directions[id].first} {directions[id].last}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}

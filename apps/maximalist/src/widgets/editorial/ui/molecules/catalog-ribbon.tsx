import Link from 'next/link';
import { useTranslation } from 'react-i18next';

import publicLinks from '@conce/storefront/shared/locales/public-links.json';
import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const layouts = {
  desktop: {
    link: 'e60810c121',
    action: 'e09d7f717f',
    label: 'ecd9890cce',
    tape: 'e084c47f6c',
    categories: 'DENIM     /     STREETWEAR     /     SPORT     /     OUTLET     /     CONCE',
    accessibleName: 'catalogRibbonDesktop',
  },
  mobile: {
    link: 'e52eb8c6c5',
    action: 'eba28bfb54',
    label: 'e3e9aab101',
    tape: 'e1dfac6939',
    categories: 'JEANS   /   DENIM   /   SPORT',
    accessibleName: 'catalogRibbonMobile',
  },
} as const;

interface RibbonNodes {
  frame: string;
  link: string;
  action: string;
  label: string;
  tape: string;
}

function CatalogRibbon({ layout, nodes }: { layout: keyof typeof layouts; nodes: RibbonNodes }) {
  const { t } = useTranslation('common');
  const styles = layouts[layout];

  return (
    <div className="e37164d85a" data-figma={nodes.frame} data-name="Campaign ribbon">
      <Link
        className={styles.link}
        data-figma={nodes.link}
        data-name="V2 / Catalog ribbon"
        aria-label={t(styles.accessibleName)}
        href={publicLinks.routes.catalog}
      >
        <div
          className={styles.action}
          data-figma={nodes.action}
          data-name="Store / V2 / Collection / OPEN CATALOG"
        >
          <p className={styles.label} data-figma={nodes.label}>
            <Copy message="viewCatalog" />
          </p>
        </div>
        <p className={styles.tape} data-figma={nodes.tape}>
          {styles.categories}
        </p>
      </Link>
    </div>
  );
}

export function DesktopCatalogRibbon() {
  return (
    <CatalogRibbon
      layout="desktop"
      nodes={{
        frame: '13:238',
        link: '2015:36235',
        action: '2015:36236',
        label: '2015:36237',
        tape: '2015:36238',
      }}
    />
  );
}

export function DesktopDarkCatalogRibbon() {
  return (
    <CatalogRibbon
      layout="desktop"
      nodes={{
        frame: '39:5494',
        link: '2015:36245',
        action: '2015:36246',
        label: '2015:36247',
        tape: '2015:36248',
      }}
    />
  );
}

export function MobileCatalogRibbon() {
  return (
    <CatalogRibbon
      layout="mobile"
      nodes={{
        frame: '13:320',
        link: '2015:36240',
        action: '2015:36241',
        label: '2015:36242',
        tape: '2015:36243',
      }}
    />
  );
}

export function MobileDarkCatalogRibbon() {
  return (
    <CatalogRibbon
      layout="mobile"
      nodes={{
        frame: '39:5613',
        link: '2015:36250',
        action: '2015:36251',
        label: '2015:36252',
        tape: '2015:36253',
      }}
    />
  );
}

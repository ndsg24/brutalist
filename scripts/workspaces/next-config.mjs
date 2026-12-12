import { designs, portFor, zoneFor, root } from './apps.mjs';
import legacy from '../../packages/storefront/legacy-assets.json' with { type: 'json' };
import links from '../../packages/storefront/src/shared/locales/public-links.json' with { type: 'json' };

export function storefrontConfig(app) {
  const devPort = Number(process.env.STOREFRONT_DEV_PORT || 0);
  const zone = devPort ? zoneFor(app) : '';

  return {
    basePath: zone,
    turbopack: { root },
    transpilePackages: ['@conce/storefront', '@conce/commerce'],
    devIndicators: false,
    htmlLimitedBots: /.*/,
    env: {
      NEXT_PUBLIC_DESIGN_ORIGIN: devPort
        ? ''
        : process.env.DESIGNS_ORIGIN || 'https://ndsg24.github.io/conceoutlet',
      NEXT_PUBLIC_STOREFRONT_ZONE: zone,
      NEXT_PUBLIC_GALLERY_ORIGIN:
        process.env.GALLERY_ORIGIN ||
        (devPort || app === 'maximalist' ? '' : 'https://ndsg24.github.io/conceoutlet'),
    },
    async redirects() {
      return app === 'maximalist'
        ? Object.entries(links.routes).map(([key, destination]) => ({
            source: '/' + key,
            destination,
            permanent: true,
          }))
        : [];
    },
    async rewrites() {
      const proxies =
        app === 'maximalist' && devPort
          ? designs.map((name) => ({
              source: zoneFor(name) + '/:path*',
              destination: 'http://127.0.0.1:' + portFor(name, devPort) + zoneFor(name) + '/:path*',
            }))
          : [];
      const aliases =
        app === 'maximalist'
          ? Object.entries(links.routes).map(([key, source]) => ({
              source,
              destination: '/' + key,
            }))
          : [];
      const assets = Object.entries(legacy).map(([original, file]) => ({
        source: '/design/' + original,
        destination: '/design/' + file,
      }));

      return { beforeFiles: proxies, afterFiles: [...aliases, ...assets], fallback: [] };
    },
  };
}

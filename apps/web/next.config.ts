import type { NextConfig } from 'next';
import legacyAssets from './legacy-assets.json';
import links from './src/shared/locales/public-links.json';

const nextConfig: NextConfig = {
  transpilePackages: ['@conce/commerce'],
  devIndicators: false,
  // Keep descriptive metadata in the initial head for link previews and text-only clients.
  htmlLimitedBots: /.*/,
  async redirects() {
    return Object.entries(links.routes).map(([page, destination]) => ({
      source: '/' + page,
      destination,
      permanent: true,
    }));
  },
  async rewrites() {
    return [
      ...Object.entries(links.routes).map(([page, source]) => ({
        source,
        destination: '/' + page,
      })),
      ...Object.entries(legacyAssets).map(([original, asset]) => ({
        source: '/design/' + original,
        destination: '/design/' + asset,
      })),
    ];
  },
};

export default nextConfig;

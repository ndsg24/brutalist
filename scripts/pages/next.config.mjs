/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  trailingSlash: true,
  basePath: process.env.PAGES_ROUTE_BASE,
  images: { unoptimized: true },
  transpilePackages: ['@conce/commerce', '@conce/storefront'],
  devIndicators: false,
  experimental: { cpus: 2 },
};

export default config;

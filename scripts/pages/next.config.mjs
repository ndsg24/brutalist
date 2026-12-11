/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  trailingSlash: true,
  basePath: process.env.PAGES_ROUTE_BASE,
  images: { unoptimized: true },
  transpilePackages: ['@conce/commerce'],
  devIndicators: false,
};

export default config;

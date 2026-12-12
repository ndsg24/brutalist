import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../../', import.meta.url));

export const designs = [
  'brutalist',
  'ecommerce',
  'minimalist',
  'modern',
  'lookbook',
  'wholesale',
  'in-store',
];

export const apps = ['maximalist', ...designs];

export const zoneFor = (app) => (app === 'maximalist' ? '' : '/designs/' + app);

export const portFor = (app, basePort) => basePort + apps.indexOf(app);

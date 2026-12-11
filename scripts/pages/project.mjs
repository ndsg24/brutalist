import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const projectPath = '/conceoutlet';

export const webRoot = fileURLToPath(new URL('../../apps/web/', import.meta.url));

export const buildRoot = path.join(webRoot, '.pages-build');

export const siteRoot = path.join(buildRoot, 'host', projectPath.slice(1));

import { spawnSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import names from '../../apps/web/src/shared/locales/language-names.json' with { type: 'json' };
import links from '../../apps/web/src/shared/locales/public-links.json' with { type: 'json' };

import { projectPath as base, webRoot as web, buildRoot, siteRoot } from './project.mjs';

const next = fileURLToPath(import.meta.resolve('next/dist/bin/next'));
await mkdir(buildRoot, { recursive: true });
const temporary = await mkdtemp(path.join(buildRoot, 'export-'));
const project = path.join(temporary, 'project');
const output = path.join(temporary, 'site');

async function writeProject(file, content) {
  const target = path.join(project, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content);
}

// Copy source before compiling so both the server HTML and hydrated bundles use
// the same project-relative URLs, including CSS backgrounds and picture srcsets.
async function prepareSources() {
  await mkdir(path.join(project, 'app'), { recursive: true });
  await cp(path.join(web, 'src'), path.join(project, 'src'), { recursive: true });

  for (const file of [
    'layout.tsx',
    'globals.css',
    'page.tsx',
    'store-structured-data.tsx',
    'route-feedback.tsx',
    'shop.css',
  ]) {
    await cp(path.join(web, 'app', file), path.join(project, 'app', file));
  }

  for (const file of ['tsconfig.json', 'package.json', 'instrumentation-client.ts']) {
    await cp(path.join(web, file), path.join(project, file));
  }

  await cp(path.join(web, 'app/designs'), path.join(project, 'app/designs'), { recursive: true });

  const publicLinks = { ...links };
  const catalogPath = 'app' + links.routes.catalog;

  for (const category of ['', 'clothing', 'footwear']) {
    const route = category ? catalogPath + '/' + category : catalogPath;

    if (category) {
      publicLinks[category + 'Catalog'] = links.routes.catalog + '/' + category + '/';
    }

    await writeProject(
      route + '/page.tsx',
      [
        category ? "import '../../shop.css';" : "import '../shop.css';",
        "import { CatalogPage } from '@/views/shop/catalog-page';",
        "import { publicMetadata } from '@/shared/seo/page-metadata';",
        "export const generateMetadata = () => publicMetadata('catalog');",
        'export default function Page() { return <CatalogPage category=' +
          JSON.stringify(category) +
          ' />; }',
      ].join('\n'),
    );
  }

  await writeProject('src/shared/locales/public-links.json', JSON.stringify(publicLinks));

  for (const page of ['cart', 'delivery', 'payment']) {
    await writeProject(
      'app' + links.routes[page] + '/page.tsx',
      await readFile(path.join(web, 'app', page, 'page.tsx'), 'utf8'),
    );
  }

  for (const folder of ['src', 'app']) {
    const root = path.join(project, folder);

    for (const file of await readdir(root, { recursive: true })) {
      if (!/\.(?:tsx?|css|json)$/.test(file)) {
        continue;
      }

      const target = path.join(root, file);
      const source = await readFile(target, 'utf8');
      const scoped = source.replaceAll(/(?<=['"`(\s])\/design\//g, base + '/design/');

      if (scoped !== source) {
        await writeFile(target, scoped);
      }
    }
  }

  await cp(new URL('./next.config.mjs', import.meta.url), path.join(project, 'next.config.mjs'));
}

try {
  await prepareSources();

  for (const language of Object.keys(names)) {
    // A locale-specific Next basePath keeps native links, prefetches, lazy chunks
    // and client-side navigation in the same language, even on a direct reload.
    const localePath = language === 'es' ? '' : '/' + language;
    const build = spawnSync(process.execPath, [next, 'build', '--webpack'], {
      cwd: project,
      stdio: 'inherit',
      env: {
        ...process.env,
        SITE_URL: '',
        NEXT_PUBLIC_PAGES_BASE: base,
        PAGES_LANGUAGE: language,
        PAGES_ROUTE_BASE: base + localePath,
        NEXT_TELEMETRY_DISABLED: '1',
      },
    });

    if (build.status !== 0) {
      throw new Error('Pages build failed for ' + language, { cause: build.error });
    }

    await cp(path.join(project, 'out'), path.join(output, localePath.slice(1)), {
      recursive: true,
    });
    await mkdir(path.join(output, 'dictionaries'), { recursive: true });
    await cp(
      path.join(web, 'src/shared/locales', language + '.json'),
      path.join(output, 'dictionaries', language + '.json'),
    );
  }

  await cp(path.join(web, 'public'), output, { recursive: true });
  await writeFile(path.join(output, '.nojekyll'), '');
  await mkdir(path.dirname(siteRoot), { recursive: true });
  await rm(siteRoot, { recursive: true, force: true });
  await rename(output, siteRoot);
  console.log('Pages artifact: ' + siteRoot);
} finally {
  await rm(temporary, { recursive: true, force: true });
}

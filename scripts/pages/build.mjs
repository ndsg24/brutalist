import { cp, mkdir, mkdtemp, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import names from '../../packages/storefront/src/shared/locales/language-names.json' with { type: 'json' };
import { apps, root } from '../workspaces/apps.mjs';
import { buildRoot, siteRoot } from './project.mjs';
import { exportApp } from './export-app.mjs';

const [command, app] = process.argv.slice(2);
const exportsRoot = path.join(buildRoot, 'exports');
await mkdir(buildRoot, { recursive: true });
const temporary = await mkdtemp(path.join(buildRoot, 'release-'));

async function publishDirectory(source, target) {
  await mkdir(path.dirname(target), { recursive: true });
  await rm(target, { recursive: true, force: true });
  await rename(source, target);
}

async function assemble(directory) {
  const site = path.join(temporary, 'site');

  for (const name of apps) {
    await cp(path.join(directory, name), site, { recursive: true });
  }

  const shared = path.join(root, 'packages/storefront');
  await cp(path.join(shared, 'public'), site, { recursive: true });
  await mkdir(path.join(site, 'dictionaries'), { recursive: true });

  for (const language of Object.keys(names)) {
    await cp(
      path.join(shared, 'src/shared/locales', language + '.json'),
      path.join(site, 'dictionaries', language + '.json'),
    );
  }

  await writeFile(path.join(site, '.nojekyll'), '');
  await publishDirectory(site, siteRoot);
  console.log('Pages artifact: ' + siteRoot);
}

try {
  if (command === '--app' && apps.includes(app)) {
    const output = path.join(temporary, app);
    await exportApp(app, output);
    await publishDirectory(output, path.join(exportsRoot, app));
  } else if (command === '--assemble' && !app) {
    await assemble(exportsRoot);
  } else if (command === undefined) {
    const results = await Promise.allSettled(
      [0, 1].map(async (worker) => {
        for (const name of apps.filter((_, i) => i % 2 === worker)) {
          await exportApp(name, path.join(temporary, name));
        }
      }),
    );

    for (const result of results) {
      if (result.status === 'rejected') {
        throw result.reason;
      }
    }

    await assemble(temporary);
  } else {
    throw new Error(
      'Use --app <workspace>, --assemble, or no arguments to export all applications.',
    );
  }
} finally {
  await rm(temporary, { recursive: true, force: true });
}

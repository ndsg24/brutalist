import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const src = path.join(root, 'packages/storefront/src');
const levels = ['shared', 'entities', 'features', 'widgets', 'views'];

function listTypeScriptFiles(directory) {
  return readdirSync(directory).flatMap((name) => {
    const entry = path.join(directory, name);

    if (statSync(entry).isDirectory()) {
      return listTypeScriptFiles(entry);
    }

    return /\.tsx?$/.test(entry) ? [entry] : [];
  });
}

const errors = [];

const sourceFiles = [
  ...listTypeScriptFiles(src),
  ...listTypeScriptFiles(path.join(root, 'apps/maximalist/src')),
  ...listTypeScriptFiles(path.join(root, 'packages/commerce/src')),
];

for (const file of sourceFiles) {
  const isCommerceCore = file.includes('/packages/commerce/');
  const base = file.includes('/apps/maximalist/src/')
    ? path.join(root, 'apps/maximalist/src')
    : src;
  const [layer, slice] = path.relative(base, file).split(path.sep);

  const imports = readFileSync(file, 'utf8').matchAll(/\bfrom\s+['"]([^'"]+)['"]/g);

  for (const [, dependency] of imports) {
    if (isCommerceCore) {
      if (!dependency.startsWith('.')) {
        errors.push(file + ' -> ' + dependency);
      }

      continue;
    }

    const relative = dependency.startsWith('@conce/storefront/')
      ? dependency.slice('@conce/storefront/'.length)
      : dependency.startsWith('.')
        ? path.relative(base, path.resolve(path.dirname(file), dependency))
        : null;

    if (relative === null) {
      continue;
    }

    if (layer === 'runtime') {
      continue;
    }

    const [target, targetSlice] = relative.split(path.sep);

    if (
      !levels.includes(target) ||
      levels.indexOf(target) > levels.indexOf(layer) ||
      (target === layer && slice !== targetSlice && layer !== 'shared')
    ) {
      errors.push(path.relative(root, file) + ' -> ' + dependency);
    }
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Architecture checks passed: FSD dependencies and isolated domain core.');
}

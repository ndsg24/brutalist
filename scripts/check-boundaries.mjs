import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
const root = process.cwd(),
  src = path.join(root, 'apps/web/src');
const levels = ['shared', 'entities', 'features', 'widgets', 'views'];
const files = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const f = path.join(dir, n);
    return statSync(f).isDirectory() ? files(f) : /\.tsx?$/.test(f) ? [f] : [];
  });
const errors = [];
for (const file of [...files(src), ...files(path.join(root, 'packages/commerce/src'))]) {
  const core = file.includes('/packages/commerce/');
  const [layer, slice] = path.relative(src, file).split(path.sep);
  for (const match of readFileSync(file, 'utf8').matchAll(/\bfrom\s+['"]([^'"]+)['"]/g)) {
    const dep = match[1];
    if (core && !dep.startsWith('.')) errors.push(file + ' -> ' + dep);
    if (core) continue;
    const relative = dep.startsWith('@/')
      ? dep.slice(2)
      : dep.startsWith('.')
        ? path.relative(src, path.resolve(path.dirname(file), dep))
        : null;
    if (relative === null) continue;
    const [target, targetSlice] = relative.split(path.sep);
    if (
      !levels.includes(target) ||
      levels.indexOf(target) > levels.indexOf(layer) ||
      (target === layer && slice !== targetSlice && layer !== 'shared')
    )
      errors.push(path.relative(root, file) + ' -> ' + dep);
  }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else console.log('Arquitectura verificada: dependencias FSD y núcleo independiente.');

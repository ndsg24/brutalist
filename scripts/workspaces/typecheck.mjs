import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { apps, root } from './apps.mjs';

const next = fileURLToPath(import.meta.resolve('next/dist/bin/next'));
const tsc = fileURLToPath(import.meta.resolve('typescript/bin/tsc'));

function run(tool, args) {
  const result = spawnSync(process.execPath, [tool, ...args], { stdio: 'inherit', cwd: root });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

for (const app of apps) {
  const dir = path.join('apps', app);
  run(next, ['typegen', dir, '--webpack']);
  run(tsc, ['--noEmit', '-p', path.join(dir, 'tsconfig.json')]);
}

run(tsc, ['--noEmit', '-p', 'tsconfig.tools.json']);

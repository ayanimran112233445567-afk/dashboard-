import { spawn } from 'node:child_process';
import path from 'node:path';

const args = process.argv.slice(2);
const nextBin = path.resolve(process.cwd(), 'node_modules', 'next', 'dist', 'bin', 'next');

// Only enable --experimental-require-module on Node 20.17 / 20.18 where require(esm) is flagged.
// Node 20.19+ and Node 22+ support require(esm) natively.
const [major, minor] = process.versions.node.split('.').map(Number);
const needsRequireModuleFlag = major === 20 && minor >= 17 && minor < 19;

const existingNodeOptions = process.env.NODE_OPTIONS || '';
const flag = '--experimental-require-module';
const nodeOptions =
  needsRequireModuleFlag && !existingNodeOptions.includes(flag)
    ? `${existingNodeOptions} ${flag}`.trim()
    : existingNodeOptions;

const child = spawn(process.execPath, [nextBin, ...args], {
  stdio: 'inherit',
  env: {
    ...process.env,
    ...(nodeOptions ? { NODE_OPTIONS: nodeOptions } : {}),
  },
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});

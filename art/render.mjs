// Renders art/scenes.html to public/img with headless Chrome. Needs Chrome and cwebp (brew install webp).
import { execFile } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);
const root = path.resolve(import.meta.dirname, '..');
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const all = ['selorax-storefront', 'remoteintegrity-erp', 'fruum', 'ri-channel', 'selorax-admin', 'xchat', 'xcall', 'japan-tour', 'nexora', 'nextgen-gadget', 'bismillah-metal', 'page-builder', 'xmeet', 'babel-forge', 'apps', 'stack', 'og'];
const names = process.argv.length > 2 ? process.argv.slice(2) : all;
const tmp = mkdtempSync(path.join(tmpdir(), 'art-'));

async function render(name) {
  const png = path.join(tmp, `${name}.png`);
  await run(chrome, [
    '--headless=new', `--user-data-dir=${path.join(tmp, name)}`, '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files',
    `--window-size=1600,${name === 'og' ? 840 : 1200}`, '--virtual-time-budget=6000', `--screenshot=${png}`,
    `file://${root}/art/scenes.html?s=${name}`,
  ], { timeout: 45000 });
  const args = name === 'og' ? ['-q', '84', '-resize', '1200', '630'] : ['-q', '82'];
  await run('cwebp', ['-quiet', ...args, png, '-o', path.join(root, 'public/img', `${name}.webp`)]);
  console.log('rendered', name);
}

// Three at a time keeps the machine responsive.
const queue = [...names];
await Promise.all([0, 1, 2].map(async () => { while (queue.length) await render(queue.shift()); }));
rmSync(tmp, { recursive: true, force: true });

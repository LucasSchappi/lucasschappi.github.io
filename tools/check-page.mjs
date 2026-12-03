#!/usr/bin/env node
/*
 * check-page.mjs - open a page in a real browser and report what happened.
 *
 *   node tools/check-page.mjs <url> [--width 430] [--height 900]
 *                             [--wait 6000] [--shot out.png]
 *
 * Prints the title, any console errors, any request that failed, and the first
 * of the page's own text. Software WebGL is switched on, so pages that draw
 * with a canvas still run where there is no graphics card.
 *
 * Needs Chrome. No npm packages: it drives Chrome over its own debugging
 * protocol using the WebSocket built into Node 22 and later.
 */
import { spawn } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import { mkdtemp, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const argv = process.argv.slice(2);
const url = argv[0];
if (!url) { console.error('usage: node tools/check-page.mjs <url> [--width N] [--height N] [--wait ms] [--shot file.png]'); process.exit(1); }
const opt = (name, fallback) => { const i = argv.indexOf('--' + name); return i === -1 ? fallback : argv[i + 1]; };
const width = Number(opt('width', 430)), height = Number(opt('height', 900));
const wait = Number(opt('wait', 6000)), shot = opt('shot', null);

const CHROME = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'].find(existsSync)
  || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const profile = await mkdtemp(join(tmpdir(), 'checkpage-'));
const port = 9400 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu',
  '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
// Chrome is still writing to its profile as it dies, so tidying up can fail
// on a file that reappears. Not worth reporting: the directory is temporary.
const done = async code => {
  try { chrome.kill(); } catch {}
  await new Promise(r => setTimeout(r, 300));
  try { await rm(profile, { recursive: true, force: true, maxRetries: 3 }); } catch {}
  process.exit(code);
};

let wsUrl;
for (let i = 0; i < 240 && !wsUrl; i++) {   // up to a minute: cold starts are slow
  try {
    const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    wsUrl = list.find(t => t.type === 'page')?.webSocketDebuggerUrl;
  } catch {}
  await sleep(250);
}
if (!wsUrl) { console.error('check-page: Chrome never came up.'); await done(1); }

const ws = new WebSocket(wsUrl);
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map(); const errors = [], failed = [];
ws.addEventListener('message', e => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map(a => a.value ?? a.description).join(' '));
  if (m.method === 'Network.loadingFailed') failed.push(m.params.errorText);
  if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) failed.push(m.params.response.status + ' ' + m.params.response.url);
});
const send = (method, params = {}) => new Promise(res => { const n = ++id; pending.set(n, res); ws.send(JSON.stringify({ id: n, method, params })); });
const ev = async expr => (await send('Runtime.evaluate', { expression: expr, returnByValue: true })).result?.result?.value;

await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: width < 500 });
await send('Page.navigate', { url });
await sleep(wait);

const text = (await ev('document.body.innerText') || '').trim().replace(/\s*\n+\s*/g, ' | ').slice(0, 220);
console.log('url      :', url);
console.log('title    :', await ev('document.title'));
console.log('text     :', text || '(nothing on the page)');
console.log('canvas   :', await ev(`(() => { const c = document.querySelector('canvas'); return c ? c.width + 'x' + c.height : 'none'; })()`));
console.log('errors   :', errors.length ? errors.slice(0, 5) : 'none');
console.log('failed   :', failed.length ? [...new Set(failed)].slice(0, 5) : 'none');
if (shot) { const s = await send('Page.captureScreenshot', { format: 'png' }); await writeFile(shot, Buffer.from(s.result.data, 'base64')); console.log('screenshot:', shot); }
ws.close();
await done(errors.length || failed.length ? 2 : 0);

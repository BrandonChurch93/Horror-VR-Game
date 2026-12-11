// Shared by every helper that needs the game in a browser: starts the site, opens the workspace's Chromium, loads a mode.
import { chromium } from 'playwright-core';
import { createServer, preview } from 'vite';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const found = [process.env.CHROME, path.join(os.homedir(), '.cache/ms-playwright/chromium-1255/chrome-linux64/chrome')].find((p) => p && fs.existsSync(p));
// GAME_GPU=1 uses the machine's real graphics card (Brandon's gaming PC). Without it, the software renderer measured in this workspace.
export const GL_FLAGS = process.env.GAME_GPU
  ? ['--ignore-gpu-blocklist', '--enable-gpu-rasterization']
  : ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

export function args(defaults = {}) {
  const out = { ...defaults }, a = process.argv.slice(2);
  for (let i = 0; i < a.length; i++) if (a[i].startsWith('--')) { const k = a[i].slice(2); out[k] = a[i + 1] && !a[i + 1].startsWith('--') ? a[++i] : true; }
  return out;
}

export async function serve({ dist = false } = {}) {
  const server = dist
    ? await preview({ root: ROOT, logLevel: 'error', preview: { host: '127.0.0.1', port: 4179 } })
    : await createServer({ root: ROOT, logLevel: 'error', server: { host: '127.0.0.1', port: 5179 } });
  if (!dist) await server.listen();
  const url = server.resolvedUrls.local[0];
  // closing the dev server can wait a long time on its file watchers: give it 1.5 s, the caller exits straight after
  const stop = () => Promise.resolve(dist ? server.httpServer.close() : server.close()).catch(() => {});
  return { url, close: () => Promise.race([stop(), new Promise((r) => setTimeout(r, 1500))]) };
}

export async function launch() {
  return chromium.launch({ executablePath: found, channel: found ? undefined : 'chrome', headless: true, args: [...GL_FLAGS, '--hide-scrollbars', '--mute-audio', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
}

// opens the game in a mode and waits until it says it is ready
export async function openGame(browser, base, q = {}, size = { width: 1280, height: 720 }) {
  const page = await browser.newPage({ viewport: size, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  const qs = new URLSearchParams(q).toString();
  await page.goto(base + (qs ? '?' + qs : ''), { waitUntil: 'load' });
  await page.waitForFunction(() => window.__game, null, { timeout: 60000 });
  const info = await Promise.race([
    page.evaluate(() => window.__game.ready),
    new Promise((_, rej) => setTimeout(() => rej(new Error('the game did not become ready in 90 s: ' + errors.join(' | '))), 90000)),
  ]);
  return { page, info, errors };
}

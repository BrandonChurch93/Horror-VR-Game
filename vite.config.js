import { defineConfig } from 'vite';
import { execSync } from 'node:child_process';

let commit = 'unknown';
try { commit = execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch {}

// The whole site is static: relative paths, no server, no outside calls.
export default defineConfig({
  base: './',
  define: { __COMMIT__: JSON.stringify(commit) },
  build: { target: 'es2022', outDir: 'dist', assetsInlineLimit: 0, chunkSizeWarningLimit: 4000 },
  // Captures, prior builds and scratch projects are not game inputs.
  server: { host: '127.0.0.1', watch: { ignored: ['**/out/work/**'] } },
});

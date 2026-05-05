#!/usr/bin/env node
// render.js — Renders the Suhail company profile to an MP4 file.
//
// Pipeline:
//   1. Serve the workspace over HTTP (Babel needs cross-origin font loading).
//   2. Launch Puppeteer at 2160×3840.
//   3. For each frame: __seek(t) → wait for paint → screenshot (JPEG).
//   4. Pipe JPEGs to ffmpeg → H.264 MP4 with faststart.

const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const puppeteer = require('puppeteer');
const FFMPEG = require('@ffmpeg-installer/ffmpeg').path;

const ROOT = __dirname;
const WIDTH = 2160;
const HEIGHT = 3840;
const FPS = 30;
const DURATION = 52;
const TOTAL_FRAMES = Math.round(DURATION * FPS);
const OUT = path.join(ROOT, 'suhail-company-profile-4k.mp4');

const PORT = 8765;

// ── tiny static file server ──────────────────────────────────────────
const MIME = {
  '.html':  'text/html; charset=utf-8',
  '.jsx':   'application/javascript; charset=utf-8',
  '.js':    'application/javascript; charset=utf-8',
  '.css':   'text/css; charset=utf-8',
  '.svg':   'image/svg+xml',
  '.png':   'image/png',
  '.json':  'application/json',
  '.woff':  'font/woff',
  '.woff2': 'font/woff2',
  '.ttf':   'font/ttf',
  '.otf':   'font/otf',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent(req.url.split('?')[0]);
      const safe = path.normalize(urlPath).replace(/^([./\\]+)/, '/');
      const filePath = path.join(ROOT, safe);
      if (!filePath.startsWith(ROOT)) { res.writeHead(403).end(); return; }
      fs.readFile(filePath, (err, data) => {
        if (err) { res.writeHead(404).end(String(err)); return; }
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        res.end(data);
      });
    });
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });
}

// ── ffmpeg encoder process ───────────────────────────────────────────
function startFfmpeg() {
  // CRF-based H.264 with maxrate cap. The cap targets ~80MB total at 60fps × 52s
  // (ceiling of 12 Mbps gives 78MB worst-case; CRF 22 will land far below for
  // mostly-static editorial type content).
  const args = [
    '-y',
    '-loglevel', 'warning',
    '-f', 'image2pipe',
    '-framerate', String(FPS),
    '-i', 'pipe:0',
    '-c:v', 'libx264',
    '-preset', 'slow',
    '-crf', '22',
    '-maxrate', '12M',
    '-bufsize', '24M',
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    '-color_primaries', 'bt709',
    '-color_trc', 'bt709',
    '-colorspace', 'bt709',
    OUT,
  ];
  const ff = spawn(FFMPEG, args, { stdio: ['pipe', 'inherit', 'inherit'] });
  ff.on('error', (e) => { console.error('ffmpeg error:', e); process.exit(1); });
  return ff;
}

// ── main ─────────────────────────────────────────────────────────────
(async () => {
  console.log(`[render] target: ${WIDTH}×${HEIGHT}, ${FPS}fps, ${DURATION}s = ${TOTAL_FRAMES} frames`);
  console.log(`[render] output: ${OUT}`);

  const server = await startServer();
  console.log(`[render] http server: http://127.0.0.1:${PORT}/`);

  const browser = await puppeteer.launch({
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--font-render-hinting=none',
      '--enable-font-antialiasing',
      // Bigger heap helps with the 4K viewport
      '--js-flags=--max-old-space-size=4096',
      `--window-size=${WIDTH},${HEIGHT}`,
    ],
    defaultViewport: { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1 },
    protocolTimeout: 600000,
  });

  const page = await browser.newPage();
  await page.setViewport({ width: WIDTH, height: HEIGHT, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.error('[page error]', e.message));
  page.on('console', (msg) => {
    const t = msg.type();
    if (t === 'error' || t === 'warning') console.log(`[page ${t}]`, msg.text());
  });

  await page.goto(`http://127.0.0.1:${PORT}/render.html`, { waitUntil: 'networkidle0', timeout: 120000 });

  // Wait for fonts + first paint signal
  await page.waitForFunction('window.__ready === true && typeof window.__seek === "function"', { timeout: 60000 });
  console.log('[render] page ready');

  const ff = startFfmpeg();

  // Use CDP screencast for high-throughput frame capture instead of repeated
  // page.screenshot() which has substantial per-call overhead at 4K.
  const client = await page.target().createCDPSession();

  let captured = 0;
  const start = Date.now();
  for (let i = 0; i < TOTAL_FRAMES; i++) {
    const t = i / FPS;
    await page.evaluate((t) => { window.__seek(t); }, t);
    // Force a layout/paint cycle before grabbing the frame
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));

    const { data } = await client.send('Page.captureScreenshot', {
      format: 'jpeg',
      quality: 95,
      captureBeyondViewport: false,
      clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT, scale: 1 },
    });
    const buf = Buffer.from(data, 'base64');
    if (!ff.stdin.write(buf)) {
      await new Promise(r => ff.stdin.once('drain', r));
    }
    captured++;
    if (captured % 60 === 0 || captured === TOTAL_FRAMES) {
      const elapsed = (Date.now() - start) / 1000;
      const fps = captured / elapsed;
      const eta = (TOTAL_FRAMES - captured) / Math.max(0.1, fps);
      console.log(`[render] ${captured}/${TOTAL_FRAMES} (${(captured/TOTAL_FRAMES*100).toFixed(1)}%) · ${fps.toFixed(2)} fps · eta ${eta.toFixed(0)}s`);
    }
  }

  ff.stdin.end();
  await new Promise((resolve, reject) => {
    ff.on('close', (code) => code === 0 ? resolve() : reject(new Error(`ffmpeg exit ${code}`)));
  });

  await browser.close();
  server.close();

  const stat = fs.statSync(OUT);
  const mb = (stat.size / 1024 / 1024).toFixed(2);
  console.log(`[render] done · ${OUT} · ${mb} MB`);
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });

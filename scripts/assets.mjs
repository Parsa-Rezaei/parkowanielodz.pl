// Generuje ikony (favicon.svg/.ico, apple-touch-icon, icon-192/512), site.webmanifest i og-image.png (1200x630, polski tekst).
// Uruchom raz po zmianie wyglądu: npm run assets   (wymaga Playwright z Chromium)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const PUB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public');
const BLUE = '#1f48c4';
const SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${BLUE}"/><text x="32" y="46" font-size="42" font-family="Arial,Helvetica,sans-serif" font-weight="700" text-anchor="middle" fill="#fff">P</text></svg>`;
fs.writeFileSync(path.join(PUB, 'favicon.svg'), SVG + '\n');

const browser = await chromium.launch();
const page = await browser.newPage();
async function png(html, w, h, file) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<!doctype html><html lang="pl"><meta charset="utf-8"><body style="margin:0">${html}</body></html>`);
  return page.screenshot({ path: file ? path.join(PUB, file) : undefined, type: 'png' });
}
const icon = (s, pad = 0) => `<div style="width:${s}px;height:${s}px;background:${pad ? BLUE : 'transparent'};display:grid;place-items:center">${SVG.replace('<svg ', `<svg width="${s - 2 * pad}" height="${s - 2 * pad}" `)}</div>`;
await png(icon(180, 0).replace('rx="14"', 'rx="0"'), 180, 180, 'apple-touch-icon.png');
await png(icon(192), 192, 192, 'icon-192.png');
await png(icon(512), 512, 512, 'icon-512.png');
// favicon.ico = kontener ICO z jednym obrazem PNG 32x32
const p32 = await png(icon(32), 32, 32);
const hdr = Buffer.alloc(22);
hdr.writeUInt16LE(0, 0); hdr.writeUInt16LE(1, 2); hdr.writeUInt16LE(1, 4);
hdr.writeUInt8(32, 6); hdr.writeUInt8(32, 7); hdr.writeUInt8(0, 8); hdr.writeUInt8(0, 9);
hdr.writeUInt16LE(1, 10); hdr.writeUInt16LE(32, 12); hdr.writeUInt32LE(p32.length, 14); hdr.writeUInt32LE(22, 18);
fs.writeFileSync(path.join(PUB, 'favicon.ico'), Buffer.concat([hdr, p32]));

await png(`<div style="width:1200px;height:630px;box-sizing:border-box;padding:72px 80px;background:#fff;font-family:Arial,Helvetica,sans-serif;color:#0f172a;display:flex;flex-direction:column;justify-content:space-between;border-top:16px solid ${BLUE}">
  <div style="display:flex;align-items:center;gap:20px;font-size:34px;font-weight:700">${SVG.replace('<svg ', '<svg width="64" height="64" ')}<span>parkowanie<span style="color:${BLUE}">lodz</span>.pl</span></div>
  <div>
    <div style="font-size:72px;font-weight:700;line-height:1.08;letter-spacing:-1px">Kalkulator SPP Łódź 2026</div>
    <div style="margin-top:22px;font-size:40px;line-height:1.25;color:#334155">Ile zapłacisz za parkowanie w strefie<br>i jak odwołać się od opłaty dodatkowej 300 zł</div>
  </div>
  <div style="display:flex;gap:16px;font-size:28px;color:#1e293b">
    <span style="background:#eff4ff;border-radius:999px;padding:12px 24px">Pn–pt 7:00–19:00</span>
    <span style="background:#eff4ff;border-radius:999px;padding:12px 24px">Podstrefy A, B, C</span>
    <span style="background:#eff4ff;border-radius:999px;padding:12px 24px">Wniosek do ZDiT</span>
  </div>
</div>`, 1200, 630, 'og-image.png');
await browser.close();

fs.writeFileSync(path.join(PUB, 'site.webmanifest'), JSON.stringify({
  name: 'Kalkulator SPP Łódź – parkowanielodz.pl', short_name: 'SPP Łódź', lang: 'pl', start_url: '/', scope: '/', display: 'standalone',
  background_color: '#ffffff', theme_color: BLUE,
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }]
}, null, 2) + '\n');
console.log('assets written');

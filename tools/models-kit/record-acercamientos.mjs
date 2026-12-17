// Graba un acercamiento de 5 s a cada zona del tour (para el video "visita guiada")
// → /tmp/bv-tour/acerc-<zona>.mp4 (1920x1080, 24 fps)
import { chromium } from 'playwright';
import { mkdirSync, rmSync } from 'node:fs';
import { execSync } from 'node:child_process';

const FPS = 24, SEG = 5;
const DIR = '/tmp/bv-tour';

// de → a (la cámara "cae" hacia el sujeto del video demo correspondiente)
const ZONAS = [
  { id: 'masterplan', de: { c: [-88.02, 18.655], z: 12.8, p: 35, b: -40 }, a: { c: [-87.991, 18.668], z: 14.6, p: 55, b: -20 } },
  { id: 'zigurat', de: { c: [-87.9878, 18.670], z: 15.6, p: 50, b: -95 }, a: { c: [-87.9878, 18.671], z: 17.1, p: 62, b: -40 } },
  { id: 'torre', de: { c: [-87.987, 18.672], z: 15.8, p: 48, b: 60 }, a: { c: [-87.987, 18.6721], z: 17.2, p: 63, b: 130 } },
  { id: 'atrio', de: { c: [-87.9883, 18.671], z: 16.0, p: 50, b: -150 }, a: { c: [-87.9883, 18.671], z: 17.3, p: 60, b: -90 } },
  { id: 'noche', de: { c: [-87.9856, 18.6719], z: 15.8, p: 48, b: 95 }, a: { c: [-87.9856, 18.6719], z: 16.9, p: 60, b: 160 } },
  { id: 'amanecer', de: { c: [-87.9922, 18.6744], z: 15.1, p: 45, b: -65 }, a: { c: [-87.9922, 18.6744], z: 16.4, p: 58, b: -15 } },
  { id: 'comunidad', de: { c: [-87.9835, 18.664], z: 15.0, p: 45, b: -75 }, a: { c: [-87.9792, 18.6608], z: 16.2, p: 60, b: -25 } },
];
const smooth = (x) => x * x * (3 - 2 * x);

rmSync(DIR, { recursive: true, force: true });
mkdirSync(DIR, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto('file:///Users/rogergv/Documents/SoftvibesLab/BacalarVibes/dashboard/vista3d.html?video=1');
await page.waitForTimeout(12000);

for (const zn of ZONAS) {
  const fdir = `${DIR}/${zn.id}`;
  mkdirSync(fdir, { recursive: true });
  const total = SEG * FPS;
  for (let f = 0; f < total; f++) {
    const s = smooth(f / (total - 1));
    const L = (u, v) => u + (v - u) * s;
    await page.evaluate((k) => {
      window.BV_VISTA.map.jumpTo({ center: k.c, zoom: k.z, pitch: k.p, bearing: k.b });
    }, { c: [L(zn.de.c[0], zn.a.c[0]), L(zn.de.c[1], zn.a.c[1])], z: L(zn.de.z, zn.a.z), p: L(zn.de.p, zn.a.p), b: L(zn.de.b, zn.a.b) });
    await page.evaluate(() => new Promise((res) => {
      const m = window.BV_VISTA.map; const t0 = Date.now();
      (function chk() { if (m.areTilesLoaded() || Date.now() - t0 > 1200) return res(); setTimeout(chk, 60); })();
    }));
    await page.screenshot({ path: `${fdir}/f${String(f).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 90 });
  }
  execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${fdir}/f%04d.jpg -c:v libx264 -crf 18 -pix_fmt yuv420p ${DIR}/acerc-${zn.id}.mp4`);
  console.log('zona', zn.id, 'lista');
}
await browser.close();
console.log('ACERCAMIENTOS_LISTOS');

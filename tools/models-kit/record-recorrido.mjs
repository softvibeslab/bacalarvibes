// Graba el recorrido tipo dron sobre vista3d.html cuadro por cuadro (24 fps)
// y lo ensambla con ffmpeg en video/recorrido-satelital.mp4 (+ versión vertical).
import { chromium } from 'playwright';
import { mkdirSync, rmSync } from 'node:fs';
import { execSync } from 'node:child_process';

const FPS = 24;
const FRAMES_DIR = '/tmp/bv-frames';
const OUT_DIR = '/Users/rogergv/Documents/SoftvibesLab/BacalarVibes/video';

// Guion de vuelo: globo → bahía → predio → portal → núcleo CAV → orquídeas → orilla → campo → ascenso
const KEYS = [
  { t: 0,  c: [-88.6, 17.6],      z: 6.2,  p: 0,  b: 0 },
  { t: 7,  c: [-88.05, 18.60],    z: 10.5, p: 35, b: -15 },
  { t: 14, c: [-87.991, 18.668],  z: 13.9, p: 55, b: -28 },
  { t: 21, c: [-87.9763, 18.6693], z: 16.2, p: 60, b: -55 },
  { t: 30, c: [-87.9872, 18.6714], z: 16.6, p: 62, b: 30 },
  { t: 37, c: [-87.9907, 18.675],  z: 16.3, p: 60, b: 85 },
  { t: 46, c: [-88.0045, 18.666],  z: 15.7, p: 60, b: 150 },
  { t: 54, c: [-87.982, 18.6605],  z: 15.6, p: 58, b: 205 },
  { t: 61, c: [-87.9786, 18.6613], z: 15.9, p: 58, b: 250 }, // comunidad autosustentable: milpa, plaza y acequia
  { t: 70, c: [-87.991, 18.668],   z: 13.7, p: 45, b: 300 },
];
const DUR = KEYS[KEYS.length - 1].t;
const smooth = (x) => x * x * (3 - 2 * x);

function camAt(t) {
  let i = 0;
  while (i < KEYS.length - 2 && t > KEYS[i + 1].t) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  const s = smooth(Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t))));
  const L = (u, v) => u + (v - u) * s;
  return { c: [L(a.c[0], b.c[0]), L(a.c[1], b.c[1])], z: L(a.z, b.z), p: L(a.p, b.p), b: L(a.b, b.b) };
}

rmSync(FRAMES_DIR, { recursive: true, force: true });
mkdirSync(FRAMES_DIR, { recursive: true });
mkdirSync(OUT_DIR, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto('file:///Users/rogergv/Documents/SoftvibesLab/BacalarVibes/dashboard/vista3d.html?video=1');
await page.waitForTimeout(10000); // carga de modelos + tiles iniciales

const total = DUR * FPS;
for (let f = 0; f < total; f++) {
  const cam = camAt(f / FPS);
  await page.evaluate((k) => {
    window.BV_VISTA.map.jumpTo({ center: k.c, zoom: k.z, pitch: k.p, bearing: k.b });
  }, cam);
  // espera tiles (con tope para no eternizarse)
  await page.evaluate(() => new Promise((res) => {
    const m = window.BV_VISTA.map; const t0 = Date.now();
    (function chk() {
      if (m.areTilesLoaded() || Date.now() - t0 > 1200) return res();
      setTimeout(chk, 60);
    })();
  }));
  await page.screenshot({ path: `${FRAMES_DIR}/f${String(f).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 90 });
  if (f % 120 === 0) console.log(`frame ${f}/${total}`);
}
await browser.close();
console.log('frames listos; ensamblando…');

execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${FRAMES_DIR}/f%05d.jpg ` +
  `-c:v libx264 -crf 19 -pix_fmt yuv420p "${OUT_DIR}/recorrido-satelital.mp4"`);
execSync(`ffmpeg -y -loglevel error -i "${OUT_DIR}/recorrido-satelital.mp4" ` +
  `-vf "crop=608:1080:656:0" -c:v libx264 -crf 20 -pix_fmt yuv420p "${OUT_DIR}/recorrido-satelital-vertical.mp4"`);
console.log('VIDEO LISTO');

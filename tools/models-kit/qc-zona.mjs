// QC visual rápido de la zona agrícola ampliada en vista3d.html
import { chromium } from 'playwright';

const TOMAS = [
  { id: 'qc-comunidad', c: [-87.9792, 18.6598], z: 15.8, p: 58, b: -25 },
  { id: 'qc-comunidad-cenital', c: [-87.979, 18.6605], z: 15.2, p: 25, b: 0 },
  { id: 'qc-general', c: [-87.988, 18.666], z: 14.4, p: 52, b: -15 },
];

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
p.on('pageerror', (e) => console.error('PAGE', String(e).slice(0, 300)));
await p.goto('file:///Users/rogergv/Documents/SoftvibesLab/BacalarVibes/dashboard/vista3d.html?clean=1');
await p.waitForTimeout(9000);
for (const v of TOMAS) {
  await p.evaluate((k) => window.BV_VISTA.map.jumpTo({ center: k.c, zoom: k.z, pitch: k.p, bearing: k.b }), v);
  await p.evaluate(() => new Promise((res) => {
    const m = window.BV_VISTA.map; const t0 = Date.now();
    (function chk() { if (m.areTilesLoaded() || Date.now() - t0 > 6000) return res(); setTimeout(chk, 100); })();
  }));
  await p.waitForTimeout(900);
  await p.screenshot({ path: `/tmp/${v.id}.png` });
  console.log(v.id);
}
await b.close();
console.log('QC_LISTO');

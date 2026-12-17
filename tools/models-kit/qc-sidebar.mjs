import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
p.on('pageerror', e => errors.push(e.message));
await p.goto('file:///Users/rogergv/Documents/SoftvibesLab/BacalarVibes/dashboard/index.html');
await p.waitForTimeout(3500);
await p.screenshot({ path: '/tmp/qc_sidebar1.png' });
const scenes = await p.$$('.scene');
console.log('scene cards:', scenes.length, '| place cards:', (await p.$$('.place')).length);
await scenes[1].click(); // milpa maya
await p.waitForTimeout(1800);
await p.screenshot({ path: '/tmp/qc_sidebar2.png' });
await p.click('[data-filter="agro"]');
await p.waitForTimeout(800);
await p.screenshot({ path: '/tmp/qc_sidebar3.png' });
console.log('pageerrors:', errors.length ? errors : 'ninguno');
await b.close();

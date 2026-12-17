import { chromium } from 'playwright';
const models = ['torre','puente-atirantado','cabana','concert-dome','trajinera','muelle'];
const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1300,height:800}});
await p.goto('file:///Users/rogergv/Documents/SoftvibesLab/BacalarVibes/dashboard/modelos-preview.html');
await p.waitForTimeout(4000);
for (const m of models) {
  await p.click(`[data-name="${m}"]`); await p.waitForTimeout(1200);
  await p.screenshot({ path: `/tmp/prev-${m}.png` });
}
await b.close(); console.log('ok');

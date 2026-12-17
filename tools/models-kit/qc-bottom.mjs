import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('file:///Users/rogergv/Documents/SoftvibesLab/BacalarVibes/dashboard/index.html');
await p.waitForTimeout(3000);
await p.$eval('#list', el => el.scrollTop = el.scrollHeight);
await p.waitForTimeout(1200);
await p.screenshot({ path: '/tmp/qc_sidebar4.png' });
await b.close();

import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('https://bacalarvibes.softvibes.art/');
await p.waitForTimeout(4000);
await p.screenshot({ path: '/tmp/qc_live.png' });
await b.close();

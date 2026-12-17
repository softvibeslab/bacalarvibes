import { chromium } from 'playwright';
const html = (body) => `<html><body style="margin:0;width:1920px;height:1080px;background:transparent;
font-family:'Helvetica Neue',sans-serif;color:#fff;text-shadow:0 3px 14px rgba(0,0,0,.75)">${body}</body></html>`;
const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1920,height:1080}});
await p.setContent(html(`<div style="position:absolute;top:38%;width:100%;text-align:center">
<div style="font-size:96px;font-weight:700;letter-spacing:2px">Cultural Artistic Village</div>
<div style="font-size:34px;font-weight:500;margin-top:18px;opacity:.95">CAV + Comunidad Autosustentable · Costa Maya</div></div>`));
await p.screenshot({ path: '/tmp/titulo-intro.png', omitBackground: true });
await p.setContent(html(`<div style="position:absolute;bottom:12%;width:100%;text-align:center">
<div style="font-size:30px;font-weight:500;opacity:.95">Maqueta ilustrativa · ~783 ha · pendiente topografía oficial</div></div>`));
await p.screenshot({ path: '/tmp/titulo-outro.png', omitBackground: true });
await b.close(); console.log('titulos ok');

// Títulos de zona (PNG transparentes, abajo-izquierda) para el video de visita guiada
import { chromium } from 'playwright';
const ZONAS = {
  masterplan: 'El predio completo',
  zigurat: 'Zigurat · Academia de los 7 Artes',
  torre: 'Torre de Babel',
  atrio: 'Atrio de las Artes',
  noche: 'Concert Dome · canales de noche',
  amanecer: 'Santuario de orquídeas',
  comunidad: 'Comunidad autosustentable',
};
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
for (const [id, titulo] of Object.entries(ZONAS)) {
  await p.setContent(`<html><body style="margin:0;width:1920px;height:1080px;background:transparent;
  font-family:'Helvetica Neue',sans-serif;color:#fff;text-shadow:0 3px 14px rgba(0,0,0,.8)">
  <div style="position:absolute;bottom:72px;left:84px">
    <div style="font-size:19px;font-weight:600;letter-spacing:3px;opacity:.85;text-transform:uppercase">Visita guiada · CAV</div>
    <div style="font-size:52px;font-weight:700;margin-top:6px">${titulo}</div>
  </div></body></html>`);
  await p.screenshot({ path: `/tmp/bv-tour/titulo-${id}.png`, omitBackground: true });
}
await b.close(); console.log('titulos zonas ok');

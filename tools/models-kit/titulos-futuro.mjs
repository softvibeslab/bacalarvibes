// Rótulos narrativos (PNG transparentes) para el video «CAV: un viaje al futuro»
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const T = '/tmp/bv-futuro';
mkdirSync(T, { recursive: true });

const abajo = (sub, titulo) => `<div style="position:absolute;bottom:72px;left:84px">
  <div style="font-size:19px;font-weight:600;letter-spacing:3px;opacity:.85;text-transform:uppercase">${sub}</div>
  <div style="font-size:50px;font-weight:700;margin-top:6px">${titulo}</div></div>`;
const centro = (titulo, sub) => `<div style="position:absolute;top:40%;width:100%;text-align:center">
  <div style="font-size:72px;font-weight:700;letter-spacing:1px">${titulo}</div>
  ${sub ? `<div style="font-size:30px;font-weight:500;margin-top:16px;opacity:.95">${sub}</div>` : ''}</div>`;

const ROTULOS = {
  'f-hoy': abajo('Hoy', '2026 · ~783 hectáreas de selva y costa en Costa Maya'),
  'f-vision': abajo('El viaje al futuro', 'La visión: de la maqueta a la realidad'),
  'f-arte': abajo('Mañana', 'Vivir el arte'),
  'f-conserva': abajo('La tierra que nos sostiene', 'Conservación primero'),
  'f-produce': abajo('La tierra que nos sostiene', 'Producción autosustentable'),
  'f-comunidad': abajo('La tierra que nos sostiene', 'La comunidad autosustentable'),
  'f-orilla': abajo('La tierra que nos sostiene', 'La vida en la orilla'),
  'f-cierre': centro('El futuro se construye hoy', 'CAV · Cultural Artistic Village + Comunidad Autosustentable'),
  'z-zigurat': abajo('Vivir el arte', 'Zigurat · Academia de los 7 Artes'),
  'z-torre': abajo('Vivir el arte', 'Torre de Babel'),
  'z-atrio': abajo('Vivir el arte', 'Atrio de las Artes'),
  'z-noche': abajo('Vivir el arte', 'Canales de noche · Concert Dome'),
};
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
for (const [id, body] of Object.entries(ROTULOS)) {
  await p.setContent(`<html><body style="margin:0;width:1920px;height:1080px;background:transparent;
  font-family:'Helvetica Neue',sans-serif;color:#fff;text-shadow:0 3px 14px rgba(0,0,0,.8)">${body}</body></html>`);
  await p.screenshot({ path: `${T}/${id}.png`, omitBackground: true });
}
await b.close(); console.log('rotulos futuro ok');

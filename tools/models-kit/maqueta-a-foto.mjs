// Maqueta → foto: captura vistas limpias de vista3d.html y prepara jobs img2img
// para ComfyUI (RealVisXL, denoise medio) → renders fotorrealistas del masterplan REAL.
// Uso: node maqueta-a-foto.mjs            (captura + escribe jobs)
// Luego: for j in ../comfy/jobs/foto-*.json; comfy run --workflow $j --wait --timeout 600
// (img2img tarda ~3-4 min; el timeout por defecto de 120s corta el websocket antes de terminar)
import { chromium } from 'playwright';
import { writeFileSync, mkdirSync, copyFileSync } from 'node:fs';

const VISTAS = [
  { id: 'nucleo-cav', c: [-87.9872, 18.6714], z: 16.5, p: 62, b: -40,
    prompt: 'photorealistic aerial drone photo of an eco cultural village in the jungle: a stepped circular ziggurat of sandy limestone with green terraces, a round tower, a geodesic glass amphitheater dome, curved market buildings with solar roofs, small dome pavilions, golden hour warm light' },
  { id: 'orilla', c: [-88.0045, 18.6655], z: 15.9, p: 60, b: 150,
    prompt: 'photorealistic aerial drone photo of a mangrove coast at sunset: rustic stilt cabins with palapa thatch roofs along the shore, a long wooden pier with palapa, colorful mexican trajinera boats on calm turquoise water, warm golden light' },
  { id: 'campo', c: [-87.9825, 18.6615], z: 15.7, p: 58, b: 205,
    prompt: 'photorealistic aerial drone photo of an organic farm in the yucatan jungle: fruit orchard planted in grid rows, a sand colored farmhouse with palapa roof, solar panel pergolas over vegetable beds, beehive boxes, warm afternoon light' },
  { id: 'comunidad', c: [-87.9792, 18.6598], z: 15.8, p: 58, b: -25,
    prompt: 'photorealistic aerial drone photo of a self-sufficient farming community in the yucatan jungle: traditional mayan milpa corn fields in strips, orchards in grid rows, greenhouse tunnels of a tree nursery, a communal palapa kitchen on a sand plaza, small farmhouses, beehives, an irrigation channel, warm afternoon light' },
  { id: 'predio-amplio', c: [-87.994, 18.6685], z: 14.6, p: 55, b: -10,
    prompt: 'photorealistic high aerial photo of a vast coastal nature reserve on Chetumal bay: dense jungle, a small eco village core with a stepped ziggurat and glass dome near natural channels, mangrove shoreline, turquoise bay, golden hour, soft haze' },
];
const NEG = 'text, watermark, map labels, ui, cartoon, illustration, low quality, blurry, city, roads grid, cars';

const CAPS = '/Users/rogergv/Documents/SoftvibesLab/BacalarVibes/tools/muse-3d/../comfy/capturas';
const JOBS = '/Users/rogergv/Documents/SoftvibesLab/BacalarVibes/tools/comfy/jobs';
const COMFY_IN = process.env.HOME + '/ComfyUI/input';
mkdirSync(CAPS, { recursive: true });
mkdirSync(COMFY_IN, { recursive: true });

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1344, height: 768 } });
await p.goto('file:///Users/rogergv/Documents/SoftvibesLab/BacalarVibes/dashboard/vista3d.html?clean=1');
await p.waitForTimeout(9000);
for (const v of VISTAS) {
  await p.evaluate((k) => window.BV_VISTA.map.jumpTo({ center: k.c, zoom: k.z, pitch: k.p, bearing: k.b }), v);
  await p.evaluate(() => new Promise((res) => {
    const m = window.BV_VISTA.map; const t0 = Date.now();
    (function chk() { if (m.areTilesLoaded() || Date.now() - t0 > 6000) return res(); setTimeout(chk, 100); })();
  }));
  await p.waitForTimeout(800);
  const cap = `${CAPS}/${v.id}.png`;
  await p.screenshot({ path: cap });
  copyFileSync(cap, `${COMFY_IN}/bv-${v.id}.png`);

  const wf = {
    '1': { class_type: 'CheckpointLoaderSimple', inputs: { ckpt_name: 'RealVisXL_V5.0_fp16.safetensors' } },
    '2': { class_type: 'LoadImage', inputs: { image: `bv-${v.id}.png` } },
    '3': { class_type: 'VAEEncode', inputs: { pixels: ['2', 0], vae: ['1', 2] } },
    '4': { class_type: 'CLIPTextEncode', inputs: { text: v.prompt + ', ultra detailed, professional photography, 8k', clip: ['1', 1] } },
    '5': { class_type: 'CLIPTextEncode', inputs: { text: NEG, clip: ['1', 1] } },
    '6': { class_type: 'KSampler', inputs: { seed: 20261210, steps: 30, cfg: 5.5, sampler_name: 'dpmpp_2m_sde', scheduler: 'karras', denoise: 0.55, model: ['1', 0], positive: ['4', 0], negative: ['5', 0], latent_image: ['3', 0] } },
    '7': { class_type: 'VAEDecode', inputs: { samples: ['6', 0], vae: ['1', 2] } },
    '8': { class_type: 'SaveImage', inputs: { filename_prefix: `foto_${v.id}`, images: ['7', 0] } },
  };
  writeFileSync(`${JOBS}/foto-${v.id}.json`, JSON.stringify(wf, null, 1));
  console.log('vista', v.id);
}
await b.close();
console.log('CAPTURAS_LISTAS');

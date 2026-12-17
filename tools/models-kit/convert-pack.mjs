// Convierte modelos del Ultimate Stylized Nature Pack (FBX/glTF) a GLB para el kit.
// Los FBX de Quaternius no referencian texturas: se asignan a mano por nombre de material.
// Uso: node convert-pack.mjs
import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';

const BASE = '/Users/rogergv/Documents/SoftvibesLab/BacalarVibes';
const PACK = 'Ultimate Stylized Nature - May 2022';
const OUT = `${BASE}/tools/muse-3d`;

// [archivo, salida, texturas por regex de nombre de material/mesh]
const JOBS = [
  ['FBX/PalmTree_1.fbx', 'palma1', { leaves: 'PalmTree_Leaves.png', trunk: 'PalmTree_Trunk.jpg' }],
  ['FBX/PalmTree_4.fbx', 'palma2', { leaves: 'PalmTree_Leaves.png', trunk: 'PalmTree_Trunk.jpg' }],
  ['FBX/Rock_1.fbx', 'roca1', { any: 'Rocks.jpg' }],
  ['FBX/Rock_3.fbx', 'roca2', { any: 'Rocks.jpg' }],
  ['FBX/Rock_5.fbx', 'roca3', { any: 'Rocks.jpg' }],
  ['glTF/Bush_Flowers.gltf', 'arbusto', null],
  ['glTF/Flower_2_Clump.gltf', 'flores1', null],
  ['glTF/Flower_4_Clump.gltf', 'flores2', null],
];

const PACK_URL = 'file://' + encodeURI(`${BASE}/${PACK}`);

const html = `<!DOCTYPE html><html><head>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"}}</script>
</head><body><script type="module">
import * as THREE from 'three';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
const texCache = {};
async function cargarTex(nombre) {
  if (texCache[nombre]) return texCache[nombre];
  const t = await new THREE.TextureLoader().loadAsync(window.PACK_URL + '/glTF/' + nombre);
  t.colorSpace = THREE.SRGBColorSpace;
  return (texCache[nombre] = t);
}
window.convertir = async (src, tex) => {
  const esFbx = /fbx$/i.test(src);
  const loader = esFbx ? new FBXLoader() : new GLTFLoader();
  const res = await loader.loadAsync(window.PACK_URL + '/' + src);
  const obj = esFbx ? res : res.scene;
  if (tex) {
    const mapas = {};
    for (const [k, f] of Object.entries(tex)) mapas[k] = await cargarTex(f);
    obj.traverse((o) => {
      if (!o.isMesh) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      const nuevos = mats.map((m0) => {
        const nom = ((m0.name || '') + ' ' + o.name).toLowerCase();
        const mapa = /leaf|leaves|hoja/.test(nom) ? (mapas.leaves || mapas.any)
          : /trunk|bark|tronco/.test(nom) ? (mapas.trunk || mapas.any)
          : (mapas.any || mapas.trunk || mapas.leaves);
        const m = new THREE.MeshStandardMaterial({ map: mapa, roughness: 0.9, metalness: 0 });
        if (mapa === mapas.leaves) { m.alphaTest = 0.45; m.side = THREE.DoubleSide; }
        return m;
      });
      o.material = nuevos.length === 1 ? nuevos[0] : nuevos;
    });
  }
  const glb = await new Promise((res2, rej) => new GLTFExporter().parse(obj, res2, rej, { binary: true }));
  return await new Promise((res3) => {
    const fr = new FileReader();
    fr.onloadend = () => res3(fr.result.split(',')[1]);
    fr.readAsDataURL(new Blob([glb]));
  });
};
window.LISTO = true;
</script></body></html>`;
writeFileSync(`${BASE}/tools/models-kit/convertidor.html`, html);

const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage();
p.on('pageerror', (e) => console.error('PAGE', String(e).slice(0, 200)));
await p.goto(`file://${BASE}/tools/models-kit/convertidor.html`);
await p.evaluate((u) => { window.PACK_URL = u; }, PACK_URL);
await p.waitForFunction('window.LISTO === true', { timeout: 30000 });
for (const [src, out, tex] of JOBS) {
  try {
    const b64 = await p.evaluate(({ s, t }) => window.convertir(s, t), { s: src, t: tex });
    writeFileSync(`${OUT}/${out}.glb`, Buffer.from(b64, 'base64'));
    console.log(out, 'ok', Math.round(b64.length * 0.75 / 1024), 'KB');
  } catch (e) { console.error(out, 'FALLÓ:', String(e).slice(0, 150)); }
}
await b.close();
console.log('CONVERSION_LISTA');

// Kit de modelos GLB low-poly estilo maqueta — BacalarVibes
// Genera dashboard/models/*.glb + models-data.js (base64, para abrir con file://)
// Uso: node build-models.mjs
// Polyfill FileReader para GLTFExporter en Node
globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((ab) => { this.result = ab; this.onloadend?.(); this.onload?.(); });
  }
  readAsDataURL(blob) {
    blob.arrayBuffer().then((ab) => {
      this.result = 'data:application/octet-stream;base64,' + Buffer.from(ab).toString('base64');
      this.onloadend?.(); this.onload?.();
    });
  }
};
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { mkdirSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';

const OUT = resolve(import.meta.dirname, '../../dashboard/models');
mkdirSync(OUT, { recursive: true });

// ---------- paleta (plan/catalogo-elementos.md) ----------
const C = {
  sand: 0xc9b28a, sandDark: 0xb09a74, stone: 0x9a8f7d,
  green: 0x4a7c45, greenLight: 0x6fa05c,
  glass: 0xa8d8e8, solar: 0x1e3a5f,
  wood: 0x8a6844, woodLight: 0xa98a63, straw: 0xd6b87a,
  white: 0xf2ede3, gray: 0x8f8f8f,
  red: 0xd64545, yellow: 0xe8b931, blue: 0x3568b0,
  waterDark: 0x1f5f5b,
};

const mats = {};
function mat(color, opts = {}) {
  const key = color + JSON.stringify(opts);
  if (!mats[key]) mats[key] = new THREE.MeshStandardMaterial({
    color, flatShading: true, roughness: 0.85, metalness: 0.0, ...opts,
  });
  return mats[key];
}
const glassMat = () => mat(C.glass, { transparent: true, opacity: 0.4, roughness: 0.2 });

// ---------- helpers ----------
function add(g, geo, color, x = 0, y = 0, z = 0, rot = null, matOverride = null) {
  const m = new THREE.Mesh(geo, matOverride || mat(color));
  m.position.set(x, y, z);
  if (rot) m.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
  g.add(m);
  return m;
}
const box = (g, w, h, d, c, x, y, z, rot) => add(g, new THREE.BoxGeometry(w, h, d), c, x, y, z, rot);
const cyl = (g, rt, rb, h, c, x, y, z, seg = 12, rot, mo) =>
  add(g, new THREE.CylinderGeometry(rt, rb, h, seg), c, x, y, z, rot, mo);
const cone = (g, r, h, c, x, y, z, seg = 10) => add(g, new THREE.ConeGeometry(r, h, seg), c, x, y, z);
const halfSphere = (g, r, c, x, y, z, mo) =>
  add(g, new THREE.SphereGeometry(r, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), c, x, y, z, null, mo);

function arbol(g, x, z, s = 1, crown = C.green) {
  cyl(g, 0.25 * s, 0.35 * s, 2.2 * s, C.wood, x, 1.1 * s, z, 6);
  add(g, new THREE.IcosahedronGeometry(1.6 * s, 0), crown, x, 3 * s, z);
}
function palapa(g, r, h, x, y, z) { cone(g, r, h, C.straw, x, y, z, 8); }

// ---------- modelos ----------
const builders = {
  zigurat(g) { // 4 tambores escalonados con arcadas sugeridas y terrazas verdes
    const levels = [[16, 5], [12.5, 4.5], [9, 4.5], [5.5, 4]];
    let y = 0;
    for (const [r, h] of levels) {
      cyl(g, r, r + 0.6, h, C.sand, 0, y + h / 2, 0, 16);
      // banda de arcadas: anillo oscuro inset
      cyl(g, r + 0.05, r + 0.05, h * 0.5, C.sandDark, 0, y + h / 2, 0, 16);
      // terraza verde
      cyl(g, r + 0.9, r + 0.9, 0.5, C.green, 0, y + h + 0.25, 0, 16);
      y += h + 0.5;
    }
    cyl(g, 3.5, 3.5, 0.6, C.greenLight, 0, y + 0.3, 0, 12);
    box(g, 4, 3, 2, C.sandDark, 0, 1.5, 16.2); // portal de acceso
  },
  atrio(g) { // patio circular 2 niveles + óculo de vidrio
    cyl(g, 11, 11, 6, C.sand, 0, 3, 0, 16);
    cyl(g, 11.4, 11.4, 0.6, C.green, 0, 6.3, 0, 16);
    halfSphere(g, 8.5, C.glass, 0, 6.6, 0, glassMat());
    box(g, 3.5, 3, 2, C.sandDark, 0, 1.5, 11.2);
  },
  torre(g) { // torre-mirador reticulada con vegetación
    cyl(g, 6.5, 8.5, 16, C.sand, 0, 8, 0, 14);
    for (let i = 0; i < 4; i++)
      cyl(g, 8.6 - i * 0.5, 8.6 - i * 0.5, 0.5, C.greenLight, 0, 2.5 + i * 4, 0, 14);
    cyl(g, 6.8, 6.8, 0.7, C.green, 0, 16.4, 0, 14);
    cyl(g, 4, 4, 0.25, C.solar, 0, 16.9, 0, 12);
  },
  'concert-dome'(g) { // anfiteatro con velaria geodésica
    halfSphere(g, 11, C.glass, 0, 0.5, 0, glassMat());
    box(g, 14, 5, 3, C.sand, 0, 2.5, 10.5); // boca de escenario
    cyl(g, 13, 14.5, 1.6, C.stone, 0, 0.8, 0, 16); // anillo de gradas
  },
  invernadero(g) { // cúpula-orquidario sobre anillo de piedra
    cyl(g, 7.4, 7.8, 1.4, C.stone, 0, 0.7, 0, 14);
    add(g, new THREE.SphereGeometry(7, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.62), C.glass, 0, 1.4, 0, null, glassMat());
    box(g, 2.2, 2.6, 0.5, C.wood, 0, 1.6, 7.1);
  },
  mercado(g) { // volúmenes curvos con techos solares
    cyl(g, 9, 10, 4.5, C.sand, -6, 2.25, 0, 14).scale.set(1.5, 1, 0.8);
    cyl(g, 7, 8, 4, C.sand, 9, 2, 3, 14).scale.set(1.2, 1, 0.75);
    box(g, 16, 0.3, 8, C.solar, -6, 4.8, 0);
    box(g, 11, 0.3, 6.5, C.solar, 9, 4.3, 3);
  },
  'puente-atirantado'(g) { // pasarela con mástil inclinado
    box(g, 34, 0.8, 4, C.woodLight, 0, 2.4, 0);
    const mast = cyl(g, 0.5, 0.7, 20, C.white, -6, 11, 0, 8);
    mast.rotation.z = -0.35;
    // punta real del mástil (rotado -0.35 rad sobre su centro)
    const tipX = -6 + Math.sin(0.35) * 9.5, tipY = 11 + Math.cos(0.35) * 9.5;
    for (const x2 of [2, 5.5, 9, 12.5, 16]) {
      const dx = x2 - tipX, dy = 2.8 - tipY;
      const len = Math.hypot(dx, dy);
      const cable = cyl(g, 0.07, 0.07, len, C.white, (tipX + x2) / 2, (tipY + 2.8) / 2, 0, 5);
      cable.rotation.z = Math.atan2(dx, -dy);
    }
  },
  'puente-arco'(g) { // doble arco + tablero
    for (const z of [-1.8, 1.8])
      add(g, new THREE.TorusGeometry(9, 0.35, 6, 16, Math.PI), C.white, 0, 1.2, z);
    box(g, 20, 0.6, 4, C.woodLight, 0, 2.4, 0);
  },
  trajinera(g) { // barca plana con arco decorado
    box(g, 6, 0.7, 1.9, C.blue, 0, 0.55, 0);
    box(g, 5.2, 0.15, 1.7, C.woodLight, 0, 1, 0);
    add(g, new THREE.TorusGeometry(1.05, 0.14, 6, 10, Math.PI), C.red, -1.6, 1.1, 0);
    add(g, new THREE.TorusGeometry(1.05, 0.14, 6, 10, Math.PI), C.yellow, 1.6, 1.1, 0);
    box(g, 4.4, 0.12, 1.8, C.red, 0, 2.2, 0);
  },
  terraza(g) { // malecón-terraza de madera con sombrillas
    box(g, 18, 0.5, 11, C.woodLight, 0, 0.8, 0);
    for (const [x, z, c] of [[-5, -2, C.red], [0, 2.5, C.white], [5, -1.5, C.yellow]]) {
      cyl(g, 0.08, 0.08, 2.6, C.wood, x, 2.3, z, 5);
      cone(g, 1.8, 0.9, c, x, 3.8, z, 8);
    }
    for (const x of [-7, 7]) { // pérgolas
      box(g, 3.6, 0.2, 10, C.wood, x, 3.4, 0);
      for (const z of [-4, 4]) { box(g, 0.25, 2.6, 0.25, C.wood, x - 1.5, 2.1, z); box(g, 0.25, 2.6, 0.25, C.wood, x + 1.5, 2.1, z); }
    }
  },
  cabana(g) { // cabaña sobre pilotes, palapa y piso de cristal
    for (const [x, z] of [[-2, -2], [2, -2], [-2, 2], [2, 2]])
      cyl(g, 0.22, 0.26, 2.6, C.wood, x, 1.3, z, 6);
    box(g, 5.4, 0.35, 5.4, C.woodLight, 0, 2.7, 0);
    box(g, 4.6, 2.6, 4.6, C.wood, 0, 4.2, 0);
    box(g, 1.6, 0.1, 1.6, C.glass, 0, 2.95, 1.4, null, glassMat());
    palapa(g, 4, 2.6, 0, 6.8, 0);
    box(g, 2.6, 0.3, 2.2, C.woodLight, 0, 2.75, 3.8); // deck
  },
  muelle(g) { // muelle de pilotes con T y palapa
    box(g, 30, 0.35, 3, C.woodLight, 0, 1.6, 0);
    box(g, 3, 0.35, 12, C.woodLight, 16.5, 1.6, 0);
    for (let x = -13; x <= 16; x += 4.2) for (const z of [-1.2, 1.2])
      cyl(g, 0.18, 0.2, 1.8, C.wood, x, 0.8, z, 5);
    palapa(g, 2.6, 1.8, 16.5, 3.3, 0);
    cyl(g, 0.16, 0.16, 2.4, C.wood, 16.5, 2, 0, 5);
  },
  helipad(g) { // helipuerto de emergencia
    cyl(g, 6, 6.3, 0.5, C.gray, 0, 0.25, 0, 20);
    box(g, 0.7, 0.12, 3.4, C.white, -1.1, 0.56, 0);
    box(g, 0.7, 0.12, 3.4, C.white, 1.1, 0.56, 0);
    box(g, 1.6, 0.12, 0.7, C.white, 0, 0.56, 0);
  },
  portal(g) { // arco de acceso CAV
    box(g, 2.4, 7, 2.4, C.sand, -5, 3.5, 0);
    box(g, 2.4, 7, 2.4, C.sand, 5, 3.5, 0);
    box(g, 13, 2, 2.6, C.sandDark, 0, 7.6, 0);
    box(g, 3, 1.1, 0.3, C.white, 0, 7.6, 1.5); // placa
    arbol(g, -9, 1, 1.1); arbol(g, 9, -1, 1.2);
  },
  'casa-frutales'(g) { // casa de campo entre frutales
    box(g, 9, 3.4, 6.5, C.sand, 0, 1.7, 0);
    cone(g, 6.6, 2.6, C.straw, 0, 4.7, 0, 4).rotation.y = Math.PI / 4;
    for (const x of [-3, 0, 3]) cyl(g, 0.14, 0.14, 2.4, C.wood, x, 1.2, 4, 5);
    box(g, 9.6, 0.25, 2.6, C.straw, 0, 2.6, 4.2); // porche
  },
  colmenas(g) { // apiario: cajones apilados
    let i = 0;
    for (const [x, z] of [[-3, 0], [-1, 0.6], [1, 0], [3, 0.5]]) {
      const h = 0.55;
      for (let n = 0; n < 3; n++)
        box(g, 1.1, h, 0.9, n === 2 ? C.woodLight : (i % 2 ? C.white : C.yellow), x, h / 2 + n * h, z);
      i++;
    }
  },
  agrovoltaica(g) { // pérgola solar sobre bancales
    for (const [x, z] of [[-4, -2.4], [4, -2.4], [-4, 2.4], [4, 2.4]])
      cyl(g, 0.16, 0.16, 3.2, C.wood, x, 1.6, z, 5);
    const p = box(g, 10, 0.25, 6.4, C.solar, 0, 3.5, 0); p.rotation.x = -0.16;
    for (const z of [-2, 0, 2]) box(g, 9.4, 0.5, 1.2, C.greenLight, 0, 0.3, z);
  },
  pasarela(g) { // pasarela elevada en zigzag sobre manglar
    const seg = [[-9, 0, 0.5], [0, -4, -0.5], [9, 0, 0.5]];
    for (const [x, z, ry] of seg) {
      const b = box(g, 11, 0.3, 2.2, C.woodLight, x, 2.2, z); b.rotation.y = ry;
      for (const dx of [-3.5, 3.5])
        cyl(g, 0.15, 0.17, 2.2, C.wood, x + Math.cos(ry) * dx, 1.1, z - Math.sin(ry) * dx, 5);
    }
  },
  estanques(g) { // criadero acuícola en tierra
    for (const [x, z] of [[-5, -3], [5, -3], [-5, 3], [5, 3]]) {
      cyl(g, 3.6, 3.9, 1.1, C.stone, x, 0.55, z, 14);
      cyl(g, 3.3, 3.3, 0.2, C.waterDark, x, 1.15, z, 14);
    }
    box(g, 5, 2.6, 3.5, C.wood, 0, 1.3, 8); palapa(g, 3.4, 1.6, 0, 3.4, 8);
  },
  domo(g) { // pabellón-domo de la aldea de artistas
    halfSphere(g, 4, C.sand, 0, 0.3, 0);
    cyl(g, 4.2, 4.4, 0.5, C.stone, 0, 0.25, 0, 12);
    halfSphere(g, 1.3, C.glass, 0, 3.6, 0, glassMat());
    box(g, 1.6, 1.8, 0.5, C.wood, 0, 0.9, 4);
  },
  arbol(g) { arbol(g, 0, 0, 1.4); },
  'arbol-frutal'(g) { arbol(g, 0, 0, 0.9, C.greenLight); },
};

// ---------- export ----------
const exporter = new GLTFExporter();
const names = Object.keys(builders);
let done = 0;
const b64 = {};

for (const name of names) {
  const group = new THREE.Group();
  builders[name](group);
  // eslint-disable-next-line no-loop-func
  exporter.parse(group, (ab) => {
    const buf = Buffer.from(ab);
    writeFileSync(join(OUT, `${name}.glb`), buf);
    b64[name] = buf.toString('base64');
    console.log(`${name}.glb  ${(buf.length / 1024).toFixed(1)} KB`);
    if (++done === names.length) finish();
  }, (err) => { console.error(`ERROR ${name}:`, err); process.exit(1); }, { binary: true });
}

function finish() {
  // Modelos externos generados con Muse Code (tools/muse-3d/*.glb) → entradas "muse-<nombre>".
  // Los visores los normalizan solos (escala/piso) porque llegan con escala arbitraria.
  const museDir = resolve(import.meta.dirname, '../muse-3d');
  let nMuse = 0;
  try {
    for (const f of readdirSync(museDir)) {
      if (!f.endsWith('.glb')) continue;
      const buf = readFileSync(join(museDir, f));
      writeFileSync(join(OUT, `muse-${f}`), buf);
      b64[`muse-${f.replace(/\.glb$/, '')}`] = buf.toString('base64');
      nMuse++;
    }
  } catch { /* sin carpeta muse-3d: nada que agregar */ }
  const js = `// Autogenerado por tools/models-kit/build-models.mjs — kit GLB en base64 (permite abrir con file://)
window.BV_MODELS = ${JSON.stringify(Object.fromEntries(Object.entries(b64).map(([k, v]) => [k, 'data:model/gltf-binary;base64,' + v])))};
`;
  writeFileSync(join(OUT, 'models-data.js'), js);
  console.log(`models-data.js  ${(js.length / 1024 / 1024).toFixed(2)} MB  (${names.length} procedurales + ${nMuse} muse)`);
}

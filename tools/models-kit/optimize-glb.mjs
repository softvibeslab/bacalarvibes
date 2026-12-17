// Optimiza un GLB sin dependencias: extrae sus texturas, las reduce con sips (macOS)
// a 1024px JPEG, y reempaca el binario ajustando bufferViews.
// Uso: node optimize-glb.mjs <entrada.glb> <salida.glb> [maxpx] [calidad]
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const [inPath, outPath, maxPx = '1024', qual = '82'] = process.argv.slice(2);
if (!inPath || !outPath) { console.error('uso: node optimize-glb.mjs in.glb out.glb [maxpx] [calidad]'); process.exit(1); }

const glb = readFileSync(inPath);
if (glb.readUInt32LE(0) !== 0x46546c67) throw new Error('no es GLB');
const jsonLen = glb.readUInt32LE(12);
const json = JSON.parse(glb.subarray(20, 20 + jsonLen).toString());
const binStart = 20 + jsonLen + 8;
const bin = glb.subarray(binStart, binStart + glb.readUInt32LE(20 + jsonLen));

const tmp = mkdtempSync(join(tmpdir(), 'glbopt-'));
const views = json.bufferViews || [];
const imgOfView = new Map(); // bufferView idx -> image idx
(json.images || []).forEach((im, i) => { if (im.bufferView !== undefined) imgOfView.set(im.bufferView, i); });

// nuevo BIN: copia cada bufferView (alineado a 4), recomprimiendo los de imagen
const parts = [];
let off = 0;
views.forEach((v, vi) => {
  let data = bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength);
  const imIdx = imgOfView.get(vi);
  if (imIdx !== undefined) {
    const im = json.images[imIdx];
    const ext = (im.mimeType || '').includes('png') ? 'png' : 'jpg';
    const fIn = join(tmp, `t${imIdx}.${ext}`), fOut = join(tmp, `t${imIdx}-out.jpg`);
    writeFileSync(fIn, data);
    try {
      execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', qual, '-Z', maxPx, fIn, '--out', fOut], { stdio: 'pipe' });
      const nueva = readFileSync(fOut);
      if (nueva.length < data.length) { data = nueva; im.mimeType = 'image/jpeg'; }
    } catch { /* si sips falla, se queda la original */ }
  }
  const pad = (4 - (off % 4)) % 4;
  if (pad) { parts.push(Buffer.alloc(pad)); off += pad; }
  v.byteOffset = off; v.byteLength = data.length;
  parts.push(Buffer.from(data)); off += data.length;
});
const newBin = Buffer.concat(parts);
const binPad = (4 - (newBin.length % 4)) % 4;
json.buffers[0].byteLength = newBin.length + binPad;

let jsonBuf = Buffer.from(JSON.stringify(json));
const jsonPad = (4 - (jsonBuf.length % 4)) % 4;
jsonBuf = Buffer.concat([jsonBuf, Buffer.alloc(jsonPad, 0x20)]);

const total = 12 + 8 + jsonBuf.length + 8 + newBin.length + binPad;
const out = Buffer.alloc(total);
out.writeUInt32LE(0x46546c67, 0); out.writeUInt32LE(2, 4); out.writeUInt32LE(total, 8);
out.writeUInt32LE(jsonBuf.length, 12); out.writeUInt32LE(0x4e4f534a, 16);
jsonBuf.copy(out, 20);
let p = 20 + jsonBuf.length;
out.writeUInt32LE(newBin.length + binPad, p); out.writeUInt32LE(0x004e4942, p + 4);
newBin.copy(out, p + 8);
writeFileSync(outPath, out);
rmSync(tmp, { recursive: true, force: true });
console.log(`${inPath}: ${(glb.length / 1e6).toFixed(1)} MB → ${(total / 1e6).toFixed(1)} MB`);

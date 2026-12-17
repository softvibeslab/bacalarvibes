// Ensambla «CAV: un viaje al futuro» (video/viaje-al-futuro.mp4)
// Actos: hoy (vuelo) → morphs maqueta→foto → demos (arte) → Ken Burns renders → cierre.
// Requiere: titulos-futuro.mjs corrido; capturas en tools/comfy/capturas; fotos en assets/masterplan.
import { execSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const BASE = '/Users/rogergv/Documents/SoftvibesLab/BacalarVibes';
const T = '/tmp/bv-futuro';
const CAPS = `${BASE}/tools/comfy/capturas`;
const MP = `${BASE}/dashboard/assets/masterplan`;
const AU = `${BASE}/dashboard/assets/autosustentable`;
const DEMOS = `${BASE}/dashboard/assets/demos`;
mkdirSync(T, { recursive: true });
const ff = (args) => execSync(`ffmpeg -y -loglevel error ${args.replace(/\n\s*/g, ' ')}`, { stdio: ['ignore', 'inherit', 'inherit'] });
const segs = [];
let n = 0;
const seg = () => `${T}/s${String(n++).padStart(2, '0')}.mp4`;

// — Acto 1: hoy (intro del vuelo + rótulo)
let out = seg();
ff(`-t 8 -i ${BASE}/video/recorrido-final.mp4 -loop 1 -t 8 -i ${T}/f-hoy.png -filter_complex "
 [1]format=rgba,fade=t=in:st=1.2:d=0.8:alpha=1,fade=t=out:st=6.8:d=0.8:alpha=1[r];
 [0][r]overlay,fade=t=out:st=7.6:d=0.4[v]" -map "[v]" -an -t 8 -c:v libx264 -crf 19 -pix_fmt yuv420p ${out}`);
segs.push(out);

// — Acto 2: morphs maqueta → foto (mismo encuadre, crop idéntico 1280x720 → 1920x1080)
const MORPHS = ['nucleo-cav', 'orilla', 'campo', 'comunidad', 'predio-amplio'];
MORPHS.forEach((id, i) => {
  const rot = i === 0 ? `-loop 1 -t 7 -i ${T}/f-vision.png` : '';
  const rotF = i === 0 ? `;[m][2]overlay[v]` : `;[m]copy[v]`;
  out = seg();
  ff(`-loop 1 -t 3 -i ${CAPS}/${id}.png -loop 1 -t 4.2 -i ${MP}/${id}.jpg ${rot} -filter_complex "
   [0]crop=1280:720:0:0,scale=1920:1080,setsar=1[a];
   [1]scale=1920:1080,setsar=1[b];
   [a][b]xfade=transition=fade:duration=1.4:offset=2.2,fade=t=in:st=0:d=0.3,fade=t=out:st=5.5:d=0.3[m]${rotF}"
   -map "[v]" -an -r 24 -c:v libx264 -crf 19 -pix_fmt yuv420p ${out}`);
  segs.push(out);
});

// — Acto 3: vivir el arte (demos a pantalla completa con rótulo)
const DEM = [['zigurat', 7], ['torre', 7], ['atrio', 8], ['noche', 9]];
for (const [id, dur] of DEM) {
  out = seg();
  ff(`-i ${DEMOS}/${id}.mp4 -loop 1 -t ${dur} -i ${T}/z-${id}.png -filter_complex "
   [0]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=24:2[bg];
   [0]scale=1920:1080:force_original_aspect_ratio=decrease[fg];
   [bg][fg]overlay=(W-w)/2:(H-h)/2,trim=duration=${dur},setpts=PTS-STARTPTS[base];
   [1]format=rgba,fade=t=in:st=0.5:d=0.6:alpha=1[r];
   [base][r]overlay,fade=t=in:st=0:d=0.3,fade=t=out:st=${dur - 0.4}:d=0.4[v]"
   -map "[v]" -an -r 24 -c:v libx264 -crf 19 -pix_fmt yuv420p ${out}`);
  segs.push(out);
}

// — Acto 4: Ken Burns sobre los renders (3 bloques temáticos)
const BLOQUES = [
  ['f-conserva', ['santuario-orquideas', 'invernadero-orquidario', 'vivero-forestal', 'vista-aerea-predio']],
  ['f-produce', ['huerta-agrovoltaica', 'frutales-casa', 'apiario', 'captacion-agua', 'estanques-acuicola']],
  ['f-comunidad', ['milpa-maya', 'gallinero-movil', 'compostaje', 'biodigestor-energia', 'cocina-comunal', 'aula-selva']],
  ['f-orilla', ['cabanas-orilla', 'embarcadero', 'portal-acceso']],
];
for (const [rot, imgs] of BLOQUES) {
  imgs.forEach((img, i) => {
    out = seg();
    const dir = i % 2 ? `x='(iw-iw/zoom)*on/72':y=0` : `x=0:y='(ih-ih/zoom)*on/72'`;
    const rotIn = i === 0 ? `-loop 1 -t 3 -i ${T}/${rot}.png` : '';
    const rotF = i === 0 ? `;[k][1]overlay[v]` : `;[k]copy[v]`;
    ff(`-i ${AU}/${img}.jpg ${rotIn} -filter_complex "
     [0]scale=2688:1536,zoompan=z='1+0.08*on/72':${dir}:d=72:s=1920x1080:fps=24,
     fade=t=in:st=0:d=0.25,fade=t=out:st=2.75:d=0.25[k]${rotF}"
     -map "[v]" -an -t 3 -c:v libx264 -crf 19 -pix_fmt yuv420p ${out}`);
    segs.push(out);
  });
}

// — Acto 5: cierre (amanecer + ascenso con rótulo final)
out = seg();
ff(`-ss 4 -i ${DEMOS}/amanecer.mp4 -t 5 -filter_complex "
 [0]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fade=t=in:st=0:d=0.3,fade=t=out:st=4.6:d=0.4[v]"
 -map "[v]" -an -r 24 -c:v libx264 -crf 19 -pix_fmt yuv420p ${out}`);
segs.push(out);
out = seg();
ff(`-ss 62 -i ${BASE}/video/recorrido-final.mp4 -loop 1 -t 7 -i ${T}/f-cierre.png -filter_complex "
 [1]format=rgba,fade=t=in:st=0.8:d=0.9:alpha=1[r];[0][r]overlay,fade=t=in:st=0:d=0.4[v]"
 -map "[v]" -an -t 7 -c:v libx264 -crf 19 -pix_fmt yuv420p ${out}`);
segs.push(out);

// — concat
execSync(`printf "file '%s'\\n" ${segs.join(' ')} > ${T}/lista.txt`);
ff(`-f concat -safe 0 -i ${T}/lista.txt -c:v libx264 -crf 19 -pix_fmt yuv420p ${BASE}/video/viaje-al-futuro.mp4`);
console.log('FUTURO_LISTO');
execSync(`ls -lh ${BASE}/video/viaje-al-futuro.mp4`, { stdio: 'inherit' });

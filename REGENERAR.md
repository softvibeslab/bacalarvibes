# Panel de control — cómo cambiar y regenerar cada pieza

Todo el proyecto es regenerable. Cada sección dice **qué controla**, **qué archivo editas**
y **qué comando corres**. El atajo para todos los comandos es:

```bash
cd ~/Documents/SoftvibesLab/BacalarVibes
zsh tools/regenerar.sh <qué>      # renders | fotos | modelos | video | grade | todo
```

---

## 1. Renders de Autosustentable (las 10 imágenes IA)

| | |
| --- | --- |
| **Editas** | `tools/comfy/build-renders.py` → diccionario `RENDERS` (una línea por imagen: nombre → descripción de la escena en inglés). El estilo global está en `STYLE` y lo prohibido en `NEG`. |
| **Regeneras** | `zsh tools/regenerar.sh renders` (todas) o un solo render: `cd tools/comfy && python3 build-renders.py && comfy run --workflow jobs/<nombre>.json --wait` |
| **Sale en** | `dashboard/assets/autosustentable/<nombre>.jpg` |
| **Tiempo** | ~2.5 min por imagen |

**Tips de prompt**: describe la escena como foto aérea ("aerial view of..."), una sola idea
por render, y si algo sale mal agrégalo al `NEG`. Cambiar el `seed` (+1 en `build-renders.py`)
da otra variación con el mismo prompt.

## 2. Fotos del masterplan (maqueta → foto)

| | |
| --- | --- |
| **Editas** | `tools/models-kit/maqueta-a-foto.mjs` → lista `VISTAS`: cada entrada tiene cámara (`c`=centro lng/lat, `z`=zoom, `p`=pitch, `b`=rumbo) y su `prompt`. El `denoise: 0.55` del workflow controla cuánto "inventa" la IA (0.4 = fiel a la maqueta, 0.7 = más libre). |
| **Regeneras** | `zsh tools/regenerar.sh fotos` |
| **Sale en** | `~/ComfyUI/output/foto_<id>_*.png` (el script las copia a `dashboard/assets/masterplan/`) |
| **Tiempo** | ~3 min por vista |

## 3. Modelos 3D (el kit de 22 GLB)

| | |
| --- | --- |
| **Editas** | `tools/models-kit/build-models.mjs` → cada modelo es una función en `builders` (geometría con cajas/cilindros/cúpulas). La paleta de colores está arriba en `C`. |
| **Regeneras** | `zsh tools/regenerar.sh modelos` → abre `dashboard/modelos-preview.html` para aprobar |
| **Héroes Muse** | pídele a Claude que corra los `muse exec` de `tools/muse-3d/INSTRUCCIONES.md` (o córrelos tú); cualquier `.glb` que quede en `tools/muse-3d/` entra solo al regenerar modelos (aparece como `muse-<nombre>` en el visor). Los GLB de Muse pesan 10–20 MB: antes de ingerir, optimizar con `node tools/models-kit/optimize-glb.mjs entrada.glb salida.glb 1024 82` (~50% menos). Los héroes del mapa ya usan `muse-zigurat`, `muse-torre` y `muse-concertdome`. |
| **Tiempo** | segundos |

## 4. Posiciones, escalas y fases en el mapa

| | |
| --- | --- |
| **Editas** | `dashboard/js/sitios3d.js` — una línea por pieza: `lngLat` (dónde), `escala` (tamaño), `fase` (cuándo aparece: 1–4), `rot` (orientación), `label`. La ruta de las trajineras es `RUTA` al final. **Cuando Guillermo mande coordenadas, este es EL archivo.** |
| **Regeneras** | nada que correr — recarga `dashboard/vista3d.html` en el navegador |
| **Para usar un héroe Muse en el mapa** | cambia `model: 'zigurat'` por `model: 'muse-zigurat'` en su línea |

## 5. Luz, cielo y ambiente de la escena 3D

| | |
| --- | --- |
| **Editas** | `dashboard/vista3d.html` → función `escenaConLuces()` (colores/intensidad del sol y relleno), `sky:` en el estilo del mapa (colores del horizonte), `toneMappingExposure` (brillo global), y `conSombra` (opacidad de sombras). |
| **Regeneras** | recargar el navegador; para que entre al video → regrabar (sección 6) |

## 6. El video de recorrido

| | |
| --- | --- |
| **Guion de vuelo** | `tools/models-kit/record-recorrido.mjs` → lista `KEYS`: cada parada es `{t: segundo, c: [lng,lat], z: zoom, p: pitch, b: rumbo}`. Agrega/quita paradas o cambia tiempos; el último `t` define la duración total. `FPS` arriba. |
| **Títulos** | `tools/models-kit/titulos.mjs` (textos y tamaños del intro/cierre) |
| **Color grade** | `tools/models-kit/grade-video.sh` (contraste, saturación, balance atardecer, viñeta, tiempos de fundido) |
| **Regeneras** | `zsh tools/regenerar.sh video` (regraba ~15 min y aplica grade) · solo retocar color/títulos sin regrabar: `zsh tools/regenerar.sh grade` (~2 min + la pasada 48 fps) |
| **Sale en** | `video/recorrido-final.mp4`, `-vertical.mp4` (WhatsApp), `-48fps.mp4` |

## 6b. Terreno de la maqueta (canales, lagunas, plazas, caminos)

| | |
| --- | --- |
| **Editas** | `dashboard/js/sitios3d.js` → al final: `BV_CANALES` (polilíneas lng/lat + `ancho` en metros), `BV_LAGUNAS` y `BV_PLAZAS` (`c` centro + `r` radio), `BV_CAMINOS`. Cada uno con su `fase`. |
| **Regeneras** | nada — recarga `vista3d.html`; para el video → `regenerar.sh video` |

## 6c. Visita guiada (interactiva y video)

| | |
| --- | --- |
| **Interactiva** | botón «▶ Visita guiada» en `vista3d.html` → lista `TOUR` (título, descripción, cámara y `video` de `dashboard/assets/demos/`). Editas la lista y recargas. |
| **Video montado** | `video/visita-guiada.mp4`: intro del vuelo → por zona: acercamiento en maqueta + video real del concepto → cierre. Cámaras de acercamiento en `tools/models-kit/record-acercamientos.mjs` (`ZONAS`), títulos en `titulos-zonas.mjs`, montaje en `montar-visita.sh`. |
| **Regeneras** | `zsh tools/regenerar.sh visita` (~12 min) |

## 7. Textos y tarjetas de los dashboards

- `dashboard/index-regional.html` — sidebar por video (mío, edítalo con confianza)
- `dashboard/index.html` — versión clara (la edita también tu otra sesión IA; cambios chicos)
- `dashboard/vista3d.html` — HUD de la vista 3D (títulos, botones, fases)

## Recetas rápidas

- **«El render X no me gusta»** → edita su línea en `build-renders.py` (o solo súbele +1 al seed) → `regenerar.sh renders` (o el workflow suelto).
- **«El zigurat se ve muy chico/grande»** → `sitios3d.js`, su `escala` → recargar.
- **«Quiero el vuelo más lento sobre el núcleo»** → en `KEYS` separa más los `t` de esas paradas → `regenerar.sh video`.
- **«Más/menos atardecer»** → `escenaConLuces()` y/o el `colorbalance` de `grade-video.sh` → `regenerar.sh grade` (si solo fue grade) o `video` (si fue luz 3D).
- **«Llegaron las coordenadas de Guillermo»** → actualiza `lngLat` en `sitios3d.js` + los `c` de `KEYS` y `VISTAS` → `regenerar.sh video && regenerar.sh fotos`.

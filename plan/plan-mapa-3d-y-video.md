# Plan: mapa 3D con renders "ya construidos" + video de recorrido tipo dron

Fecha: 10 de diciembre de 2026
Objetivo: que `dashboard/index.html` y `dashboard/index-regional.html` muestren el proyecto completo en 3D sobre la vista satelital — cada pieza de los videos de `CAV_demos/` y del programa de `Autosustentabl/` como un modelo 3D "ya construido" sobre el predio, por etapas y animado — y al final generar un video de recorrido tipo dron que baje desde la vista satelital y recorra todo el proyecto.

> Todo sigue siendo ilustrativo hasta tener las coordenadas reales de Guillermo. El día que lleguen, solo se recolocan los anclajes (lat/lng) de cada modelo; nada más cambia.

---

## 0. Resultado del deep research de herramientas

### Motor de mapa 3D

| Opción | Qué da | Veredicto |
| --- | --- | --- |
| **MapLibre GL JS + three.js (custom layer)** | Satélite Esri (el mismo que ya usamos), cámara inclinable, globo para el zoom-out, modelos GLB vía `CustomLayerInterface` o el plugin `@dvt3d/maplibre-three-plugin`, `InstancedMesh` para repetir cabañas/frutales, y **grabación de video de la cámara en el navegador** (`maplibre-gl-video-export`, WebM/MP4 cuadro por cuadro). Sin cuenta, sin API key, sin límites de licencia. | **✅ Elegido** |
| CesiumJS + Cesium ion | glTF nativo, terreno mundial, `flyTo` cinematográfico. Pero el tier gratuito es **solo uso personal/no comercial** (15 GB/mes streaming) y este proyecto es comercial → $149/mes. Además el predio es plano (~6 m de elevación): el terreno 3D no aporta nada aquí. | Plan B |
| Google Photorealistic 3D Tiles | Fotogrametría real… solo en ciudades. En Quintana Roo cubre la zona hotelera de Cancún e Isla Mujeres; en Mahahual/Calderas caería a satélite plano. | Descartado |
| Leaflet (actual) | 2D puro, no soporta modelos 3D ni cámara inclinada. | Se reemplaza/convive |

**Decisión:** MapLibre GL JS + three.js. Terreno plano + satélite Esri + modelos GLB propios. Los dos index conservan su identidad (el regional oscuro "por video", el otro claro "clipboard") pero comparten el mismo motor 3D y el **mismo kit de modelos**, cargado desde `dashboard/models/`.

### Renders → modelos 3D

- **Generadores IA imagen→3D 2026**: Meshy 7.1 (mejor global, GLB ligero ~28k tris, 100 créditos gratis/mes), Tripo (rápido/low-poly), TRELLIS 2 y Hunyuan3D 2.1 (open source, pero exigen GPU NVIDIA 24 GB — **esta Mac no puede localmente**; vía Comfy Cloud sí es viable, el manual de comfy confirma soporte de 3D).
- **Clave del research**: estas IA brillan en objetos sueltos (una torre, una cúpula) y fallan en urbanismo completo. Y la mayoría de nuestras piezas son **primitivas geométricas**: zigurat = cajas escalonadas, cúpula geodésica = icosaedro, torre = cilindros apilados, cabañas = caja + cono de palapa, muelle = tablones sobre pilotes.

**Decisión — pipeline híbrido:**
1. **Kit procedural** (columna vertebral, garantizado): generar por código (script three.js/Node → export `.glb`) ~15 modelos low-poly estilo maqueta arquitectónica: zigurat, Atrio, Concert Dome, torre-mirador, cúpula-invernadero, Mercado de las Artes, cabañas de orilla, muelle+terraza, embarcadero, trajinera, casa entre frutales, colmenas, agrovoltaica, portal, helipad. Ligeros (<100 KB c/u), deterministas, con los colores/materiales extraídos de los renders de Zoran.
2. **Héroes IA** (2–3 piezas estrella): frames limpios del zigurat, la torre y el Concert Dome → ComfyUI (limpieza/vista ortogonal sobre fondo neutro) → imagen→3D (Comfy Cloud Hunyuan3D o Meshy free) → GLB optimizado. Si el resultado no supera al procedural, se descarta sin bloquear nada.

### Renders de Autosustentabl (no existen todavía)

Los PDF de `Autosustentabl/` describen el programa (orquídeas, apiario, frutales, agrovoltaica, sargablock) pero **sin renders**. Se generan con **ComfyUI** (skill comfy + manual ya disponible): un set de 8–10 renders con el mismo lenguaje visual de Zoran (surrealismo biológico, sargablock, selva), que alimentan (a) las tarjetas de los dashboards, (b) la texturización de los modelos, (c) los clips IA del video final.

### Video de recorrido

- **Ruta A — exacta y gratis**: path de cámara scriptado en MapLibre (space→satélite→predio→recorrido pieza por pieza con `flyTo`/interpolación), grabado cuadro por cuadro (`maplibre-gl-video-export` o Playwright + ffmpeg). Geografía 100 % real.
- **Ruta B — cinemática IA**: los mejores renders/keyframes → imagen-a-video con control de cámara (Seedance 2 / Kling 3 / Veo 3.1, disponibles como partner nodes en comfy; Veo 3.1 permite aerial/tracking + seed reproducible, Seedance 2 trae camera control y multi-shot). Tomas "a ras de dron" fotorrealistas de cada edificio.
- **Final**: corte híbrido con ffmpeg — descenso satelital real (Ruta A) intercalado con pasadas cinemáticas (Ruta B), música aparte si se quiere.

---

## 1. Etapas de ejecución

### Etapa 1 — Banco de assets (CAV_demos → imágenes y concepto)
- Extraer 8–10 frames por video con ffmpeg (ya hay 3 por video; faltan ángulos de cada edificio).
- Catalogar cada edificio/elemento con: nombre, video de origen, frame de referencia, geometría base, material (sargablock/madera/velaria/vidrio), paleta.
- Con ComfyUI: aislar cada edificio sobre fondo neutro (vista 3/4 y frontal) — insumo para los héroes IA y para las tarjetas.
- **Entregable:** `dashboard/assets/catalogo/` + `plan/catalogo-elementos.md` (tabla de las ~20 piezas).

### Etapa 2 — Renders de Autosustentabl con ComfyUI
- Leer los 4 PDF y extraer el programa visual.
- Generar con comfy (local o cloud según `server_info`): santuario de orquídeas con pasarela, invernadero-orquidario geodésico, apiario entre flores, huerta + agrovoltaica, franja de frutales con casa, cabañas de orilla con mirador de cristal, embarcadero de pilotes, vista aérea del predio completo. Mismo estilo que los renders de Zoran.
- **Entregable:** `dashboard/assets/autosustentable/*.jpg` (8–10 renders aprobados por Roger).

### Etapa 3 — Kit de modelos 3D
- Script `tools/build-models.mjs` (three.js + GLTFExporter en Node) que genera los ~15 GLB procedurales, estilo maqueta (low-poly, materiales planos + toques de los renders).
- En paralelo: 2–3 héroes vía imagen→3D (Comfy Cloud / Meshy free) → limpieza → `.glb`.
- **Entregable:** `dashboard/models/*.glb` + visor de control `dashboard/modelos-preview.html` para aprobarlos uno a uno.

### Etapa 4 — Motor 3D en los dos index
- Módulo compartido `dashboard/js/mapa3d.js`: MapLibre + custom layer three.js, anclajes lat/lng por pieza (los mismos del mapeo actual), iluminación de atardecer, sombras suaves.
- **Etapas del proyecto como capas**: control "Fase 0 → Fase 1 → Fase 2 → Fase 3-4" (del plan maestro ya escrito); los modelos de cada fase emergen con animación (scale-up + fade) al avanzar el slider.
- **Animación viva**: trajinera recorriendo la ruta del agua en loop, agua con shader sutil, rotación lenta opcional de cámara (modo "vitrina").
- `index-regional.html`: botón "Vista 3D" que alterna Leaflet ↔ MapLibre 3D conservando el sidebar por video (clic en elemento → `flyTo` 3D a su modelo). `index.html`: mismas piezas respetando el diseño claro de la otra sesión (riesgo: esa sesión sigue editándolo; se trabaja en módulo aparte para minimizar colisiones).
- **Entregable:** ambos dashboards en 3D, verificados con screenshots Playwright.

### Etapa 5 — Video de recorrido tipo dron
1. Guion de vuelo (~60–90 s): globo → zoom a la bahía de Chetumal → descenso al predio → portal → núcleo CAV (zigurat, Atrio, Concert Dome) → plaza y cúpula-invernadero → franja de orquídeas → orilla (muelle, cabañas, trajineras) → frutales/huerta/apiario → ascenso final con el predio completo al atardecer.
2. Render Ruta A: página `dashboard/recorrido.html` con el path de cámara + captura cuadro a cuadro → ffmpeg → `video/recorrido-satelital.mp4` (1080p, 30 fps).
3. Ruta B (opcional, mejora): 4–6 clips IA de 5–8 s (Seedance/Veo vía comfy partner nodes — **consume créditos, se confirma contigo antes de gastar**) a partir de los frames/renders.
4. Corte final con ffmpeg: `video/recorrido-final.mp4`.
- **Entregable:** video listo para WhatsApp del grupo (versión 16:9 y 9:16).

---

## 2. Orden, dependencias y puntos de control

```
Etapa 1 (frames+catálogo) ──┬─► Etapa 3 (modelos GLB) ─► Etapa 4 (mapa 3D) ─► Etapa 5 (video)
Etapa 2 (renders comfy)  ───┘                                   ▲
                                      coordenadas de Guillermo ─┘ (recolocación, no bloqueo)
```

Puntos donde Roger decide:
- **✔ Aprobar catálogo** (fin Etapa 1): qué piezas sí van.
- **✔ Aprobar renders de Autosustentabl** (fin Etapa 2).
- **✔ Aprobar kit de modelos** en el visor (fin Etapa 3) antes de integrarlos.
- **✔ Autorizar gasto de créditos** si se usa imagen→3D o video IA de paga (Ruta B / Comfy Cloud).
- **✔ Aprobar guion de vuelo** antes de renderizar el video.

## 3. Riesgos y mitigaciones
- **Mac sin GPU NVIDIA** → imagen→3D open source no corre local; se usa Comfy Cloud o Meshy free, y el kit procedural garantiza el resultado aunque la IA falle.
- **La otra sesión IA editando `index.html`** → el motor 3D vive en `dashboard/js/` y `dashboard/models/` (archivos nuevos); en `index.html` solo se inyecta un bloque pequeño y se re-verifica después.
- **Licencias**: Esri World Imagery permite uso en apps; se mantiene la atribución. Cesium ion se evita (tier gratis no comercial). Nada de screen-recording de Google Earth (sin derechos comerciales).
- **Peso**: kit low-poly total < 2 MB; los dashboards siguen abriendo como archivo local sin servidor.

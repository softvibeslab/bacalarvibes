# Guion — «CAV: un viaje al futuro» (~1:40)

Storytelling en 5 actos: de la selva virgen de hoy a la vida del CAV mañana.
La idea central es el **morph maqueta → realidad**: la cámara se detiene sobre la maqueta
3D y el mismo encuadre se funde a su versión fotorrealista (IA img2img) — literal «ver el futuro».

## Acto 1 · HOY (0:00–0:08)
Vuelo satelital desde la península (video recorrido ya graded, con título
«Cultural Artistic Village»). Rótulo: **«2026 · ~783 hectáreas de selva y costa en Costa Maya»**.
*Assets: video/recorrido-final.mp4 (intro).*

## Acto 2 · LA VISIÓN: maqueta → realidad (0:08–0:38)
Cuatro encuadres de la maqueta 3D que se funden a su foto del futuro (mismo ángulo):
1. Núcleo CAV (zigurat + torre + domo) → foto IA del pueblo entre selva
2. Orilla (cabañas palafito + trajineras) → foto IA del atardecer en la laguna
3. Campo (huerto + agrovoltaica) → foto IA de la granja orgánica
4. Predio amplio → foto IA de la reserva completa
Rótulo del acto: **«La visión: de la maqueta a la realidad»**.
*Assets: capturas de vista3d (?clean=1) + dashboard/assets/masterplan/*.jpg (regeneradas con la maqueta nueva).*

## Acto 3 · VIVIR EL ARTE (0:38–1:06)
Los conceptos CAV a pantalla completa (videos demo, 6–8 s c/u con rótulo):
zigurat de día → Torre de Babel → atrio interior (vertical con fondo difuminado) →
noche de trajineras y Concert Dome. Rótulo del acto: **«Vivir el arte»**.
*Assets: dashboard/assets/demos/{zigurat,torre,atrio,noche}.mp4.*

## Acto 4 · LA TIERRA QUE NOS SOSTIENE (1:06–1:30)
Ken Burns (paneo+zoom lento) sobre los renders de Autosustentable en 3 bloques:
- **«Conservación primero»**: santuario-orquideas, invernadero-orquidario, vista-aerea-predio
- **«Producción autosustentable»**: huerta-agrovoltaica, frutales-casa, apiario, estanques-acuicola
- **«La vida en la orilla»**: cabanas-orilla, embarcadero, portal-acceso
*Assets: dashboard/assets/autosustentable/*.jpg.*

## Acto 5 · EL REGRESO (1:30–1:40)
Amanecer brumoso (demo) fundido al ascenso final de la maqueta + disclaimer.
Rótulo de cierre: **«CAV · El futuro se construye hoy»**.
*Assets: demos/amanecer.mp4 + recorrido-final.mp4 (cola).*

---

## Producción
- **Versión gratis (esta)**: ffmpeg (zoompan, xfade, overlays PNG) + capturas Playwright.
  Regenerable con `zsh tools/regenerar.sh futuro`.
- **Versión premium (Higgsfield/Kling, requiere OK de gasto)**: animar con image-to-video
  los 4 morphs y 4 renders clave (8 clips de 5 s ≈ 70–100 créditos ≈ **$4–6 USD**).
  Los clips sustituirían los Ken Burns del Acto 4 y darían movimiento real
  (gente caminando, agua, hojas) a las fotos del Acto 2. Pendiente: conectar el MCP
  de Higgsfield y aprobación explícita del costo.
- Sin audio por ahora (los demos traen audio de WhatsApp desparejo); si quieres,
  siguiente paso es una pista musical libre de derechos.

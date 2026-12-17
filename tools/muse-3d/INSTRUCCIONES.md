# Generar los héroes 3D con Muse Code

Muse Code (lo tienes instalado, suscripción activa) genera mallas 3D **texturizadas** desde imagen —
el salto de calidad que el kit procedural no da. Yo no puedo lanzarlo por ti (requiere tu permiso),
pero es un comando por modelo. Cada generación cuenta contra tu ventana de uso (~30 por 5 h).

## Cómo

Desde esta carpeta (`tools/muse-3d/`), corre uno por uno:

```bash
cd ~/Documents/SoftvibesLab/BacalarVibes/tools/muse-3d

muse exec "Here is zigurat-ref.jpg, a concept render of a stepped circular ziggurat (Academia de los 7 Artes): stacked cylindrical tiers of sandy limestone with arched arcades and lush green terraces on each level. Use your 3D model generation tool (Pro tier if available) to create a textured 3D model of just the ziggurat building, no surroundings, and save it in this directory as zigurat.glb"

muse exec "Here is torre-ref.jpg, a night render of Torre de Babel: a truncated cone tower of warm stone, 7 visible levels of arched windows glowing warm, rooftop garden. Use your 3D model generation tool (Pro tier) to create a textured 3D model of just the tower, no surroundings, and save it as torre.glb"

muse exec "Here is concertdome-ref.jpg, a night render of the Concert Dome: a geodesic glass half-dome glowing blue, with a rectangular stage mouth opening toward water. Use your 3D model generation tool (Pro tier) to create a textured 3D model of just the dome building with its stage opening, no surroundings, and save it as concertdome.glb"
```

(Las imágenes de referencia ya están copiadas aquí; faltan torre-ref y concertdome-ref → están en
`dashboard/assets/catalogo/heroes/`, cópialas si Muse las pide.)

## Después

Avísame (o corre tú):

```bash
cd ../models-kit && node build-models.mjs
```

El script recoge **cualquier `.glb` de esta carpeta**, lo empaqueta como `muse-<nombre>` en
`models-data.js`, y aparece al final de la lista del visor (`dashboard/modelos-preview.html`),
ya normalizado (escala y piso automáticos). Si te gusta más que la versión maqueta, yo lo
cambio en el mapa 3D y regrabamos el video.

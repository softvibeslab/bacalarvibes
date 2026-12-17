# Catálogo de elementos — CAV_demos + Autosustentable → kit 3D

Fecha: 10 dic 2026 · Fuente: 54 frames en `dashboard/assets/catalogo/frames/` (9 por video)
Regla del grupo: **todo se adapta dentro de las ~783 ha del predio; nada va a suelo urbano.** Cada pieza lista su versión render (lo que muestra el video) y su versión adaptada (lo que se modela y construye).

## Paleta maestra (extraída de los renders)

| Uso | Color | Hex aprox. |
| --- | --- | --- |
| Sargablock / piedra arena | beige cálido | `#c9b28a` |
| Vegetación en fachadas y terrazas | verde selva | `#4a7c45` |
| Agua / canales | turquesa | `#2fa6a0` |
| Paneles solares | azul profundo | `#1e3a5f` |
| Vidrio / cúpulas | celeste translúcido | `#a8d8e8` con opacidad 0.35 |
| Velarias / tenso-estructuras | blanco hueso | `#f2ede3` |
| Trajineras | rojo `#d64545` / amarillo `#e8b931` / azul `#3568b0` |
| Luz nocturna (video 4) | ámbar | `#ffb347` |

## A. Piezas CAV (de los 6 videos) — SÍ se modelan

| # | Pieza | Video / frame ref | Geometría base (GLB procedural) | Versión adaptada que se modela | Anclaje (lat, lng) | Fase |
| - | --- | --- | --- | --- | --- | --- |
| 1 | **Zigurat «Academia de los 7 Artes»** | V1 `11-28_00-51_f2` | 4 tambores cilíndricos escalonados con arcadas (array de arcos), terrazas verdes, mural en un costado | 7 niveles del render → 3–4 niveles de sargablock | 18.6712, -87.9878 | 2 |
| 2 | **Atrio de las Artes** | V2 `11-28_07-42_f8` | Cilindro hueco 2 niveles, óculo geodésico de vidrio, balcones curvos con jardineras | 4–5 pisos del render → patio de 2 niveles; conserva los 9 locales (pinturas, cerámica, galería, Café de los 7 Artes, cafetería-librería, Bar Artesano, restaurante creativo, librería, escuela-taller) | 18.6710, -87.9883 | 3 |
| 3 | **Torre de Babel / torre-mirador** | V3 `11-30_08-48_f0`, V4 `_f7` | Cono truncado con retícula de nichos vegetados (instancias de arcos), remate verde con paneles | ~15 niveles del render → torre-mirador de 4 niveles | 18.6718, -87.9870 | 3 |
| 4 | **Concert Dome (anfiteatro)** | V3 `_f8`, V4 `21-43_f4` | Media esfera geodésica (icosaedro) + boca de escenario rectangular frente al agua, gradas radiales | Cúpula cerrada → anfiteatro abierto con velaria geodésica parcial | 18.6721, -87.9856 | 2 |
| 5 | **Cúpula-invernadero (orquidario UMA)** | V3 `_f0` (dcha.), V5 `21-44_f7` | Esfera geodésica ~3/4 de vidrio sobre anillo de piedra | Igual al render, uso = propagación de orquídeas con registro UMA | 18.6750, -87.9907 | 1 |
| 6 | **Mercado de las Artes (retail orgánico)** | V1 `_f8`, V3 `_f6` | Volúmenes curvos tipo hoja 1–2 niveles, techos con franjas de paneles solares | Mall del render → mercado-patio de 1–2 niveles | 18.6708, -87.9868 | 2 |
| 7 | **Puente atirantado peatonal** | V1 `_f4` | Mástil inclinado + abanico de cables + tablero curvo | Se conserva como pasarela escultórica (firma de Zoran) | 18.6702, -87.9890 | 2 |
| 8 | **Puente de arco** | V5 `_f4` | Doble arco cruzado + tablero suspendido | Pasarela secundaria sobre el canal natural | 18.6697, -88.0040 | 2 |
| 9 | **Ruta de trajineras** (animada) | V1, V4 | Barca plana + arco decorado (toldo) — 1 GLB instanciado ×6, colores vivos; se mueve en loop | Sobre agua existente, sin dragar (art. 60 TER) | polyline orilla | 2 |
| 10 | **Malecón gastronómico / terraza** | V4 `_f4` | Plataforma de madera + pérgolas + sombrillas + guirnaldas de luces | Malecón urbano → terraza de madera junto al embarcadero | 18.6665, -88.0085 | 2 |
| 11 | **Torre-hotel → cabañas de orilla** | V5 `_f1` | Caja elevada sobre pilotes + cono de palapa + deck con piso de cristal — GLB instanciado ×5 | Torre de balcones → 5 cabañas dispersas con mirador de cristal | 18.6610, -88.0000 | 2 |
| 12 | **Pabellones-domo (aldea de artistas)** | V5 `_f4` | Domos bajos achatados con claraboya + techo verde — instanciado ×6 | Campo de domos del render → aldea dispersa CAV Semilla | 18.6698, -87.9847 | 3 |
| 13 | **Muelle de pilotes + embarcadero** | V6 `12-09_f8` (rescate) | Pasarela de tablones sobre pilotes + T final + palapa | Marina → embarcadero ligero (ZOFEMAT + MIA) | 18.6690, -88.0055 | 1 |
| 14 | **Helipad de emergencia** | V6 `_f2` (rescate) | Disco con H + aro de luces | 8 helipuertos del render → 1, solo emergencias | 18.6745, -87.9825 | 1 |
| 15 | **Portal + estacionamiento verde** | V6 (rescate) | Arco CAV de sargablock + bolsa de autos con sombra de árboles (grid permeable) | Estacionamientos masivos → una bolsa en el acceso | 18.6693, -87.9763 | 1 |

## B. Piezas Autosustentable (programa de Guillermo + PDFs) — SÍ se modelan

| # | Pieza | Fuente | Geometría base | Anclaje | Fase |
| - | --- | --- | --- | --- | --- |
| 16 | **Santuario de orquídeas + pasarela elevada** | audio 6 dic, 50 ha | Franja de dosel (billboard de árboles instanciados) + pasarela zigzag sobre pilotes | franja 18.672–18.676, -87.994 | 1 |
| 17 | **Apiario** | audio 6 dic | Cajones de colmena (cubos apilados) ×12 bajo sombra | 18.6672, -87.9815 | 1 |
| 18 | **Huerta orgánica + agrovoltaica** | audio + PDF autosustentabilidad | Bancales en franjas + pérgolas de paneles elevados (cultivo abajo) | 18.6660, -87.9845 | 2 |
| 19 | **Franja de frutales + casa** | audio 6 dic, 100 ha | Grid de árboles bajos (instanciado) con surcos para camioneta + casa de sargablock al centro | banda sur, casa 18.6585, -87.9820 | 2 |
| 20 | **Criadero acuícola en tierra** | audio (tilapia/camarón) | Estanques circulares elevados + bodega | 18.6640, -87.9800 | 4 (condicionado a MIA) |

## C. Elementos del video 6 que NO se modelan (sin sitio en el predio)

Lagunas dragadas y edificios-isla con helipad en azotea, 2 arenas/estadios (coliseo y domo blanco), autopista elevada, retícula urbana, estacionamientos masivos, 7 de los 8 helipuertos. Quedan documentados aquí y en los dashboards como «✕ sin sitio» — son incompatibles con la Reserva Santuario del Manatí.

## Notas para la Etapa 3 (kit GLB)

- Todos los modelos en estilo **maqueta low-poly**: materiales planos de la paleta maestra, sin texturas pesadas; < 100 KB por pieza; instancias para trajineras, cabañas, domos, colmenas y frutales.
- Candidatos a **héroe IA** (imagen→3D): zigurat (f2 de V1), Torre de Babel (f7 de V4 — vista frontal nocturna limpia), Concert Dome (f4 de V4).
- Escala vertical: exagerar ×1.3 la altura para legibilidad a zoom 15–16 (truco estándar de maqueta urbana).
- Fases en el mapa: Fase 1 = conservación + accesos ligeros (5 piezas), Fase 2 = núcleo CAV + orilla (9), Fase 3 = academias + aldea (4), Fase 4 = acuícola condicionada (1).

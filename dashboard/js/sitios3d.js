// Colocación de los modelos 3D en el predio (hipótesis Calderas de Barlovento).
// Coordenadas [lng, lat] — se recolocan cuando Guillermo mande los vértices reales.
// fase: 1 conservación/accesos · 2 núcleo CAV + orilla · 3 academias/aldea · 4 condicionado MIA
(function () {
  const S = [];
  const add = (o) => S.push(o);

  // ---------- Fase 1 ----------
  add({ id: 'pasarela', model: 'pasarela', lngLat: [-87.994, 18.674], escala: 3.2, fase: 1, rot: 0.5, label: 'Pasarela del santuario de orquídeas' });
  add({ id: 'invernadero', model: 'invernadero', lngLat: [-87.9907, 18.675], escala: 2.6, fase: 1, rot: 0, label: 'Invernadero-orquidario (UMA)' });
  add({ id: 'apiario', model: 'colmenas', lngLat: [-87.9815, 18.6672], escala: 3.2, fase: 1, rot: 0.3, label: 'Apiario' });
  add({ id: 'muelle', model: 'muelle', lngLat: [-88.0055, 18.669], escala: 2.6, fase: 1, rot: Math.PI, label: 'Muelle y embarcadero' });
  add({ id: 'helipad', model: 'helipad', lngLat: [-87.9825, 18.6745], escala: 2.4, fase: 1, rot: 0, label: 'Helipuerto de emergencia' });
  add({ id: 'portal', model: 'portal', lngLat: [-87.9763, 18.6693], escala: 2.8, fase: 1, rot: 1.2, label: 'Portal de acceso CAV' });
  // selva de acento (parches Quaternius CC0 texturizados + ceibas)
  add({ id: 'selva1', model: 'muse-selva', lngLat: [-87.9935, 18.6732], escala: 2.6, fase: 1, rot: 0, cluster: { n: 6, radio: 140 } });
  add({ id: 'selva2', model: 'muse-selva', lngLat: [-87.9952, 18.6752], escala: 2.6, fase: 1, rot: 1, cluster: { n: 5, radio: 120 } });
  add({ id: 'selva3', model: 'muse-selva', lngLat: [-87.984, 18.673], escala: 2.6, fase: 1, rot: 0, cluster: { n: 7, radio: 160 } });
  add({ id: 'selva4', model: 'muse-selva', lngLat: [-87.9915, 18.6675], escala: 2.6, fase: 1, rot: 2, cluster: { n: 6, radio: 140 } });
  add({ id: 'selva5', model: 'muse-selva', lngLat: [-87.9785, 18.6655], escala: 2.6, fase: 1, rot: 1, cluster: { n: 5, radio: 120 } });
  add({ id: 'selva6', model: 'muse-selva', lngLat: [-87.998, 18.664], escala: 2.6, fase: 1, rot: 3, cluster: { n: 6, radio: 150 } });
  add({ id: 'ceibas1', model: 'muse-ceiba', lngLat: [-87.9918, 18.6742], escala: 2.6, fase: 1, rot: 0, cluster: { n: 4, radio: 80 } });
  add({ id: 'ceibas2', model: 'muse-ceiba', lngLat: [-87.981, 18.669], escala: 2.6, fase: 1, rot: 2, cluster: { n: 5, radio: 110 } });
  // palmeras (orilla, lagunas, explanada y muelle)
  add({ id: 'palmas-muelle', model: 'muse-palma2', lngLat: [-88.0052, 18.6693], escala: 2.6, fase: 1, rot: 0, cluster: { n: 5, radio: 60 } });
  add({ id: 'palmas-orilla', model: 'muse-palma1', lngLat: [-88.0018, 18.6622], escala: 2.6, fase: 2, rot: 1, cluster: { n: 10, radio: 95 } });
  add({ id: 'palmas-laguna', model: 'muse-palma1', lngLat: [-87.9891, 18.6724], escala: 2.6, fase: 2, rot: 2, cluster: { n: 7, radio: 58 } });
  add({ id: 'palmas-plaza', model: 'muse-palma2', lngLat: [-87.9862, 18.6709], escala: 2.6, fase: 2, rot: 3, cluster: { n: 6, radio: 72 } });

  // rocas de costa y acentos florales (Ultimate Stylized Nature, CC0)
  add({ id: 'rocas-muelle', model: 'muse-roca2', lngLat: [-88.0058, 18.6687], escala: 2.4, fase: 1, rot: 0.4, cluster: { pts: [[0, 0], [28, 12], [55, -6]] } });
  add({ id: 'rocas-orilla', model: 'muse-roca1', lngLat: [-88.0032, 18.6608], escala: 2.4, fase: 1, rot: 1.1, cluster: { pts: [[0, 0], [35, 20], [70, 5], [100, 30]] } });
  add({ id: 'rocas-laguna', model: 'muse-roca3', lngLat: [-87.9898, 18.6727], escala: 2.2, fase: 1, rot: 2, cluster: { pts: [[0, 0], [22, 14]] } });
  add({ id: 'flores-orquideas', model: 'muse-flores1', lngLat: [-87.9931, 18.6744], escala: 2.6, fase: 1, rot: 0, cluster: { n: 9, radio: 95 } });
  add({ id: 'flores-pasarela', model: 'muse-flores2', lngLat: [-87.9941, 18.6737], escala: 2.6, fase: 1, rot: 1, cluster: { n: 7, radio: 70 } });
  add({ id: 'arbustos-nucleo', model: 'muse-arbusto', lngLat: [-87.9866, 18.6716], escala: 2.4, fase: 2, rot: 0, cluster: { n: 8, radio: 85 } });
  add({ id: 'arbustos-portal', model: 'muse-arbusto', lngLat: [-87.9766, 18.6696], escala: 2.4, fase: 1, rot: 2, cluster: { n: 5, radio: 48 } });

  // ---------- Fase 2 ----------
  add({ id: 'zigurat', model: 'muse-zigurat', lngLat: [-87.9878, 18.6712], escala: 3.4, fase: 2, rot: -0.4, label: 'Zigurat · Academia de los 7 Artes' });
  add({ id: 'mercado', model: 'mercado', lngLat: [-87.9868, 18.6708], escala: 2.8, fase: 2, rot: 0.8, label: 'Mercado de las Artes' });
  add({ id: 'concert', model: 'muse-concertdome', lngLat: [-87.9856, 18.6721], escala: 3.2, fase: 2, rot: 2.2, label: 'Anfiteatro «Concert Dome»' });
  add({ id: 'puente1', model: 'puente-atirantado', lngLat: [-87.989, 18.6702], escala: 2.3, fase: 2, rot: 0.9, label: 'Pasarela atirantada' });
  add({ id: 'puente2', model: 'puente-arco', lngLat: [-88.004, 18.6697], escala: 2.3, fase: 2, rot: 0.4, label: 'Puente de arco' });
  add({ id: 'terraza', model: 'terraza', lngLat: [-88.0085, 18.6665], escala: 2.4, fase: 2, rot: -0.6, label: 'Terraza del atardecer' });
  add({ id: 'cabanas', model: 'cabana', lngLat: [-88.0, 18.661], escala: 2.4, fase: 2, rot: 0, label: 'Cabañas de orilla', cluster: { pts: [[0, 0], [90, 40], [185, 15], [270, 60], [360, 30]] } });
  add({ id: 'huerta', model: 'agrovoltaica', lngLat: [-87.9845, 18.666], escala: 3.0, fase: 2, rot: 0.2, label: 'Huerta + agrovoltaica', cluster: { pts: [[0, 0], [45, 25]] } });
  add({ id: 'casa', model: 'casa-frutales', lngLat: [-87.982, 18.6585], escala: 2.7, fase: 2, rot: 0.6, label: 'Casa entre frutales' });
  add({ id: 'frutales', model: 'arbol-frutal', lngLat: [-87.982, 18.6598], escala: 2.4, fase: 2, rot: 0, grid: { cols: 9, rows: 5, paso: 26 } });

  // ---------- Fase 3 ----------
  add({ id: 'torre', model: 'muse-torre', lngLat: [-87.987, 18.6718], escala: 3.2, fase: 3, rot: 0, label: 'Torre-mirador (Torre de Babel)' });
  add({ id: 'atrio', model: 'atrio', lngLat: [-87.9883, 18.671], escala: 3.0, fase: 3, rot: 0.5, label: 'Atrio de las Artes' });
  add({ id: 'aldea', model: 'domo', lngLat: [-87.9847, 18.6698], escala: 2.7, fase: 3, rot: 0, label: 'Aldea de artistas', cluster: { pts: [[0, 0], [55, 30], [115, -10], [80, 85], [160, 55], [25, 110]] } });

  // ---------- Comunidad Autosustentable · ampliación sur/sureste ----------
  // corredor agrícola entre la casa de frutales y el portal (fase 2-3)
  add({ id: 'agrovoltaica2', model: 'agrovoltaica', lngLat: [-87.9838, 18.6628], escala: 3.0, fase: 2, rot: 0.9, label: 'Agrovoltaica II', cluster: { pts: [[0, 0], [48, 22], [96, 8]] } });
  add({ id: 'frutales2', model: 'arbol-frutal', lngLat: [-87.9789, 18.6586], escala: 2.4, fase: 2, rot: 0.3, grid: { cols: 8, rows: 6, paso: 26 } });
  add({ id: 'aldea-agricola', model: 'casa-frutales', lngLat: [-87.9802, 18.6571], escala: 2.5, fase: 3, rot: 1.1, label: 'Aldea agrícola', cluster: { pts: [[0, 0], [85, 35], [170, 10]] } });
  add({ id: 'colmenas2', model: 'colmenas', lngLat: [-87.9772, 18.6612], escala: 3.0, fase: 2, rot: 0.8, label: 'Apiario II · miel melipona' });
  add({ id: 'vivero', model: 'invernadero', lngLat: [-87.9806, 18.6556], escala: 2.5, fase: 2, rot: 0.4, label: 'Vivero forestal · reforestación', cluster: { pts: [[0, 0], [62, 18]] } });
  add({ id: 'cocina-comunal', model: 'mercado', lngLat: [-87.9808, 18.6605], escala: 2.6, fase: 2, rot: 0.2, label: 'Cocina comunal' });
  add({ id: 'aula-selva', model: 'domo', lngLat: [-87.9833, 18.6577], escala: 2.6, fase: 2, rot: 0.6, label: 'Aula en la selva' });
  add({ id: 'biodigestor', model: 'domo', lngLat: [-87.9776, 18.6636], escala: 2.2, fase: 3, rot: 0, label: 'Biodigestor + energía', cluster: { pts: [[0, 0], [38, 14]] } });
  add({ id: 'cisternas', model: 'estanques', lngLat: [-87.9766, 18.6656], escala: 2.3, fase: 2, rot: 0.9, label: 'Captación de agua de lluvia' });
  add({ id: 'gallineros', model: 'cabana', lngLat: [-87.9775, 18.6595], escala: 1.5, fase: 2, rot: 0.5, label: 'Gallineros móviles', cluster: { pts: [[0, 0], [45, 20], [90, -10]] } });
  add({ id: 'milpa-sombra', model: 'arbol-frutal', lngLat: [-87.9786, 18.6625], escala: 2.2, fase: 2, rot: 0, cluster: { n: 5, radio: 75 } });
  add({ id: 'milpa', model: 'muse-arbusto', lngLat: [-87.9783, 18.663], escala: 2.2, fase: 2, rot: 0, label: 'Milpa maya', cluster: { n: 4, radio: 40 } });
  add({ id: 'compostaje', model: 'muse-roca1', lngLat: [-87.9792, 18.6567], escala: 2.0, fase: 3, rot: 1, label: 'Patio de compostaje', cluster: { pts: [[0, 0], [18, 10]] } });

  // ---------- Sector agrícola oeste (ampliación 2: aldea productiva) ----------
  add({ id: 'agrovoltaica3', model: 'agrovoltaica', lngLat: [-87.987, 18.6586], escala: 3.0, fase: 2, rot: 0.4, label: 'Agrovoltaica III', cluster: { pts: [[0, 0], [48, 20], [96, 40]] } });
  add({ id: 'frutales3', model: 'arbol-frutal', lngLat: [-87.9863, 18.6562], escala: 2.4, fase: 2, rot: 0.1, grid: { cols: 7, rows: 5, paso: 26 } });
  add({ id: 'aldea2', model: 'casa-frutales', lngLat: [-87.9887, 18.6556], escala: 2.5, fase: 3, rot: 0.3, label: 'Aldea productiva oeste', cluster: { pts: [[0, 0], [80, 30], [160, -5], [95, 95]] } });
  add({ id: 'colmenas3', model: 'colmenas', lngLat: [-87.9852, 18.6572], escala: 2.9, fase: 2, rot: 1.4, label: 'Apiario III' });
  add({ id: 'estanques2', model: 'estanques', lngLat: [-87.9895, 18.6578], escala: 2.4, fase: 4, rot: 0.8, label: 'Acuaponía oeste (condicionada)' });
  add({ id: 'cabana-talleres', model: 'cabana', lngLat: [-87.9878, 18.6568], escala: 2.2, fase: 3, rot: 0.9, label: 'Talleres rurales', cluster: { pts: [[0, 0], [55, 25]] } });
  add({ id: 'hortalizas-portal', model: 'muse-arbusto', lngLat: [-87.9753, 18.667], escala: 2.3, fase: 2, rot: 0, label: 'Hortalizas del portal', cluster: { n: 6, radio: 55 } });
  add({ id: 'selva8', model: 'muse-selva', lngLat: [-87.9898, 18.6562], escala: 2.6, fase: 1, rot: 1, cluster: { n: 5, radio: 120 } });
  add({ id: 'palmas-aldea2', model: 'muse-palma1', lngLat: [-87.9884, 18.6549], escala: 2.6, fase: 2, rot: 2, cluster: { n: 5, radio: 60 } });
  add({ id: 'flores-oeste', model: 'muse-flores2', lngLat: [-87.9856, 18.6578], escala: 2.6, fase: 2, rot: 1, cluster: { n: 5, radio: 50 } });
  // vegetación de acento de la zona agrícola
  add({ id: 'selva7', model: 'muse-selva', lngLat: [-87.9772, 18.6575], escala: 2.6, fase: 1, rot: 2, cluster: { n: 5, radio: 130 } });
  add({ id: 'palmas-aldea', model: 'muse-palma2', lngLat: [-87.9807, 18.6598], escala: 2.6, fase: 2, rot: 1, cluster: { n: 6, radio: 70 } });
  add({ id: 'arbustos-milpa', model: 'muse-arbusto', lngLat: [-87.9786, 18.6618], escala: 2.4, fase: 2, rot: 1, cluster: { n: 6, radio: 60 } });
  add({ id: 'flores-aldea', model: 'muse-flores1', lngLat: [-87.9798, 18.6581], escala: 2.6, fase: 2, rot: 2, cluster: { n: 6, radio: 55 } });

  // ---------- Fase 4 ----------
  add({ id: 'estanques', model: 'estanques', lngLat: [-87.98, 18.664], escala: 2.5, fase: 4, rot: 0.3, label: 'Criadero acuícola (condicionado a MIA)' });

  // Ruta de trajineras (animada) — sobre el agua existente, de sur a norte
  const RUTA = [[-88.0105, 18.6575], [-88.0085, 18.660], [-88.007, 18.6635], [-88.0085, 18.6665], [-88.006, 18.669], [-88.004, 18.668]];

  // ---------- Terreno de la maqueta: canales, lagunas, plazas y caminos ----------
  // (el look de canales turquesa serpenteantes de los videos CAV)
  window.BV_CANALES = [
    { fase: 2, ancho: 18, pts: [ // canal principal: de la bahía al núcleo, rodeándolo
      [-88.0045, 18.6685], [-88.0005, 18.6695], [-87.996, 18.6688], [-87.992, 18.6698],
      [-87.9895, 18.6708], [-87.9885, 18.6722], [-87.9868, 18.6727], [-87.9852, 18.6716],
      [-87.9857, 18.6703], [-87.987, 18.6698]] },
    { fase: 2, ancho: 12, pts: [ // brazo sur hacia la huerta y los frutales
      [-87.987, 18.6698], [-87.9856, 18.6681], [-87.9845, 18.6668], [-87.9833, 18.6655], [-87.9823, 18.6642]] },
    { fase: 2, ancho: 9, pts: [ // acequia de riego: baja a la zona agrícola ampliada
      [-87.9823, 18.6642], [-87.9812, 18.6628], [-87.9804, 18.6612], [-87.9797, 18.6598], [-87.9793, 18.6585], [-87.9798, 18.6572]] },
    { fase: 2, ancho: 7, pts: [ // ramal este: milpa, apiario II y cisternas
      [-87.9804, 18.6612], [-87.979, 18.6616], [-87.9776, 18.662], [-87.9768, 18.6638], [-87.9764, 18.6652]] },
    { fase: 2, ancho: 8, pts: [ // ramal oeste: del vivero a la aldea productiva
      [-87.9798, 18.6572], [-87.9815, 18.6565], [-87.9838, 18.656], [-87.986, 18.6565], [-87.9882, 18.6572], [-87.9895, 18.6578]] },
    { fase: 1, ancho: 10, pts: [ // arroyo natural de la franja de orquídeas
      [-87.9955, 18.676], [-87.9938, 18.6748], [-87.9922, 18.674], [-87.9908, 18.6745]] },
  ];
  window.BV_LAGUNAS = [
    { fase: 2, c: [-87.9893, 18.6721], r: 42 },  // laguna del núcleo (junto a la torre)
    { fase: 2, c: [-88.0022, 18.6615], r: 55 },  // laguna de la orilla (cabañas)
    { fase: 1, c: [-87.9925, 18.6742], r: 48 },  // cenote/laguna natural de orquídeas
  ];
  window.BV_PLAZAS = [
    { fase: 2, c: [-87.9864, 18.6712], r: 62 },  // explanada central del CAV
    { fase: 1, c: [-87.9763, 18.6693], r: 34 },  // plaza del portal de acceso
    { fase: 2, c: [-87.9808, 18.6605], r: 44 },  // plaza agrícola (cocina comunal)
  ];
  window.BV_CAMINOS = [
    { fase: 1, ancho: 6, pts: [[-87.9763, 18.6693], [-87.979, 18.67], [-87.982, 18.6706], [-87.985, 18.6712], [-87.9864, 18.6712]] },
    { fase: 2, ancho: 5, pts: [[-87.9864, 18.6712], [-87.99, 18.67], [-87.994, 18.6692], [-87.998, 18.6675], [-88.0, 18.661]] },
    { fase: 2, ancho: 5, pts: [[-87.9864, 18.6712], [-87.9848, 18.668], [-87.9838, 18.666], [-87.982, 18.66]] },
    { fase: 2, ancho: 5, pts: [ // circuito agrícola: cocina comunal → aldea → vivero → frutales II
      [-87.982, 18.66], [-87.9808, 18.6605], [-87.9802, 18.6589], [-87.9802, 18.6571], [-87.9806, 18.6556]] },
    { fase: 2, ancho: 4, pts: [ // vereda este: milpa → apiario II → cisternas → portal
      [-87.9808, 18.6605], [-87.9789, 18.661], [-87.9772, 18.6612], [-87.9766, 18.6632], [-87.9766, 18.6656], [-87.9763, 18.6693]] },
    { fase: 2, ancho: 5, pts: [ // camino oeste: vivero → talleres → aldea productiva
      [-87.9806, 18.6556], [-87.983, 18.6555], [-87.9855, 18.6558], [-87.9878, 18.6568], [-87.9887, 18.6556]] },
  ];
  // parcelas de cultivo (rectángulos con surcos): w/h en metros, rot en radianes
  window.BV_PARCELAS = [
    { fase: 2, c: [-87.9786, 18.6625], w: 170, h: 120, rot: 0.25, color: 0x8fb45f, surco: 0x6d9448 }, // milpa maya (maíz-frijol-calabaza)
    { fase: 2, c: [-87.9801, 18.6635], w: 110, h: 80, rot: 0.25, color: 0xa9c37a, surco: 0x86a35c },  // milpa joven
    { fase: 2, c: [-87.9775, 18.6595], w: 150, h: 100, rot: -0.2, color: 0x9ec46d, surco: 0x7da551 }, // pastizal del gallinero móvil
    { fase: 3, c: [-87.9789, 18.6567], w: 90, h: 65, rot: 0.5, color: 0x8d7a55, surco: 0x74643f },    // patio de compostaje
    { fase: 2, c: [-87.9812, 18.6558], w: 120, h: 80, rot: 0.4, color: 0x9fbf74, surco: 0x81a35a },   // camas del vivero forestal
    { fase: 2, c: [-87.9846, 18.6641], w: 130, h: 90, rot: 0.9, color: 0x95b968, surco: 0x77994e },   // huerta bajo agrovoltaica II
    { fase: 2, c: [-87.9762, 18.6622], w: 110, h: 85, rot: 0.1, color: 0xb3c86f, surco: 0x93a854 },   // hortalizas junto al apiario II
    { fase: 3, c: [-87.9824, 18.6588], w: 120, h: 85, rot: 0.7, color: 0x89b258, surco: 0x6c9342 },   // forraje de la aldea agrícola
    // sector oeste: aldea productiva
    { fase: 2, c: [-87.9866, 18.659], w: 150, h: 100, rot: 0.4, color: 0x92b761, surco: 0x74984a },   // huerta bajo agrovoltaica III
    { fase: 2, c: [-87.9847, 18.6565], w: 130, h: 90, rot: 0.1, color: 0xa5c276, surco: 0x87a55c },   // milpa oeste
    { fase: 3, c: [-87.9884, 18.6565], w: 100, h: 70, rot: 0.3, color: 0x9ec46d, surco: 0x7da551 },   // pastizal de la aldea oeste
    { fase: 2, c: [-87.9833, 18.6548], w: 120, h: 80, rot: -0.15, color: 0xb0c56e, surco: 0x90a653 }, // hortalizas del camino oeste
    { fase: 2, c: [-87.9752, 18.6672], w: 90, h: 70, rot: 0.6, color: 0xaac474, surco: 0x8aa75a },    // hortalizas del portal
  ];
  // Fichas de detalle: imagen + descripción por sitio (clic en la etiqueta del mapa)
  const A = 'assets/autosustentable/', M = 'assets/masterplan/', F = 'frames/';
  window.BV_FICHAS = {
    'pasarela': { img: A + 'santuario-orquideas.jpg', desc: 'Pasarelas elevadas de madera entre el manglar y las orquídeas silvestres. Conservación primero: sin desmonte, sin torre.' },
    'invernadero': { img: A + 'invernadero-orquidario.jpg', desc: 'Domo geodésico de cristal para propagación de orquídeas con registro UMA; jardín que se visita.' },
    'apiario': { img: A + 'apiario.jpg', desc: 'Colmenas bajo la sombra de árboles tropicales junto a una pradera de flores. Miel y polinización para toda la huerta.' },
    'muelle': { img: A + 'embarcadero.jpg', desc: 'Muelle de pilotes de madera con palapa en T y trajineras de colores. Concesión federal antes del primer pilote.' },
    'helipad': { img: A + 'vista-aerea-predio.jpg', desc: 'Helipuerto de emergencia tierra adentro — el único que cabe en estas hectáreas.' },
    'portal': { img: A + 'portal-acceso.jpg', desc: 'Arco maya contemporáneo de bloques color arena (sargablock) con bolsa de estacionamiento permeable bajo los árboles.' },
    'zigurat': { img: M + 'nucleo-cav.jpg', desc: 'El corazón del CAV: zigurat escalonado con terrazas-jardín en cada nivel. Aulas, talleres y residencias artísticas.' },
    'mercado': { img: F + 'atrio.jpg', desc: 'Mercado de las Artes: tienda de materiales, cerámica, galería, Café de los 7 Artes y restaurante de la huerta.' },
    'concert': { img: F + 'noche.jpg', desc: 'Anfiteatro geodésico azul junto a los canales. De noche: trajineras iluminadas y música en vivo.' },
    'puente1': { img: F + 'cupulas.jpg', desc: 'Pasarela atirantada entre claros — une el núcleo con la franja de orquídeas sin pisar el manglar.' },
    'puente2': { img: F + 'cupulas.jpg', desc: 'Puente de arco sobre el canal principal, camino a la orilla.' },
    'terraza': { img: M + 'orilla.jpg', desc: 'Terraza del atardecer: comer viendo la bahía, con luz baja por el manatí.' },
    'cabanas': { img: A + 'cabanas-orilla.jpg', desc: 'Cabañas palafito con techo de palapa y piso de cristal sobre la laguna.' },
    'huerta': { img: A + 'huerta-agrovoltaica.jpg', desc: 'Camas de cultivo bajo pérgolas de paneles solares: comida y energía del mismo suelo.' },
    'casa': { img: A + 'frutales-casa.jpg', desc: 'Casa de campo color arena con techo de palapa, rodeada de buganvilias y frutales en retícula.' },
    'torre': { img: F + 'torre.jpg', desc: 'Torre-mirador de siete niveles de arcos iluminados con jardín en la azotea. Vista a todo el predio y la bahía.' },
    'atrio': { img: F + 'atrio.jpg', desc: 'Atrio circular con óculo de cristal y balcones llenos de plantas — la vida interior del CAV.' },
    'aldea': { img: F + 'plaza.jpg', desc: 'Domos-taller de la residencia de artistas, repartidos en un claro del monte.' },
    'estanques': { img: A + 'estanques-acuicola.jpg', desc: 'Estanques circulares elevados de acuicultura bajo malla sombra. Condicionado a la MIA.' },
    'estanques2': { img: A + 'acuaponia.jpg', desc: 'Módulo de acuaponía del sector oeste: peces + hortalizas en circuito cerrado. Condicionado a la MIA.' },
    'agrovoltaica2': { img: A + 'huerta-agrovoltaica.jpg', desc: 'Segunda huerta agrovoltaica del corredor: más alimento y más energía limpia.' },
    'agrovoltaica3': { img: A + 'huerta-agrovoltaica.jpg', desc: 'Tercera huerta agrovoltaica, la del sector oeste.' },
    'aldea-agricola': { img: A + 'frutales-casa.jpg', desc: 'Casas de los agricultores residentes entre los huertos que trabajan.' },
    'aldea2': { img: A + 'aldea-productiva.jpg', desc: 'Aldea productiva oeste: vivienda rural + talleres de transformación de cosecha.' },
    'colmenas2': { img: A + 'meliponario.jpg', desc: 'Apiario de abeja melipona, la abeja maya sin aguijón. Miel medicinal de selva.' },
    'colmenas3': { img: A + 'meliponario.jpg', desc: 'Tercer apiario, junto a las flores del sector oeste.' },
    'vivero': { img: A + 'vivero-forestal.jpg', desc: 'Miles de plántulas nativas en macetas para reforestar el predio y la región.' },
    'cocina-comunal': { img: A + 'cocina-comunal.jpg', desc: 'Gran palapa con comales de leña, mesas largas y faroles: el corazón social del campo.' },
    'aula-selva': { img: A + 'aula-selva.jpg', desc: 'Plataforma circular de madera entre los árboles: escuela de agroecología a cielo abierto.' },
    'biodigestor': { img: A + 'biodigestor-energia.jpg', desc: 'Domo de biogás + paneles: los residuos orgánicos se vuelven energía y fertilizante.' },
    'cisternas': { img: A + 'captacion-agua.jpg', desc: 'Cisterna circular de piedra con techo verde que cosecha la lluvia de las palapas vecinas.' },
    'gallineros': { img: A + 'gallinero-movil.jpg', desc: 'Gallineros sobre ruedas en pastizal rotativo: huevo, abono y suelo regenerado.' },
    'milpa': { img: A + 'milpa-maya.jpg', desc: 'Maíz, frijol y calabaza sembrados juntos, como siempre se hizo. La milpa alimenta a la comunidad.' },
    'compostaje': { img: A + 'compostaje.jpg', desc: 'Pilas de composta en hileras bajo pérgola: todo residuo orgánico vuelve al suelo.' },
    'cabana-talleres': { img: A + 'talleres-rurales.jpg', desc: 'Talleres rurales: carpintería, herrería y transformación de alimentos.' },
    'hortalizas-portal': { img: A + 'mercado-cosecha.jpg', desc: 'Hortalizas de ciclo corto junto al acceso: lo primero que ve el visitante es comida creciendo.' },
  };
  window.BV_SITIOS = S;
  window.BV_RUTA_TRAJINERAS = RUTA;
  window.BV_FASES = {
    1: 'Fase 1 · Conservación y accesos ligeros',
    2: 'Fase 2 · Núcleo CAV, orilla y comunidad autosustentable',
    3: 'Fase 3 · Academias y aldea',
    4: 'Fase 4 · Acuícola (condicionada)',
  };
})();

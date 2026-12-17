#!/usr/bin/env python3
"""Mini-podcasts por área del mapa 2D (CAV + Comunidad Autosustentable).
Genera dashboard/assets/audio/<id>.mp3 con edge-tts (es-MX-DaliaNeural).
Uso: /tmp/tts-venv/bin/python gen-podcasts.py
"""
import asyncio, os, sys

try:
    import edge_tts
except ImportError:
    sys.exit("Instala edge-tts: python3 -m venv /tmp/tts-venv && /tmp/tts-venv/bin/pip install edge-tts")

VOICE = "es-MX-DaliaNeural"
OUT = os.path.join(os.path.dirname(__file__), "..", "..", "dashboard", "assets", "audio")

GUIONES = {
    # ── Comunidad Autosustentable ──────────────────────────────────────
    "c-vista": "Bienvenido a la Comunidad Autosustentable, el gran proyecto productivo de las setecientas ochenta y tres hectáreas de Calderas. Tierra adentro, lejos de la orilla, un corredor agrícola produce la comida, la energía y el agua del proyecto: milpa, huertas bajo paneles solares, una aldea de familias campesinas, talleres y mercado, todo unido por caminos de sascab. Lo que aquí se cosecha alimenta al Cultural Artistic Village. Primero la tierra, después el arte.",
    "c-milpa": "La milpa maya es el corazón alimentario de la comunidad. Maíz, frijol y calabaza sembrados juntos, como se hizo siempre en la península: el maíz da la vara, el frijol fija el nitrógeno y la calabaza cubre el suelo. No es solo agricultura, es la escuela viva donde los visitantes del CAV aprenden por qué este sistema alimentó a una civilización entera sin agotar la selva.",
    "c-agrovolt": "En la huerta agrovoltaica el mismo suelo trabaja dos veces. Arriba, pérgolas de paneles solares generan la energía de la comunidad. Abajo, a su sombra parcial, crecen lechugas, acelgas y hortalizas que agradecen el respiro del sol del Caribe. El riego baja de las cisternas de lluvia. Comida y electricidad en la misma parcela, sin quitarle un metro extra a la selva.",
    "c-aldea": "La aldea productiva es donde vive la gente que hace posible todo esto. Casas rurales de palapa con patios productivos, árboles frutales y gallinas sueltas, alrededor del fogón donde la comunidad se encuentra al caer la tarde. No es un fraccionamiento: es vivienda digna para las familias campesinas, al final del camino oeste, entre la selva.",
    "c-talleres": "En los talleres rurales la cosecha se transforma y gana valor. Aquí se envasa la miel, se hacen conservas, se seca el chile, se trabaja la fibra y la madera en la carpintería. Son oficios que dan trabajo todo el año, no solo en temporada de cosecha. Lo que sale de estas mesas se vende en el mercado y en la tienda del CAV.",
    "c-mercado": "El mercado de cosecha es la plaza donde la comunidad vende lo que produce: verdura recién cortada, fruta, miel de melipona, huevo de pastizal y conservas de los talleres. Puestos de madera y palapa, trato directo, sin intermediarios. El restaurante del Cultural Artistic Village compra aquí primero: del surco a la mesa en menos de un kilómetro.",
    "c-cocina": "La cocina comunal es el corazón social del campo. Una gran palapa con comales de leña, mesas largas y faroles, donde se cocina lo del día, se celebran las cosechas y se recibe a los grupos que visitan la comunidad. Aquí se aprende a hacer tortilla a mano y a cocinar con lo que la milpa dio esa mañana.",
    "c-melipona": "El meliponario guarda a la abeja maya sin aguijón, la melipona. Vive en jobones: troncos ahuecados y sellados con barro, apilados bajo un techito de guano, como hace mil años. Su miel medicinal es de los productos más valiosos del proyecto, y las abejas pagan la renta polinizando las huertas y los frutales de todo el corredor.",
    "c-gallinas": "Los gallineros móviles son corrales sobre ruedas que rotan por el pastizal del sureste. Las gallinas comen pasto e insectos, dejan su abono directo en el suelo y se mudan antes de maltratar la tierra. El resultado: huevo fresco de verdad, suelo regenerado sin químicos y un pastizal que mejora con cada vuelta.",
    "c-acuaponia": "La acuaponía une peces y hortalizas en un solo circuito. El agua de los estanques de tilapia, rica en nutrientes, riega y fertiliza las camas de lechugas; las plantas limpian el agua y la devuelven a los peces. Todo bajo malla sombra, con un gasto de agua mínimo. Este módulo entra solo si la manifestación de impacto ambiental lo permite: aquí la ley va primero.",
    "c-vivero": "En el vivero forestal nacen los árboles del futuro: miles de plántulas de caoba, cedro, ramón y frutales criollos bajo malla sombra blanca. Sirven para reforestar el propio predio y para surtir a toda la región. Cada árbol que el proyecto toque se repone aquí, multiplicado.",
    "c-aula": "El aula en la selva es una plataforma circular de madera levantada entre los árboles, sin tumbar uno solo. Es la escuela de agroecología a cielo abierto: aquí aprenden los niños de la aldea y también los visitantes del CAV que quieren entender cómo se produce comida sin destruir el monte.",
    "c-biodigestor": "El biodigestor cierra el círculo de la energía. Los residuos orgánicos de la cocina y de los gallineros entran al domo, y salen convertidos en biogás para cocinar y en fertilizante líquido para las parcelas. Junto a él, los paneles solares completan la dieta energética. Aquí la basura no existe: todo es materia prima.",
    "c-agua": "En el punto alto del corredor, una cisterna circular de piedra con techo verde cosecha la lluvia que cae sobre las palapas. Desde aquí el agua baja por gravedad a regar la zona agrícola, sin bombas y sin pozos profundos. En una península sin ríos, quien guarda la lluvia, guarda la vida.",
    "c-composta": "El patio de compostaje es donde todo vuelve a empezar. Los residuos orgánicos del CAV y de la comunidad se apilan en hileras bajo una pérgola, se voltean, se curan, y en unos meses son tierra negra y fértil que regresa a la milpa y a las huertas. El suelo que alimenta también hay que alimentarlo.",
    "c-frutales": "Los huertos de frutales dibujan una retícula de cítricos, mango y guanábana con la casa de palapa al centro. La fruta va al mercado de cosecha y a la cocina del Cultural Artistic Village; lo que sobra se vuelve conserva en los talleres. Sombra, fruta y paisaje productivo en el borde sur de la aldea.",
    # ── Cultural Artistic Village ──────────────────────────────────────
    "torre": "La Torre de las Siete Artes es el corazón del Cultural Artistic Village. Un zigurat entre la selva, en la tierra firme del fondo, lejos de la orilla y del manglar. A su alrededor, en el mismo claro, las academias y galerías de techos solares; una pasarela atirantada une los claros y un arco con el nombre CAV marca la entrada. No hay calles: hay selva, claros y arte.",
    "atrio": "Al pie de la torre está la vida a ras de suelo: la tienda de pinturas y materiales de arte, los talleres de cerámica y escultura, la galería del piso dos y el Café de los Siete Artes en el tercero. También la cafetería-librería, el Bar Artesano y el restaurante creativo, que cocina con lo que llegan a entregar la huerta, el apiario y el mercado de la comunidad.",
    "plaza": "La plaza y la torre jardín ocupan un claro en la franja seca, antes de llegar a la torre principal. Las fuentes y el espejo de agua no son capricho: captan la lluvia. El agua que se ve al fondo en los renders es la bahía, al oeste; aquí no se abre ningún canal en el monte. La cúpula geodésica de ese video aterrizó más abajo, como invernadero de orquídeas.",
    "cupulas": "Las cúpulas se reparten por el norte del núcleo seco, mirando al agua pero sin pisar la franja de orquídeas. El puente une dos claros; no cruza el manglar. La torre-hotel de los primeros videos no se construye: su hospedaje baja a las cabañas del sur, y los domos menores se vuelven pabellones y talleres de la residencia artística.",
    "noche": "De noche, la cúpula de conciertos se enciende en el borde seco, de cara al agua. Las trajineras recorren la bahía a lo largo del frente, sin dragar un solo canal. El malecón gastronómico es una terraza en el mismo borde, junto al muelle, con luz baja y cálida: en estas aguas vive el manatí, y aquí el espectáculo se adapta a él.",
    "marina": "No todo lo que se soñó cabe en estas hectáreas, y decirlo también es parte del proyecto. La marina, los helipuertos múltiples, los estadios y la autopista de la versión máxima no tienen franja aquí. Lo que sí se rescata: la marina se vuelve un muelle de pilotes, queda un solo helipuerto de emergencias tierra adentro, y los coches se detienen en una bolsa pequeña a la entrada.",
    # ── El resto de las hectáreas ──────────────────────────────────────
    "orquideas": "Las primeras hectáreas, las que tocan el agua, se quedan como están. Son el santuario de orquídeas: aquí viven las que ya crecieron solas, sobre los troncos del manglar. Si hace falta pasar, será por una pasarela elevada de madera, y solo si no hay otro camino. Sin torre, sin desmonte, sin excepciones.",
    "selva": "La franja de en medio es selva, y selva se queda. Las abejas y la huerta entran únicamente en claros que ya existen, y los frutales se siembran entre los árboles, por manchones, no como un tablón abierto. La regla es simple: el proyecto se acomoda al monte, no al revés.",
    "cabanas": "Al sur de la torre, todavía en tierra firme, van unas pocas cabañas, el taller y la residencia de artistas. Quedan deliberadamente separadas del claro principal: la idea es hospedar sin urbanizar, dormir entre la selva sin convertirla en ciudad.",
    "invernadero": "La cúpula geodésica de los videos aterriza aquí, junto a la franja de la orilla, como invernadero de orquídeas: propagación con registro UMA y un jardín que se visita. El proyecto del perfume empieza en esta mesa de cultivo, multiplicando flores propias, no cortando las del santuario.",
    "muelle": "La gran marina quedó reducida a su parte útil y honesta: un muelle de madera sobre pilotes donde atracan las trajineras y las lanchas que llegan de Calderitas y de Chetumal, y una terraza para comer viendo caer el sol sobre la bahía. Antes de clavar el primer pilote: concesión de zona federal y manifestación de impacto ambiental.",
}

INTRO = "" # sin cortinilla: directo al contenido, audios de ~30-45 s

async def main():
    os.makedirs(OUT, exist_ok=True)
    for cid, texto in GUIONES.items():
        dest = os.path.join(OUT, cid + ".mp3")
        tts = edge_tts.Communicate(INTRO + texto, VOICE, rate="+4%")
        await tts.save(dest)
        print("ok", cid, os.path.getsize(dest), "bytes")

asyncio.run(main())

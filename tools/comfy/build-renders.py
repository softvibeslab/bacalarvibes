#!/usr/bin/env python3
"""Genera los workflows SDXL (formato API) para los renders de Autosustentable.

Uso:  python3 build-renders.py            -> escribe tools/comfy/jobs/<id>.json
Luego: comfy run --workflow jobs/<id>.json --wait   (uno por render)
"""
import json
import pathlib

STYLE = (
    "aerial architectural visualization, photorealistic masterplan render, "
    "Caribbean coastal jungle of Quintana Roo Mexico, turquoise lagoon water, "
    "lush tropical vegetation, warm sand-colored sargassum-block buildings with "
    "arched details, deep blue solar panels, golden hour light, soft haze, "
    "ultra detailed, professional archviz, 8k"
)
NEG = (
    "text, watermark, logo, people deformed, cartoon, illustration, painting, "
    "low quality, blurry, oversaturated, city skyline, skyscrapers, cars, highway"
)

RENDERS = {
    "santuario-orquideas": "elevated narrow wooden boardwalk zigzagging through dense mangrove forest, trees covered in purple and white wild orchids, morning mist, shallow dark water below, no buildings",
    "invernadero-orquidario": "large geodesic glass dome greenhouse on a low stone ring base at the edge of a jungle clearing, orchids and ferns visible through the glass, gravel path, three-quarter aerial view",
    "apiario": "rows of stacked wooden beehive boxes under the shade of tropical trees beside a wildflower meadow, a beekeeper in white suit tending hives, soft morning light, close aerial view",
    "huerta-agrovoltaica": "organic vegetable garden with long raised planting beds in neat strips, elevated solar panel pergolas above the crops casting partial shade, drip irrigation lines, farm workers, aerial view",
    "frutales-casa": "vast orchard of young citrus and mango trees planted in a grid with dirt lanes wide enough for a pickup truck, a sand-colored farmhouse with clay tile and palapa roof at the center surrounded by bougainvillea, high aerial view",
    "cabanas-orilla": "five rustic eco cabins on wooden stilts scattered along a calm lagoon shore, cone-shaped palapa thatch roofs, wooden decks with glass floor viewing panels over the water, warm interior light at dusk",
    "embarcadero": "long wooden pier on timber piles reaching into turquoise shallow water, T-shaped end with a small palapa shade roof, three colorful mexican trajinera boats moored, seen from above at an angle",
    "estanques-acuicola": "four circular elevated aquaculture ponds with dark green water under a simple shade canopy, small storage barn, gravel service path, at the edge of the jungle, aerial view",
    "portal-acceso": "entrance gate of warm sand-colored stone blocks forming a wide contemporary mayan arch at a jungle road, small parking area shaded by large trees with permeable green pavers, morning light",
    "vista-aerea-predio": "wide high aerial view of a vast coastal nature reserve: dense mangrove strip along the bay shore, bands of orchards and gardens inland, a small cluster of sand-colored buildings with a stepped round tower and a glass dome near the water, winding natural channels, no roads grid, bay horizon",
    # —— ampliación comunidad autosustentable ——
    "milpa-maya": "traditional mayan milpa field with corn, beans and squash growing together in organic rows, surrounded by jungle edge, a small wooden tool shed, farmers in straw hats working, warm afternoon light, aerial view",
    "gallinero-movil": "mobile chicken coops on wheels in a green pasture rotation paddock, free range hens, portable electric fencing, shade cloth, jungle in background, close aerial view",
    "compostaje": "community composting yard with long windrow compost piles in different stages, wood chip paths, a shade structure with tools, wheelbarrows, workers turning compost, aerial view",
    "biodigestor-energia": "small biogas dome digester and rainwater harvesting tanks beside a technical shed with deep blue solar panels, pipes running to a garden, clean utilitarian layout at the jungle edge, aerial view",
    "captacion-agua": "large circular rainwater cistern of sand-colored stone with a living green roof, gutters collecting from nearby palapa roofs, overflow channel feeding a small pond with aquatic plants, aerial view",
    "vivero-forestal": "native tree nursery: thousands of small green seedlings in black pots arranged in neat rows on the ground, low hoop tunnels covered with white shade cloth fabric, workers potting young trees, dirt paths between beds, irrigation misters spraying, dense jungle behind, aerial view",
    "cocina-comunal": "open-air community kitchen and long dining hall under a grand palapa thatch roof, wood-fired clay comal ovens, long wooden tables, families sharing food, string lights, dusk warm light",
    "aula-selva": "open-air jungle classroom: circular wooden deck with palapa roof, children sitting in circle with a teacher, blackboard, surrounded by tall trees and hanging gardens, soft filtered light",
    # —— comunidad autosustentable como proyecto principal ——
    "vista-comunidad": "wide aerial view of a thriving self-sufficient farming community in the jungle: traditional corn milpa fields in strips, fruit orchards in rows, vegetable beds under solar pergolas, palapa-roof communal buildings around a sandy plaza, a turquoise irrigation channel, sandy paths connecting everything, golden hour",
    "aldea-productiva": "aerial view of a small rural eco-village: sand-colored farmhouses with palapa thatch roofs arranged around a sandy central plaza, vegetable gardens between the houses, workshop sheds, fruit trees, laundry lines, free-range chickens, dense jungle surrounding the clearing",
    "talleres-rurales": "open-air rural craft workshop under a grand palapa roof: carpentry benches with people building furniture, women processing harvest into preserves, tools hanging on wooden walls, sawdust in warm light, jungle visible behind",
    "acuaponia": "aquaponics system in a rustic wooden greenhouse: large round fish tanks connected by pipes to raised hydroponic vegetable beds with lettuce and herbs, clear recirculating water, at the jungle edge, three-quarter aerial view",
    "meliponario": "traditional mayan meliponary of stingless bees: horizontal hollow log hives (jobones) stacked on wooden A-frame racks under a thatch shelter, flowering bushes and orchids around, a beekeeper in huipil tending the hives, soft morning light",
    "mercado-cosecha": "open-air farmers market under a long palapa roof: wooden stalls piled with tropical fruit, honey jars, chili, corn and vegetables, people trading, colorful mexican textiles, warm morning light, slight aerial view",
}

BASE = pathlib.Path(__file__).parent
JOBS = BASE / "jobs"
JOBS.mkdir(exist_ok=True)

for i, (name, scene) in enumerate(RENDERS.items()):
    wf = {
        "4": {"class_type": "CheckpointLoaderSimple",
              "inputs": {"ckpt_name": "RealVisXL_V5.0_fp16.safetensors"}},
        "5": {"class_type": "EmptyLatentImage",
              "inputs": {"width": 1344, "height": 768, "batch_size": 1}},
        "6": {"class_type": "CLIPTextEncode",
              "inputs": {"text": f"{scene}, {STYLE}", "clip": ["4", 1]}},
        "7": {"class_type": "CLIPTextEncode",
              "inputs": {"text": NEG, "clip": ["4", 1]}},
        "3": {"class_type": "KSampler",
              "inputs": {"seed": 20261210 + i, "steps": 32, "cfg": 5.5,
                          "sampler_name": "dpmpp_2m_sde", "scheduler": "karras",
                          "denoise": 1.0, "model": ["4", 0],
                          "positive": ["6", 0], "negative": ["7", 0],
                          "latent_image": ["5", 0]}},
        "8": {"class_type": "VAEDecode",
              "inputs": {"samples": ["3", 0], "vae": ["4", 2]}},
        "9": {"class_type": "SaveImage",
              "inputs": {"filename_prefix": f"autosust_{name}", "images": ["8", 0]}},
    }
    (JOBS / f"{name}.json").write_text(json.dumps(wf, indent=1))
    print(name)

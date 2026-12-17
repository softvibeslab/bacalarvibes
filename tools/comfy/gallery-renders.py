#!/usr/bin/env python3
"""Segundo ángulo para las galerías de las fichas del mapa 2D.
Genera jobs/g2/<name>-2.json con prompt completo custom (sin STYLE global).
Escenas tierra adentro usan NEG anti-playa/anti-solar; las de orilla permiten agua.
"""
import json, os, copy

W, H = 1344, 768
SEED = 20261217

INLAND_BASE = (
    "photorealistic architectural visualization, inland tropical jungle of "
    "Quintana Roo Mexico, dense green rainforest, warm sand-colored buildings "
    "with palapa thatch roofs, golden hour sunlight, ultra detailed, 8k, cinematic lighting, "
)
NEG_INLAND = (
    "text, watermark, logo, people deformed, cartoon, illustration, painting, low quality, "
    "blurry, oversaturated, beach, ocean, sea, shoreline, turquoise water, lagoon, coastline, "
    "white sand, swimming pool, solar panels, photovoltaic, blue panels, resort, hotel, "
    "lounge chairs, tourists"
)
NEG_SOLAR_OK = (
    "text, watermark, logo, people deformed, cartoon, illustration, painting, low quality, "
    "blurry, oversaturated, beach, ocean, sea, shoreline, turquoise water, lagoon, coastline, "
    "white sand, swimming pool, resort, hotel, lounge chairs, tourists"
)
NEG_COAST = (
    "text, watermark, logo, people deformed, cartoon, illustration, painting, low quality, "
    "blurry, oversaturated, city skyline, skyscrapers, cars, highway, swimming pool, "
    "solar panels, resort towers, jet ski, cruise ship"
)

SCENES = {
    "vista-comunidad-2": (INLAND_BASE + (
        "ground-level view down the main sandy farm road of a self-sufficient jungle community at "
        "golden hour: corn milpa fields on one side, vegetable beds on the other, palapa-roof "
        "communal buildings ahead, farmers walking home with baskets, warm dust in the air"
    ), NEG_INLAND),
    "milpa-maya-2": (INLAND_BASE + (
        "close ground view inside a traditional mayan milpa: tall corn stalks interplanted with "
        "climbing beans and squash vines on the ground, a farmer in white shirt and hat harvesting "
        "corn into a woven basket, morning mist between the plants, jungle wall behind"
    ), NEG_INLAND),
    "huerta-agrovoltaica-2": (INLAND_BASE + (
        "eye-level walk through an agrivoltaic garden: raised vegetable beds of lettuce and chard "
        "under tall pergolas of (dark solar panels:1.2) that cast striped shade, drip irrigation "
        "lines, a gardener checking the plants, jungle trees at the edge of the field"
    ), NEG_SOLAR_OK),
    "aldea-productiva-2": (INLAND_BASE + (
        "evening in the central plaza of a rural jungle village: families gathered around a communal "
        "fire pit fogon, sand-colored palapa houses with warm lantern light in the windows, "
        "children playing, fruit trees, stars beginning to show over the forest canopy"
    ), NEG_INLAND),
    "talleres-rurales-2": (INLAND_BASE + (
        "close view inside a rustic carpentry workshop under a palapa roof: a craftsman planing a "
        "tropical hardwood plank on a workbench, wood shavings curling, hand tools on a pegboard "
        "wall, shelves of honey jars and preserves behind, warm light beams through the posts"
    ), NEG_INLAND),
    "mercado-cosecha-2": (INLAND_BASE + (
        "close view of a single wooden market stall under a palapa roof piled with tropical harvest: "
        "mangos, papayas, corn, bundles of herbs, jars of golden honey, a smiling local woman "
        "vendor arranging fruit, colorful woven textiles hanging, jungle plaza behind"
    ), NEG_INLAND),
    "acuaponia-2": (INLAND_BASE + (
        "close three-quarter view inside an aquaponics greenhouse: a (round dark fish tank with "
        "tilapia visible in the water:1.3), bamboo pipes feeding raised wooden grow beds of "
        "lettuce, a technician inspecting roots, shade cloth above, jungle beyond the mesh walls"
    ), NEG_INLAND),
    "meliponario-2": (INLAND_BASE + (
        "macro close view of traditional mayan stingless bee log hives: (horizontal hollow wooden "
        "logs jobones sealed with clay:1.4) stacked on a rack, tiny melipona bees at the small "
        "entrance holes, white orchids and flowering vines around, soft morning light"
    ), NEG_INLAND),
    "cocina-comunal-2": (INLAND_BASE + (
        "interior of a grand communal kitchen palapa at dusk: women making tortillas on clay comales "
        "over wood fire, long wooden tables set with clay dishes, strings of chilies and herbs "
        "hanging from the beams, paper lanterns, smoke rising through the thatch"
    ), NEG_INLAND),
    "invernadero-orquidario-2": (INLAND_BASE + (
        "interior of a geodesic greenhouse dome in the jungle: hundreds of orchids in bloom on "
        "tiered wooden benches, misting system making soft fog, a botanist labeling seedlings, "
        "triangular glass panels framing the rainforest outside"
    ), NEG_INLAND),
    "embarcadero-2": ((
        "photorealistic render, sunset at a rustic wooden pier on a calm tropical bay in Quintana "
        "Roo Mexico: colorful trajinera boats moored to timber piles, a palapa shelter at the end "
        "of the pier, orange and violet sky reflected in the water, pelicans, mangrove shore, "
        "ultra detailed, 8k, cinematic lighting"
    ), NEG_COAST),
    "cabanas-orilla-2": ((
        "photorealistic render, dusk view of overwater palapa cabins on timber stilts along a calm "
        "tropical lagoon shore in Quintana Roo Mexico: warm lantern light on the wooden decks, "
        "a kayak gliding past, mangrove silhouettes, first stars, mirror-still water, "
        "ultra detailed, 8k, cinematic lighting"
    ), NEG_COAST),
    "santuario-orquideas-2": ((
        "photorealistic render, elevated wooden boardwalk winding through a mangrove and orchid "
        "sanctuary in Quintana Roo Mexico: wild purple and white orchids blooming on tree trunks, "
        "soft morning light through the canopy, a heron in the shallows, no buildings, "
        "ultra detailed, 8k, nature documentary style"
    ), NEG_COAST),
}

TEMPLATE = {
    "4": {"class_type": "CheckpointLoaderSimple", "inputs": {"ckpt_name": "RealVisXL_V5.0_fp16.safetensors"}},
    "5": {"class_type": "EmptyLatentImage", "inputs": {"width": W, "height": H, "batch_size": 1}},
    "6": {"class_type": "CLIPTextEncode", "inputs": {"text": "", "clip": ["4", 1]}},
    "7": {"class_type": "CLIPTextEncode", "inputs": {"text": "", "clip": ["4", 1]}},
    "3": {"class_type": "KSampler", "inputs": {"seed": 0, "steps": 32, "cfg": 5.5,
          "sampler_name": "dpmpp_2m_sde", "scheduler": "karras", "denoise": 1.0,
          "model": ["4", 0], "positive": ["6", 0], "negative": ["7", 0], "latent_image": ["5", 0]}},
    "8": {"class_type": "VAEDecode", "inputs": {"samples": ["3", 0], "vae": ["4", 2]}},
    "9": {"class_type": "SaveImage", "inputs": {"filename_prefix": "", "images": ["8", 0]}},
}

os.makedirs("jobs/g2", exist_ok=True)
for i, (name, (pos, neg)) in enumerate(SCENES.items()):
    j = copy.deepcopy(TEMPLATE)
    j["6"]["inputs"]["text"] = pos
    j["7"]["inputs"]["text"] = neg
    j["3"]["inputs"]["seed"] = SEED + i * 101
    j["9"]["inputs"]["filename_prefix"] = "autosust_" + name
    with open(f"jobs/g2/{name}.json", "w") as f:
        json.dump(j, f)
    print("wrote", name)

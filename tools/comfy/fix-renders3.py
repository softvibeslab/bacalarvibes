#!/usr/bin/env python3
"""Regen de los 6 renders contaminados por el STYLE costero/solar.
Positivo completo custom (sin lagoon/beach/solar) + negativo reforzado + seed nuevo.
"""
import json

BASE_POS = (
    "aerial architectural visualization, photorealistic masterplan render, "
    "inland tropical jungle of Quintana Roo Mexico, dense green rainforest, "
    "warm sand-colored buildings with palapa thatch roofs, golden hour sunlight, "
    "ultra detailed, 8k, cinematic lighting, "
)
NEG = (
    "text, watermark, logo, people deformed, cartoon, illustration, painting, low quality, "
    "blurry, oversaturated, beach, ocean, sea, shoreline, turquoise water, lagoon, coastline, "
    "white sand, swimming pool, solar panels, photovoltaic, blue panels, resort, hotel, "
    "lounge chairs, tourists"
)

FIXES = {
    "vista-comunidad": BASE_POS + (
        "wide aerial view of a self-sufficient farming community deep in the jungle, far from any coast: "
        "patchwork of corn milpa fields and vegetable plots in neat strips carved out of the forest, "
        "fruit orchards in rows, cluster of palapa-roof communal buildings around a sandy central plaza, "
        "narrow irrigation channels between the fields, sandy farm roads connecting everything, "
        "jungle surrounding the clearing on every side"
    ),
    "aldea-productiva": BASE_POS + (
        "aerial view of a small rural farming village in a jungle clearing: simple sand-colored farmhouses "
        "with palapa thatch roofs around a dirt central plaza, vegetable gardens and corn plots between the houses, "
        "wooden workshop sheds, fruit trees, laundry lines, free-range chickens, a water well, "
        "dense rainforest enclosing the village, no water visible"
    ),
    "talleres-rurales": BASE_POS + (
        "open-air rural craft workshop under a grand palapa roof: rustic wooden carpentry benches with "
        "hand tools, artisans building furniture, women filling glass jars with preserves and honey, "
        "tools hanging on wooden walls, sawdust floating in warm light beams, plain wooden tabletops, "
        "jungle foliage visible beyond the posts"
    ),
    "acuaponia": BASE_POS + (
        "aquaponics farm inside a rustic open wooden greenhouse in a jungle clearing: "
        "(large round fish tanks of dark water:1.3) connected by bamboo pipes to raised wooden beds "
        "of lettuce and herbs, clear recirculating water, gravel floor, shade cloth roof, "
        "three-quarter aerial view, surrounded by rainforest, no coast"
    ),
    "meliponario": BASE_POS + (
        "traditional mayan meliponary in a jungle garden: (horizontal hollow log hives jobones:1.4) "
        "stacked on wooden A-frame racks under a small thatch shelter, dozens of log hives, "
        "flowering bushes and white orchids around, a beekeeper in white huipil tending the logs, "
        "soft morning light, rainforest behind"
    ),
    "mercado-cosecha": BASE_POS + (
        "open-air farmers market in a jungle village plaza, far from any coast: long palapa roof over "
        "wooden stalls piled with tropical fruit, honey jars, chili strings, corn and vegetables, "
        "local farmers trading, colorful mexican textiles hanging, packed dirt floor, "
        "warm morning light, slight aerial view, jungle trees around the plaza"
    ),
}

for name, pos in FIXES.items():
    path = f"jobs/{name}.json"
    j = json.load(open(path))
    j["6"]["inputs"]["text"] = pos
    j["7"]["inputs"]["text"] = NEG
    j["3"]["inputs"]["seed"] += 777
    json.dump(j, open(path, "w"))
    print("patched", path)

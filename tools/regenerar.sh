#!/bin/zsh
# Panel de regeneración BacalarVibes — ver REGENERAR.md
# Uso: zsh tools/regenerar.sh <renders|fotos|modelos|video|grade|todo>
set -e
BASE=~/Documents/SoftvibesLab/BacalarVibes
cd $BASE

asegura_comfy() {
  curl -s -o /dev/null -w "" http://127.0.0.1:8188/system_stats 2>/dev/null || {
    echo "→ levantando ComfyUI…"; comfy launch --background; sleep 8; }
}

case "$1" in
  renders)
    asegura_comfy
    cd tools/comfy && python3 build-renders.py
    for j in jobs/*.json; do
      [[ "$j" == jobs/foto-* ]] && continue
      echo "→ $j"; comfy --json run --workflow "$j" --wait > /dev/null || echo "   FALLÓ $j (¿servidor caído? comfy launch --background)"
    done
    for f in ~/ComfyUI/output/autosust_*.png; do
      name=$(basename "$f" | sed -E 's/autosust_(.+)_[0-9]+_\.png/\1/')
      latest=$(ls -t ~/ComfyUI/output/autosust_${name}_*.png | head -1)
      sips -s format jpeg -s formatOptions 88 "$latest" --out "$BASE/dashboard/assets/autosustentable/$name.jpg" >/dev/null 2>&1
    done
    echo "✓ renders en dashboard/assets/autosustentable/" ;;

  fotos)
    asegura_comfy
    cd tools/models-kit && node maqueta-a-foto.mjs
    cd ../comfy
    for j in jobs/foto-*.json; do
      echo "→ $j"; comfy --json run --workflow "$j" --wait --timeout 600 > /dev/null || echo "   FALLÓ $j"
    done
    mkdir -p $BASE/dashboard/assets/masterplan
    for f in ~/ComfyUI/output/foto_*.png; do
      name=$(basename "$f" | sed -E 's/foto_(.+)_[0-9]+_\.png/\1/')
      latest=$(ls -t ~/ComfyUI/output/foto_${name}_*.png | head -1)
      sips -s format jpeg -s formatOptions 90 "$latest" --out "$BASE/dashboard/assets/masterplan/$name.jpg" >/dev/null 2>&1
    done
    echo "✓ fotos en dashboard/assets/masterplan/" ;;

  modelos)
    cd tools/models-kit && node build-models.mjs
    echo "✓ kit regenerado — abre dashboard/modelos-preview.html para aprobar"
    open $BASE/dashboard/modelos-preview.html ;;

  video)
    cd tools/models-kit && node record-recorrido.mjs && node titulos.mjs && zsh grade-video.sh
    echo "✓ video/recorrido-final*.mp4" ;;

  grade)
    cd tools/models-kit && node titulos.mjs && zsh grade-video.sh
    echo "✓ grade reaplicado sobre la última grabación" ;;

  visita)
    cd tools/models-kit && node record-acercamientos.mjs && node titulos-zonas.mjs && zsh montar-visita.sh
    echo "✓ video/visita-guiada.mp4" ;;

  futuro)
    zsh tools/regenerar.sh fotos
    cd tools/models-kit && node titulos-futuro.mjs && node armar-futuro.mjs
    echo "✓ video/viaje-al-futuro.mp4" ;;

  todo)
    zsh tools/regenerar.sh modelos
    zsh tools/regenerar.sh renders
    zsh tools/regenerar.sh fotos
    zsh tools/regenerar.sh video ;;

  *)
    echo "Uso: zsh tools/regenerar.sh <renders|fotos|modelos|video|grade|visita|futuro|todo>"
    echo "Detalle de qué controla cada uno: REGENERAR.md" ;;
esac

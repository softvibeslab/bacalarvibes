#!/bin/zsh
# Monta el video "visita guiada": intro (vuelo) → por zona: acercamiento en maqueta + video real → cierre
# Requiere: /tmp/bv-tour/acerc-*.mp4 + titulo-*.png (record-acercamientos.mjs + titulos-zonas.mjs)
set -e
BASE=/Users/rogergv/Documents/SoftvibesLab/BacalarVibes
T=/tmp/bv-tour
DEMOS=$BASE/dashboard/assets/demos
GRADE="eq=contrast=1.06:saturation=1.18:gamma=1.14:brightness=0.05,colorbalance=rs=-.02:bs=.03:rm=.03:bm=-.02:rh=.06:bh=-.05,vignette=PI/5"

# intro: primeros 9 s del recorrido final (ya con título y grade)
ffmpeg -y -loglevel error -i $BASE/video/recorrido-final.mp4 -t 9 \
  -vf "fade=t=out:st=8.6:d=0.4" -an -c:v libx264 -crf 19 -pix_fmt yuv420p $T/seg-00.mp4

i=1
for z in masterplan zigurat torre atrio noche amanecer; do
  n=$(printf '%02d' $((i*10)))
  # acercamiento en maqueta: grade + título de zona + fundidos
  ffmpeg -y -loglevel error -i $T/acerc-$z.mp4 -loop 1 -t 5 -i $T/titulo-$z.png \
    -filter_complex "[0]$GRADE,fade=t=in:st=0:d=0.35,fade=t=out:st=4.65:d=0.35[b];
      [1]format=rgba,fade=t=in:st=0.5:d=0.6:alpha=1[t];[b][t]overlay=0:0[v]" \
    -map "[v]" -an -c:v libx264 -crf 19 -pix_fmt yuv420p $T/seg-$n-a.mp4
  # video real: fondo difuminado a 1920x1080 + fundidos, sin audio
  ffmpeg -y -loglevel error -i $DEMOS/$z.mp4 \
    -filter_complex "[0]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=24:2[bg];
      [0]scale=1920:1080:force_original_aspect_ratio=decrease[fg];
      [bg][fg]overlay=(W-w)/2:(H-h)/2,fade=t=in:st=0:d=0.35,fade=t=out:st=9.55:d=0.45[v]" \
    -map "[v]" -an -c:v libx264 -crf 19 -pix_fmt yuv420p $T/seg-$n-b.mp4
  i=$((i+1))
done

# parada 7: comunidad autosustentable (acercamiento + slideshow Ken Burns de los renders)
n=$(printf '%02d' $((i*10)))
ffmpeg -y -loglevel error -i $T/acerc-comunidad.mp4 -loop 1 -t 5 -i $T/titulo-comunidad.png \
  -filter_complex "[0]$GRADE,fade=t=in:st=0:d=0.35,fade=t=out:st=4.65:d=0.35[b];
    [1]format=rgba,fade=t=in:st=0.5:d=0.6:alpha=1[t];[b][t]overlay=0:0[v]" \
  -map "[v]" -an -c:v libx264 -crf 19 -pix_fmt yuv420p $T/seg-$n-a.mp4
j=0
for img in milpa-maya cocina-comunal vivero-forestal; do
  ffmpeg -y -loglevel error -i $BASE/dashboard/assets/autosustentable/$img.jpg \
    -vf "scale=2688:1536,zoompan=z='1+0.08*on/80':d=80:s=1920x1080:fps=24" \
    -t 3.33 -an -c:v libx264 -crf 19 -pix_fmt yuv420p $T/kb-$j.mp4
  j=$((j+1))
done
ls $T/kb-*.mp4 | sort | sed "s/^/file '/;s/$/'/" > $T/kb.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i $T/kb.txt \
  -vf "fade=t=in:st=0:d=0.35,fade=t=out:st=9.55:d=0.45" \
  -c:v libx264 -crf 19 -pix_fmt yuv420p $T/seg-$n-b.mp4

# cierre: últimos 8 s del recorrido final (ascenso + disclaimer)
ffmpeg -y -loglevel error -ss 62 -i $BASE/video/recorrido-final.mp4 \
  -vf "fade=t=in:st=0:d=0.4" -an -c:v libx264 -crf 19 -pix_fmt yuv420p $T/seg-99.mp4

ls $T/seg-*.mp4 | sort | sed "s/^/file '/;s/$/'/" > $T/lista.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i $T/lista.txt \
  -c:v libx264 -crf 19 -pix_fmt yuv420p $BASE/video/visita-guiada.mp4
echo VISITA_LISTA
ls -lh $BASE/video/visita-guiada.mp4

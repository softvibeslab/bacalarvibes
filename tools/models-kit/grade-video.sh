#!/bin/zsh
# Post-producción: grade cálido + viñeta + títulos PNG + fundidos + vertical + 48 fps
set -e
cd /Users/rogergv/Documents/SoftvibesLab/BacalarVibes/video

# tiempos derivados de la duración real (el guion de vuelo puede crecer)
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 recorrido-satelital.mp4)
FOUT=$(printf '%.1f' $((DUR - 1.2)))   # inicio del fade a negro
TOUT=$(printf '%.0f' $((DUR - 8)))     # entrada del rótulo final (últimos 8 s)

ffmpeg -y -loglevel error -i recorrido-satelital.mp4 \
  -loop 1 -t 7 -i /tmp/titulo-intro.png -loop 1 -t 8 -i /tmp/titulo-outro.png \
  -filter_complex "
[0]eq=contrast=1.07:saturation=1.16:gamma=0.98,
colorbalance=rs=-.02:bs=.03:rm=.03:bm=-.02:rh=.06:bh=-.05,
vignette=PI/4.6,
fade=t=in:st=0:d=0.8,fade=t=out:st=$FOUT:d=1.2[base];
[1]format=rgba,fade=t=in:st=0.6:d=1:alpha=1,fade=t=out:st=5.5:d=1.2:alpha=1[ti];
[2]format=rgba,fade=t=in:st=0:d=1.5:alpha=1,setpts=PTS+$TOUT/TB[to];
[base][ti]overlay=0:0[v1];
[v1][to]overlay=0:0:eof_action=pass[v]
" -map "[v]" -c:v libx264 -crf 18 -pix_fmt yuv420p recorrido-final.mp4

ffmpeg -y -loglevel error -i recorrido-final.mp4 -vf "crop=608:1080:656:0" \
  -c:v libx264 -crf 20 -pix_fmt yuv420p recorrido-final-vertical.mp4

ffmpeg -y -loglevel error -i recorrido-final.mp4 \
  -vf "minterpolate=fps=48:mi_mode=mci:mc_mode=aobmc:vsbmc=1" \
  -c:v libx264 -crf 19 -pix_fmt yuv420p recorrido-final-48fps.mp4

echo GRADE_LISTO
ls -lh recorrido-final*.mp4

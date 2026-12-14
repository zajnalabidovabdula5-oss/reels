#!/bin/bash
set -eo pipefail
mkdir -p out
if [[ ${1:-} == preview ]];then
 node film.cjs preview | ffmpeg -y -v error -f rawvideo -s 720x1280 -pix_fmt rgba -i - -vf 'scale=184:328,tile=6x3' -frames:v 1 /tmp/c7.jpg
 exit
fi
d=$(awk -F'|' '{s+=$1}END{print s}' story.txt)
node film.cjs | ffmpeg -v error -y -f rawvideo -s 720x1280 -pix_fmt rgba -r 24 -i - -f lavfi -i "anoisesrc=color=pink:seed=78:amplitude=0.035:duration=$d" -af "highpass=f=85,lowpass=f=1250,tremolo=f=0.15:d=0.6,afade=in:d=2,afade=out:st=$((d-3)):d=3" -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart out/camels.mp4

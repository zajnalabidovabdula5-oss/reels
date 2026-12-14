#!/bin/bash
set -eo pipefail
mkdir -p out
duration=$(node film.cjs time)
node film.cjs | ffmpeg -y -loglevel error -f rawvideo -s 720x1280 -pix_fmt rgba -r 24 -i - -f lavfi -i "anoisesrc=color=pink:seed=23:duration=$duration:amplitude=0.024" -af "lowpass=f=1300,tremolo=f=0.21:d=0.45,afade=in:d=2,afade=out:st=$((duration-3)):d=3" -c:a aac -b:a 96k -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -movflags +faststart out/bees.mp4

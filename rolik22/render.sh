#!/bin/bash
set -eo pipefail
mkdir -p out
node film.cjs | ffmpeg -y -v error -f rawvideo -s 720x1280 -pix_fmt rgba -r 30 -i - -an -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -movflags +faststart out/olife-antioxidants.mp4

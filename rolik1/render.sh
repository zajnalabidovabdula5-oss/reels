#!/bin/bash
set -eo pipefail
cd "$(dirname "$0")"
npm ci
mkdir -p out
node film.cjs | ffmpeg -loglevel error -f rawvideo -pix_fmt rgba -s 720x1280 -r 24 -i - -i voice.wav -f lavfi -i 'anoisesrc=color=pink:duration=31:amplitude=0.07' -filter_complex '[0:v]noise=alls=6:allf=u[v];[2:a]lowpass=f=1400,afade=t=out:st=29:d=2[n];[1:a][n]amix=inputs=2:normalize=0[a]' -map '[v]' -map '[a]' -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a aac -movflags +faststart -y out/olive.mp4

#!/bin/bash
set -eo pipefail
cd "$(dirname "$0")"
mkdir -p out
python text.py
node film.cjs | ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgba -s 720x1280 -r 24 -i - -i dry.wav -f lavfi -i 'anoisesrc=color=pink:duration=34.375:amplitude=0.031' -filter_complex '[0:v]noise=alls=5:allf=u[v];[1:a]asetrate=20948,aresample=44100,atempo=1.05263,highpass=f=66,acompressor=threshold=0.12:ratio=2:makeup=1.45,aecho=0.9:0.91:48|93|151:0.12|0.075|0.04[vo];[2:a]lowpass=f=900[n];[vo][n]amix=inputs=2:normalize=0,afade=t=out:st=33:d=1.37[a]' -map '[v]' -map '[a]' -t 34.375 -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -b:a 160k -movflags +faststart out/zikr.mp4

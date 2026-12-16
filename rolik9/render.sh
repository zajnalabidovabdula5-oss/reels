#!/bin/bash
set -eo pipefail
mkdir -p out
duration=$(node -p "require('./sync.json').reduce((s,r)=>s+r[0],0)/24")
node film.cjs | ffmpeg -y -v error -f rawvideo -s 720x1280 -pix_fmt rgba -r 24 -i - -f lavfi -i "anoisesrc=color=pink:seed=73:duration=$duration:amplitude=0.024" -af "highpass=f=85,lowpass=f=1090,tremolo=f=0.16:d=0.5,afade=in:d=1,afade=out:st=$(awk -v d="$duration" 'BEGIN{print d-2}'):d=2" -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart out/spider.mp4
ffmpeg -v error -y -i out/spider.mp4 -i /tmp/spider.wav -filter_complex "[1:a]highpass=f=70,acompressor=threshold=0.12:ratio=2:attack=15:release=200:makeup=1.6[voice];[voice][0:a]amix=inputs=2:normalize=0,alimiter=limit=0.84:level=false:latency=true[a]" -map 0:v -map '[a]' -c:v copy -c:a aac -b:a 144k -movflags +faststart out/spider-voice.mp4

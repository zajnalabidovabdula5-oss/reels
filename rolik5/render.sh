#!/bin/bash
set -eo pipefail
mkdir -p out
duration=$(ffprobe -v error -show_entries format=duration -of csv=p=0 voice.wav)
fade=$(awk -v d="$duration" "BEGIN {print d-1.5}")
node film.cjs | ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgba -s 720x1280 -r 24 -i - -i voice.wav -f lavfi -i "anoisesrc=color=pink:duration=$duration:amplitude=0.018" -filter_complex "[0:v]noise=alls=8:allf=u[v];[2:a]lowpass=f=1050,tremolo=f=0.25:d=.5,afade=t=out:st=$fade:d=1.5[n];[1:a]highpass=f=70,equalizer=f=6500:t=q:w=1.5:g=-2,acompressor=threshold=0.13:ratio=2:makeup=1.35[vo];[vo][n]amix=inputs=2:normalize=0[a]" -map '[v]' -map '[a]' -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -b:a 144k -movflags +faststart out/leaves.mp4

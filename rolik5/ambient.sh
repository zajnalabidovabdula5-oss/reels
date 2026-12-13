#!/bin/bash
set -eo pipefail
d=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 out/leaves.mp4)
fade=$(awk -v d="$d" 'BEGIN {print d-1.5}')
ffmpeg -v error -y -i out/leaves.mp4 -f lavfi -i "anoisesrc=color=pink:duration=$d:amplitude=0.018" -map 0:v:0 -map 1:a:0 -af "lowpass=f=1050,tremolo=f=0.25:d=.5,afade=in:d=0.5,afade=out:st=$fade:d=1.5" -c:v copy -c:a aac -b:a 128k -movflags +faststart out/leaves-ambient.mp4

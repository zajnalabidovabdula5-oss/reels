#!/bin/bash
set -eo pipefail
python3 guide.py
ffmpeg -v error -y -i out/bees.mp4 -i /tmp/bee-guide.wav -filter_complex "[1:a]highpass=f=75,acompressor=threshold=0.15:ratio=2:attack=15:release=220:makeup=1.35[vo];[vo][0:a]amix=inputs=2:normalize=0,alimiter=limit=0.86:level=false:latency=true[a]" -map 0:v -map '[a]' -c:v copy -c:a aac -b:a 144k -movflags +faststart out/bees-guide.mp4

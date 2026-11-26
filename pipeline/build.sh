#!/usr/bin/env bash
# Rebuild the reel end to end. Run from the repo root.
#   deps: ffmpeg, node (playwright+chromium), python3 (numpy, scipy, piper-tts)
#   voice model: github.com/rhasspy/piper releases -> voice-en-us-ryan-high.tar.gz
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p build/vo seg
python3 -I tts.py           # script.json -> build/vo/*.wav + timeline.json
python3 -I words.py         # timeline.json -> captions.json (word-level timing)
python3 -I score.py         # -> build/score.wav (original score, numpy)
python3 -I inject.py        # render.template.html + captions.json -> render.html
python3 -I audio.py        # voice chain + sidechain duck + loudnorm -> build/mix.wav
for i in 0 1 2 3; do a=$((i*392)); b=$(((i+1)*392)); [ $i -eq 3 ] && b=1565
  node frames.js $a $b seg/s$i.mp4 & done; wait
printf "file 'seg/s%d.mp4'\n" 0 1 2 3 > concat.txt
ffmpeg -y -f concat -safe 0 -i concat.txt -c copy build/video.mp4
ffmpeg -y -i build/video.mp4 -i build/mix.wav -c:v libx264 -profile:v high -level 4.1 \
  -preset slow -crf 19 -maxrate 12M -bufsize 18M -pix_fmt yuv420p \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 -r 30 \
  -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -shortest \
  ../out/pale-blue-dot_reel_1080x1920.mp4

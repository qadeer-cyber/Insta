#!/usr/bin/env bash
# Rebuild segment 01 end to end. Run from this directory.
#   deps: ffmpeg, node (playwright+chromium), python3 (numpy, scipy)
set -euo pipefail
cd "$(dirname "$0")"
VO="${1:?usage: build.sh /path/to/voiceover.mp3}"
mkdir -p seg build
ffmpeg -y -i "$VO" -ar 48000 -ac 1 vo.wav -loglevel error
python3 -I align.py vo.wav                 # verify the pause map still matches scenes.js
python3 -I build_html.py                   # glsl + js  -> seg1.html
python3 -I score2.py                       # -> bed.wav  (score + wind + sfx)
ffmpeg -y -i "$VO" -af "aresample=48000,highpass=f=80,equalizer=f=240:t=q:w=1.0:g=-1.8,\
equalizer=f=3100:t=q:w=1.4:g=2.4,equalizer=f=7600:t=q:w=2.4:g=-1.6,\
acompressor=threshold=-20dB:ratio=2.8:attack=8:release=190:makeup=2,\
alimiter=limit=0.95,pan=stereo|c0=c0|c1=c0" -c:a pcm_s16le voice.wav -loglevel error
ffmpeg -y -i voice.wav -i bed.wav -filter_complex \
 "[0:a]asplit=2[vx][key];[1:a][key]sidechaincompress=threshold=0.030:ratio=9:attack=10:release=380:makeup=1,volume=0.40[bed];\
[vx][bed]amix=inputs=2:normalize=0:dropout_transition=0,loudnorm=I=-14:TP=-1.0:LRA=11,alimiter=limit=0.97[out]" \
 -map '[out]' -ar 48000 -ac 2 -c:a pcm_s16le mix.wav -loglevel error
# 1233 frames @30fps; split small so no single worker runs too long
B=(0 78 155 232 309 463 617 771 925 1079 1233)
for i in $(seq 0 9); do node frames2.js ${B[$i]} ${B[$((i+1))]} seg/p$i.mp4 & 
  if (( (i+1) % 4 == 0 )); then wait; fi; done; wait
: > concat.txt; for i in $(seq 0 9); do echo "file 'seg/p$i.mp4'" >> concat.txt; done
ffmpeg -y -f concat -safe 0 -i concat.txt -c copy build/video.mp4 -loglevel error
ffmpeg -y -i build/video.mp4 -i mix.wav -c:v libx264 -profile:v high -level 4.2 -preset slow \
 -crf 18 -maxrate 16M -bufsize 24M -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 \
 -colorspace bt709 -r 30 -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -shortest \
 ../out/google-vids-urdu_segment-01_1920x1080.mp4

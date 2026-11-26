# Google Vids (Urdu) — YouTube segment 01

41.09 s · 1920×1080 · 30 fps · H.264 + AAC · −13.9 LUFS.
Built around the client's own Urdu voiceover, which is the source of truth for
every cut. See **SCENES.md** for the timestamped scene list, asset credits and QC report.

## Rebuild
```bash
bash pipeline/build.sh /path/to/voiceover.mp3
```
Needs `ffmpeg`, `node` with Playwright + Chromium (WebGL via SwiftShader), and
Python with `numpy` + `scipy`. Nothing is downloaded at build time; the Nastaliq
font ships in `pipeline/`.

## What is in pipeline/
| File | Role |
|---|---|
| `align.py` | measures the voiceover's RMS envelope and prints the pause map the cuts are built on |
| `desert.glsl` | GPU raymarched dune field — sun, shadows, aerial haze, sand sparkle |
| `terr.js` | exact JS mirror of the terrain, so cameras and camels sit on the ground |
| `cam.js` | camera basis + world→screen projection matching the shader |
| `act1.js` | the four desert camera setups, the camel caravan, wind-blown sand |
| `grade.js` | film grade: contrast/saturation, highlight bloom, anamorphic sun streak, tonal split, vignette, grain |
| `act2.js` | product-intro space, the footage card, Urdu/Latin type, RTL prompt typing |
| `scenes.js` | the timeline — every beat keyed to a measured clause boundary |
| `score2.py` | original score, desert wind, whooshes and key ticks, synthesised in NumPy |
| `frames2.js` | drives `SEEK(t)` frame by frame and pipes PNGs into x264 |

## Re-rendering notes
Rendering is GPU-raymarched through software GL, so it is slow (~2–12 s/frame
under contention). `build.sh` therefore splits the job into ten short workers
four at a time; keep chunks small so no single worker is long-running.

## Segment 02
The card slot in `act2.js` (`filmFrame`) takes a real screen recording. This
segment needed none — the narration introduces Google Vids but demonstrates no
interface — so no product UI was fabricated. Segment 02 will need the recording.

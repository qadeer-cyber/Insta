# Pale Blue Dot — vertical documentary reel

A 52-second, 1080×1920 documentary reel for Instagram / Facebook Reels, generated
end to end from code. No stock footage, no stock music, no licensed assets.

| | |
|---|---|
| Output | `out/pale-blue-dot_reel_1080x1920.mp4` |
| Cover | `out/cover_1080x1920.jpg` |
| Spec | 1080×1920, 30 fps, H.264 High @ CRF 19, yuv420p, AAC 192 kbps / 48 kHz |
| Loudness | −13.8 LUFS integrated, −1.0 dBTP |
| Length | 52.17 s |

## How it is built

Every frame is drawn procedurally on an HTML canvas and screenshotted through
headless Chromium; every sound is synthesised. Nothing is sampled.

1. **`tts.py`** — narration from `script.json` via Piper neural TTS, 1.09× length
   scale for documentary pacing. Emits per-line wavs and `timeline.json`.
2. **`words.py`** — distributes each line's duration across its words (weighted by
   character count plus punctuation pauses) and chunks them into caption groups.
3. **`score.py`** — the original score, written in NumPy: D-minor pad progression,
   sub drone, synthetic convolution reverb, a riser into the reveal, sub impacts
   on cuts, and a hard duck to 12 % at 25.12 s.
4. **`audio.py`** — voice chain (85 Hz HPF, −2.5 dB at 300, +3.2 dB presence at
   3.3 k, de-ess, 3.2:1 compression, short plate) then sidechain-ducks the score
   against the voice and normalises to −14 LUFS.
5. **`render.template.html`** — the visual engine. A single deterministic
   `SEEK(t)` draws any frame: parallax starfield, vector spacecraft, archival
   title card with scanlines and chromatic split, link-budget waveform, camera
   slew, the dot in a sunbeam, dust motes, a five-billion-year timeline, and the
   Golden Record with its pulsar map.
6. **`frames.js`** — Playwright drives `SEEK(t)` frame by frame and pipes PNGs
   straight into x264. Four workers render in parallel.

## Rebuild

```bash
bash pipeline/build.sh
```

Requires `ffmpeg`, `node` with Playwright + Chromium, and Python with `numpy`,
`scipy` and `piper-tts`. The voice model is not committed — fetch
`voice-en-us-ryan-high.tar.gz` from the rhasspy/piper releases and extract it to
`pipeline/dl/v/`, or point `PIPER_MODEL` at your own.

## Retargeting

Edit `script.json` — the text, per-line gaps, scene names and emphasised words —
then rebuild. Scene boundaries live in the `S` table in
`render.template.html` and are driven by the same timeline.

## Credits

Narration is the MIT-licensed Piper `en_US-ryan-high` voice, not a human read.
The phrase "a mote of dust, suspended in a sunbeam" is Carl Sagan's, and is
attributed in the narration itself.

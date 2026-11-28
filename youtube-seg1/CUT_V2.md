# Segment 01 — v2 (recut on the Google Vids footage)

**41.09 s · 1920×1080 · 30 fps · 1232 frames · H.264 High + AAC · −13.9 LUFS**
Ends live on a moving frame. File: `out/google-vids-urdu_segment-01_v2_1920x1080.mp4`

## What changed from v1
Every procedurally rendered desert shot was thrown out and replaced with the
AI-generated footage from Google Vids. The synthetic camels and sand particles were
deleted too — the real footage has its own. The grade was pulled right back
(contrast 1.055 / saturation 1.06 plus a gentle tonal split) because the Vids
footage arrives already graded; the heavy bloom, sun streak and vignette that
propped up the CG would have damaged it.

## Source footage
One 70.29 s file, 1920×1080 30 fps, containing **seven 10-second generations**
(boundaries measured at 10 / 20 / 30 / 40 / 50 / 60 s):

| Clip | Source | Content |
|---|---|---|
| C1 | 0–10 s | low over rippled dune, caravan on the horizon, forward move |
| C2 | 10–20 s | dusk / blue hour, sun just below the horizon |
| C3 | 20–30 s | macro sand, sparkling grains, long shadows |
| C4 | 30–40 s | wide sunset, sun sitting on the horizon |
| C5 | 40–50 s | dune crest, caravan, sand blowing, backlit |
| C6 | 50–60 s | sun lower, sand streaming off the crest |
| C7 | 60–70 s | wide dune field, caravan distant |

## Edit decision list
Cuts land on the measured clause boundaries, so footage changes on your pauses.

| Out (s) | Frames | Source | Why |
|---|---|---|---|
| 0.00–2.27 | 68 | C2 @ 11.0 | *"آپ کے ذہن میں ایک سین ہے۔"* — dusk, moody, the idea forming |
| 2.27–3.50 | 37 | C3 @ 22.0 | *"سنہری ریت،"* — macro sand, literal match |
| 3.50–5.07 | 47 | C4 @ 32.0 | *"ڈوبتا ہوا سورج،"* — sun on the horizon |
| 5.07–7.80 | 82 | C5 @ 41.5 | *"آگے بڑھتا ہوا کیمرا۔"* — the hero forward move with caravan |
| 7.80–8.73 | 28 | C6 @ 52.0 | *"اب سوچیں،"* — sand streaming |
| 8.73–11.90 | 95 | C1 @ 1.5 | *"آپ کے الفاظ سے ویڈیو بن جائے۔"* + the Urdu prompt types on screen |
| 11.90–14.13 | 67 | C7 @ 60.5 | collapses into the product card |
| 14.13–17.50 | 101 | C1 @ 5.0 | the free / limited claim |
| 18.01–20.90 | 87 | 5 distinct stills | frame strip — **پہلی ویڈیو** |
| 20.90–22.86 | 59 | — | prompt field — **پرامپٹ** |
| 22.86–26.33 | 104 | C5 @ 44.0 | wipe reveal — **دلچسپ سین** |
| 26.33–39.24 | 387 | none | Act 3 caveat — typography only |
| 39.24–41.09 | 56 | C1 @ 2.0 | handoff, ends mid-motion |

## The AI watermark — retained deliberately
Every generated frame carries Google's four-pointed sparkle at roughly
**(1745, 897), about 65×70 px**. It is **left in**. It marks the footage as
AI-generated, removing it would likely breach Google's terms, and in a video whose
subject *is* AI video generation it supports the message. If you want it gone, do it
at the source via your Google plan settings, not in post. (SynthID is also embedded
invisibly, so cropping the sparkle would not actually remove provenance.)

## Still missing — 12.91 s, and all product UI
`B-01`…`B-08` from the brief were not delivered. Consequences:
- **26.33–39.24 s** (the monthly-limit caveat) is carried by typography alone.
- **No genuine Google Vids interface appears anywhere in the segment.** Nothing was
  fabricated to cover this: the "Google Vids" beat is typographic and the prompt
  field is a neutral input, not a depiction of the real product.
- `B-04` — the shot of the prompt being typed in the real UI — is the one that would
  close the loop with the opening. It is still the highest-value missing asset.

## Credits
| Asset | Source |
|---|---|
| Urdu voiceover | Client (ElevenLabs IVC of their own voice) |
| Desert footage | AI-generated in **Google Vids**, supplied by the client (created by Muhammad Burhan Zahid). Visible AI watermark retained. |
| Score, wind, SFX | Original, synthesised in NumPy (`pipeline/score2.py`) |
| Typography, card, studio, graphics | Original (`pipeline/act2.js`, `scenes.js`, `grade.js`) |
| Noto Nastaliq Urdu | Google Fonts, SIL OFL 1.1 |
| Inter / Inter Display, JetBrains Mono | SIL OFL 1.1 |

## QC
no black frames · no frozen spans · −13.9 LUFS · 41.090 s (matches the voiceover) ·
Nastaliq verified in the encoded output · ends live, no fade

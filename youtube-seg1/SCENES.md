# Segment 01 — "Google Vids: free AI video generation" (Urdu)

**Duration 41.09 s · 1920×1080 · 30 fps · H.264 + AAC · −13.9 LUFS**
Ends **live on a moving frame** — no fade-out, no end card — so segment 02 butt-joins cleanly.

## How the timeline was derived
The attached voiceover is the source of truth. I measured a 10 ms RMS envelope of
`ElevenLabs_…_v4.mp3` and found 16 pauses ≥ 100 ms at −38 dB. The 16 clauses of the
Urdu script map onto those 16 pauses one-to-one, so every cut below sits on a real
pause in your delivery, not on an estimate.

## Timestamped narration + scene list

| # | In–Out | Urdu (as spoken) | Visual |
|---|--------|------------------|--------|
| 1 | 0.00–1.79 | آپ کے ذہن میں ایک سین ہے۔ | **Shot A** — dusk dune field, under-exposed, slow forward dolly. The idea forming. |
| 2 | 2.27–3.18 | سنہری ریت، | **Shot B** — cut in closer, sun lifts, sand turns gold. Push in. |
| 3 | 3.50–4.69 | ڈوبتا ہوا سورج، | **Shot C** — wide, sun sitting on the horizon, crests rim-lit. |
| 4 | 5.06–7.21 | اور صحرا میں آگے بڑھتا ہوا کیمرا۔ | **Shot D** — the signature low forward dolly; camel caravan crosses the ridge; sand drifts across frame. |
| 5 | 7.80–8.32 | اب سوچیں، | Shot D continues, camera keeps travelling. |
| 6 | 8.73–11.42 | یہی منظر آپ کے الفاظ سے ویڈیو بن جائے۔ | Your own words type on screen in Urdu (RTL) over the live shot — the hinge of the segment. |
| — | 11.42–12.30 | *(transition)* | The full frame collapses into a floating 16:9 card. Sub impact + whoosh. |
| 7 | 11.91–13.85 | گوگل وِڈز میں آپ ایسا کر سکتے ہیں، | Clean product-introduction space. Card holds the desert footage. Label: **Google Vids / گوگل وِڈز**. |
| 8 | 14.12–17.50 | اور محدود مقدار میں اے آئی ویڈیوز مفت بھی بنا سکتے ہیں۔ | Claim beat — **محدود مقدار میں — مفت**. No quota numbers, no "unlimited". |
| 9 | 18.01–20.91 | آج ہم دیکھیں گے کہ اپنی پہلی ویڈیو کیسے بنانی ہے، | Frame strip assembles left→right. Label **پہلی ویڈیو / STEP 01**. |
| 10 | 21.27–22.54 | پرامپٹ میں کیا لکھنا ہے، | Prompt field, Urdu typing RTL with caret + key ticks. **پرامپٹ / STEP 02**. |
| 11 | 22.86–26.33 | اور ایک عام سے آئیڈیے کو دلچسپ سین میں کیسے بدلنا ہے۔ | Wipe transforms a flat grey plate into the cinematic frame. **دلچسپ سین / STEP 03**. |
| 12 | 26.89–28.81 | سب سے پہلے ایک بات واضح کر لیں۔ | **Tone shift to cool/sober.** Rule draws across frame. No text — a breath. |
| 13 | 29.17–31.80 | مفت ویڈیو جنریشن کی ماہانہ حد ہوتی ہے۔ | **ماہانہ حد** / MONTHLY LIMIT. |
| 14 | 32.17–34.53 | آپ کے اکاؤنٹ میں جتنی سہولت دستیاب ہے، | **اپنے اکاؤنٹ میں چیک کریں** / CHECK YOUR OWN ACCOUNT. |
| 15 | 34.77–35.66 | وہیں سے چیک کریں۔ | Same card held through the clause. |
| 16 | 36.01–38.70 | ہر فیچر ہر اکاؤنٹ میں ایک جیسا نہیں ہوتا۔ | **ہر اکاؤنٹ ایک جیسا نہیں** / FEATURES VARY BY ACCOUNT. |
| 17 | 39.24–41.09 | اب آتے ہیں کام کی بات پر۔ | Motion returns, frame scales up and travels forward. **Ends live at 41.09 s.** |

## Claims check
On-screen text states only what you say: a **limited** amount, **free**, with a
**monthly limit**, and that availability **varies by account**. No invented quotas,
no "unlimited", no channel name, no logo, no presenter, no added narration.

## Asset credits
| Asset | Source | Licence |
|---|---|---|
| Urdu voiceover | Supplied by the client (ElevenLabs IVC of their own voice) | Client-owned |
| Desert footage | **Original** — GPU raymarched dune field written for this project (`desert.glsl`) | Original work |
| Camels, sand drift, all graphics | **Original** — procedural vector/canvas | Original work |
| Score, wind, whooshes, key ticks | **Original** — synthesised in NumPy (`score2.py`) | Original work |
| Noto Nastaliq Urdu | Google Fonts, via npm `@fontsource/noto-nastaliq-urdu` | SIL Open Font License 1.1 |
| Inter / Inter Display, JetBrains Mono | System-installed | SIL Open Font License 1.1 |

No stock footage, no stock music, no paid services, no third-party screenshots.

## Known gap — read before segment 02
This segment contains **no Google Vids interface walkthrough**, because your narration
here doesn't demonstrate one. I therefore did **not** fabricate any product UI: the
"Google Vids" beat is typographic, and the prompt field is a neutral text input, not a
depiction of the real product. Your screen recording drops into the card slot
(`filmFrame`) whenever you send it, and it is genuinely required for segment 02.

## QC report (run against the delivered MP4, not the source frames)

| Check | Result |
|---|---|
| Container / codecs | H.264 High @ L4.2, yuv420p, BT.709 · AAC-LC 192 kbps 48 kHz stereo |
| Resolution / rate | 1920×1080, 30 fps, **1233 frames** (= 41.10 s) |
| Duration vs source VO | source 41.0906 s → delivered 41.090 s |
| Black frames | none (`blackdetect d=0.05 pix_th=0.02`) |
| Frozen spans | none (`freezedetect n=-60dB d=1.0`) |
| A/V sync | **+10 ms constant** (0.3 frames) — AAC encoder delay, not drift: first third +10 ms, last third +10 ms. Perceptual threshold is ~45 ms. |
| Voice integrity | envelope correlation with the original upload **0.909**; no pitch, tempo or wording change applied |
| Loudness | −13.9 LUFS integrated, −1.0 dBTP (YouTube target −14) |
| Urdu rendering | verified in the encoded output: connected Nastaliq forms, correct RTL order |
| Cut-point continuity | all 5 render-chunk joins inspected frame-either-side — seamless, no jump or colour shift |
| Cropping / safe area | no crop; all text inside a 5 % margin |
| Ending | final frame is **live and moving** (card mid-travel), no fade, no end card |

## Deliverables
```
out/google-vids-urdu_segment-01_1920x1080.mp4   finished segment
out/segment-01_audio-mix_48k.wav                full mix stem (for an NLE)
out/segment-01_music-sfx-bed_48k.wav            music + wind + SFX only, no voice
out/thumbnail_1920x1080.jpg                     frame grab
pipeline/                                       everything needed to re-render
```

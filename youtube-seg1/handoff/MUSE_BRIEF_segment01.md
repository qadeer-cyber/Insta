# BRIEF FOR MUSE — Google Vids segment 01 (Urdu), asset generation

You have Google Vids open in a cloud browser. I need you to produce the **visual
assets** for a 41.09-second Urdu-narrated YouTube segment. I am not asking you to
edit the final video — only to deliver clips and screen recordings cut to the
timings below, which I will assemble against the voiceover.

## The audio is the source of truth
Duration **41.090 s**. The narration was measured (10 ms RMS envelope): it contains
16 pauses ≥100 ms, and the 16 clauses map onto them one-to-one. **Every timing below
sits on a real pause in the delivery — do not round them or re-time them.**

## The creative spine (please preserve this)
The segment opens on a Thar Desert scene described in the narration — golden sand,
setting sun, a camera moving forward. Later the narration says *"this very scene
becomes a video from your words."*

So: **the desert clips in Part A must be generated inside Google Vids from a text
prompt, and Part B must show that same prompt being typed.** The opening is then a
genuine demonstration of the product rather than decoration. Use this exact prompt
string when generating Part A and when typing on camera in B-04:

> `A camera moves slowly forward over golden Thar Desert dunes at sunset, sand
> drifting in the wind, distant camels on the horizon, warm cinematic light`

---

# PART A — AI-generated desert clips (generate these *in Google Vids*)

16:9, highest resolution offered. Generate **each clip ~2× the needed length** so I
have trim handles. No on-screen text, no captions, no people in frame except the
distant camels in A-04, no logos, no watermarks if avoidable.

| ID | Covers | Needed | Generation prompt |
|---|---|---|---|
| A-01 | 0.00–2.27 | 2.3 s | Wide low-angle shot across vast Thar Desert dunes at dusk, deep amber-to-blue sky, sun just below the horizon, soft rim light on the dune crests, camera dollying slowly forward near ground level, fine sand drifting, cinematic anamorphic look, no people |
| A-02 | 2.27–3.50 | 1.3 s | Macro close-up of golden desert sand ripples, warm low sunlight raking across the surface, individual grains glinting, slow push-in, shallow depth of field, cinematic |
| A-03 | 3.50–5.06 | 1.6 s | Wide cinematic shot of a large orange sun setting exactly on the horizon of a Thar Desert dune field, heat haze, long shadows stretching across the sand, slow push in, golden hour, no people |
| A-04 | 5.06–7.80 | 2.8 s | Low forward tracking shot gliding over a Thar Desert dune crest at golden hour, sand streaming across the frame, a distant caravan of camels silhouetted on a far ridge, warm backlight, steady forward dolly, cinematic |
| A-05 | 7.80–8.73 | 1.0 s | Slow cinematic drift over Thar Desert dunes at sunset, sand streaming off a crest in the wind, warm backlit haze, no people |
| A-06 | 8.73–11.91 | 3.2 s | Majestic slow forward move over golden Thar Desert dunes at sunset, dust suspended in warm air, distant camels on the horizon, deep shadows in the troughs, cinematic golden hour |

**A-04 and A-06 are the hero shots** — spend your regenerations there. If a
generation produces rocky mountains rather than smooth wind-formed dunes, discard it
and re-prompt; "dunes", "wind-formed", "smooth sand ridges" help.

---

# PART B — genuine Google Vids screen recordings

Record the **real interface**. Do not mock anything up, do not re-create a UI, do not
use marketing screenshots. Every visible button must be the real product. Move the
cursor deliberately and slowly — this is documentary pacing, not a speed-run.

| ID | Covers | Needed | What to record |
|---|---|---|---|
| B-01 | 11.91–14.12 | 2.2 s | Google Vids opening — the landing/home view, cursor arriving. Calm, establishing. |
| B-02 | 14.12–17.50 | 3.4 s | Navigating to where AI video generation is offered. Show the entry point clearly. |
| B-03 | 18.01–20.91 | 2.9 s | Starting a new video — the first concrete step a beginner takes. |
| B-04 | 21.27–22.86 | 1.6 s | **Typing the prompt string above into the real prompt field.** Type it at a natural pace, do not paste. This is the shot that closes the loop with Part A. |
| B-05 | 22.86–26.33 | 3.5 s | Submitting the prompt and the generated result appearing. The "ordinary idea becomes an interesting scene" payoff. |
| B-06 | 29.17–35.66 | 6.5 s | Wherever the account actually shows **what is available to this account** — usage, plan, or limits. Real screen. |
| B-07 | 36.01–38.70 | 2.7 s | Anything that honestly shows features/availability differing by account or plan. If no such screen exists, say so and skip it. |
| B-08 | 39.24–41.09 | 1.9 s | A forward-moving beat — scrolling or opening into the editor. **Must end mid-motion**, no settling, no closing. |

## Hard constraints on Part B
1. **Privacy.** No Gmail address, account name, avatar, profile photo, or personal
   Drive file names in frame. Use a clean account, or crop/blur before sending.
2. **No invented numbers.** The narration says only: a *limited* amount, *free*, a
   *monthly* limit, and that availability *varies by account*. If B-06 shows a real
   quota figure, that is fine — it is the user's own screen. Do not add graphics,
   callouts or captions asserting any figure.
3. If a feature named above does not exist, or is not available on this account,
   **report that instead of substituting something that looks similar.**

---

# Delivery spec

- **1920×1080 or higher, 16:9**, 30 or 60 fps, MP4 / H.264 (or MOV). Audio not needed.
- One file per ID, named exactly `A-01.mp4`, `B-04.mp4`, etc.
- Include ~1 s of handle before and after each clip's needed length.
- No burned-in text, captions, cursors highlights, zoom effects, transitions or music.
  Deliver clean plates; all grading, typography and cutting happens downstream.

# Report back with
1. Which IDs you produced, and the actual duration of each.
2. For Part A: how many generations each shot took, and the real clip-length limit
   Google Vids gave you.
3. For Part B: the real constraints you hit — what the account could and could not do,
   and the exact wording of any limit shown on screen.
4. Anything you could not record, and why. A gap reported is more useful than a
   substitute that misrepresents the product.

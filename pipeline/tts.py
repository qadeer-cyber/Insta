"""script.json -> per-line narration wavs + timeline.json (line start/end)."""
import json, subprocess, wave, os, sys
MODEL = os.environ.get("PIPER_MODEL", "dl/v/en-us-ryan-high.onnx")
s = json.load(open("script.json"))
os.makedirs("build/vo", exist_ok=True)
for L in s["lines"]:
    out = f"build/vo/{L['id']:02d}.wav"
    subprocess.run(["python3", "-m", "piper", "--model", MODEL,
                    "--length_scale", "1.09", "--sentence_silence", "0.08",
                    "--output_file", out],
                   input=L["text"].encode(), check=True, capture_output=True)
    with wave.open(out) as w:
        L["dur"] = w.getnframes() / w.getframerate()
t = 0.0
for L in s["lines"]:
    L["start"] = round(t, 3); t += L["dur"] + L["gap"]; L["end"] = round(L["start"] + L["dur"], 3)
s["total"] = round(t, 3)
json.dump(s, open("timeline.json", "w"), indent=1)
print("timeline.json  total =", s["total"], "s")

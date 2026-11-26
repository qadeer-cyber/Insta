"""Voice chain + sidechain-ducked score -> build/mix.wav (-14 LUFS)."""
import json, subprocess
TL = json.load(open("timeline.json")); L = TL["lines"]
TOTAL = 52.19
ins, fc = [], []
for i, l in enumerate(L):
    ins += ["-i", f"build/vo/{l['id']:02d}.wav"]
    ms = int(l["start"] * 1000)
    fc.append(f"[{i}:a]aresample=48000,adelay={ms}|{ms}:all=1[v{i}]")
fc.append("".join(f"[v{i}]" for i in range(len(L))) +
          f"amix=inputs={len(L)}:normalize=0:dropout_transition=0[vraw]")
fc.append("[vraw]highpass=f=85,equalizer=f=120:t=q:w=1.1:g=1.5,"
          "equalizer=f=300:t=q:w=1.0:g=-2.5,equalizer=f=3300:t=q:w=1.3:g=3.2,"
          "equalizer=f=7400:t=q:w=2.2:g=-2.4,"
          "acompressor=threshold=-19dB:ratio=3.2:attack=7:release=170:makeup=2.2,"
          "aecho=0.75:0.28:95:0.085,alimiter=limit=0.94[vox]")
subprocess.run(["ffmpeg", "-y", *ins, "-filter_complex", ";".join(fc),
                "-map", "[vox]", "-ar", "48000", "-ac", "2",
                "build/vox.wav", "-loglevel", "error"], check=True)
mix = (f"[0:a]apad=whole_dur={TOTAL},asplit=2[vx][vkey];"
       "[1:a][vkey]sidechaincompress=threshold=0.035:ratio=7:attack=12:release=420:makeup=1,"
       "volume=0.52[bed];[vx][bed]amix=inputs=2:normalize=0:dropout_transition=0,"
       "loudnorm=I=-14:TP=-1.0:LRA=11,alimiter=limit=0.97[out]")
subprocess.run(["ffmpeg", "-y", "-i", "build/vox.wav", "-i", "build/score.wav",
                "-filter_complex", mix, "-map", "[out]", "-ar", "48000", "-ac", "2",
                "-c:a", "pcm_s16le", "build/mix.wav", "-loglevel", "error"], check=True)
print("build/mix.wav written")

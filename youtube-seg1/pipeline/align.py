"""Derive clause boundaries from the voiceover's RMS envelope.
Prints the pause map the scene timings in scenes.js were built from."""
import wave, numpy as np, sys
path = sys.argv[1] if len(sys.argv)>1 else 'vo.wav'
w=wave.open(path); sr=w.getframerate()
a=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768
hop,win=int(.010*sr),int(.030*sr)
db=20*np.log10(np.array([(a[i:i+win]**2).mean()**.5 for i in range(0,len(a)-win,hop)])+1e-9)
m=db<-38; runs=[];s=None
for i,v in enumerate(m):
    if v and s is None: s=i
    if not v and s is not None:
        if (i-s)*.010>=.10: runs.append((s*.010,i*.010))
        s=None
print(f"duration {len(a)/sr:.3f}s   {len(runs)} pauses >=100ms")
for x,y in runs: print(f"  {x:6.2f} - {y:6.2f}  ({y-x:.2f}s)")

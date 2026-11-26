import numpy as np, json
from scipy.signal import butter, lfilter, fftconvolve
SR=48000
TL=json.load(open('timeline.json')); DUR=TL['total']+1.8
N=int(DUR*SR); t=np.arange(N)/SR
rng=np.random.default_rng(7)
def lp(x,f,o=2): b,a=butter(o,min(f/(SR/2),0.99),'low'); return lfilter(b,a,x)
def hp(x,f,o=2): b,a=butter(o,max(f/(SR/2),1e-4),'high'); return lfilter(b,a,x)
def seg(x,start,dur,atk,rel,amp=1.0):
    """additively place an enveloped buffer"""
    i0=int(start*SR); n=min(len(x),N-i0)
    if n<=0: return np.zeros(N)
    out=np.zeros(N); out[i0:i0+n]=x[:n]*amp; return out
def env(n,atk,rel,hold=None,curve=2.0):
    e=np.ones(n); a=int(atk*SR); r=int(rel*SR)
    if a>0: e[:a]=np.linspace(0,1,a)**curve
    if r>0 and r<n: e[n-r:]=np.linspace(1,0,r)**curve
    return e
def note(freq,dur,detune=0.0,harm=(1,.5,.28,.14,.07),atk=1.2,rel=2.5,wob=0.12):
    n=int(dur*SR); tt=np.arange(n)/SR
    y=np.zeros(n)
    for k,(h,amp) in enumerate(zip(range(1,len(harm)+1),harm)):
        d=detune*(1+0.6*k)
        vib=1+wob*0.004*np.sin(2*np.pi*(0.21+0.07*k)*tt+k)
        y+=amp*(np.sin(2*np.pi*freq*h*vib*tt)+0.6*np.sin(2*np.pi*(freq*h+d)*vib*tt+1.1))
    y/=np.abs(y).max()+1e-9
    return y*env(n,atk,rel)
def nf(name,oct_=0):
    base={'C':-9,'C#':-8,'D':-7,'D#':-6,'E':-5,'F':-4,'F#':-3,'G':-2,'G#':-1,'A':0,'A#':1,'B':2}
    n=name[:-1]; o=int(name[-1])
    return 440.0*2**((base[n]+(o-4)*12)/12)

mus=np.zeros(N)
# ---- sub drone, continuous, breathing
for f,a in ((nf('D1'),.55),(nf('D2'),.34),(nf('A2'),.16)):
    breathe=.72+.28*np.sin(2*np.pi*0.055*t+f%3)
    mus+=a*breathe*np.sin(2*np.pi*f*t+1.3*np.sin(2*np.pi*0.027*t))
mus*=0.5
# ---- pad progression  (start, [notes], dur, amp)
pads=[(0.0,['D3','F3','A3','D4'],13.5,.40),
      (11.0,['A#2','D3','F3'],11.5,.42),
      (21.0,['G2','A#2','D3'],7.6,.40),
      (27.4,['A3','D4','F4','A4'],12.6,.30),
      (38.3,['A#2','D3','F3','A#3'],8.6,.44),
      (46.0,['D2','A2','D3','F3'],7.0,.50)]
for st,ch,d,amp in pads:
    for i,nm in enumerate(ch):
        f=nf(nm)
        mus+=seg(note(f,d,detune=0.55+0.25*i,atk=2.2,rel=3.4),st,d,0,0,amp*(0.85**i))
# ---- riser into the reveal (cut at 25.12)
rl=3.1; nn=int(rl*SR)
nz=rng.normal(0,1,nn); sweep=np.zeros(nn); step=2048
for i in range(0,nn,step):
    f=260+2600*(i/nn)**1.7; sweep[i:i+step]=lp(nz[i:i+step],f,2)
sweep*= (np.linspace(0,1,nn)**2.4)
mus+=seg(sweep/ (np.abs(sweep).max()+1e-9),25.12-rl,rl,0,0,0.30)
# ---- bells (sine + shimmer, long decay)
for st,nm,a in ((25.30,'D5',.50),(27.95,'A4',.34),(31.25,'F5',.26),(46.45,'D5',.40)):
    d=5.5; nn=int(d*SR); tt=np.arange(nn)/SR; f=nf(nm)
    b=(np.sin(2*np.pi*f*tt)+.34*np.sin(2*np.pi*f*2*tt)+.14*np.sin(2*np.pi*f*3.01*tt))
    b*=np.exp(-tt*1.15)*(1+.02*np.sin(2*np.pi*4.3*tt))
    mus+=seg(b,st,d,0,0,a)
# ---- sub impacts on hard cuts
for st,a in ((0.0,.85),(7.70,.42),(21.05,.62),(25.12,1.0),(38.45,.62),(46.25,.80)):
    d=2.2; nn=int(d*SR); tt=np.arange(nn)/SR
    f=np.linspace(78,27,nn)
    k=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*2.3)
    click=lp(rng.normal(0,1,nn),180)*np.exp(-tt*26)*0.5
    mus+=seg(k+click,st,d,0,0,a*0.7)
# ---- the drop: duck everything hard at the pixel reveal
duck=np.ones(N)
i0,i1=int(24.95*SR),int(25.12*SR); duck[i0:i1]=np.linspace(1,.12,i1-i0)
i2=int(26.4*SR); duck[i1:i2]=.12+.88*np.linspace(0,1,i2-i1)**2.2
mus*=duck
# ---- reverb (synthetic stereo IR)
def ir(dur=3.4,dec=2.2,seed=1):
    r=np.random.default_rng(seed); n=int(dur*SR); tt=np.arange(n)/SR
    h=r.normal(0,1,n)*np.exp(-tt*dec); h=lp(h,4200); h[:int(.012*SR)]*=np.linspace(0,1,int(.012*SR))
    return h/np.sqrt((h**2).sum())
wet=np.stack([fftconvolve(mus,ir(seed=s))[:N] for s in (1,2)])
dry=np.stack([mus,mus])
# slight stereo width on dry
dry[1]=np.roll(dry[1],14)
out=dry*0.72+wet*1.5
out=hp(out,29,2); out=lp(out,9000,1)
out=np.tanh(out/ (np.abs(out).max()/0.92+1e-9) *0.85)
out/= np.abs(out).max()/0.80
import wave
w=wave.open('build/score.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out.T*32767).astype('<i2').tobytes()); w.close()
print("score.wav",round(DUR,2),"s")

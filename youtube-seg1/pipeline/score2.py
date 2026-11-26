import numpy as np, wave
from scipy.signal import butter, lfilter, fftconvolve
SR=48000; DUR=41.09; N=int(DUR*SR); t=np.arange(N)/SR
rng=np.random.default_rng(11)
def lp(x,f,o=2):
    f=min(f/(SR/2),0.99); b,a=butter(o,f,'low'); return lfilter(b,a,x)
def hp(x,f,o=2):
    b,a=butter(o,max(f/(SR/2),1e-4),'high'); return lfilter(b,a,x)
def bp(x,lo,hi,o=2):
    b,a=butter(o,[max(lo/(SR/2),1e-4),min(hi/(SR/2),0.99)],'band'); return lfilter(b,a,x)
def place(buf,start,amp=1.0):
    out=np.zeros(N); i0=int(start*SR)
    if i0>=N: return out
    n=min(len(buf),N-i0); out[i0:i0+n]=buf[:n]*amp; return out
def env(n,atk,rel,c=2.0):
    e=np.ones(n); a=int(atk*SR); r=int(rel*SR)
    if a>0: e[:a]=np.linspace(0,1,a)**c
    if r>0 and r<n: e[n-r:]=np.linspace(1,0,r)**c
    return e
def nf(name):
    bs={'C':-9,'C#':-8,'D':-7,'D#':-6,'E':-5,'F':-4,'F#':-3,'G':-2,'G#':-1,'A':0,'A#':1,'B':2}
    return 440.0*2**((bs[name[:-1]]+(int(name[-1])-4)*12)/12)
def pad(freq,dur,atk=2.4,rel=3.2,det=0.5):
    n=int(dur*SR); tt=np.arange(n)/SR; y=np.zeros(n)
    for k,amp in enumerate([1,.52,.30,.16,.08]):
        h=k+1; vib=1+0.0035*np.sin(2*np.pi*(0.19+0.06*k)*tt+k)
        y+=amp*(np.sin(2*np.pi*freq*h*vib*tt)+0.62*np.sin(2*np.pi*(freq*h+det*(1+0.7*k))*vib*tt+1.2))
    y/=np.abs(y).max()+1e-9
    return y*env(n,atk,rel)

mus=np.zeros(N)
# ---- tanpura-like drone, shaped per act
dr=np.zeros(N)
for f,a in ((nf('D1'),.60),(nf('D2'),.34),(nf('A2'),.20),(nf('D3'),.10)):
    br=.70+.30*np.sin(2*np.pi*0.048*t+f%4)
    dr+=a*br*np.sin(2*np.pi*f*t+1.2*np.sin(2*np.pi*0.023*t))
shape=np.interp(t,[0,5,11.9,20,26.6,26.9,33,39.2,41.09],[0.55,0.85,0.95,0.90,0.80,0.46,0.42,0.62,0.66])
mus+=dr*shape*0.52
# ---- pads
for st,ch,d,amp in [(0.0,['D3','F3','A3'],7.0,.30),(5.06,['A#2','D3','F3'],8.2,.32),
                    (11.91,['F2','A2','C3','F3'],8.0,.34),(18.01,['G2','A#2','D3'],6.2,.32),
                    (22.86,['A#2','D3','F3'],5.2,.30),(26.89,['D2','A2'],7.0,.26),
                    (32.17,['D2','F2','A2'],8.2,.24),(39.24,['F2','A2','D3','F3'],3.4,.40)]:
    for i,nm in enumerate(ch):
        mus+=place(pad(nf(nm),d,det=.45+.2*i),st,amp*(0.86**i))
# ---- soft product pulse (Act 2 only)
for k in range(int((26.33-11.91)/0.52)+1):
    st=11.91+k*0.52
    n=int(0.42*SR); tt=np.arange(n)/SR
    p=np.sin(2*np.pi*73.4*tt)*np.exp(-tt*7.5)
    mus+=place(p,st,0.085)
# ---- sub impacts on structural cuts
for st,a in ((0.0,.55),(5.06,.30),(11.91,.85),(18.01,.34),(26.89,.62),(39.24,.50)):
    n=int(2.0*SR); tt=np.arange(n)/SR
    f=np.linspace(76,27,n); k=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*2.5)
    k+=lp(rng.normal(0,1,n),150)*np.exp(-tt*22)*0.45
    mus+=place(k,st,a*0.62)
# ---- reverb
def ir(dur=2.8,dec=2.4,seed=1):
    r=np.random.default_rng(seed); n=int(dur*SR); tt=np.arange(n)/SR
    h=r.normal(0,1,n)*np.exp(-tt*dec); h=lp(h,4800)
    h[:int(.010*SR)]*=np.linspace(0,1,int(.010*SR)); return h/np.sqrt((h**2).sum())
wet=np.stack([fftconvolve(mus,ir(seed=s))[:N] for s in (1,2)])
dry=np.stack([mus,np.roll(mus,16)])
M=dry*0.74+wet*1.35

# ===== SFX =====
sfx=np.zeros((2,N))
# desert wind (Act 1, fades out by 14s)
wn=rng.normal(0,1,N)
wind=np.zeros(N); step=4096
cut=800+650*np.sin(2*np.pi*0.07*t)+420*np.sin(2*np.pi*0.021*t+1.1)
for i in range(0,N,step):
    wind[i:i+step]=bp(wn[i:i+step],160,max(260,cut[i]),2)
wamp=np.interp(t,[0,1.5,5.0,8.0,11.9,14.0,41.09],[0.30,0.62,0.78,0.70,0.55,0.0,0.0])
wind=wind/(np.abs(wind).max()+1e-9)*wamp
sfx+=np.stack([wind,np.roll(wind,31)])*0.30
# whooshes on major transitions
for st,a,up in ((11.60,1.0,True),(17.95,.45,False),(21.21,.45,False),(22.80,.45,False),(26.83,.55,False),(39.18,.50,True)):
    d=0.85; n=int(d*SR); nz=rng.normal(0,1,n); w=np.zeros(n)
    for i in range(0,n,1024):
        u=i/n; f=(420+5200*u) if up else (3400-2400*u)
        w[i:i+1024]=bp(nz[i:i+1024],max(180,f*0.4),min(f,18000),2)
    w*= (np.linspace(0,1,n)**1.8)*np.exp(-np.arange(n)/SR*2.2) if up else np.exp(-np.arange(n)/SR*4.0)
    w/=np.abs(w).max()+1e-9
    sfx+=np.stack([place(w,st,a*0.17),place(np.roll(w,23),st,a*0.17)])
# typing ticks
PROMPT_LEN=43
for (t0,t1) in ((8.95,11.30),(21.35,22.40)):
    for k in range(PROMPT_LEN):
        st=t0+(t1-t0)*k/PROMPT_LEN
        n=int(0.05*SR); tt=np.arange(n)/SR
        c=bp(rng.normal(0,1,n),1400,6200,2)*np.exp(-tt*110)
        c/=np.abs(c).max()+1e-9
        sfx+=np.stack([place(c,st,0.055),place(c,st+0.002,0.045)])
OUT=M*0.72+sfx
OUT=hp(OUT,30,2); OUT=lp(OUT,13000,1)
OUT=np.tanh(OUT/(np.abs(OUT).max()/0.9+1e-9)*0.9)
OUT/=np.abs(OUT).max()/0.82
w=wave.open('bed.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((OUT.T*32767).astype('<i2').tobytes()); w.close()
print('bed.wav', round(DUR,2),'s')

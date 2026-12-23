"""스토리 영상 배경음악(music.aac)을 만드는 스크립트. 샘플 없이 전부 합성한 자작곡이라 저작권 문제가 없음.
120BPM 20초. video.mjs의 장면 전환(2, 5, 7, 11, 13초)과 유형 공개(15초), 마무리(18초)에 맞춰 효과음과 드롭이 들어감.
실행(macOS, numpy와 ffmpeg 필요): python3 tools/music.py"""
import numpy as np, subprocess, pathlib
SR=48000; N=20*SR; rng=np.random.default_rng(7)
drums=np.zeros((N,2)); music=np.zeros((N,2)); fx=np.zeros((N,2))
hz=lambda m:440*2**((m-69)/12)
tt=lambda d:np.arange(int(d*SR))/SR
def put(bus,t,s,g=1,pan=0):
    i=int(round(t*SR)); s=s[:max(0,N-i)]
    bus[i:i+len(s),0]+=s*g*np.sqrt((1-pan)/2)*1.414; bus[i:i+len(s),1]+=s*g*np.sqrt((1+pan)/2)*1.414
def filt(x,lo=0,hi=1e9):
    f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(np.fft.rfft(x)/(1+(f/hi)**4)*((f/max(lo,1))**4/(1+(f/max(lo,1))**4) if lo else 1),len(x))
noise=lambda d:rng.standard_normal(int(d*SR))
fade=lambda s,a=.003,r=.01:s*np.minimum(1,np.minimum(np.arange(len(s))/(a*SR),np.arange(len(s))[::-1]/(r*SR)))
t=tt(.32); KICK=fade(np.tanh(1.8*np.sin(2*np.pi*(48*t+13*(1-np.exp(-t*28))/1))*np.exp(-t*9)),.001)
CLAP=fade(filt(noise(.25),900,7000)*(np.exp(-tt(.25)*22)+.7*(np.modf(tt(.25)/.011)[0]<.4)*(tt(.25)<.033)))*.55
HAT=fade(filt(noise(.06),7500)*np.exp(-tt(.06)*70),.001)*.5; OPEN=fade(filt(noise(.2),7000)*np.exp(-tt(.2)*16),.001)*.4
CRASH=fade(filt(noise(1.8),3500)*np.exp(-tt(1.8)*2.6),.001,.1)*.5
def saw(f,d,cut):
    t=tt(d); s=sum(np.sin(2*np.pi*f*k*t+k)/k*np.exp(-(f*k/cut)**2-t*k*1.2) for k in range(1,int(min(40,16000/f))+1)); return s
def pluck(m,d=.35): return fade(sum(saw(hz(m)*c,d,3800) for c in(.996,1.004))*np.exp(-tt(d)*7)*.5)
def bell(m,d=.45): t=tt(d); f=hz(m); return fade(np.sin(2*np.pi*f*t+1.6*np.exp(-t*9)*np.sin(2*np.pi*2*f*t))*np.exp(-t*6))
def bass(m,d): t=tt(d); f=hz(m); return fade(np.tanh(1.5*(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)))*np.exp(-t*2.2),.004,.03)
CH=[(45,(57,60,64,67)),(41,(57,60,65,67)),(48,(55,60,64,67)),(43,(55,59,62,67))]   # Am7 F C G, 1초에 하나
def boom(at,g=1): t=tt(.9); put(fx,at,fade(np.sin(2*np.pi*(42*t+9*(1-np.exp(-t*14))))*np.exp(-t*4.5)),.55*g); put(fx,at,CRASH,.5*g)
def whoosh(end,d=.35,g=.3): n=filt(noise(d),700,6000)*np.linspace(0,1,int(d*SR))**3; put(fx,end-d,fade(n,.01,.004),g)
def groove(a,b,full):
    for i in range(int((b-a)*4+.01)):
        x=a+i*.25; q=i%4; root,ch=CH[int(x+1e-6)%4]
        if q%2==0: put(drums,x,KICK,.95)
        if q==2: put(drums,x,CLAP,.75)
        if q%2: put(drums,x,OPEN if full else HAT,.55,.15); put(music,x,bass(root,.22),.42)
        elif q==0: put(music,x,bass(root,.2),.25)
        put(drums,x+.125,HAT,.28,-.3)
        if i%4 in(0,3) or(full and i%4==1):
            for k,m in enumerate(ch): put(music,x+(.125 if i%4==3 else 0),pluck(m+(12 if full else 0)),.13,(k-1.5)*.4)
MEL=[76,None,79,76,81,None,79,76, 72,None,76,79,77,76,74,None, 76,None,79,84,83,None,79,76, 74,76,79,None,83,81,79,None]
def lead(a,b,g,up=0):
    for i in range(int((b-a)*8+.01)):
        m=MEL[int(round(a*8)+i)%32]
        if m: put(music,a+i*.125,bell(m+up),g,.25); put(music,a+i*.125+.1875,bell(m+up),g*.3,-.5)
# 0~2초: "2026 / 내 인스타 / 싹 다 까봄"이 찍히는 0, .5, 1초에 쿵
for x in(0,.5,1):
    put(drums,x,KICK,1); put(drums,x,CLAP,.5)
    for k,m in enumerate((57,60,64,69)): put(music,x,pluck(m+(0,3,7)[int(x*2)],.45),.2,(k-1.5)*.4)
for i in range(4): put(drums,1.5+i*.125,CLAP,.25+.12*i)
groove(2,13,False); lead(5,13,.13)
for x in(2,5,7,11): boom(x,.8)
for x in(3.5,8,9): boom(x,.45)
for x in(2,5,7,8,9,11,13,18): whoosh(x)
# 13~15초: 두구두구. 점점 빨라지는 스네어와 올라가는 소리, 공개 직전 잠깐 정적
x=13
while x<14.8: p=(x-13)/1.8; put(drums,x,CLAP,.22+.5*p); put(drums,x,KICK,.25*(1-p)); x+=.125 if x<14 else .0625
d=1.85; t=tt(d); put(fx,13,fade(np.sin(2*np.pi*(260*t+260*t**2))*(t/d)**2,.01,.01),.13); put(fx,13,fade(filt(noise(d),2500)*(t/d)**2,.01,.01),.2)
boom(15,1.15); groove(15,18,True); lead(15,18,.17,12)
# 18~20초: 마무리
boom(18,.7)
for x,c in((18,0),(18.5,1),(19,2)):
    put(drums,x,KICK,.95); put(music,x,bass(CH[c][0],.45),.45)
    for k,m in enumerate(CH[c][1]): put(music,x,pluck(m+12,.95 if c==2 else .4),.17,(k-1.5)*.4)
for i,m in enumerate((72,76,79,84)): put(music,19+i*.0625,bell(m+12,.8),.16)
# 킥이 울릴 때 음악을 살짝 눌러 펌핑감을 줌
duck=np.ones(N)
for b in[k*.5 for k in range(4,26)]+[k*.5 for k in range(30,36)]:
    i=int(b*SR); w=int(.28*SR); duck[i:i+w]=np.minimum(duck[i:i+w],.35+.65*np.linspace(0,1,w)**.7)
mix=np.tanh((drums*.8+music*duck[:,None]*.9+fx)*1.05); mix[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None]; mix*=.84/np.abs(mix).max()
out=pathlib.Path(__file__).resolve().parent.parent/'music.aac'
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','aac_at','-b:a','128k','-f','adts',str(out)],input=mix.astype('<f4').tobytes(),check=True)
print(out.name,out.stat().st_size)

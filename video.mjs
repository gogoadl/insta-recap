// 결과를 인스타 스토리용 세로 MP4(1080x1920)로 만든다. 전부 브라우저 안에서 처리하고 서버로 보내지 않는다.
// 길이는 언제나 20초. 장면이 대부분 1초 단위로 바뀌어 120BPM 배경음악(music.aac)과 박자가 맞는다. 장면 길이를 바꾸면 tools/music.py도 맞춰야 한다.
import{Muxer,ArrayBufferTarget}from'./vendor/mp4-muxer.mjs';
const W=1080,H=1920,FPS=30;
const INK='#4a0517',RED='#d6002f',BLUE='#2a35f0',YEL='#fff1a0',PINK='#ffb7d5',MINT='#bff0dc',LILAC='#cfc2ff';
// 글꼴과 숫자 표기는 언어마다 달라서 makeVideo가 받은 값으로 채움
let HAN,MID,SANS,HW,LOC;const font=(size,f)=>`${f===SANS?800:HW} ${size}px ${f}`;
const clamp=t=>Math.max(0,Math.min(1,t)),out=t=>1-(1-clamp(t))**3,back=t=>{t=clamp(t)-1;return 1+2.7*t**3+1.7*t**2},rnd=i=>{const v=Math.sin(i*127.1+3.7)*43758.5;return v-Math.floor(v)},nf=n=>Math.round(n).toLocaleString(LOC);

function scene(c,d){
  const x=c.getContext('2d',{alpha:false});
  const at=(X,Y,k,r,f)=>{if(k<=0)return;x.save();x.translate(X,Y);x.rotate(r);x.scale(k,k);f();x.restore()};
  const fit=(s,size,max,f)=>{if(f===HAN&&size<150)f=MID;x.font=font(size,f);const m=x.measureText(s).width;if(m>max)x.font=font(size=Math.floor(size*max/m),f);return size};
  // 스티커처럼 테두리 있는 글자
  const word=(s,X,Y,size,{col=INK,edge='',k=1,r=0,max=960,f=HAN,al='center'}={})=>at(X,Y,k,r,()=>{s=String(s);x.textAlign=al;size=fit(s,size,max,f);if(edge){x.lineJoin='round';x.lineWidth=size*.2;x.strokeStyle=edge;x.strokeText(s,0,size*.35)}x.fillStyle=col;x.fillText(s,0,size*.35)});
  const slab=(s,X,Y,size,{col='#fff',bg=INK,k=1,r=0,max=880,f=HAN}={})=>at(X,Y,k,r,()=>{size=fit(s,size,max,f);const w=x.measureText(s).width+size*.9;x.fillStyle=bg;x.fillRect(-w/2,-size*.8,w,size*1.6);x.textAlign='center';x.fillStyle=col;x.fillText(s,0,size*.35)});
  const hit=(t,t0)=>t<t0?0:1+1.5*(1-out((t-t0)/.2)),pop=(t,t0)=>t<t0?0:back((t-t0)/.35);
  const pic=(b,X,Y,s,k=1,r=0)=>at(X,Y,k,r,()=>x.drawImage(b,-s/2,-s/2,s,s));
  const tile=(kind,a,b)=>{const c=document.createElement('canvas'),s=c.width=c.height=120,g=c.getContext('2d');g.fillStyle=a;g.fillRect(0,0,s,s);g.fillStyle=b;if(kind==='check'){g.fillRect(0,0,60,60);g.fillRect(60,60,60,60)}else{for(const[X,Y]of[[30,30],[90,90]]){g.beginPath();g.arc(X,Y,17,0,7);g.fill()}}return x.createPattern(c,'repeat')},tiles={};
  const bg=(kind,a,b,t)=>{const p=tiles[kind+a+b]??=tile(kind,a,b),o=(t*90)%120;p.setTransform(new DOMMatrix().translate(o,o));x.fillStyle=p;x.fillRect(0,0,W,H)};
  const rays=(a,b,t,Y=820)=>{x.fillStyle=a;x.fillRect(0,0,W,H);x.fillStyle=b;x.beginPath();for(let i=0;i<14;i++){const q=i*Math.PI/7+t*.5;x.moveTo(W/2,Y);x.lineTo(W/2+2100*Math.cos(q),Y+2100*Math.sin(q));x.lineTo(W/2+2100*Math.cos(q+.224),Y+2100*Math.sin(q+.224))}x.fill()};
  const flash=t=>{const a=.8*(1-clamp(t/.3));if(t>=0&&a>0){x.globalAlpha=a;x.fillStyle='#fff';x.fillRect(0,0,W,H);x.globalAlpha=1}};
  const paper=(t,n=46)=>{for(let i=0;i<n;i++){const v=700+900*rnd(i),X=W/2+(rnd(i+90)-.5)*1500*out(t*1.6),Y=760-v*t+900*t*t;at(X,Y,1,t*8*(rnd(i+40)-.5)+i,()=>{x.fillStyle=[RED,BLUE,MINT,PINK,'#fff'][i%5];x.fillRect(-16,-26,32,52)})}};
  // 흘러가는 띠. 글자는 한 번만 그려 두고 밀기만 함
  const tapes={};const tape=(s,Y,r,t,bgc,col)=>{const c=tapes[s+bgc]??=(()=>{const c=document.createElement('canvas'),g=c.getContext('2d'),u=s+'   ';g.font=font(58,MID);const w=Math.ceil(g.measureText(u).width);c.width=w;c.height=100;g.font=font(58,MID);g.fillStyle=bgc;g.fillRect(0,0,w,100);g.fillStyle=col;g.fillText(u,14,71);return c})();at(W/2,Y,1,r,()=>{for(let X=-800-(t*260)%c.width;X<800;X+=c.width-1)x.drawImage(c,X,-50)})};
  // 사진 한 장: 뒤에는 흐리게 확대한 같은 사진, 앞에는 원본 비율의 인화지
  const soft=new Map,print=(b,b2,t,side,Y=850,mw=860,mh=1020)=>{
    let s=soft.get(b);if(!s){s=document.createElement('canvas');s.width=18;s.height=32;const k=Math.max(18/b.width,32/b.height);s.getContext('2d').drawImage(b,(18-b.width*k)/2,(32-b.height*k)/2,b.width*k,b.height*k);soft.set(b,s)}
    const z=1.1+t*.12;x.drawImage(s,W/2-W*z/2,H/2-H*z/2,W*z,H*z);x.fillStyle='#2a020c66';x.fillRect(0,0,W,H);
    const one=(b,X,Y,mw,mh,r)=>{const k=Math.min(mw/b.width,mh/b.height),w=b.width*k,h=b.height*k;at(X+side*1200*(1-out(t/.28)),Y,1+t*.035,r+side*.35*(1-out(t/.35)),()=>{x.shadowColor='#0008';x.shadowBlur=40;x.fillStyle='#fff';x.fillRect(-w/2-22,-h/2-22,w+44,h+44);x.shadowColor='transparent';x.drawImage(b,-w/2,-h/2,w,h)})};
    if(b2){one(b,340,Y-90,560,760,-.07);if(t>.25)one(b2,740,Y+90,560,760,.07)}else one(b,W/2,Y,mw,mh,side*.035)};
  const L=[],add=(len,made,draw)=>L.push({len,draw:t=>draw(t*Math.max(1,made/len))}); // len: 영상에서의 길이, made: 장면을 짠 원래 길이. 짧으면 빨리 감고, 길면 끝에서 머묾
  // 언제나 20초. 궁합이 들어가면 하트 범인과 출몰 시간을 뺌
  const duo=!!d.duo,t9=d.t;

  // 1. 훅
  add(2,2,t=>{bg('dots',YEL,'#ffe266',t);[[150,420,'heart',.15],[930,470,'night',.35],[140,1330,'reels',.65],[940,1380,'talk',.85],[540,1500,'lurk',1.05]].forEach(([X,Y,k,t0],i)=>pic(d.faces[k],X,Y+Math.sin(t*7+i)*16,300,pop(t,t0),Math.sin(t*5+i)*.12));
    word(d.year,W/2,640,360,{k:1+.8*(1-out(t/.2)),r:-.04});word(d.who,W/2,900,190,{col:RED,edge:'#fff',k:hit(t,.5),r:.03});slab(t9.hook,W/2,1130,120,{k:hit(t,1),r:-.05});if(t>1)flash(t-1)});
  // 친구 궁합
  if(duo)add(4,4,t=>{const u=d.duo,g=out(t/.45),b=t<.45?0:Math.max(0,.16*(1-(t-.45)/.4));rays(PINK,'#ffcfe2',t);word(t9.duo,W/2,400,110,{k:hit(t,0),edge:'#fff'});
    [[-1,u.a],[1,u.b]].forEach(([s,p])=>{pic(p.img,W/2+s*(1000-770*g+b*500),720,470,1,s*b*2);if(t>.6)word(p.nick,W/2+s*240,985,58,{edge:'#fff',max:420})});
    if(t>.7)word(t9.pts(nf(u.n*out((t-.7)/.9))),W/2,1190,320,{col:RED,edge:'#fff',k:t<1.6?1:1+.3*(1-out((t-1.6)/.25))});slab(u.lines[0],W/2,1430,64,{k:hit(t,2),r:-.02,f:SANS});slab(u.lines[1],W/2,1560,64,{k:hit(t,2.5),r:.015,f:SANS,bg:RED});if(t>1.6)flash(t-1.6)});
  add(3,3,t=>{bg('dots',RED,'#ea2450',t);for(let i=0;i<16;i++){const Y=((rnd(i)*2300+t*(420+500*rnd(i+20)))%2300)-190;pic(d.faces.heart,rnd(i+50)*W,Y,130+130*rnd(i+70),1,Math.sin(t*3+i)*.3)}
    word(t9.like,W/2,560,110,{edge:'#fff',k:hit(t,0)});const p=out(t/1.5),j=t<1.5?6:0;word(nf(d.likes*p),W/2+Math.sin(t*70)*j,930,520,{col:RED,edge:'#fff',k:t<1.5?.82+.18*p:1+.35*(1-out((t-1.5)/.25)),max:900});if(t>1.5)flash(t-1.5);slab(t9.avg(d.avg),W/2,1290,100,{k:hit(t,2),r:-.05})});
  if(!duo)add(2,2.5,t=>{bg('check',BLUE,'#4650ff',t);word(t9.thief,W/2,430,104,{edge:'#fff',k:hit(t,0)});
    if(!d.top.length)slab(t9.nobody,W/2,900,130,{k:hit(t,.5),r:-.04});d.top.slice(0,3).forEach(([n,v,img],i)=>{const t0=[1.5,.8,.2][i];if(t<t0)return;const X=(i%2?-1:1)*1200*(1-out((t-t0)/.25)),h=i?170:330,Y=[790,1100,1310][i];at(W/2+X,Y,1,i%2?-.02:.02,()=>{x.fillStyle=i?'#fff':YEL;x.fillRect(-470,-h/2,940,h)});if(img)pic(img,W/2+X-(i?385:330),Y,i?124:230,1,i%2?-.02:.02);word(n,W/2+X+(i?-15:115),i?Y:Y-45,i?76:130,{max:i?500:620,r:i%2?-.02:.02,col:i?INK:RED});word(t9.n(nf(v)),i?W/2+X+360:W/2+X+115,i?Y:Y+95,i?54:72,{max:200+(i?0:300),r:i%2?-.02:.02})});if(t>1.5)flash(t-1.5)});
  // 반응 TOP 3는 3위부터, 시상식은 사진마다 한 장면
  (d.best||[]).map((b,i)=>[b,i]).reverse().forEach(([b,i],_,a)=>add(i?1:5-a.length,i?1.5:2.5,t=>{const s=i%2?-1:1;if(b.img)print(b.img,null,t,s,840,860,960);else{rays(MINT,'#b4ecd3',t);pic(d.type.img,W/2,840,640,pop(t,0))}
    word(t9.rank(i+1),240,360,230,{max:380,col:i?INK:RED,edge:'#fff',k:hit(t,.15),r:-.12});slab(t9.react(nf(b.n*out(t/(i?.6:1)))),W/2,1400,i?120:160,{k:pop(t,.1),r:-s*.03,bg:RED});slab(b.label,W/2,1560,56,{k:pop(t,.3),f:SANS,bg:'#fff',col:INK});if(!i&&t>1){paper(t-1);flash(t-1)}}));
  (d.shots||[]).forEach((p,i,a)=>add(4/a.length,1.5,t=>{const s=i%2?-1:1;if(p.img)print(p.img,p.img2,t,s);else{bg('dots',[YEL,PINK,MINT,LILAC][i],'#ffffff55',t);at(W/2,850,p.k*1.5*pop(t,0)*(1+t*.06),p.r+Math.sin(t*8)*.05,()=>x.drawImage(d.type.img,-300,-300,600,600))}
    slab(p.a,W/2,1420,130,{k:hit(t,.25),r:-s*.04,bg:RED});slab(p.b,W/2,1565,56,{k:pop(t,.5),f:SANS,bg:'#fff',col:INK})}));
  if(d.day)add(4,2.5,t=>{rays(MINT,'#b4ecd3',t);word(t9.day,W/2,480,96,{edge:'#fff',k:hit(t,0)});word(d.day.date,W/2,880,330,{col:RED,edge:'#fff',k:hit(t,.5),r:-.04});slab(t9.dayN(nf(d.day.n*out((t-1)/.7))),W/2,1230,140,{k:hit(t,1),r:.04})});
  if(!duo)add(2,3,t=>{bg('check',LILAC,'#dfd6ff',t);word(t9.hour,W/2,400,120,{edge:'#fff',k:hit(t,0)});const p=out(t/1.5),X=W/2,Y=840,a=(d.hour%12)/12*Math.PI*2+Math.PI*8*(1-p);
    at(X,Y,back(t/.4),0,()=>{x.fillStyle=INK;x.beginPath();x.arc(0,0,350,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(0,0,315,0,7);x.fill();for(let i=0;i<12;i++){x.save();x.rotate(i*Math.PI/6);x.fillStyle=INK;x.fillRect(-7,-295,14,i%3?26:52);x.restore()}for(const[r,l,w,c]of[[a*12,250,16,INK],[a,175,28,RED]]){x.save();x.rotate(r);x.fillStyle=c;x.beginPath();x.roundRect(-w/2,-l,w,l+20,w/2);x.fill();x.restore()}x.fillStyle=INK;x.beginPath();x.arc(0,0,26,0,7);x.fill()});
    word(d.hourName,W/2,1340,230,{col:RED,edge:'#fff',k:hit(t,1.5),r:-.03});if(t>1.5)flash(t-1.5);slab(t9.month(d.month),W/2,1540,80,{k:hit(t,2),r:.02})});
  // 유형 공개: 캐릭터 슬롯이 돌다가 멈춤
  add(5,5,t=>{const n=d.reel.length,SPIN=2;
    if(t<SPIN){bg('dots',INK,'#5e0c22',t);word(t9.my,W/2,430,130,{col:'#fff',k:hit(t,0)});const pos=26*(1-(1-clamp(t/1.8))**3),s=560;x.save();x.beginPath();x.roundRect(W/2-340,560,680,760,50);x.fillStyle='#fff';x.fill();x.clip();for(let i=Math.floor(pos)-1;i<=pos+2;i++)pic(i>=26?i===26?d.type.img:d.reel[(i*7)%n]:d.reel[(i*7+7*n+3)%n],W/2,940+(pos-i)*620,s);x.restore();x.lineWidth=20;x.strokeStyle=YEL;x.beginPath();x.roundRect(W/2-340,560,680,760,50);x.stroke();word(t9.drum[Math.floor(t*4)%3],W/2,1450,100,{col:YEL});return}
    const u=t-SPIN;rays(YEL,'#ffe266',t,760);tape(d.type.name,300,-.05,t,INK,YEL);tape(d.type.name,1690,.04,-t+9,RED,'#fff');pic(d.type.img,W/2,760+Math.sin(u*6)*18,780,back(u/.4),Math.sin(u*4)*.05);paper(u,60);word(d.type.name,W/2,1240,230,{col:RED,edge:'#fff',k:hit(u,.3),r:-.03});slab(d.type.desc,W/2,1415,64,{k:hit(u,1),f:SANS});slab(d.type.why,W/2,1535,50,{k:pop(u,1.5),f:SANS,bg:'#fff',col:INK});flash(u)});
  add(2,2.5,t=>{bg('check','#ffc4dc','#ffb0d0',t);const h=1090,w=h*9/16;at(W/2,800-1500*(1-out(t/.45)),1,.05*Math.sin(t*3)-.03,()=>{x.shadowColor='#8c0f3a88';x.shadowBlur=40;x.shadowOffsetY=16;x.drawImage(d.print,-w/2,-h/2,w,h)});word(t9.end,W/2,1470,140,{col:RED,edge:'#fff',k:hit(t,1),r:-.03});slab(d.url,W/2,1610,46,{k:pop(t,1.4),f:SANS});flash(t)});

  let T=0;for(const s of L){s.at=T;T+=s.len}
  const wipe=[p=>{x.moveTo(-600+2300*p,0);x.lineTo(-600,0);x.lineTo(-600,H);x.lineTo(-1100+2300*p,H)},p=>x.arc(W/2,860,1500*p,0,7),p=>x.rect(0,H*(1-p),W,H),p=>x.rect(W*(1-p),0,W,H)];
  return{length:T,draw(t){
    let i=L.findLastIndex(s=>t>=s.at);if(i<0)i=0;const s=L[i],u=t-s.at,p=out(u/.2);
    if(i&&u<.2){L[i-1].draw(L[i-1].len);x.save();x.beginPath();wipe[i%4](p);x.clip();s.draw(u);x.restore()}else s.draw(u);
  }};
}
const texts=o=>typeof o==='string'?o:typeof o==='function'?String(o):typeof o==='number'?nf(o):Array.isArray(o)||o?.constructor===Object?Object.values(o).map(texts).join(''):'';
// 배경음악: 미리 만들어 둔 AAC를 조각 그대로 영상에 담는다. 기기에서 소리를 인코딩하지 않아 아이폰 구형 사파리에서도 됨. tools/music.py로 만듦
const RATE=48000,SAMPLES=1024,PRIMING=2; // 인코더가 앞에 붙인 무음(약 2조각)은 버림
async function music(){
  const r=await fetch(new URL('music.aac?v=1',import.meta.url));if(!r.ok)throw Error('music '+r.status);
  const d=new Uint8Array(await r.arrayBuffer()),L=[];
  for(let p=0;p+7<=d.length;){if(d[p]!==0xff||(d[p+1]&0xf6)!==0xf0)throw Error('bad adts');const n=(d[p+3]&3)<<11|d[p+4]<<3|d[p+5]>>5;L.push(d.slice(p+(d[p+1]&1?7:9),p+n));p+=n}
  return L.slice(PRIMING);
}
// 기기가 못 버티면 해상도를 낮추고, 그래도 안 되면 소프트웨어 인코더로 다시 시도
const TRIES=[[1080,1920,8e6,['avc1.640028','avc1.4d0028','avc1.42e028'],'no-preference'],[720,1280,4e6,['avc1.64001f','avc1.4d001f','avc1.42e01f'],'no-preference'],[720,1280,4e6,['avc1.42e01f'],'prefer-software']];
async function config([width,height,bitrate,codecs,hardwareAcceleration]){
  for(const codec of codecs){const c={codec,width,height,bitrate,framerate:FPS,hardwareAcceleration,avc:{format:'avc'}};try{if((await VideoEncoder.isConfigSupported(c)).supported)return c}catch{}}
  return null;
}
async function encode(cfg,c,s,progress,song){
  const n=Math.round(s.length*FPS),{width,height}=cfg;let src=c,g=null;
  if(width!==W){src=document.createElement('canvas');src.width=width;src.height=height;g=src.getContext('2d',{alpha:false})}
  const m=new Muxer({target:new ArrayBufferTarget,video:{codec:'avc',width,height,frameRate:FPS},...(song&&{audio:{codec:'aac',numberOfChannels:2,sampleRate:RATE}}),fastStart:'in-memory'});let err;
  const e=new VideoEncoder({output:(k,meta)=>m.addVideoChunk(k,meta),error:x=>err=x}),stuck=()=>Error('encoder stalled');
  // AudioSpecificConfig: AAC-LC, 48kHz, 스테레오
  song?.forEach((k,i)=>{const t=i*SAMPLES/RATE;if(t<s.length)m.addAudioChunkRaw(k,'key',Math.round(t*1e6),Math.round(SAMPLES/RATE*1e6),i?undefined:{decoderConfig:{codec:'mp4a.40.2',numberOfChannels:2,sampleRate:RATE,description:new Uint8Array([0x11,0x90])}})});
  try{
    e.configure(cfg);
    for(let i=0;i<n;i++){
      if(err)throw err;
      s.draw(i/FPS);g?.drawImage(c,0,0,width,height);const f=new VideoFrame(src,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});try{e.encode(f,{keyFrame:i%(FPS*2)===0})}finally{f.close()}
      if(i%5===0){progress(i/n);await new Promise(r=>setTimeout(r))}
      for(const t0=performance.now();e.encodeQueueSize>8&&!err;){if(performance.now()-t0>12000)throw stuck();await new Promise(r=>setTimeout(r,4))}
    }
    await Promise.race([e.flush(),new Promise((_,no)=>setTimeout(()=>no(stuck()),20000))]);if(err)throw err;m.finalize();return new Blob([m.target.buffer],{type:'video/mp4'});
  }finally{if(e.state!=='closed')e.close()}
}
export async function makeVideo(opt,progress){
  [HAN,SANS,HW,MID]=opt.font;LOC=opt.loc;
  const c=document.createElement('canvas');c.width=W;c.height=H;
  const all=[...new Set(texts(opt)+'0123456789,.%')].join('');
  await Promise.all([document.fonts.load(font(40,HAN),all),document.fonts.load(font(40,MID),all),document.fonts.load(font(40,SANS),all)]).catch(()=>{}); // 화면에 나올 글자를 미리 받아 둠
  const s=scene(c,opt),song=await music().catch(e=>{console.warn('음악 없이 만듦',e);return null});let why;
  if('VideoEncoder'in window)for(const t of TRIES){const cfg=await config(t);if(cfg)try{const v=await encode(cfg,c,s,progress,song);v.sound=!!song;return v}catch(e){why=e;console.warn('영상 인코딩 재시도',cfg.width,e)}}
  // WebCodecs가 없거나 다 실패하면 실시간 녹화
  if(!window.MediaRecorder?.isTypeSupported('video/mp4')||!c.captureStream)throw why||Error('novideo');
  s.draw(0);const r=new MediaRecorder(c.captureStream(FPS),{mimeType:'video/mp4',videoBitsPerSecond:8e6}),parts=[];r.ondataavailable=x=>parts.push(x.data);
  const done=new Promise((ok,no)=>{r.onstop=ok;r.onerror=()=>no(Error('video'))});r.start();const t0=performance.now();
  await new Promise(ok=>{const f=()=>{const t=(performance.now()-t0)/1000;s.draw(Math.min(t,s.length-.01));progress(clamp(t/s.length));t<s.length?requestAnimationFrame(f):ok()};f()});
  r.stop();await done;return new Blob(parts,{type:'video/mp4'});
}

// 결과 카드를 인스타 스토리용 세로 MP4(1080x1920)로 만든다. 전부 브라우저 안에서 처리하고 서버로 보내지 않는다.
import{Muxer,ArrayBufferTarget}from'./vendor/mp4-muxer.mjs';
const W=1080,H=1920,FPS=30,INTRO=1.8,CARD=2.4,PRINT=2.6,OUTRO=2.4,K=.76;
const HAN='"Bagel Fat One",sans-serif',SANS='"Gowun Dodum",sans-serif',INK='#221c2b';
const clamp=t=>Math.max(0,Math.min(1,t)),out=t=>1-(1-clamp(t))**3,back=t=>{t=clamp(t)-1;return 1+2.2*t**3+1.2*t**2};

function scene(c,{cards,print,title,url,face}){
  const x=c.getContext('2d',{alpha:false}),bg=document.createElement('canvas');bg.width=W;bg.height=H;
  const b=bg.getContext('2d');for(let X=0;X<W;X+=130)[['#86c5ec',60],['#79bae3',32],['#93cef1',38]].reduce((o,[f,w])=>{b.fillStyle=f;b.fillRect(X+o,0,w,H);return o+w},0);
  const text=(s,Y,size,f=HAN,col=INK,max=920)=>{x.textAlign='center';x.fillStyle=col;x.font=size+'px '+f;const m=x.measureText(s).width;if(m>max)x.font=size*max/m+'px '+f;x.fillText(s,W/2,Y)};
  const card=(k,dy,rot)=>{const w=W*K,h=H*K;x.save();x.translate(W/2,210+h/2+dy);x.rotate(rot);x.shadowColor='#1d3f5a66';x.shadowBlur=40;x.shadowOffsetY=18;x.fillStyle=INK;x.beginPath();x.roundRect(-w/2,-h/2,w,h,30);x.fill();x.shadowColor='transparent';x.clip();x.drawImage(k,-w/2,-h/2,w,h);x.restore()};
  const flash=t=>{const a=.95*(1-clamp(t/.4));if(a>0){x.globalAlpha=a;x.fillStyle='#fff';x.fillRect(0,0,W,H);x.globalAlpha=1}};
  const all=INTRO+cards.length*CARD,end=all+PRINT;
  return{length:end+OUTRO,draw(t){
    x.drawImage(bg,0,0);
    if(t<INTRO){ // 부스 카운트다운
      const step=INTRO/3,i=Math.min(2,Math.floor(t/step)),p=t/step-i,r=250*back(p*2.5);
      text(title,560,120);x.fillStyle=INK;x.beginPath();x.arc(W/2,1040,Math.max(0,r),0,7);x.fill();text(3-i,1040+110*r/250,Math.max(1,320*r/250),HAN,'#fff');return}
    if(t<all){ // 찰칵, 카드가 위에서 인화돼 내려옴
      const u=t-INTRO,i=Math.min(cards.length-1,Math.floor(u/CARD)),p=u-i*CARD,side=i%2?1:-1;
      if(i&&p<.45)card(cards[i-1],2000*(p/.45)**2,-side*(.02+.25*p));
      card(cards[i],-1750*(1-out(p/.65)),side*.02*(1-clamp((p-.65)/.3)));flash(p);return}
    if(t<end){ // 네 컷이 한 장으로 인화됨
      const p=t-all;if(p<.45)card(cards.at(-1),2000*(p/.45)**2,.2*p);card(print,-1750*(1-out(p/.8)),-.02*(1-clamp((p-.8)/.3)));flash(p);return}
    const p=t-end;if(p<.45)card(print,2000*(p/.45)**2,.2*p);
    const s=back(p/.6),bob=Math.sin(p*5)*14;if(s>0){const z=640*s;x.drawImage(face,W/2-z/2,720-z/2+bob,z,z)}
    if(p>.3){text('너도 찍어봐 ㄱㄱ',1230,118);text(url,1340,46,SANS)}flash(p);
  }};
}
async function codec(){
  if(!('VideoEncoder'in window))return null;
  for(const codec of['avc1.640028','avc1.4d0028','avc1.42e028']){const c={codec,width:W,height:H,bitrate:8e6,framerate:FPS,avc:{format:'avc'}};try{if((await VideoEncoder.isConfigSupported(c)).supported)return c}catch{}}
  return null;
}
export async function makeVideo(opt,progress){
  const c=document.createElement('canvas');c.width=W;c.height=H;
  await Promise.all([document.fonts.load('40px '+HAN,opt.title+'너도 찍어봐 ㄱㄱ123'),document.fonts.load('40px '+SANS,opt.url)]).catch(()=>{});
  const s=scene(c,opt),n=Math.round(s.length*FPS),cfg=await codec();
  if(cfg){
    const m=new Muxer({target:new ArrayBufferTarget,video:{codec:'avc',width:W,height:H,frameRate:FPS},fastStart:'in-memory'});let err;
    const e=new VideoEncoder({output:(k,meta)=>m.addVideoChunk(k,meta),error:x=>err=x});
    try{
      e.configure(cfg);
      for(let i=0;i<n;i++){
        if(err)throw err;
        s.draw(i/FPS);const f=new VideoFrame(c,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});e.encode(f,{keyFrame:i%(FPS*2)===0});f.close();
        if(i%5===0){progress(i/n);await new Promise(r=>setTimeout(r))}while(e.encodeQueueSize>8&&!err)await new Promise(r=>setTimeout(r,4));
      }
      await e.flush();if(err)throw err;m.finalize();return new Blob([m.target.buffer],{type:'video/mp4'});
    }finally{if(e.state!=='closed')e.close()}
  }
  // WebCodecs가 없으면 실시간 녹화
  if(!window.MediaRecorder?.isTypeSupported('video/mp4')||!c.captureStream)throw Error('이 브라우저에서는 영상을 만들 수 없어요. 크롬이나 사파리 최신 버전에서 열어 주세요.');
  s.draw(0);const r=new MediaRecorder(c.captureStream(FPS),{mimeType:'video/mp4',videoBitsPerSecond:8e6}),parts=[];r.ondataavailable=x=>parts.push(x.data);
  const done=new Promise((ok,no)=>{r.onstop=ok;r.onerror=()=>no(Error('영상을 만들지 못했어요. 다시 눌러 주세요.'))});r.start();const t0=performance.now();
  await new Promise(ok=>{const f=()=>{const t=(performance.now()-t0)/1000;s.draw(Math.min(t,s.length-.01));progress(clamp(t/s.length));t<s.length?requestAnimationFrame(f):ok()};f()});
  r.stop();await done;return new Blob(parts,{type:'video/mp4'});
}

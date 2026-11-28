/* ===== Acts 2-4 : product intro, disclaimer, handoff ===== */
const INK='#e9eef6', DIM='#8296ae', GOLD='#d9ab66', COOL='#9dc0e6';
const CARD={x:372,y:168,w:1176,h:661};   // 16:9
const PROMPT='سنہری ریت، ڈوبتا ہوا سورج، آگے بڑھتا ہوا کیمرا';

function studio(t,cool){
 const g=x.createLinearGradient(0,0,0,H);
 if(cool){ g.addColorStop(0,'#070b12'); g.addColorStop(.55,'#0a111b'); g.addColorStop(1,'#060a10'); }
 else    { g.addColorStop(0,'#080a10'); g.addColorStop(.52,'#0d1119'); g.addColorStop(1,'#07090e'); }
 x.fillStyle=g; x.fillRect(0,0,W,H);
 x.save(); x.globalAlpha=.055; x.strokeStyle=cool?'#6f90b8':'#93a8c4'; x.lineWidth=1;
 const o=(t*7)%80;
 for(let i=-1;i<W/80+1;i++){x.beginPath();x.moveTo(i*80+o,0);x.lineTo(i*80+o,H);x.stroke();}
 for(let i=0;i<H/80+1;i++){x.beginPath();x.moveTo(0,i*80);x.lineTo(W,i*80);x.stroke();}
 x.restore();
 const r=x.createRadialGradient(W*.5,H*.40,40,W*.5,H*.46,W*.62);
 r.addColorStop(0,cool?'rgba(60,104,170,.16)':'rgba(150,104,56,.17)');
 r.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=r; x.fillRect(0,0,W,H);
}
function rr(p,X,Y,Wd,Ht,R){
 p.beginPath(); p.moveTo(X+R,Y); p.arcTo(X+Wd,Y,X+Wd,Y+Ht,R);
 p.arcTo(X+Wd,Y+Ht,X,Y+Ht,R); p.arcTo(X,Y+Ht,X,Y,R); p.arcTo(X,Y,X+Wd,Y,R); p.closePath();
}
/* desert frame drawn inside an animated rect */
function filmFrame(rect,rad,shadow){
 if(shadow){ x.save(); x.shadowColor='rgba(0,0,0,.72)'; x.shadowBlur=70; x.shadowOffsetY=24;
  x.fillStyle='#000'; rr(x,rect.x,rect.y,rect.w,rect.h,rad); x.fill(); x.restore(); }
 x.save(); rr(x,rect.x,rect.y,rect.w,rect.h,rad); x.clip();
 x.drawImage(COMP,0,0,W,H,rect.x,rect.y,rect.w,rect.h);
 const ov=x.createLinearGradient(0,rect.y,0,rect.y+rect.h);
 ov.addColorStop(0,'rgba(10,16,26,.20)'); ov.addColorStop(.5,'rgba(0,0,0,0)');
 ov.addColorStop(1,'rgba(10,16,26,.26)'); x.fillStyle=ov; x.fillRect(rect.x,rect.y,rect.w,rect.h);
 x.restore();
 x.save(); x.strokeStyle='rgba(190,212,240,.17)'; x.lineWidth=1.6;
 rr(x,rect.x,rect.y,rect.w,rect.h,rad); x.stroke(); x.restore();
}
function latin(txt,px,py,size,col,weight,align,tr,alpha){
 x.save(); x.globalAlpha=alpha===undefined?1:alpha;
 x.direction='ltr'; x.textAlign=align||'left'; x.textBaseline='alphabetic';
 x.font=`${weight||700} ${size}px "Inter Display"`; x.fillStyle=col;
 try{x.letterSpacing=(tr||0)+'px';}catch(e){}
 x.fillText(txt,px,py); try{x.letterSpacing='0px';}catch(e){} x.restore();
}
function monoTxt(txt,px,py,size,col,align,tr,alpha){
 x.save(); x.globalAlpha=alpha===undefined?1:alpha;
 x.direction='ltr'; x.textAlign=align||'left'; x.textBaseline='alphabetic';
 x.font=`${size}px "JetBrains Mono"`; x.fillStyle=col;
 try{x.letterSpacing=(tr||0)+'px';}catch(e){}
 x.fillText(txt,px,py); try{x.letterSpacing='0px';}catch(e){} x.restore();
}
/* typed Urdu prompt line (RTL reveal) */
function promptLine(t,t0,t1,px,py,size,boxed,alpha){
 const n=Math.floor(clamp((t-t0)/(t1-t0),0,1)*PROMPT.length);
 const shown=PROMPT.slice(0,n);
 const a=alpha===undefined?1:alpha;
 if(boxed){
  x.save(); x.globalAlpha=a*.93;
  x.fillStyle='rgba(12,17,26,.80)'; rr(x,px-1120,py-78,1120,114,16); x.fill();
  x.strokeStyle='rgba(150,180,220,.22)'; x.lineWidth=1.4; rr(x,px-1120,py-78,1120,114,16); x.stroke();
  x.restore();
 }
 urdu(shown,px-34,py,size,INK,400,'right',a);
 if(n<PROMPT.length||((t*2.2)%1)<0.55){
  x.save(); x.globalAlpha=a*.85; x.fillStyle=GOLD;
  const m=(()=>{x.save();x.direction='rtl';x.font=`400 ${size}px NU`;const w=x.measureText(shown).width;x.restore();return w;})();
  x.fillRect(px-44-m,py-size*0.80,3,size*0.92); x.restore();
 }
}
/* a strip of frames assembling */
function filmStrip(t,p,cy){
 const n=5, fw=348, fh=196, gap=24, tot=n*fw+(n-1)*gap, x0=(W-tot)/2;
 for(let i=0;i<n;i++){
  const a=ss(i*0.085,i*0.085+0.26,p); if(a<=0) continue;
  const yy=cy+(1-eo(a))*54, X=x0+i*(fw+gap);
  x.save(); x.globalAlpha=a;
  x.fillStyle='rgba(14,20,30,.9)'; rr(x,X,yy,fw,fh,8); x.fill();
  rr(x,X,yy,fw,fh,8); x.clip();
  const src=(typeof STRIP!=='undefined'&&STRIP[i])?STRIP[i]:COMP;
  x.drawImage(src, 180, 0, W-360, H, X, yy, fw, fh);
  x.restore();
  x.save(); x.globalAlpha=a*.5; x.strokeStyle='rgba(180,205,235,.5)'; x.lineWidth=1.2;
  rr(x,X,yy,fw,fh,8); x.stroke(); x.restore();
 }
}

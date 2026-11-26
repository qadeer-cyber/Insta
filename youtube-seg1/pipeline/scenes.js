/* ===== timeline ===== */
const TOTAL=41.09;
function urdu(txt,px,py,size,col,weight,align,alpha){
 x.save(); x.globalAlpha=alpha===undefined?1:alpha;
 x.direction='rtl'; x.textAlign=align||'right'; x.textBaseline='alphabetic';
 x.font=`${weight||600} ${size}px NU`; x.fillStyle=col;
 x.shadowColor='rgba(0,0,0,.70)'; x.shadowBlur=24; x.shadowOffsetY=2;
 x.fillText(txt,px,py); x.restore();
}
function urduC(txt,cx,py,size,col,weight,alpha){ urdu(txt,cx,py,size,col,weight,'center',alpha); }
const B={                       // beat windows, from the measured clause boundaries
 collapse:[11.42,12.30], b7:[11.91,13.85], b8:[14.12,17.50], b9:[18.01,20.91],
 b10:[21.27,22.54], b11:[22.86,26.33], a3:[26.89,39.24],
 b12:[26.89,28.81], b13:[29.17,31.80], b14:[32.17,34.53], b15:[34.77,35.66],
 b16:[36.01,38.70], a4:[39.24,41.09]};
const inw=(t,k)=>t>=B[k][0]&&t<B[k][1];
const pw =(t,k)=>clamp((t-B[k][0])/(B[k][1]-B[k][0]),0,1);
function fade(t,k,fi,fo){const a=B[k][0],b=B[k][1];return ss(a-fi*0.5,a+fi,t)*(1-ss(b-fo*0.2,b+fo,t));}

function dustField(t,a){
 x.save(); x.globalCompositeOperation='lighter';
 for(let i=0;i<70;i++){
  const s=i*1234.567, r1=((Math.sin(s)*43758.5453)%1+1)%1, r2=((Math.sin(s*1.7)*21345.123)%1+1)%1;
  const px=((r1+t*0.012*(0.4+r2))%1)*W, py=((r2+Math.sin(t*0.25+i)*0.02)%1)*H;
  const al=a*(0.10+0.30*Math.abs(Math.sin(t*0.6+i)));
  x.fillStyle=`rgba(170,200,235,${al})`; x.beginPath(); x.arc(px,py,1.1+r2*2.0,0,6.2832); x.fill();
 } x.restore();
}
function frame(t){
 x.fillStyle='#05070a'; x.fillRect(0,0,W,H);
 const needGL = t<B.a3[0] || t>=B.a4[0];
 let C=null;
 if(needGL){ C=camFor(t); C.t=t; DRAWGL(C); }

 if(t<B.collapse[0]){                                   /* ---- ACT 1 : full frame ---- */
  compose(C,{bloom: C.shot==='A'?0.13:(C.shot==='C'?0.30:0.24)});
  x.drawImage(COMP,0,0);
  drawSand(x,t,W,H, C.shot==='D'?1.0:(C.shot==='B'?0.75:0.45));
  drawCamels(x,t,C,W,H);
  if(t>=8.90) promptLine(t,8.95,11.30,W/2+560,H-118,54,true,ss(8.90,9.25,t));
 }
 else if(t<B.b7[1]||inw(t,'b8')){                       /* ---- ACT 2 : intro + claim ---- */
  const cp=pw(t,'collapse');
  studio(t,false); x.save(); x.globalAlpha=Math.min(1,cp*1.6); x.restore();
  // GL graded offscreen-ish: compose into full frame then letterbox down into the card
  const e=eio(cp);
  const rect={x:lerp(0,CARD.x,e), y:lerp(0,CARD.y,e), w:lerp(W,CARD.w,e), h:lerp(H,CARD.h,e)};
  const drift=Math.sin(t*0.45)*7;
  if(e>=1){rect.x+=drift; rect.y+=Math.cos(t*0.38)*5;}
  compose(C,{bloom:0.22});
  filmFrame(rect, lerp(0,16,e), e>0.25);
  if(cp>=1){ studioEdges(t); }
  if(inw(t,'b7')||t<B.b8[0]){
   const a=fade(t,'b7',0.30,0.30);
   latin('Google Vids',W/2,952,58,INK,800,'center',0.5,a*ss(12.15,12.6,t));
   urduC('گوگل وِڈز',W/2,1032,46,GOLD,600,a*ss(12.35,12.9,t));
  }
  if(inw(t,'b8')){
   const a=fade(t,'b8',0.28,0.30);
   urduC('محدود مقدار میں — مفت',W/2,962,62,GOLD,600,a);
   monoTxt('LIMITED MONTHLY AI VIDEO GENERATION',W/2,1026,24,DIM,'center',4,a*0.9);
  }
 }
 else if(inw(t,'b9')){                                  /* ---- first video ---- */
  compose(C,{bloom:0.20}); studio(t,false);
  const p=pw(t,'b9'), a=fade(t,'b9',0.26,0.26);
  x.globalAlpha=a; filmStrip(t,p,432); x.globalAlpha=1;
  urduC('پہلی ویڈیو',W/2,790,62,INK,600,a);
  monoTxt('STEP 01',W/2,854,24,DIM,'center',5,a*0.85);
  dustField(t,a*0.5);
 }
 else if(inw(t,'b10')){                                 /* ---- the prompt ---- */
  studio(t,false); const a=fade(t,'b10',0.22,0.24);
  x.save(); x.globalAlpha=a;
  promptLine(t,21.35,22.40,W/2+560,548,58,true,1); x.restore();
  urduC('پرامپٹ',W/2,712,62,GOLD,600,a);
  monoTxt('STEP 02',W/2,780,24,DIM,'center',5,a*0.85);
  dustField(t,a*0.5);
 }
 else if(inw(t,'b11')){                                 /* ---- idea -> scene ---- */
  studio(t,false); const p=pw(t,'b11'), a=fade(t,'b11',0.24,0.30);
  const rect={x:470,y:250,w:980,h:551};
  const wipe=eio(clamp((p-0.16)/0.52,0,1));
  x.save(); x.globalAlpha=a;
  x.fillStyle='rgba(16,21,30,.92)'; rr(x,rect.x,rect.y,rect.w,rect.h,14); x.fill();
  urduC('ایک عام سا آئیڈیا',W/2,rect.y+rect.h/2+14,52,DIM,400,1-wipe);
  x.save(); rr(x,rect.x,rect.y,rect.w,rect.h,14); x.clip();
  x.beginPath(); x.rect(rect.x,rect.y,rect.w*wipe,rect.h); x.clip();
  x.drawImage(COMP,0,0,W,H,rect.x,rect.y,rect.w,rect.h);
  x.restore();
  if(wipe>0.02&&wipe<0.995){ x.fillStyle='rgba(217,171,102,.85)';
   x.fillRect(rect.x+rect.w*wipe-2,rect.y,3,rect.h); }
  x.strokeStyle='rgba(190,212,240,.18)'; x.lineWidth=1.6;
  rr(x,rect.x,rect.y,rect.w,rect.h,14); x.stroke();
  x.restore();
  urduC('دلچسپ سین',W/2,900,58,GOLD,600,a*wipe);
  monoTxt('STEP 03',W/2,958,24,DIM,'center',5,a*0.85*wipe);
 }
 else if(t<B.a4[0]){                                    /* ---- ACT 3 : the caveat ---- */
  studio(t,true); dustField(t,0.75);
  const rl=eio(clamp((t-27.10)/1.30,0,1));
  x.save(); x.globalAlpha=0.55; x.strokeStyle='rgba(157,192,230,.75)'; x.lineWidth=2;
  x.beginPath(); x.moveTo(W/2-520*rl,612); x.lineTo(W/2+520*rl,612); x.stroke(); x.restore();
  if(inw(t,'b13')){const a=fade(t,'b13',0.26,0.26);
   urduC('ماہانہ حد',W/2,540,76,COOL,600,a);
   monoTxt('MONTHLY LIMIT',W/2,690,25,DIM,'center',6,a*0.9);}
  if(inw(t,'b14')||inw(t,'b15')){
   const a=Math.max(fade(t,'b14',0.26,0.10),fade(t,'b15',0.10,0.30));
   urduC('اپنے اکاؤنٹ میں چیک کریں',W/2,540,66,INK,600,a);
   monoTxt('CHECK YOUR OWN ACCOUNT',W/2,690,25,DIM,'center',6,a*0.9);}
  if(inw(t,'b16')){const a=fade(t,'b16',0.26,0.34);
   urduC('ہر اکاؤنٹ ایک جیسا نہیں',W/2,540,66,INK,600,a);
   monoTxt('FEATURES VARY BY ACCOUNT',W/2,690,25,DIM,'center',6,a*0.9);}
 }
 else {                                                 /* ---- ACT 4 : handoff, ends live ---- */
  const p=pw(t,'a4');
  compose(C,{bloom:0.24}); studio(t,false);
  const e=eo(clamp(p*1.5,0,1));
  const sc=lerp(0.62,0.84,eio(p));
  const rw=W*sc, rh=H*sc;
  const rect={x:(W-rw)/2, y:(H-rh)/2-10, w:rw, h:rh};
  filmFrame(rect,14,true);
  x.save(); x.globalAlpha=0.9*(1-ss(40.6,41.09,t)*0.0); x.restore();
 }
 post(t, t>=B.a3[0]&&t<B.a4[0] ? 0.030 : 0.042);
}
function studioEdges(t){
 x.save(); x.globalAlpha=.30; x.strokeStyle='rgba(150,180,220,.5)'; x.lineWidth=1.4;
 const m=54,l=30;
 [[m,m,1,1],[W-m,m,-1,1],[m,H-m,1,-1],[W-m,H-m,-1,-1]].forEach(([a,b,sx,sy])=>{
  x.beginPath();x.moveTo(a+sx*l,b);x.lineTo(a,b);x.lineTo(a,b+sy*l);x.stroke();});
 x.restore();
}
window.SEEK=t=>frame(t);

/* ===== Act 1 : camera choreography, camels, sand ===== */
const SH = {
 A:{t0:0.00,t1:2.27, fov:1.70, suna:1.15, sunh:0.020, haze:0.0034, expo:0.60,
    p0:[0,-64],p1:[0,-57], hc:8.6, look:[0,42], lh:3.0},
 B:{t0:2.27,t1:3.50, fov:1.52, suna:1.32, sunh:0.055, haze:0.0027, expo:0.90,
    p0:[120,-92],p1:[120,-84], hc:5.6, look:[100,12], lh:1.0},
 C:{t0:3.50,t1:5.06, fov:1.36, suna:1.56, sunh:0.030, haze:0.0040, expo:0.99,
    p0:[-70,-44],p1:[-70,-37], hc:10.4, look:[-70,58], lh:2.0},
 D:{t0:5.06,t1:11.91,fov:1.86, suna:1.24, sunh:0.044, haze:0.0030, expo:0.89,
    p0:[0,-46],p1:[0,6], hc:2.9, look_rel:46, lh:1.4},
};
function shotAt(t){
 for(const k of ['A','B','C','D']){const s=SH[k]; if(t>=s.t0&&t<s.t1) return {k,s,u:(t-s.t0)/(s.t1-s.t0)};}
 const d=SH.D; return {k:'D',s:d,u:(t-d.t0)/(d.t1-d.t0)};   // keep dollying past Act 1
}
function camFor(t){
 const {k,s,u}=shotAt(t);
 const e = k==='D' ? u : 1-Math.pow(1-u,2.2);          // D = linear dolly, others ease
 const x=s.p0[0]+(s.p1[0]-s.p0[0])*e, z=s.p0[1]+(s.p1[1]-s.p0[1])*e;
 const cy=smoothGround(x,z)+s.hc;
 let lx,lz;
 if(s.look_rel!==undefined){ lx=x; lz=z+s.look_rel; } else { lx=s.look[0]; lz=s.look[1]; }
 const ly=smoothGround(lx,lz)+s.lh;
 return {cp:[x,cy,z],ct:[lx,ly,lz],fov:s.fov,suna:s.suna,sunh:s.sunh,haze:s.haze,expo:s.expo,shot:k,u};
}
/* camel caravan : world anchored, walks slowly across the horizon */
const CARAVAN=[];
for(let i=0;i<7;i++) CARAVAN.push({off:i*7.5+(i%2)*2.2, lane:118+(i%3)*5, ph:i*1.7, sc:1+((i*37)%5)/22});
function drawCamels(x2,t,C,W,H){
 if(C.shot!=='D') return;
 for(const c of CARAVAN){
  const wx=-54+c.off+t*1.25, wz=c.lane;
  const g=terr(wx,wz);
  const base=project([wx,g,wz],C.cp,C.ct,C.fov,W,H);
  const top =project([wx,g+2.25*c.sc,wz],C.cp,C.ct,C.fov,W,H);
  if(!base||!top) continue;
  const h=base.y-top.y; if(h<6||h>160) continue;
  if(base.x<-120||base.x>W+120) continue;
  camel(x2, base.x, base.y, h, t*1.5+c.ph, Math.min(0.80,0.26+h/90));
 }
}
function camel(x,px,py,h,ph,al){
 const s=h/1.20;                                  // h = ground->hump
 x.save(); x.translate(px,py); x.scale(s,s);
 x.fillStyle=`rgba(46,30,20,${al})`; x.strokeStyle=`rgba(46,30,20,${al})`;
 x.lineCap='round'; x.lineWidth=0.055;
 const sw=Math.sin(ph)*0.085, sw2=Math.sin(ph+Math.PI)*0.085;
 [[-0.30,sw],[-0.22,sw2],[0.26,sw2],[0.34,sw]].forEach(([lx,o])=>{
  x.beginPath();x.moveTo(lx,-0.52);x.lineTo(lx+o,0);x.stroke();});
 x.beginPath();                                   // body + hump
 x.moveTo(-0.40,-0.56); x.quadraticCurveTo(-0.34,-0.86,-0.10,-0.90);
 x.quadraticCurveTo(0.02,-1.16,0.16,-0.90);
 x.quadraticCurveTo(0.34,-0.88,0.40,-0.62);
 x.quadraticCurveTo(0.34,-0.46,0.02,-0.44);
 x.quadraticCurveTo(-0.28,-0.44,-0.40,-0.56); x.closePath(); x.fill();
 x.lineWidth=0.115;                               // neck
 x.beginPath(); x.moveTo(0.34,-0.72);
 x.quadraticCurveTo(0.52,-0.96,0.50,-1.22); x.stroke();
 x.beginPath(); x.moveTo(0.50,-1.20);             // head
 x.quadraticCurveTo(0.60,-1.30,0.66,-1.20);
 x.quadraticCurveTo(0.60,-1.12,0.50,-1.13); x.closePath(); x.fill();
 x.lineWidth=0.045;                               // tail
 x.beginPath(); x.moveTo(-0.40,-0.64); x.quadraticCurveTo(-0.50,-0.52,-0.47,-0.36); x.stroke();
 x.restore();
}
/* wind-blown sand : screen-space streaks, depth-parallaxed */
const SAND=[]; { let s=9;const r=()=>(s=(s*1664525+1013904223)%4294967296)/4294967296;
 for(let i=0;i<420;i++) SAND.push({x:r(),y:0.42+r()*0.62,sp:0.18+r()*1.25,len:0.004+r()*0.030,
                                   a:0.05+r()*0.30,ph:r()*9,w:0.4+r()*1.5}); }
function drawSand(x,t,W,H,amt){
 if(amt<=0) return;
 x.save(); x.globalCompositeOperation='lighter';
 for(const p of SAND){
  const px=((p.x+t*p.sp*0.075)%1.25-0.12)*W;
  const py=(p.y+Math.sin(t*0.7+p.ph)*0.012)*H;
  const a=p.a*amt*(0.5+0.5*Math.sin(t*1.5+p.ph));
  if(a<=0.004) continue;
  const g=x.createLinearGradient(px,py,px+p.len*W,py-p.len*W*0.12);
  g.addColorStop(0,'rgba(255,226,180,0)');
  g.addColorStop(0.5,`rgba(255,228,186,${a})`);
  g.addColorStop(1,'rgba(255,226,180,0)');
  x.strokeStyle=g; x.lineWidth=p.w; x.beginPath();
  x.moveTo(px,py); x.lineTo(px+p.len*W,py-p.len*W*0.12); x.stroke();
 }
 x.restore();
}

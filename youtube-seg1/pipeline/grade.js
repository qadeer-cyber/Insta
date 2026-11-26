/* ===== film grade / composite ===== */
const BL=document.createElement('canvas'); BL.width=480; BL.height=270;
const BX=BL.getContext('2d');
const GT=[]; { for(let k=0;k<6;k++){const g=document.createElement('canvas');g.width=g.height=320;
 const gx=g.getContext('2d'); const d=gx.createImageData(320,320);
 let s=k*7919+13; const r=()=>((s=(s*1664525+1013904223)%4294967296)/4294967296);
 for(let i=0;i<d.data.length;i+=4){const v=r()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255;}
 gx.putImageData(d,0,0); GT.push(g);} }
const VG=(()=>{const g=document.createElement('canvas');g.width=W;g.height=H;const q=g.getContext('2d');
 const rg=q.createRadialGradient(W/2,H*0.46,H*0.22,W/2,H*0.52,H*1.02);
 rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(.58,'rgba(0,0,0,.12)');
 rg.addColorStop(.85,'rgba(0,0,0,.40)');rg.addColorStop(1,'rgba(0,0,0,.72)');
 q.fillStyle=rg;q.fillRect(0,0,W,H);return g;})();

function sunScreen(C){
 const sd=[Math.cos(C.suna),C.sunh,Math.sin(C.suna)];
 const l=Math.hypot(...sd); const P=[C.cp[0]+sd[0]/l*4000,C.cp[1]+sd[1]/l*4000,C.cp[2]+sd[2]/l*4000];
 return project(P,C.cp,C.ct,C.fov,W,H);
}
const COMP=document.createElement('canvas'); COMP.width=W; COMP.height=H;
const CX=COMP.getContext('2d',{alpha:false});
function compose(C,opt){
 opt=opt||{}; const x=CX;
 x.filter='contrast(1.26) saturate(1.22) brightness(0.985)';
 x.drawImage(GLC,0,0,W,H);
 x.filter='none';
 // highlight bloom (cube the signal to isolate highlights)
 BX.globalCompositeOperation='source-over'; BX.clearRect(0,0,480,270);
 BX.drawImage(GLC,0,0,480,270);
 BX.globalCompositeOperation='multiply';
 BX.drawImage(BL,0,0); BX.drawImage(BL,0,0);
 BX.globalCompositeOperation='source-over';
 x.save(); x.globalCompositeOperation='lighter'; x.globalAlpha=opt.bloom!==undefined?opt.bloom:0.24;
 x.filter='blur(30px)'; x.drawImage(BL,0,0,W,H); x.restore(); x.filter='none';
 // anamorphic sun streak (soft elliptical falloff, no hard edges)
 const sp=sunScreen(C);
 if(sp&&sp.x>-600&&sp.x<W+600&&sp.y>-300&&sp.y<H+300){
  x.save(); x.globalCompositeOperation='lighter';
  x.translate(sp.x,sp.y); x.scale(1,0.040);
  const g=x.createRadialGradient(0,0,0,0,0,W*0.62);
  g.addColorStop(0,'rgba(255,218,166,.52)');g.addColorStop(.30,'rgba(255,190,118,.20)');
  g.addColorStop(.70,'rgba(255,170,92,.05)');g.addColorStop(1,'rgba(255,170,90,0)');
  x.fillStyle=g; x.beginPath(); x.arc(0,0,W*0.62,0,6.2832); x.fill();
  x.restore();
  x.save(); x.globalCompositeOperation='lighter';
  const r=x.createRadialGradient(sp.x,sp.y,0,sp.x,sp.y,240);
  r.addColorStop(0,'rgba(255,224,178,.20)');r.addColorStop(.45,'rgba(255,198,136,.07)');
  r.addColorStop(1,'rgba(255,190,120,0)');
  x.fillStyle=r; x.beginPath(); x.arc(sp.x,sp.y,240,0,6.2832); x.fill();
  x.restore();
 }
 // tonal split : cool shadows up top, warm lift at the sand
 x.save(); x.globalCompositeOperation='soft-light';
 const sg=x.createLinearGradient(0,0,0,H);
 sg.addColorStop(0,'rgba(54,92,180,.58)'); sg.addColorStop(.50,'rgba(255,255,255,0)');
 sg.addColorStop(1,'rgba(255,158,74,.30)');
 x.fillStyle=sg; x.fillRect(0,0,W,H); x.restore();
}
function post(t,grainAmt){
 x.drawImage(VG,0,0);
 const i=Math.floor(t*30)%6; let s=Math.floor(t*30)*2654435761%4294967296;
 const r=()=>((s=(s*1664525+1013904223)%4294967296)/4294967296);
 x.save(); x.globalCompositeOperation='overlay'; x.globalAlpha=grainAmt===undefined?0.042:grainAmt;
 for(let gy=0;gy<H;gy+=320)for(let gx=0;gx<W;gx+=320)
  x.drawImage(GT[i],gx-Math.floor(r()*40),gy-Math.floor(r()*40));
 x.restore();
}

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

const COMP=document.createElement('canvas'); COMP.width=W; COMP.height=H;
const CX=COMP.getContext('2d',{alpha:false});
function compose(opt){
 opt=opt||{}; const q=CX;
 q.filter='contrast(1.055) saturate(1.06) brightness(1.0)';
 q.drawImage(GLC,0,0,W,H);
 q.filter='none';
 // gentle tonal split only - the footage is already graded
 q.save(); q.globalCompositeOperation='soft-light';
 const sg=q.createLinearGradient(0,0,0,H);
 sg.addColorStop(0,'rgba(60,100,175,.22)'); sg.addColorStop(.55,'rgba(255,255,255,0)');
 sg.addColorStop(1,'rgba(255,160,78,.16)');
 q.fillStyle=sg; q.fillRect(0,0,W,H); q.restore();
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

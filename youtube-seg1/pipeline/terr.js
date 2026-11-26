// Exact JS mirror of the GLSL terrain, for camera placement + prop anchoring.
const fr=v=>v-Math.floor(v);
function h21(px,pz){
 let x=fr(px*123.34), y=fr(pz*345.45);
 const d=x*(x+34.345)+y*(y+34.345);
 x+=d; y+=d; return fr(x*y);
}
function vnoise(px,pz){
 const ix=Math.floor(px),iz=Math.floor(pz);
 let fx=px-ix, fz=pz-iz;
 fx=fx*fx*(3-2*fx); fz=fz*fz*(3-2*fz);
 const a=h21(ix,iz),b=h21(ix+1,iz),c=h21(ix,iz+1),d=h21(ix+1,iz+1);
 return (a+(b-a)*fx)+((c+(d-c)*fx)-(a+(b-a)*fx))*fz;
}
function fbm(px,pz,oct){
 let a=.5,s=0,x=px,z=pz;
 for(let i=0;i<oct;i++){ s+=a*vnoise(x,z);
  const nx=1.6*x-1.2*z, nz=1.2*x+1.6*z; x=nx; z=nz; a*=.5; }
 return s;
}
function dprof(u){
 const sm=(e0,e1,v)=>{const t=Math.min(Math.max((v-e0)/(e1-e0),0),1);return t*t*(3-2*t);};
 return sm(0,0.70,u)*(1-sm(0.70,1.00,u))*1.42;
}
function dunes(px,pz){
 const w=fbm(px*0.018,pz*0.018,3);
 let h=dprof(fr((px*0.93+pz*0.37)/74.0+w*0.62))*6.4;
 const w2=fbm(px*0.050,pz*0.050,3);
 h+=dprof(fr((px*0.40-pz*0.92)/29.0+w2*0.55))*1.75;
 const w3=fbm(px*0.12,pz*0.12,3);
 h+=dprof(fr((px*0.80+pz*0.60)/12.5+w3*0.6))*0.52;
 h+=fbm(px*0.16,pz*0.16,4)*0.72;
 return h;
}
function ripples(px,pz){
 return fbm(px*2.2,pz*2.2,3)*0.055 + Math.sin(px*5.5+fbm(px*0.6,pz*0.6,2)*7.0)*0.016;
}
function terr(px,pz){ return dunes(px,pz)+ripples(px,pz); }
if(typeof module!=='undefined') module.exports={terr,fbm,h21};

// Shared camera + projection, matching the GLSL exactly.
const {terr}=require('./terr.js');
function smoothGround(x,z,r=7){ // average terrain so dollies don't jitter
 let s=0,n=0;
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){ s+=terr(x+i*r,z+j*r); n++; }
 return s/n;
}
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>{const l=Math.hypot(...a);return [a[0]/l,a[1]/l,a[2]/l];};
function basis(cp,ct){
 const f=norm(sub(ct,cp)); const r=norm(cross([0,1,0],f)); const u=cross(f,r);
 return {f,r,u};
}
// world point -> canvas pixel (2D canvas coords, y down). null if behind camera.
function project(P,cp,ct,fov,W,H){
 const {f,r,u}=basis(cp,ct); const v=sub(P,cp);
 const c=dot(v,f); if(c<=0.05) return null;
 const a=dot(v,r), b=dot(v,u);
 const ux=fov*a/c, uy=fov*b/c;
 return {x:ux*H+0.5*W, y:H-(uy*H+0.5*H), d:c};
}
module.exports={smoothGround,project,basis,terr};

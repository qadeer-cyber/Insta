#version 300 es
precision highp float;
out vec4 O; uniform vec2 R; uniform float T;
uniform vec3 CP, CT; uniform float FOV, SUNA, SUNH, HAZE, EXPO;

float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p,int oct){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);
 for(int i=0;i<7;i++){if(i>=oct)break;s+=a*vnoise(p);p=m*p;a*=.5;}return s;}

float dprof(float u){           // windward rise, steep slip face
 float a=smoothstep(0.00,0.70,u);
 float b=1.0-smoothstep(0.70,1.00,u);
 return a*b*1.42;
}
float dunes(vec2 p){
 float w=fbm(p*0.018,3);
 float ph=(p.x*0.93+p.y*0.37)/74.0 + w*0.62;
 float h=dprof(fract(ph))*6.4;
 float w2=fbm(p*0.050,3);
 float ph2=(p.x*0.40-p.y*0.92)/29.0 + w2*0.55;
 h+=dprof(fract(ph2))*1.75;
 float w3=fbm(p*0.12,3);
 h+=dprof(fract((p.x*0.80+p.y*0.60)/12.5 + w3*0.6))*0.52;
 h+=fbm(p*0.16,4)*0.72;
 return h;
}
float ripples(vec2 p){ return fbm(p*2.2,3)*0.055 + sin(p.x*5.5+fbm(p*0.6,2)*7.0)*0.016; }
float terr(vec2 p){ return dunes(p)+ripples(p); }

vec3 nrm(vec2 p,float e){
 float h=terr(p);
 return normalize(vec3(h-terr(p+vec2(e,0.)), e, h-terr(p+vec2(0.,e))));
}
vec3 sund(){ return normalize(vec3(cos(SUNA), SUNH, sin(SUNA))); }

vec3 sky(vec3 rd){
 vec3 sd=sund(); float up=clamp(rd.y,-0.2,1.0);
 vec3 zen=vec3(0.028,0.062,0.168), hor=vec3(0.92,0.50,0.21);
 vec3 c=mix(hor,zen,pow(clamp(up*1.45,0.,1.),0.62));
 float sdot=max(dot(rd,sd),0.);
 c+=vec3(1.0,0.56,0.22)*pow(sdot,22.0)*1.5;          // glow
 c+=vec3(1.0,0.72,0.42)*pow(sdot,340.0)*6.5;          // disc
 c+=vec3(0.9,0.48,0.22)*pow(1.0-abs(up),9.0)*0.42;    // horizon band
 return c;
}
float shadow(vec3 p,vec3 sd){
 float s=1.0,t=0.55;
 for(int i=0;i<36;i++){ vec3 q=p+sd*t; float h=q.y-terr(q.xz);
  if(h<0.012) return 0.06;
  s=min(s,9.0*h/t); t+=max(0.30,t*0.135); if(t>160.) break;}
 return clamp(s,0.06,1.0);
}
void main(){
 vec2 uv=(gl_FragCoord.xy-0.5*R)/R.y;
 vec3 ro=CP, ta=CT;
 vec3 f=normalize(ta-ro), r=normalize(cross(vec3(0,1,0),f)), u=cross(f,r);
 vec3 rd=normalize(uv.x*r+uv.y*u+FOV*f);
 vec3 sd=sund(); vec3 col; float dist=600.0;
 // raymarch heightfield
 float t=0.35, lh=0., lt=0.; bool hit=false;
 for(int i=0;i<190;i++){
  vec3 p=ro+rd*t; float h=p.y-terr(p.xz);
  if(h<0.006*t){ t=lt+(t-lt)*lh/(lh-h+1e-6); hit=true; break; }
  lh=h; lt=t; t+= clamp(h*0.52, 0.11, 2.6)+t*0.0075;
  if(t>330.) break;
 }
 if(hit){
  vec3 p=ro+rd*t; dist=t;
  vec3 n=nrm(p.xz, 0.020+t*0.0022);
  float sh=shadow(p+vec3(0,0.05,0),sd);
  float dif=clamp(dot(n,sd),0.,1.);
  float sss=pow(clamp(dot(n,-sd)*0.5+0.5,0.,1.),2.0);
  vec3 sand=vec3(0.72,0.47,0.245);
  sand*= 0.92+0.08*fbm(p.xz*7.5,3);
  col = sand*vec3(1.55,0.92,0.47)*dif*sh*1.70;          // sun
  col+= sand*vec3(0.20,0.31,0.58)*(0.30+0.70*n.y)*0.30; // sky fill
  col+= sand*vec3(0.78,0.40,0.18)*sss*0.40;             // bounce
  float fres=pow(1.0-clamp(dot(n,-rd),0.,1.),4.5);
  col+= vec3(1.0,0.70,0.36)*fres*0.55;
  float sp=pow(clamp(dot(reflect(rd,n),sd),0.,1.),46.0);
  col+= vec3(1.0,0.80,0.52)*sp*0.16*sh;
  float gl=h21(floor(p.xz*230.0));                       // grain sparkle
  col+= vec3(1.0,0.84,0.60)*step(0.9965,gl)*0.75*sh*clamp(1.0-t/110.0,0.,1.);
 } else { col=sky(rd); dist=600.0; }
 // aerial haze
 float fo=1.0-exp(-pow(dist*HAZE,1.22));
 vec3 hz=mix(vec3(0.46,0.27,0.15), sky(rd), 0.46);
 col=mix(col,hz,clamp(fo,0.,1.));
 col*=EXPO;
 col=col/(1.0+col*0.52);                                // tonemap
 col=pow(max(col,0.0),vec3(1.0/2.2));
 O=vec4(col,1.0);
}

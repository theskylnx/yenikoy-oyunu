varying vec3 pt;varying float crest;uniform float time,force,light;
uniform sampler2D border;
uniform vec3 sunVector;
uniform float afterglow;
float coastAt(float x){
 vec2 rg=texture2D(border,vec2((x+.5)/2048.,.5)).rg;
 return dot(rg,vec2(256.,1.))*31.875-4096.;
}
float wave(vec2 p){
 return .52*sin(p.x+1.3*sin(p.y*1.65+time))+.28*sin(p.y*2.43+p.x*2.5-time*1.8)+.2*sin(5.1*p.x+p.y*4.44+time*1.36);
}
void main(){
 float u=(pt.x+4096.)*.25;
 float deep=mix(coastAt(floor(u)),coastAt(floor(u)+1.),fract(u))-pt.z;
 float d=distance(pt,cameraPosition);
 vec3 eye=normalize(cameraPosition-pt);
 vec2 q=vec2(pt.z-.39*pt.x,pt.x+.39*pt.z);
 float ripple=wave(q*vec2(2.3,.51)-time*.65);
 // Suppress subpixel ripples at the horizon.
 float fine=1.-smoothstep(22.,115.,d);
 float chop=wave(q*vec2(6.3,1.9)+time*.51)*fine;
 ripple*=1.-smoothstep(52.,240.,d);
 float edge=max(abs(pt.x+3310.)-107.,abs(pt.z+2185.)-108.);
 float openSea=smoothstep(-12.,32.,edge);
 ripple*=mix(.45,1.,openSea);
 chop*=mix(.64,1.,openSea);
 float bed=.5+.5*sin(.19*pt.x+.46*deep+sin(.39*pt.z));
 float shallows=1.-smoothstep(0.,7.+bed*2.,deep);
 vec3 normal=normalize(vec3(.13*chop,1.,.28*crest+.2*ripple+.055*chop)*vec3(.36+force,1.,.36+force));
 vec3 reflection=reflect(-eye,normal);
 float fresnel=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
 vec3 water=mix(vec3(.048,.434,.425),vec3(.008,.117,.182),smoothstep(2.,41.,deep));
 water=mix(water,vec3(.19,.37,.30)+bed*.043,shallows*.78);
 water=mix(vec3(.025,.18,.185),water,openSea);
 water+=vec3(.024,.082,.074)*(crest+.36*ripple)*(.29+.71*openSea);
 vec3 sky=mix(vec3(.54,.8,.89),vec3(.069,.35,.63),smoothstep(.01,.88,reflection.y));
 vec3 color=mix(water,sky,.06+.53*fresnel);
 float glint=pow(max(0.,dot(reflection,sunVector)),87.);
 vec3 sunshine=mix(vec3(1.,.49,.21),vec3(1.,.94,.77),1.-afterglow);
 color=mix(color,vec3(.97,.39,.19),afterglow*fresnel*.32);
 color+=sunshine*(glint*1.08+.12*pow(glint,.18))*light;
 // A broken foam trail lingers on the wet sand as a crest recedes.
 float band=deep+sin(time*1.38+pt.x*.13)*.92+chop*.21;
 float suds=1.-smoothstep(.05,.79,abs(band-.43));
 suds+=smoothstep(.28,.91,sin(band*1.68+time*1.4)+ripple*.52)*smoothstep(0.,2.,deep)*(1.-smoothstep(2.,8.,deep));
 float trail=(1.-smoothstep(.4,3.4,band))*smoothstep(-.3,.4,band);
 suds+=trail*smoothstep(.17,.71,chop+ripple*.43)*.64;
 suds+=smoothstep(.54,.86,crest+chop*.18)*force;
 color=mix(color,vec3(.92,.99,1.),clamp(suds*(.57+.31*chop+.43*ripple),0.,1.));
 color=mix(color,vec3(.62,.815,.925),smoothstep(600.,3900.,d));
 gl_FragColor=vec4(max(color,vec3(.001))*(.47+.53*light),1.);
#include <colorspace_fragment>
}
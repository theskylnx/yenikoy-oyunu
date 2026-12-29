uniform float time,force;varying vec3 pt;varying float crest;
uniform sampler2D border;
float coastAt(float x){
 vec2 rg=texture2D(border,vec2((x+.5)/2048.,.5)).rg;
 return dot(rg,vec2(256.,1.))*31.875-4096.;
}
void main(){pt=(modelMatrix*vec4(position,1.)).xyz;float z=pt.z,x=pt.x,t=time;
 crest=.48*sin(z*.62-x*.22-2.1*t)+.22*sin(x*.86+z*.4-t*1.45)+.13*cos(z*1.32-x*.4-2.9*t);
 float edge=max(abs(x+3310.)-107.,abs(z+2185.)-108.);
 crest*=mix(.23,1.,smoothstep(-12.,32.,edge));
 float u=(x+4096.)*.25;
 float depth=mix(coastAt(floor(u)),coastAt(floor(u)+1.),fract(u))-z;
 crest*=mix(.052,1.,smoothstep(0.,8.,depth));
 pt.y=.07+crest*force;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}
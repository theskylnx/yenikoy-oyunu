// A single seamless turbulence tile shared by both cloud layers. Building
// it once keeps the number of fragment operations low on integrated GPUs.
function coastalCloudTile() {
  const size = 256,
    pixels = size * size;
  const field = new Float32Array(pixels),
    data = new Uint8Array(4 * pixels);
  let seed = 821;
  for (let octave = 0; octave < 6; octave++) {
    const cells = 4 << octave,
      mask = cells - 1,
      step = cells / size;
    const grid = new Float32Array(cells * cells);
    for (let j = 0; j < grid.length; j++) grid[j] = (seed = (seed * 16807) % 2147483647) / 2147483647;
    const gain = [0.32, 0.26, 0.19, 0.12, 0.073, 0.037][octave];
    for (let j = 0; j < size; j++) {
      const row = Math.floor(j * step),
        bottom = ((row + 1) & mask) * cells,
        top = row * cells;
      const y = j * step - row,
        v = y * y * (3 - 2 * y);
      for (let i = 0; i < size; i++) {
        const col = Math.floor(i * step),
          right = (col + 1) & mask,
          x = i * step - col,
          u = x * x * (3 - 2 * x);
        const a = grid[top + col] * (1 - u) + grid[top + right] * u;
        const b = grid[bottom + col] * (1 - u) + grid[bottom + right] * u;
        field[j * size + i] += gain * (a + (b - a) * v);
      }
    }
  }
  for (let i = 0; i < pixels; i++) {
    data[i * 4] = Math.round(255 * field[i]);
    data[i * 4 + 1] = Math.round(255 * field[((i + 117 * size) & 65280) + ((i + 47) & 255)]);
    data[i * 4 + 2] = Math.round(255 * field[((i + 83 * size) & 65280) + ((i + 97) & 255)]);
    data[i * 4 + 3] = 255;
  }
  const tile = new NA(data, size, size);
  tile.wrapS = tile.wrapT = cr;
  tile.magFilter = cA;
  tile.minFilter = X0;
  tile.generateMipmaps = true;
  tile.needsUpdate = true;
  return tile;
}

const coastSkyShader = `
varying vec3 v;
uniform vec3 low,high,sunVector;
uniform sampler2D panorama,cloudField;
uniform float sunny,drift,storm,afterglow;
void main(){
  vec3 n=normalize(v);
  float h=n.y;
  float clear=1.0-storm;
  vec3 amber=vec3(1.,.405,.14);
  vec3 rays=mix(vec3(1.,.91,.70),amber,afterglow);
  float halo=length(n-sunVector);
  float hot=exp(-halo*4.7);
  vec3 zenith=mix(high,vec3(.098,.146,.32),afterglow*.83);
  vec3 sky=mix(low,zenith,pow(clamp(h*1.22,0.,1.),.59));
  if(h>0.){
    vec2 sphere=vec2(.79+atan(n.z,n.x+.00001)*.159155,.5+asin(min(h,1.))*.31831);
    vec3 pano=texture2D(panorama,sphere).rgb;
    // Restrain panorama highlights so the directional light is the only sun.
    sky=mix(sky,min(pano,vec3(.85))*(.40+.62*sunny),smoothstep(.005,.15,h)*(.28-.14*afterglow));
    vec2 flatRay=n.xz/(h+.119);
    vec2 wind=vec2(.0036,-.0014)*drift;
    vec2 p=flatRay*.215+wind;
    vec3 detail=texture2D(cloudField,p*3.34-wind*.72).rgb;
    vec2 bend=(detail.gb-.5)*.054;
    vec3 cloud=texture2D(cloudField,p+bend).rgb;
    float mass=cloud.r*.73+detail.b*.27;
    float threshold=.534-storm*.185;
    float cover=smoothstep(threshold-.048,threshold+.068,mass)*smoothstep(.018,.19,h);
    float shelf=texture2D(cloudField,p+bend+sunVector.xz*.021-vec2(0.,.009)).r;
    float scatter=clamp(.60+3.7*(mass-shelf)-1.72*(mass-threshold)+.25*(detail.r-.5),0.,1.);
    float wisp=texture2D(cloudField,flatRay*vec2(.11,.38)+wind*.38).g;
    sky+=vec3(.22,.22,.24)*smoothstep(.54,.75,wisp)*clear*smoothstep(.015,.26,h);
    sky+=rays*clear*(.35*hot+afterglow*.48*exp(-h*4.6)*exp(-halo*1.2));
    vec3 shadowTone=mix(vec3(.40,.49,.62),vec3(.205,.148,.21),afterglow);
    vec3 sunlight=mix(vec3(1.,.965,.91),vec3(1.,.50,.195),afterglow);
    vec3 cumulus=mix(shadowTone,sunlight,scatter);
    cumulus=mix(cumulus,mix(vec3(.093,.129,.18),vec3(.42,.49,.55),scatter),storm);
    cumulus+=rays*hot*(1.-cover)*clear;
    sky=mix(sky,cumulus,cover*.96);
    float visibility=(1.-.92*cover)*clear;
    vec2 offset=vec2(dot(n,normalize(vec3(sunVector.z,0.,-sunVector.x))),n.y-sunVector.y);
    float azimuth=atan(offset.x,offset.y+.00001);
    float beams=.5+.24*sin(azimuth*17.+.12*drift)+.26*sin(azimuth*31.-.08*drift);
    sky+=rays*visibility*(hot*(.26+.125*beams)+1.18*exp(-halo*26.));
    float disc=1.-smoothstep(.014,.017,halo);
    sky=mix(sky,vec3(1.65,1.46,1.12-.55*afterglow),disc*visibility);
  }
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}`;

function updateSky(time) {
  const material = d4.material,
    u = material.uniforms;
  if (!u.cloudField) {
    u.cloudField = { value: coastalCloudTile() };
    u.sunVector = { value: pi.position.clone() };
    E4.material.uniforms.sunVector = u.sunVector;
    E4.material.uniforms.afterglow = u.afterglow = { value: 0 };
    u.drift = { value: time };
    u.storm = { value: 0 };

    material.fragmentShader = coastSkyShader;
    material.needsUpdate = true;
  }
  const day = (x.time % 720) / 720;
  const dusk = wt((day - 0.726) / 0.26);
  const dawn = wt(1 - day / 0.126);
  const warmth = (dusk * dusk * (3 - 2 * dusk) + 0.41 * dawn * dawn) * (1 - yr);
  u.afterglow.value = warmth;
  u.sunVector.value.subVectors(pi.position, pi.target.position).normalize();
  u.storm.value = yr;
  u.drift.value += Math.min(J4, 0.12) * (1 + 1.65 * yr + (x.weather === 2 ? 0.76 : 0));
  const horizon = u.low.value;
  horizon.r += (0.98 - horizon.r) * warmth * 0.64;
  horizon.g += (0.39 - horizon.g) * warmth * 0.72;
  horizon.b += (0.18 - horizon.b) * warmth * 0.73;
  Me.fog.color.copy(horizon);
  pi.intensity *= 1 - 0.32 * warmth;
  m5.intensity *= 1 - 0.2 * warmth;
}

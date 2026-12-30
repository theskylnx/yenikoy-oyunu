// Yeniköy İlkokulu. The south wall follows OSM way 659598041.
// Yard markings follow the aerial view and the school's October 2026 photos.
const schoolYard = {x:-245.8, z:568.95, angle:Math.atan2(4.5,47.6)};
let schoolScene, schoolAsphalt;
function schoolSurface() {
  if (schoolAsphalt) return schoolAsphalt;
  const canvas = document.createElement("canvas");
  canvas.width=1280; canvas.height=640;
  const c=canvas.getContext("2d");
  c.scale(32,32);
  c.fillStyle="#777477"; c.fillRect(0,0,40,20);
  for(let i=0;i<16000;i++){
    c.fillStyle=i%2?"#ffffff19":"#201a241a";
    c.fillRect((i*0.723293)%40,(i*i*0.376548)%20,.052,.052);
  }
  c.translate(20,0);
  c.strokeStyle="#fffbe3"; c.lineWidth=.105;
  c.strokeRect(-2,6,18,9);
  for(const x of [4,7,10]){
    c.beginPath(); c.moveTo(x,6); c.lineTo(x,15); c.stroke();
  }
  c.strokeStyle="#ffc933"; c.lineWidth=.18;
  c.beginPath(); c.arc(-7.3,10.5,2.75,0,2*Math.PI); c.stroke();
  for(let j=0;j<12;j++){
    const a=j*Math.PI/6;
    c.fillStyle="#fff9dc";
    c.beginPath();c.arc(-7.3+2.13*Math.cos(a),10.5+2.13*Math.sin(a),.22,0,2*Math.PI); c.fill();
  }
  for(let i=0;i<8;i++){
    const row=[0,0,-1,1,0,-1,1,0][i];
    const z=[0,1,2,2,3,4,4,5][i];
    c.strokeStyle="#ffeed1"; c.lineWidth=.062;
    c.strokeRect(-16+row*.67,5+z*.68,.66,.66);
    c.font="bold .42px sans-serif";c.fillText(String(i+1),-15.78+row*.67,5.46+z*.68);
  }
  return schoolAsphalt=canvas;
}
function drawSchool(){
  const {x,z,angle}=schoolYard;
  const nearby=c0(x,z)<160;
  if(schoolScene) {schoolScene.visible=nearby;return;}
  if(!nearby)return;
  const root=schoolScene=ce(Me,x,It(x,z)+.055,z,angle);
  const tex=new mn(schoolSurface());
  tex.colorSpace=hA;tex.anisotropy=4;
  const court=new kt(new q0(40,20),new Ki({map:tex}));
  court.rotation.x=-Math.PI/2;
  court.position.set(0,0,10);
  court.receiveShadow=true;
  root.add(court);
  const detail=ce(root);
  const metal=0x455761, cream=0xf3e7ca;
  const levelBase=houseBase(42,-247.1,559.925)-root.position.y;
  const facade=ce(detail,0,levelBase,0);
  const floors=villagePlans[42].levels;
  S(facade,cream,0,floors*1.56-.35,.075,47.54,floors*3.12+.7,.18);
  for(let j=0;j<floors;j++){
    const y=j*3.12;
    S(facade,0xc18a70,0,y+.08,.21,47.6,.19,.16);
    for(let n=-7;n<=7;n++){
      if(!n)continue;
      centreGlazing(facade,n*3.11,y+1.69,2.24,1.62,3,false,.245);
    }
    if(j)centreGlazing(facade,0,y+1.52,2.52,2.22,4,true,.315);
  }
  S(facade,0x405769,0,1.1,.31,2.75,2.34,.24);
  S(facade,cream,0,1.14,.48,.07,2.26,.1);
  S(facade,0xae6953,0,2.93,.97,4.4,.16,1.94);
  vA(root,0,levelBase+2.58,.52,3.65,.53,["YENİKÖY İLKOKULU"],"#1d4d78");
  // Freestanding board on the south side, beside the painted court.
  const hoop=ce(detail,13.8,0,18.65);
  S(hoop,metal,0,1.68,0,.12,3.5,.12);
  S(hoop,metal,0,3.14,-.46,.09,.09,1);
  S(hoop,0xe9ede6,0,3.36,-.96,1.8,1.15,.09);
  for(const d of [-1,1]){
    S(hoop,0x993c29,d*.34,3.3,-1.02,.038,.5,.02);
    S(hoop,0x993c29,0,3.3+d*.24,-1.02,.7,.04,.02);
  }
  const rim=a=>[.24*Math.sin(a),3.04,-1.31+.24*Math.cos(a)];
  for(let j=0;j<16;j++)st(hoop,0xdc562b,rim(j*Math.PI/8),rim((j+1)*Math.PI/8),.021);
  At(detail);
}
function paintSchool(c,near,at) {
  const {x,z,angle}=schoolYard;
  if (!near(x,z,33)) return;
  at(x,z,-angle,()=>{
    c.drawImage(schoolSurface(),-20,0,40,20);
    c.fillStyle="#f5f2eb";c.fillRect(12.9,17.58,1.8,.16);
    c.strokeStyle="#b33819";c.lineWidth=.08;
    c.beginPath();c.arc(13.8,17.34,.24,0,Math.PI*2);c.stroke();
  });
}

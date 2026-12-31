import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PLAY, floorLit } from '../core/play.js';
import { sculpt, skinMap } from './sculpt.js';

// S22. One skinned draw, including the clothes, oil trails and the two
// combs of teeth. The lower comb hangs from the moving chin, not the skull.
const up = [0,1,0], sides = [-1,1], sq = x => x*x;
const gold = 0xa38f79, edge = 0xb89e7e, worn = 0x695647, pitch = 0x0c090a;
const coat = 0x29282a, seam = 0x444044, weave = 0x353337, shirt = 0xb39c7c;

// Rest-space casting marks, not screen noise. Red carries relief, green the
// darker alloy, blue the bright lip of each scratch. Tile across the seam.
let casting;
function castingMap() {
  if (casting) return casting;
  const n=512, pixels=new Uint8ClampedArray(n*n*4);
  const src=skinMap().image, size=src.width;
  let seed=2243;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const index=(x,y)=>4*((x & (n-1))+n*(y & (n-1)));
  for (let y=0;y<n;y++) for (let x=0;x<n;x++) {
    const k=index(x,y), u=Math.floor(x*size/n), v=Math.floor(y*size/n);
    const age=src.data[4*(u+size*v)+1], grain=rand()-.5;
    const pit=rand()>.979 ? 79 : 0;
    pixels[k]=124+grain*68+.39*(age-177)-pit;
    pixels[k+1]=age+grain*39-pit;
    pixels[k+3]=255;
  }
  for (let i=0;i<1380;i++) {
    let x=n*rand(),y=n*rand(),a=rand()*Math.PI*2;
    const bend=(rand()-.5)*.018, length=3+62*rand()**4;
    for (let j=0;j<length;j++){
      const k=index(Math.floor(x),Math.floor(y));
      const cut=Math.sin(Math.PI*j/length);
      pixels[k]-=cut*83; pixels[k+1]-=cut*69;
      pixels[index(Math.floor(x)+1,Math.floor(y)+1)+2]+=cut*182;
      x+=Math.cos(a); y+=Math.sin(a); a+=bend;
    }
  }
  casting=new THREE.DataTexture(new Uint8Array(pixels.buffer),n,n);
  casting.wrapS=casting.wrapT=THREE.RepeatWrapping;
  casting.magFilter=THREE.LinearFilter;
  casting.minFilter=THREE.LinearMipmapLinearFilter;
  casting.generateMipmaps=casting.needsUpdate=true;
  return casting;
}

// Work with the light that actually reached this fragment in this eye,
// after the lens pattern and the shadow test. Only the player's spotlight
// has a map. The Lamplighter and the spare dark spot must never count.
function castingLights() {
  const chunk = THREE.ShaderChunk.lights_fragment_begin;
  const map = chunk.indexOf('#undef SPOT_LIGHT_MAP_INDEX');
  const lit = chunk.indexOf('RE_Direct(', map);
  if (map < 0 || lit < 0) throw new Error('The flashlight loop in three has changed');
  return chunk.slice(0, map) + chunk.slice(map + '#undef SPOT_LIGHT_MAP_INDEX'.length, lit) + `
    #if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
      if (uBeamHold * uPlayerView > .5 && directLight.visible) {
        // Broaden the return on worn metal and raised folds. Keep the
        // sockets black and let the regular lamp take over at arm's length.
        float facing = saturate(dot(normal, directLight.direction));
        float glint = pow4(facing);
        vec3 lamp = directLight.color / (.085 + directLight.color.r);
        vec3 brass = alloyWeight * (1.0 - hollow) * diffuseColor.rgb * (.75 + 1.6 * glint);
        vec3 folds = (1.0 - metal) * (vec3(.049 + .058 * glint) + diffuseColor.rgb * .45);
        reflectedLight.directSpecular += lamp * facing * (brass + folds)
          * smoothstep(1.0, 5.0, length(vViewPosition));
      }
    #endif
    #undef SPOT_LIGHT_MAP_INDEX
    ` + chunk.slice(lit);
}

function foundry(S) {
  const cloth = {color:new THREE.Color(S.suit)}, metal = {color:new THREE.Color(S.bronze)};
  const playerView = {value:1}, beamHold = {value:0};
  const material = new THREE.MeshStandardMaterial({
    vertexColors:true, bumpMap:castingMap(), bumpScale:.48, roughness:1,
  });
  material.customProgramCacheKey = () => 'S22-scored-casting-beam';
  material.onBeforeCompile = sh => {
    sh.uniforms.uSuit = {value:cloth.color};
    sh.uniforms.uMetal = {value:metal.color};
    sh.uniforms.uDusk = PLAY.floor;
    sh.uniforms.uPlayerView = playerView;
    sh.uniforms.uBeamHold = beamHold;
    sh.vertexShader = 'attribute float finish; attribute float castPart; varying vec2 castSurface;\n' +
      sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ncastSurface = vec2(finish,castPart);');
    sh.fragmentShader = 'uniform vec3 uSuit, uMetal, uDusk; uniform float uPlayerView, uBeamHold; varying vec2 castSurface;\n' +
      sh.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>
          vec3 age = texture2D(bumpMap, vBumpMapUv).rgb;
          float metal = castSurface.y;
          float grain = age.g - .69;
          vec3 baseTint = mix(uSuit, uMetal, metal);
          diffuseColor.rgb *= baseTint;
          float wet = metal * (1.0 - smoothstep(.15,.19,castSurface.x));
          float alloyWeight = metal * (1.0 - wet);
          float hollow = alloyWeight * (1.0 - smoothstep(.002,.018,diffuseColor.r));
          diffuseColor.rgb *= max(.13, .94 + 1.8 * grain + alloyWeight * age.b * 1.05);
          diffuseColor.rgb *= mix(vec3(1.),vec3(.44,.72,.70),alloyWeight * (1.0 - smoothstep(.25,.61,age.g)));`)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
          roughnessFactor = clamp(castSurface.x + .6*hollow - alloyWeight*(grain*.47+age.b*.19), .12, .98);`)
        .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = alloyWeight * (.76 + .22 * hollow);')
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          normal = normalize(mix(nonPerturbedNormal,normal,alloyWeight * smoothstep(.19,.34,castSurface.x)));`)
        .replace('#include <lights_fragment_begin>', castingLights())
        .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
          float rim = 1.0 - saturate(dot(normal, geometryViewDir));
          reflectedLight.indirectDiffuse += uDusk * (diffuseColor.rgb * (.6 + metal*.66 + 3.0 * rim * rim)
            + vec3(.055) * rim * rim * (1.0 - metal));

          // At the far doorway the shoulders are only a few pixels wide.
          // Broaden the skylight reflection on the folds and worn bronze,
          // not on oil or eye sockets. World up in view space follows
          // neither a head tilt nor the flashlight. No fill at the catch.
          float farView = uPlayerView * smoothstep(4.0, 12.0, length(vViewPosition));
          float sky = saturate(.28 + .72 * dot(nonPerturbedNormal, viewMatrix[1].xyz));
          vec3 skylight = mix(uDusk, vec3(uDusk.g), .7);
          float clothSheen = (1.0 - metal) * (.05 + .28 * sky + .27 * rim);
          vec3 bronze = diffuseColor.rgb * alloyWeight * (1.0 - hollow) * (2.1 + 4.0 * sky + 1.2 * rim);
          reflectedLight.indirectSpecular += farView * skylight * (clothSheen + bronze);`)
        .replace('#include <opaque_fragment>', `
          // Worn brass holds a warm reflection even under the cold skylight.
          // Leave the cloth, black recesses and wet oil highlights alone.
          outgoingLight *= mix(vec3(1.), vec3(.95,.69,.42), alloyWeight * (1.0 - hollow));
          #include <opaque_fragment>`);
  };
  if (S.floor) floorLit(material);
  return {mat:material, cloth:[cloth], metal:[metal],
    onCamera(on) { playerView.value = on ? 0 : 1; },
    heldByBeam(on) { beamHold.value = on ? 1 : 0; }};
}

// Lifted lapels, double points, tie, sagging pockets and the split coat tails.
function tailor(b,h) {
  b.sweep([[0,-.142,.013,.175,.123],[0,-.115,.009,.184,.126],
    [0,.1,0,.163,.116],[0,.342,.018,.126,.094],[0,.58,.01,.154,.096],
    [0,h-.205,.006,.194,.111],[0,h-.071,.008,.223,.108],
    [0,h-.019,.009,.217,.088],[0,h+.031,0,.104,.066],[0,h+.024,0,.047,.035]],coat,{
      plane:up,sides:32,steps:4,rough:.93,tiles:3,
      shape(p,x,y,t,a){
        const line = Math.max(0,y)**5, split = Math.exp(-sq(8*x))*line;
        const fold = Math.cos(8*a+2*t)+.52*Math.sin(19*t+5*a);
        p.z += (.007*fold + .038*split)*Math.max(0,.73-t);
        p.y += .15*split*Math.max(0,1-t*4);
        return 1+.16*fold-.58*split;
      }});
  b.sweep([[0,h-.415,-.094,.006,.012],[0,h-.21,-.104,.048,.016],
    [0,h-.064,-.089,.076,.026],[0,h+.025,-.038,.081,.074],
    [0,h+.098,-.01,.06,.054]],shirt,{plane:up,rough:.85,sides:14});
  b.sweep([[0,h-.418,-.103,.012,.006],[.007,h-.28,-.119,.022,.009],
    [-.003,h-.13,-.127,.013,.006],[0,h-.085,-.124,.017,.014],
    [0,h-.058,-.115,.027,.019],[0,h-.046,-.108,.017,.012]],0x2e2524,{plane:up,rough:.51});
  for (const s of sides) {
    b.sweep([[s*.044,h-.146,-.121,.005,.005],[s*.055,h-.065,-.122,.033,.014],
      [s*.057,h+.019,-.083,.038,.026],[s*.036,h+.081,-.037,.034,.018]],0xcbb390,
      {sides:7,steps:2,rough:.83,plane:up});
    for (const [a,d] of [[.004,-.035],[.129,.04]]) {
      const y=h-.34+a;
      b.sweep([[s*.004,y-.153,-.11,.001,.002],[s*.057,y-.02,-.119,.027,.014],
        [s*(.113+d*.4),y+.13,-.095,.051,.017],[s*.132,y+.154,-.086,.047,.013]],
        weave,{sides:8,steps:3,rough:.77,plane:up});
    }
    b.sweep([[s*.011,h-.48,-.113,.003],[s*.112,h-.18,-.129,.008],
      [s*.087,h-.117,-.14,.006],[s*.161,h-.134,-.118,.003]],seam,{sides:5,steps:2,rough:.83});
    b.sweep([[s*.058,.145,-.109,.012],[s*.128,.182,-.081,.019],[s*.162,.18,-.043,.011]],
      weave,{axis:[0,1,0],sides:7,rough:.9});
    b.sweep([[s*.151,-.137,-.055,.004],[s*.05,-.108,-.11,.005],[s*.019,.035,-.122,.004],
      [s*.014,.309,-.081,.003],[s*.014,.552,-.092,.004]],seam,{sides:6,steps:3});
  }
  for (let i=0;i<4;i++) b.oval(-.007,.23+i*.121,-.093-.012*Math.abs(i-1),.013,.013,.007,0x806850,.38,10);
}
const toe = -.224, heel = .077;
function clothes(arm, leg, s, length, hip) {
  const fold = (p,x,y,t,a)=>{
    const band = Math.sin(t*74+3*x+1.4*y)*(.6+.4*Math.cos(t*12));
    p.z += band*.009*y;
    p.x += x*(.003*Math.sin(6*a+t)+.004*band);
    return .94+.22*Math.sin(7*a-t)+.19*band;
  };
  arm.sweep([[0,-length+.029,0,.042,.049],[0,-length+.048,.001,.051,.052],
    [s*.006,-.83,.017,.046,.054],[s*.015,-.57,.054,.041,.051],
    [s*.014,-.48,.045,.049,.058],[0,-.18,.011,.056,.073],
    [0,-.032,0,.065,.081],[-s*.019,.019,0,.056,.072],[-s*.057,.033,.01,.012,.018]],
    coat,{plane:up,sides:14,steps:4,tiles:2,rough:.89,shape:fold});
  arm.sweep([[0,-length-.006,0,.039,.039],[0,-length+.021,0,.043,.044],
    [0,-length+.061,0,.046,.048]],shirt,{plane:up,sides:14,rough:.86});
  for (let j=0;j<3;j++) arm.oval(s*.048,-length+.07+j*.028,.014,.008,.009,.009,0x70533e);
  leg.sweep([[s*.061,-hip+.085,0,.067,.078],[s*.058,-hip+.163,.001,.078,.096],
    [s*.047,-hip+.31,.014,.061,.071],[s*.037,-.83,.02,.059,.07],
    [s*.025,-.693,-.01,.065,.079],[s*.024,-.624,-.009,.067,.072],
    [s*.011,-.38,.007,.074,.083],[0,-.118,.011,.082,.089],[0,.073,0,.075,.085]],coat,
    {plane:up,sides:18,steps:5,rough:.95,shape:fold});
  const foot = [[s*.105,-hip+.042,toe,.012,.018],[s*.082,-hip+.04,-.172,.068,.032],
    [s*.058,-hip+.062,-.044,.078,.055],[s*.058,-hip+.087,.024,.067,.078],
    [s*.053,-hip+.052,heel,.055,.045]];
  leg.sweep(foot,0x221919,{sides:15,steps:3,rough:.47,plane:[0,0,1]});
  leg.sweep(foot.map(([x,,z,w])=>[x,-hip+.014,z,w+.006,.014]),0x191415,{sides:12,rough:.81,plane:[0,0,1]});
}

function fingers(b,s,wrist,len) {
  const y = a => -wrist - a*len;
  b.sweep([[0,y(.48),0,.036,.021],[s*.006,y(.374),0,.068,.027],[0,y(.26),-.005,.061,.029],
    [0,y(.14),.009,.041,.026],[0,y(.06),.002,.032,.027],[0,y(-.057),0,.03,.029]],
    gold,{plane:up,sides:16,steps:3,rough:.35});
  for (let i=0;i<4;i++) {
    const n=i-1.5, x=s*n*.033, end=[.891,1,.964,.84][i];
    b.sweep([[x*.3,y(.092),-.015,.004],[x*.61,y(.24),-.033,.009],
      [x*.84,y(.338),-.027,.012],[x,y(.408),-.004,.02],
      [x*1.43,y(.55),-.014,.013],[x*1.53,y(.63),-.024,.016],
      [x*1.65+s*.009,y((end+.65)*.5),-.048,.013],
      [x*1.77+s*.026,y(end-.062),-.074,.014],
      [x*1.82+s*.061,y(end-.014),-.107,.011],[x*1.81+s*.082,y(end),-.118,.004]],
      i%2?0x99836c:gold,{steps:3,sides:10,rough:.32});
  }
  b.sweep([[s*-.028,y(.21),0,.023],[s*-.067,y(.285),-.018,.022],
    [s*-.112,y(.381),-.042,.016],[s*-.132,y(.487),-.056,.016],[s*-.132,y(.56),-.072,.004]],
    gold,{sides:10,steps:4,rough:.31});
}

// S22 and C3 share the same tilted casting. Pitch first in the parent
// frame, then roll the mask on its own axis, without turning away at impact.
export function statueTilt(euler,bite) {
  return euler.set(-.19+.94*bite,0,-.36+.047*bite,'XYZ');
}

function mask(b,chin,hinge) {
  const aperture=(x,y)=>Math.hypot((Math.abs(x)-.061)/.031,(y-.092)/.032);
  const face=b.sweep([[0,-.134,.032,.046,.056],[0,-.096,.022,.091,.084],
    [0,-.024,.015,.116,.100],[0,.009,-.011,.129,.134],
    [0,.039,-.011,.134,.139],[0,.107,-.003,.136,.14],[0,.162,.011,.112,.116],
    [0,.193,.017,.068,.065],[0,.203,.016,.004,.004]],gold,{
    plane:up,rough:.38,sides:96,steps:10,tiles:2,sampleSurface:true,
    shape(p,x,y,t,a){
      const r=aperture(p.x,p.y), front=Math.max(0,y);
      const bowl=1-THREE.MathUtils.smoothstep(r,.59,1.08);
      const bridge=Math.exp(-sq(p.x/.028)-sq((p.y-.064)/.046));
      const tip=Math.exp(-sq(p.x/.034)-sq((p.y-.04)/.023));
      const cheek=Math.exp(-sq((Math.abs(p.x)-.097)/.027)-sq((p.y-.048)/.03));
      const dent=Math.sin(17*a+8*t)*Math.cos(18*t+3*a)+.25*Math.cos(31*a-39*t);
      p.z+=front*(.025*bowl-.016*bridge-.012*tip-.007*cheek)+.001*dent;
      const weather=.81+.12*dent+.21*bridge-.29*Math.exp(-sq((r-1.05)/.22));
      return weather*(y>0 ? .002+.998*THREE.MathUtils.smoothstep(r,.88,1.06) : 1);
    }});

  // Work in metres on the front of the actual triangulated head. The oil
  // follows the recessed sockets over the cheek instead of floating in space.
  function onMask(x,y,lift=0) {
    let low=2,high=6.9;
    for(let i=0;i<13;i++){
      const row=(low+high)*.5;
      if(face(row,Math.PI/2)[1]<y)low=row; else high=row;
    }
    const row=(low+high)*.5;
    low=0; high=Math.PI;
    for(let i=0;i<13;i++){
      const angle=(low+high)*.5;
      if(face(row,angle)[0]>x)low=angle; else high=angle;
    }
    const p=face(row,(low+high)*.5);
    p[2]-=lift;
    return p;
  }
  const arc=(count,point)=>Array.from({length:count+1},(_,i)=>point(i/count));
  const soot=0x030202;
  // The throat, cheek struts and threads stretch between the two moving
  // edges. The back wall must still be there with the jaw fully open.
  hinge.sweep([[0,-.147,-.063,.041,.034],[0,-.117,-.064,.077,.061],
    [0,-.079,-.053,.091,.059],[0,-.021,-.059,.108,.067],
    [0,.009,-.056,.113,.078]],soot,{plane:up,sides:36,steps:4,rough:.96});
  for(const s of sides){
    const eye=(a,r,lift)=>onMask(s*(.061+.031*r*Math.cos(a)),.092+.032*r*Math.sin(a),lift);
    b.sweep(arc(48,u=>[...eye(u*Math.PI*2,1.03,.001),.0042+.00065*Math.sin(u*19+s)]),
      gold,{steps:1,sides:10,rough:.29,axis:[0,0,1]});
    b.sweep(arc(48,u=>[...eye(u*Math.PI*2,1.19,0),.00125]),
      worn,{steps:1,sides:6,rough:.43,axis:[0,0,1]});
    b.sweep(arc(29,u=>[...eye(3.4+2.58*u,1.03,.004),.00024+.0043*Math.sin(u*Math.PI)**.63]),
      pitch,{steps:1,sides:9,rough:.135,axis:[0,0,1]});
    for(const [i,a] of [3.97,4.58,4.92,5.32,5.68].entries()){
      const [x,y]=eye(a,1.04,0), d=[.002,.0014,.0041,.00093,.0013][i];
      const stop=i===3?.04:i===4?.035:.006+.021*sq(x/.115);
      const stream=arc(17,u=>{
        const X=x+s*(.002*Math.sin(8*u+i)+(.006+i*.0007)*u);
        const r=d*(.83+.13*Math.sin(u*23+i)+.59*(1-u)**6+.57*u**9);
        return [...onMask(X,y+(stop-y)*u,r*.25+.003*(1-u)**8),r];
      });
      b.sweep(stream,pitch,{sides:8,steps:1,rough:.125});
      const [X,Y,Z,r]=stream.at(-1);
      b.oval(X,Y,Z,r*1.28,r*1.83,r,pitch,.14,9);
      if(i===2||i===0){
        const end=Y-(i===0?.03:.082)-.017*s;
        b.sweep([[X,Y+.004,Z,d],[X,Y-.003,Z-.004,d*.93],
          [X+.002*s,Y-.016,Z-.006,d*.36],[X-.003*s,end,Z-.005,d*.18]],
          pitch,{steps:4,sides:7,rough:.134});
        b.oval(X-.003*s,end,Z-.005,d*.57,d*1.43,d*.57,pitch,.132,8);
      }
    }
    // Splits wander off the raised rim and fork on the dome.
    const splits=[[5.44,.54,.9,.45],[4.42,.73,-1.47,.36],[4.37,.264,-1.25,-.11]];
    if(s===-1) splits.push([6.46,.155,-1.18,-.251],[5.99,.066,.29,-.27]);
    for(const [row,angle,dr,da] of splits){
      const crack=arc(36,t=>{
        const kink=.021*Math.sin(13*t+s)+.013*Math.sin(37*t+row)+.006*Math.sin(65*t);
        const point=face(row+t*dr,Math.PI/2-s*(angle+t*da+kink));
        return [...point,.00113*(1-t)+.00017];
      });
      b.sweep(crack,0x211815,{sides:5,steps:1,rough:.79});
    }
    hinge.sweep([[s*.12,.039,-.067,.009],[s*.117,.017,-.083,.011],
      [s*.105,-.046,-.077,.008],[s*.087,-.087,-.07,.008],[s*.057,-.131,-.073,.006]],
      worn,{steps:5,sides:10,rough:.31});
    hinge.sweep([[s*.113,.028,-.084,.002],[s*.109,.014,-.09,.0031],
      [s*.098,-.044,-.084,.002],[s*.081,-.089,-.083,.003]],
      pitch,{steps:4,sides:7,rough:.124});
  }

  chin.sweep([[0,-.168,-.064,.017,.027],[0,-.154,-.061,.049,.062],
    [0,-.12,-.056,.079,.082],[0,-.106,-.053,.071,.063]],gold,
    {plane:up,sides:36,steps:4,rough:.4});
  const upper=u=>onMask(.116*u,.004+.023*u*u,.0026);
  const lower=u=>[.085*u,-.117+.047*u*u,-.14+.068*u*u];
  for(const low of [false,true]){
    const target=low?chin:b, sign=low?1:-1, rim=low?lower:upper;
    target.sweep(arc(36,t=>[...rim(2*t-1),.0058]),worn,{axis:[0,0,1],sides:9,steps:1,rough:.32});
    if(low) target.sweep(arc(36,t=>{
      const [x,y,z]=rim(2*t-1);
      return [x,y-.002,z-.005,.003+.0012*Math.sin(t*52)];
    }),pitch,{axis:[0,0,1],sides:8,steps:1,rough:.14});
    const count=low?17:19;
    for(let i=0;i<count;i++){
      const u=(i+.53+.085*Math.sin(i*4.2))*2/count-1, [x,y,z]=rim(u);
      const l=(low?.041:.061)*(.96+.16*Math.sin(i*8+.6)+.086*Math.sin(i*3.1));
      const r=(low?.00372:.00443)+.00054*Math.cos(i*4.5);
      target.sweep([[x,y-sign*.003,z,r*.68],[x,y,z-.001,r],
        [x*.995,y+sign*l*.19,z-.002,r*.89],[x*.979,y+sign*l*.67,z-.002,r*.47],
        [x*.956+.0013*Math.cos(i*2),y+sign*l,z+.001,.00015]],
        i%3?edge:gold,{steps:2,sides:9,rough:t=>.201+.18*(1-t)**6});
    }
  }
  for(const u of [-.76,-.49,.025,.57,.84]){
    const start=upper(u),end=lower(u-.034);
    hinge.sweep(arc(14,t=>{
      const [x,y,z]=start.map((v,i)=>v+(end[i]-v)*t);
      return [x+.0017*Math.sin(6*t+u),y,z-.0042,.00036+.0011*(2*t-1)**6];
    }),0x332820,{sides:6,steps:1,rough:.128});
  }
  for(const [u,len] of [[-.85,.028],[-.31,.038],[.01,.067],[.45,.024],[.74,.039]]){
    const [x,y,z]=lower(u),r=.002+.0016*Math.cos(u*14);
    chin.sweep([[x,y,z-.005,.004],[x,y-.009,z-.005,.0023],
      [x+.001,y-len*.63,z-.003,.00089],[x+.002,y-len,z-.003,.00063]],
      pitch,{steps:3,sides:7,rough:.134});
    chin.oval(x+.002,y-len,z-.003,r*.68,r*1.6,r*.68,pitch,.127,8);
  }
}

export function statue(H,S) {
  const root = new THREE.Group(), hip=H*.485, sh=H*.84, reach=H*.47+.22;
  const wrist=reach-S.hand[1], h=sh-hip, bones=[], shapes=[], pieces=[];
  function bone(parent,name,x,y,z) {
    const j=new THREE.Bone();
    j.name=name; j.position.set(x,y,z); parent.add(j); bones.push(j);
    return j;
  }
  const body=bone(root,'body',0,hip,0), neck=bone(body,'neck',0,h+.04,0);
  const head=bone(neck,'head',0,H-sh-.24,0), jaw=bone(head,'chin',0,0,0);
  const arms=[],legs=[];
  function piece(j,metal,box,at,ball) {
    const b=sculpt();
    pieces.push({b,j,metal});
    shapes.push({name:j.name,joint:j.name,on:j,box,ball,at});
    return b;
  }
  tailor(piece(body,false,[.43,h+.18,.27],[0,.46,0]),h);
  const stem=piece(neck,true,[.115,.208,.11],[0,.086,0]);
  stem.sweep([[0,-.026,0,.066,.066],[0,.01,0,.059,.057],[0,.132,.008,.046,.048],
    [0,.215,.026,.072,.059]],worn,{plane:up,sides:14,rough:.48});
  const hinge=sculpt();
  mask(piece(head,true,null,[0,0,0],[.17,.249,.204]),piece(jaw,true,[.19,.125,.15],[0,-.112,-.072]),hinge);
  pieces.push({b:hinge,j:head,metal:true});
  for (const [i,s] of sides.entries()) {
    const a=bone(body,'arms '+i,s*.225,h-.03,0), hand=bone(a,'hands '+i,0,0,0);
    const leg=bone(root,'legs '+i,s*.085,hip,0);
    arms.push(a); legs.push(leg);
    clothes(piece(a,false,[.124,wrist,.14],[0,-wrist/2,0]),
      piece(leg,false,[.18,hip,.23],[s*.031,-hip/2,0]),s,wrist,hip);
    fingers(piece(hand,true,S.hand,[0,-reach+S.hand[1]/2,0]),s,wrist,S.hand[1]);
  }
  root.updateMatrixWorld(true);
  const parts=pieces.map(({b,j,metal})=>{
    const g=b.geometry(), n=g.attributes.position.count;
    const skin=new Uint16Array(n*4), weight=new Float32Array(n*4), col=g.attributes.color;
    const tint=new THREE.Color(metal?S.bronze:S.suit);
    const joint=bones.indexOf(j), chin=bones.indexOf(jaw);
    for (let i=0;i<n;i++) {
      skin[i*4]=joint; weight[i*4]=1;
      if(b===hinge){
        const blend=THREE.MathUtils.smoothstep(-g.attributes.position.getY(i),.004,.079);
        skin[i*4+1]=chin; weight[i*4]=1-blend; weight[i*4+1]=blend;
      }
      col.setXYZ(i,col.getX(i)/Math.max(tint.r,.001),col.getY(i)/Math.max(tint.g,.001),col.getZ(i)/Math.max(tint.b,.001));
    }
    g.setAttribute('skinIndex',new THREE.BufferAttribute(skin,4));
    g.setAttribute('skinWeight',new THREE.BufferAttribute(weight,4));
    g.setAttribute('castPart',new THREE.BufferAttribute(new Float32Array(n).fill(+metal),1));
    return g.applyMatrix4(j.matrixWorld);
  });
  const finish=foundry(S),mesh=new THREE.SkinnedMesh(mergeGeometries(parts),finish.mat);
  for(const g of parts) g.dispose();
  mesh.name='S22 • the bronze mourner';
  mesh.castShadow=mesh.receiveShadow=true;
  root.add(mesh); mesh.bind(new THREE.Skeleton(bones));
  mesh.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,hip,0),H);
  // The casting has one rigid bone per leg. When the hips rock back,
  // foreshorten the supporting trouser leg just enough to plant whichever
  // end of the sole is lower. Leave the swinging foot free to lift.
  function plant(brace) {
    const bend=THREE.MathUtils.smoothstep(brace,0,.06);
    for (const leg of legs) {
      if (!bend) { leg.scale.y=1; continue; }
      const pitch=brace+leg.rotation.x, tip=Math.sin(pitch);
      const height=hip*Math.cos(brace)-Math.max(heel*tip,toe*tip);
      leg.scale.y=1-bend*Math.max(0,1-height/(hip*Math.cos(pitch)));
    }
  }
  function expression(bite=0) {
    // Only the dark portion of the flicker changes bite. Keep the eyes
    // trained on the guard while the shoulders pitch forward.
    statueTilt(head.rotation,bite);
    jaw.position.y=-.066*bite;
    jaw.rotation.x=-.061*bite;
  }
  expression();
  return {root,body,neck,head,jaw,arms,legs,shapes,expression,plant,mesh,...finish,stride:1.5};
}

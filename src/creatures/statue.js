import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PLAY, floorLit } from '../core/play.js';
import { sculpt, skinMap } from './sculpt.js';

// S22. One skinned draw, including the clothes, oil trails and the two
// combs of teeth. The lower comb hangs from the moving chin, not the skull.
const up = [0,1,0], sides = [-1,1], sq = x => x*x;
const gold = 0xbd905f, edge = 0xebc894, worn = 0x8a6443, pitch = 0x100b0b;
const coat = 0x29282a, seam = 0x444044, weave = 0x353337, shirt = 0xb39c7c;

function foundry(S) {
  const cloth = {color:new THREE.Color(S.suit)}, metal = {color:new THREE.Color(S.bronze)};
  const material = new THREE.MeshStandardMaterial({
    vertexColors:true, bumpMap:skinMap(), bumpScale:.00165, roughness:1,
  });
  material.customProgramCacheKey = () => 'S22-oxidised-bronze';
  material.onBeforeCompile = sh => {
    sh.uniforms.uSuit = {value:cloth.color};
    sh.uniforms.uMetal = {value:metal.color};
    sh.uniforms.uPatina = {value:skinMap()};
    sh.uniforms.uDusk = PLAY.floor;
    sh.vertexShader = 'attribute float finish; attribute float castPart; varying vec2 castSurface;\n' +
      sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ncastSurface = vec2(finish,castPart);');
    sh.fragmentShader = 'uniform vec3 uSuit, uMetal, uDusk; uniform sampler2D uPatina; varying vec2 castSurface;\n' +
      sh.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>
          vec3 age = texture2D(uPatina, vBumpMapUv * vec2(2.0, 2.6)).rgb;
          float metal = castSurface.y;
          float grain = age.g - 0.75;
          vec3 baseTint = mix(uSuit, uMetal, metal);
          diffuseColor.rgb *= baseTint * max(0.17, 0.93 + 1.85 * grain);
          diffuseColor.rgb *= mix(vec3(1.0), vec3(.55,.77,.68), metal * smoothstep(.05,.26,age.r-age.g));`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(castSurface.x - grain * .4, .15, .96);')
        .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = metal * .48;')
        .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
          float rim = 1.0 - saturate(dot(normal, normalize(vViewPosition)));
          reflectedLight.indirectDiffuse += uDusk * (diffuseColor.rgb * (.6 + 3.0 * rim * rim)
            + vec3(.055) * rim * rim * (1.0 - metal));`);
  };
  if (S.floor) floorLit(material);
  return {mat:material, cloth:[cloth], metal:[metal]};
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
  const foot = [[s*.105,-hip+.042,-.224,.012,.018],[s*.082,-hip+.04,-.172,.068,.032],
    [s*.058,-hip+.062,-.044,.078,.055],[s*.058,-hip+.087,.024,.067,.078],
    [s*.053,-hip+.052,.077,.055,.045]];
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
      [x*1.39,y(.587),-.018,.013],[x*1.41,y(.64),-.029,.015],
      [x*1.47-s*.016,y((end+.68)*.5),-.044,.012],
      [x*1.48-s*.042,y(end-.037),-.069,.01],[x*1.39-s*.059,y(end),-.096,.003]],
      i%2?0xc6986b:gold,{steps:3,sides:9,rough:.28});
  }
  b.sweep([[s*-.028,y(.21),0,.023],[s*-.067,y(.285),-.018,.022],
    [s*-.112,y(.381),-.042,.016],[s*-.132,y(.487),-.056,.016],[s*-.132,y(.56),-.072,.004]],
    gold,{sides:10,steps:4,rough:.31});
}

// A thin dome with two sunken black sockets. The leaking patina runs
// across the cheek and hangs in front of the teeth when the head tips.
function mask(b,chin) {
  const face=b.sweep([[0,-.134,.032,.046,.056],[0,-.096,.022,.091,.084],
    [0,-.02,.015,.118,.101],[0,.009,-.011,.132,.134],
    [0,.032,-.011,.139,.139],[0,.102,-.003,.14,.14],[0,.155,.016,.121,.112],
    [0,.193,.017,.072,.064],[0,.203,.016,.004,.004]],gold,{
    plane:up,rough:.356,sides:64,steps:7,tiles:2,sampleSurface:true,
    shape(p,x,y,t,a){
      const lens = Math.exp(-sq((Math.abs(p.x)-.062)/.035)-sq((p.y-.086)/.033))*Math.max(0,y);
      const bridge = Math.exp(-sq(p.x/.041)-sq((p.y-.052)/.052))*Math.max(0,y);
      const dent = Math.sin(17*a+8*t)*Math.cos(18*t+3*a);
      p.z += .027*lens - .012*bridge + .0016*dent;
      return .83+.16*dent-.76*lens+.24*bridge;
    }});
  // The back of the mouth stays deep when the chin drops.
  b.sweep([[0,-.176,-.065,.041,.034],[0,-.137,-.066,.071,.048],
    [0,-.063,-.056,.102,.074],[0,.015,-.066,.11,.074]],0x060404,
    {plane:up,sides:28,steps:4,rough:.96});
  for(const s of sides){
    for(const [radius,depth,c,r] of [[.046,.121,worn,.008],[.040,.126,0xa2774f,.006],[.035,.126,pitch,.0045]]){
      const ring = Array.from({length:25},(_,i)=>{
        const a=i*Math.PI/12, k=Math.cos(a);
        return [s*(.061+k*radius),.086+Math.sin(a)*radius*.99,
          -depth+.022*k+.005*Math.sin(a)+.001*Math.sin(6*a),r*(1+.13*Math.cos(5*a))];
      });
      b.sweep(ring,c,{steps:1,sides:9,rough:.29,axis:[0,0,1]});
    }
    b.sweep([[s*.061,.051,-.126,.006,.004],[s*.061,.065,-.126,.031,.01],
      [s*.061,.086,-.124,.04,.013],[s*.061,.108,-.119,.032,.008],
      [s*.061,.123,-.116,.004,.002]],0x030303,
      {plane:up,steps:4,sides:20,rough:.89,shape(p){p.z+=(s*p.x-.061)*.55;}});
    for (let i=0;i<4;i++){
      const x=s*(.041+i*.016), z=-.158+i*.0085, len=.072+.064*Math.sin(i*4+s*.8)+.07;
      const d=i===1?.0044:.0022;
      b.sweep([[x,.061,z+.02,d],[x,.046,z,d*1.45],[x+s*.004,.032,z-.001,d],
        [x+s*.003,.014,z-.003,d*.82],[x+s*.01,-.032,z-.003,d*.53],
        [x+s*.005,-len,z+.005,d*.28]],pitch,{steps:3,sides:7,rough:.13});
      b.oval(x+s*.005,-len,z+.005,d*.61,d*1.44,d*.62,pitch,.16,7);
    }
    // A split from the socket and two smaller ones on the cheek. The
    // first coordinate is the skull section, the second is off centre.
    const splits = [[5.3,.42,1.03,.33],[4.36,.72,-1.54,.37],[4.39,.264,-1.26,-.103]];
    if (s===1) splits.push([6.45,.163,-1.34,-.252]);
    for (const [row,angle,dr,da] of splits) {
      const crack=Array.from({length:37},(_,i)=>{
        const t=i/36;
        const kink=.021*Math.sin(13*t+s)+.013*Math.sin(37*t+row)+.006*Math.sin(65*t);
        const point=face(row+t*dr,Math.PI/2-s*(angle+t*da+kink));
        return [...point,.00118*(1-t)+.00018];
      });
      b.sweep(crack,0x281b15,{sides:5,steps:1,rough:.79});
    }
    b.sweep([[s*.126,.044,-.061,.011],[s*.122,.013,-.082,.014],
      [s*.111,-.057,-.073,.01],[s*.095,-.107,-.069,.008],[s*.061,-.165,-.061,.004]],
      worn,{steps:4,sides:10,rough:.32});
  }
  chin.sweep([[0,-.157,-.06,.024,.031],[0,-.146,-.059,.058,.063],
    [0,-.118,-.058,.083,.079],[0,-.101,-.056,.078,.068]],0xb38760,{plane:up,sides:28,rough:.41});
  for(const lower of [false,true]){
    const target=lower?chin:b, sign=lower?1:-1;
    const rim=u=>[(lower?.091:.114)*u,lower?-.112+.061*u*u:.015+.024*u*u,
      (lower?-.139:-.156)+(lower?.054:.07)*u*u];
    target.sweep(Array.from({length:21},(_,i)=>[...rim((i-10)/10),.0075]),worn,{axis:[0,0,1],sides:10,steps:2,rough:.28});
    for (let i=0;i<19;i++){
      const u=(i-9+(lower?.28:0))/9.5,[x,y,z]=rim(u);
      const l=(lower?.039:.058)*(.85+.21*Math.sin(i*8+.6)+.12*Math.sin(i*3.1));
      const r=.0059+.0011*Math.cos(i*3.2);
      target.sweep([[x,y-sign*.006,z,r*.76],[x,y,z-.002,r],
        [x*.985,y+sign*l*.29,z-.004,r*.74],[x*.972,y+sign*l*.71,z-.003,r*.35],
        [x*.952+.002*Math.cos(i*2),y+sign*l,z+.002,.00034]],
        i%3?edge:gold,{steps:2,sides:9,rough:.225});
    }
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
  mask(piece(head,true,null,[0,0,0],[.17,.249,.204]),piece(jaw,true,[.19,.125,.15],[0,-.112,-.072]));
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
    const g=b.geometry().applyMatrix4(j.matrixWorld), n=g.attributes.position.count;
    const skin=new Uint16Array(n*4), weight=new Float32Array(n*4), col=g.attributes.color;
    const tint=new THREE.Color(metal?S.bronze:S.suit);
    const joint=bones.indexOf(j);
    for (let i=0;i<n;i++) {
      skin[i*4]=joint; weight[i*4]=1;
      col.setXYZ(i,col.getX(i)/Math.max(tint.r,.001),col.getY(i)/Math.max(tint.g,.001),col.getZ(i)/Math.max(tint.b,.001));
    }
    g.setAttribute('skinIndex',new THREE.BufferAttribute(skin,4));
    g.setAttribute('skinWeight',new THREE.BufferAttribute(weight,4));
    g.setAttribute('castPart',new THREE.BufferAttribute(new Float32Array(n).fill(+metal),1));
    return g;
  });
  const finish=foundry(S),mesh=new THREE.SkinnedMesh(mergeGeometries(parts),finish.mat);
  for(const g of parts) g.dispose();
  mesh.name='S22 • the bronze mourner';
  mesh.castShadow=mesh.receiveShadow=true;
  root.add(mesh); mesh.bind(new THREE.Skeleton(bones));
  mesh.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,hip,0),H);
  function expression(bite=0) {
    // Only the dark portion of the flicker changes bite. Keep the eyes
    // trained on the guard while the shoulders pitch forward.
    head.rotation.set(-.19+.94*bite,0,.36-.118*bite,'ZXY');
    jaw.position.y=-.066*bite;
    jaw.rotation.x=-.061*bite;
  }
  expression();
  return {root,body,neck,head,jaw,arms,legs,shapes,expression,...finish,stride:1.5};
}

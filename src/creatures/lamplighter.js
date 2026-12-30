import * as THREE from 'three';
import { complexion, pivot, sculpt, skinMap } from './sculpt.js';

// M47. The long neck is the moving spine of the old hunt, including
// the lift in the last stride. Model the face in its own upright frame.
const up=[0,1,0], depth=[0,0,1], sides=[-1,1], tau=Math.PI*2;
const ash=0xc1b7a6, ridge=0xdcd1bd, tendon=0x988877, shadow=0x615051;
const enamel=0xf4e7c9, wet=0xb69c87;
const square=x=>x*x;
const fold=(p,x,y,t,f)=>{
  const sinew=Math.sin(f*7+Math.sin(10*t+f))+.3*Math.cos(16*f+7*t);
  p.x+=.0024*x*sinew; p.z+=.003*y*sinew;
  return .87+.125*sinew+.075*Math.cos(24*t-2*f);
};
function trunk(body,mat) {
  const b=sculpt(body,mat,'Lamplighter • shoulder blades, sternum and floating ribs');
  b.sweep([[0,-.067,.006,.043,.065],[0,.01,.012,.145,.115],
    [0,.106,.009,.105,.094],[0,.188,-.027,.099,.088],[0,.267,-.062,.139,.101],
    [0,.343,-.08,.202,.132],[0,.421,-.09,.225,.121],
    [0,.467,-.115,.173,.114],[0,.509,-.127,.085,.094]],ash,
    {plane:up,sides:32,steps:4,rough:.52,shape:fold,tiles:3});
  for (const s of sides) {
    b.sweep([[s*.095,.018,-.062,.009],[s*.066,.108,-.071,.014],[s*.058,.2,-.104,.015],
      [s*.041,.273,-.147,.022],[s*.036,.34,-.193,.018],[s*.025,.426,-.181,.009]],
      tendon,{steps:3,sides:9});
    for(let i=0;i<6;i++) {
      const w=.13+i*.011, y=.218+i*.033, z=-.137-i*.013;
      b.sweep([[s*.017,y,z,.006],[s*w*.51,y-.012,z+.004,.012],
        [s*w*.85,y+.016,z+.052,.014],[s*w,y+.038,z+.091,.011],
        [s*w*.83,y+.048,z+.163,.006]],i%2?0xb3a28c:ash,{steps:3,sides:8});
    }
    b.sweep([[s*.012,.382,-.202,.01],[s*.071,.413,-.205,.02],
      [s*.16,.452,-.168,.019],[s*.205,.412,-.144,.018]],ridge,{sides:9,steps:3});
    b.sweep([[s*.074,.344,.028,.017],[s*.098,.43,.017,.056],
      [s*.088,.487,-.047,.029],[s*.06,.536,-.159,.012]],ash,{sides:11,steps:4});
  }
  b.sweep([[0,.217,-.139,.005],[0,.285,-.169,.012],[0,.332,-.206,.014],
    [0,.4,-.208,.014],[0,.431,-.201,.004]],ridge,{sides:10});
  b.build();
}

function spine(joint,mat,base) {
  const b=sculpt(joint,mat,base?'Lamplighter • nape':'Lamplighter • arched throat');
  const r=base?.086:.074;
  b.sweep([[0,-.061,0,r*.64,r*.74],[0,-.024,0,r,r],
    [0,.041,.006,r*1.03,r*1.14],[0,.134,.012,r*.93,r*1.04],
    [0,.225,.008,r*.88,r*.96],[0,.286,.003,r*.91,r*.98],
    [0,.319,-.008,r*.87,r*.91],[0,.354,-.028,r*.44,r*.53]],ash,{
      plane:up,sides:36,steps:9,rough:.43,tiles:2,
      shape(p,x,y,t,a) {
        const crease=Math.sin(p.y*202+2.2*x+.68*Math.sin(a*2+t*12));
        const line=.0033*crease*(1+.45*y)+.0018*Math.sin(a*14+t*6);
        p.x+=x*line; p.z-=y*line;
        return .85+.18*crease-.13*y+.09*Math.cos(11*a+3*t);
      }});
  for(let i=0;i<9;i++){
    const d=i/9, y=.009+.3*d, z=r*(.99-.135*d)+.007*Math.sin(d*3.4);
    b.sweep([[0,y-.014,z-.009,.017,.012],[0,y,z+.004,.019,.019],
      [0,y+.023,z+.014,.013,.014],[0,y+.033,z+.012,.006,.009]],
      ridge,{plane:up,steps:2,sides:9,rough:.36});
  }
  for(const s of sides) for(let i=0;i<3;i++){
    const a=(i+.4)*.61;
    const side=s*r*Math.sin(a), back=r*Math.cos(a);
    b.sweep([[side*.77,-.032,back*.78,.003],[side,.045,back+.009,.008],
      [side*.97,.127,back+.008,.006],[side*.87,.249,back*.88,.008],
      [side*.79,.323,back*.72,.002]],i===1?ridge:tendon,{sides:6,steps:3});
  }
  b.build();
}

function limb(parent,mat,s,leg,hip) {
  const joint=pivot(parent,leg?'haunch':'shoulder',s*(leg?.089:.199),leg?hip:.406,leg?0:-.101);
  const b=sculpt(joint,mat,leg?'Lamplighter • hock and toes':'Lamplighter • ulna and hooked nails');
  const k=leg?hip:.887;
  const at=(x,f,z,w,d)=>[s*x,-f*k,z,w,d??w];
  const meat=leg?[
    at(0,-.052,.014,.061,.076), at(.019,.072,.006,.082,.103),at(.03,.24,-.037,.069,.082),
    at(.063,.436,-.095,.046,.061),at(.065,.487,-.098,.053,.056),at(.064,.537,-.072,.04,.053),
    at(.063,.651,.006,.052,.059),at(.062,.804,.033,.032,.038),at(.058,.925,.028,.027,.031),
    at(.063,.955,.02,.033,.049)]:[
    at(-.014,-.056,.008,.036,.048),at(.005,.013,-.012,.069,.077),at(.022,.133,-.035,.054,.056),
    at(.024,.296,-.026,.043,.048),at(.021,.421,-.012,.034,.038),at(.026,.458,-.018,.038,.043),
    at(.023,.52,-.047,.039,.046),at(.013,.684,-.136,.027,.029),
    at(.006,.762,-.192,.023,.026),at(.004,.851,-.231,.043,.032),at(-.008,.883,-.235,.037,.021)];
  // Rows grow upwards so that the arm's fixed transverse planes face out.
  b.sweep(meat.reverse(),ash,{plane:up,sides:16,steps:4,tiles:2,shape:fold,rough:.47});
  if (leg){
    b.sweep([at(.108,.968,-.156,.035,.018),at(.091,.962,-.116,.061,.032),
      at(.07,.94,-.041,.049,.046),at(.061,.932,.007,.041,.054),at(.072,.965,.058,.029,.028)],
      ash,{plane:depth,sides:13,steps:3,rough:.56});
    b.sweep([at(.063,.492,-.153,.012),at(.063,.564,-.115,.012),
      at(.066,.725,-.022,.007),at(.064,.914,-.008,.005)],ridge,{steps:4,sides:8});
    for(let i=0;i<5;i++){
      const x=.092+(i-2)*.021, len=-.213+.009*i;
      b.sweep([at(x,.942,-.103,.014),at(x+.006,.961,-.134,.012),
        at(x+.013,.952,len+.023,.011),at(x+.015,.981,len,.009),at(x+.015,.991,len-.012,.003)],
        t=>t>.83?tendon:ash,{steps:2,sides:7});
    }
  }else{
    for(const dir of sides){
      b.sweep([at(.022,.164,-.083,.008),at(.024+dir*.031,.297,-.046,.014),
        at(.028+dir*.018,.429,-.039,.01),at(.023+dir*.029,.581,-.083,.011),
        at(.007+dir*.017,.769,-.201,.005)],ridge,{steps:4,sides:7});
    }
    for(let i=0;i<4;i++){
      const x=(i-1.5)*.022,f=[.977,1.024,.993,.966][i];
      b.sweep([at(x*.3,.742,-.211,.003),at(x*.7,.814,-.251,.007),
        at(x,.858,-.25,.013),at(x*1.34,.892,-.263,.011),at(x*1.46,.931,-.251,.009),
        at(x*1.43,f-.018,-.223,.008),at(x*1.34,f,-.196,.005),at(x*1.18,f-.011,-.182,.0007)],
        t=>t<.68?ash:t<.8?tendon:0x4d372b,{sides:7,steps:3,rough:.31});
    }
    b.sweep([at(-.018,.798,-.215,.018),at(-.052,.836,-.238,.014),
      at(-.082,.874,-.24,.009),at(-.089,.935,-.202,.005),
      at(-.08,.938,-.185,.0007)],t=>t<.7?ash:shadow,{steps:3,sides:8});
  }
  b.build();
  return joint;
}

// Keep the pore map in the creature's own space. The dry ridges, wet
// membranes and clear corneas are still batched together on each joint.
function hide() {
  const mat=complexion(), base=mat.onBeforeCompile;
  mat.bumpScale=.53;
  mat.customProgramCacheKey=()=>'M47-dermis';
  mat.onBeforeCompile=shader=>{
    base(shader);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 pores = texture2D(map, vMapUv*vec2(3.,4.) + vec2(.17,.42)).rgb;
        float flesh = smoothstep(.16,.26,vFinish);
        float capillary = max(0.,pores.r-pores.g);
        diffuseColor.rgb *= mix(vec3(1.), vec3(.82,.91,.99) *
          clamp(.99 + (pores.g-.76)*1.56, .25, 1.28), flesh);
        diffuseColor.gb *= 1. - capillary*flesh;
      `)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor - .65*(pores.r-.76)*flesh, .115, .97);
      `)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        normal = normalize(mix(nonPerturbedNormal,normal,flesh));
      `);
  };
  return mat;
}

// Interpolate in linear light. sculpt() copies the colour into its vertex
// buffer immediately, so rows can reuse the same scratch colour.
function palette(...stops) {
  const colors=stops.map(([,c])=>new THREE.Color(c)), out=new THREE.Color();
  return t=>{
    let i=1;
    while(i<stops.length-1 && t>stops[i][0])i++;
    return out.copy(colors[i-1]).lerp(colors[i],THREE.MathUtils.smoothstep(t,stops[i-1][0],stops[i][0]));
  };
}

const eyeX=.063, eyeY=s=>.081+s*.0017, eyeR=.0204;
function socket(b,s,skin) {
  const X=eyeX*s,Y=eyeY(s),Z=-.075;
  // The pupil is the pole of the cornea, not a second sphere. The two
  // axes converge a little, looking down the bridge of the nose.
  const aim=new THREE.Vector3(s*.19,.135,1).normalize();
  const ring=(z,r)=>[X+aim.x*z,Y+aim.y*z,Z+aim.z*z,r];
  const iris=palette([0,0x090707],[.13,0x110e0c],[.19,0x604e40],[.24,0xbdb8a5],
    [.33,0xe8e4d9],[.54,0xd9d0bf],[.69,0xaca08f],[1,0x452627]);
  b.sweep([ring(-.0201,0),ring(-.0200,.0013),ring(-.01995,.00185),
    ring(-.0198,.00265),ring(-.0192,.0059),ring(-.017,.0106),ring(-.013,.0155),
    ring(-.007,.0191),ring(0,eyeR),ring(.009,.018),ring(.016,.012),ring(.02,.001)],
    iris,{plane:aim.toArray(),sides:32,steps:2,rough:.144,
      shape(p,x,y,t,a){
        return (1-.09*y)*(.97+.09*Math.sin(a*15+2*s)*Math.exp(-square((t-.21)/.068)));
      }});
  // Roll a thin, open waterline over the cornea, then follow the cheek
  // around the side of the skull. Neither end may cap the eye opening.
  const lid=palette([0,0x24131c],[.12,0x4d282c],[.22,0x29151b],[.37,0x543236],
    [.55,0x643e42],[.78,0x95756a],[1,0xb4a797]);
  b.sweep([[X,Y,Z+.002,.0157,.0112],[X,Y,Z-.0018,.0163,.0116],
    [X,Y,Z-.0021,.0173,.0128],[X,Y,Z-.0008,.0185,.0144],
    [X,Y,Z-.0023,.021,.017],[X,Y-.002,Z-.001,.024,.021],
    [X,Y-.004,Z-.002,.029,.028],[X,Y-.005,Z+.0025,.036,.034]],lid,
    {plane:depth,sides:48,steps:4,startCap:false,endCap:false,rough:t=>.208+.162*t,
      shape(p,x,y,t,a) {
        const outer=s*x, taper=THREE.MathUtils.smoothstep(t,.25,.89);
        const fold=Math.sin(t*39+1.3*Math.sin(3*a)+s)*Math.max(0,-y);
        p.y+=(.0022*outer-.0019*square(x)+.0013*y*y+.00065*s*Math.sin(3*a))*(1-taper);
        const r2=square(p.x-X)+square(p.y-Y);
        const rim=Z-Math.sqrt(Math.max(.000049,square(eyeR)-r2));
        // Don't blend back through the globe at the narrow corners.
        const edge=Math.max(THREE.MathUtils.smoothstep(r2,square(.019),square(.032)),
          THREE.MathUtils.smoothstep(t,.76,.97));
        const row=6+(p.y-.08)/.021;
        const face=skin(row,Math.acos(p.x/skin(row,0)[0]));
        p.z+=THREE.MathUtils.lerp(rim,face[2],edge)-Z
          +t*(.00135*fold+.00068*Math.sin(7*a-3*t));
        p.y=THREE.MathUtils.lerp(p.y,face[1],edge);
        return .81+.12*y+.125*fold+.062*Math.sin(11*a+4*t);
      }});
}

function crown(head,mat) {
  const b=sculpt(head,mat,'Lamplighter • milky eyes and nasal cleft');
  const pigment=new THREE.Color(), bone=new THREE.Color(0xc3bcaf), bruise=new THREE.Color(0x502d37);
  // The snout, eye hollows, cheek creases and forehead share a surface.
  // Keep the back of the skull behind the open throat at every jaw angle.
  const skin=b.sweep([[0,-.065,.089,.03,.013],[0,-.02,.066,.068,.024],
    [0,.003,.031,.089,.057],[0,.021,.001,.101,.108],[0,.041,-.005,.111,.112],
    [0,.059,-.001,.113,.112],[0,.08,.001,.113,.112],[0,.102,.003,.111,.112],
    [0,.125,.008,.105,.108],[0,.153,.016,.089,.095],[0,.18,.028,.056,.062],
    [0,.192,.03,.003,.003]],()=>pigment,
    {plane:up,sides:104,steps:6,tiles:2,rough:.285,sampleSurface:true,
      shape(p,x,y,t,a) {
        const side=Math.abs(p.x), front=Math.max(0,y),dy=p.y-eyeY(Math.sign(p.x));
        const eye=Math.exp(-square((side-eyeX)/.036)-square(dy/.032))*front;
        const bag=Math.exp(-square((side-eyeX)/.047)-square((dy+.017)/.028))*front;
        const nose=Math.exp(-square(p.x/.032)-square((p.y-.061)/.037))*front;
        const slit=Math.exp(-square((side-.010+.28*(p.y-.061))/.0046)-square((p.y-.061)/.009))*front;
        const temple=Math.exp(-square((side-.084)/.025)-square((p.y-.045)/.021))*front;
        const line=.065+.19*(p.y-.015);
        const cheek=Math.sin(662*(side-line)+1.2*Math.sin(p.y*63))*
          Math.exp(-square((side-line)/.019)-square((p.y-.019)/.029))*front;
        const wrinkles=Math.cos(24*a+28*t+Math.sin(a*8-12*t));
        p.z+=.025*eye-.018*nose+.004*slit-.006*temple+.0014*cheek+.00075*wrinkles;
        // Carve out the palate above the moving roof of the throat.
        const roof=(1-THREE.MathUtils.smoothstep(side,.032,.061))*
          (1-THREE.MathUtils.smoothstep(p.y,.019,.049))*THREE.MathUtils.smoothstep(-p.z,-.003,.061);
        p.y+=.017*roof;
        pigment.copy(bone).lerp(bruise,Math.min(1,1.25*bag+.42*eye));
        return (.9-.29*eye-.11*(1-t)+.074*wrinkles-.22*cheek-.52*slit+.1*temple)*(1-.87*roof);
      }});
  for(const s of sides) {
    socket(b,s,skin);
    // Inset two slits into the actual triangulated nose. A sampled strip
    // follows the crease even when the guard is looking up at the face.
    const path=Array.from({length:13},(_,i)=>{
      const t=i/12, a=Math.PI*.5-s*(.111-.044*t+.006*Math.sin(Math.PI*t));
      const [x,y,z]=skin(4.72+.79*t+s*.03,a);
      return [x,y,z+.0001,.0002+.0029*Math.sin(Math.PI*t)**.72,.0008];
    });
    b.sweep(path,0x251317,{sides:9,steps:1,plane:up,rough:.5});
  }
  b.build();
}

// A single folded surface runs up the gullet, across the teeth and
// back down the outside of the chin. Tooth roots and threads follow
// the same deformed edge. The two caps are behind the mouth.
function scream(jaw,mat) {
  const maw=pivot(jaw,'throat');
  const b=sculpt(maw,mat,'Lamplighter • open throat and curved teeth');
  const gum=palette([0,0x070407],[.18,0x140c10],[.32,0x45232c],[.4,0x714748],
    [.49,0x995e5b],[.55,0xaa8377],[.66,0xb5a396],[.85,ash],[1,shadow]);
  const smooth=(a,d,v)=>THREE.MathUtils.smoothstep(v,a,d);
  const wide=v=>Math.sign(v)*Math.abs(v)**.74;
  const surface=b.sweep([[0,-.101,.048,.006,.012],[0,-.099,.014,.017,.032],
    [0,-.107,-.023,.024,.054],[0,-.113,-.048,.032,.076],
    [0,-.122,-.074,.041,.101],[0,-.127,-.097,.048,.117],
    [0,-.128,-.112,.052,.124],[0,-.128,-.122,.056,.128],
    [0,-.128,-.123,.061,.133],[0,-.126,-.114,.066,.138],
    [0,-.117,-.089,.071,.142],[0,-.098,-.052,.077,.142],
    [0,-.084,-.017,.078,.136],[0,-.07,.013,.068,.123],
    [0,-.056,.044,.046,.092],[0,-.05,.066,.002,.026]],gum,
    {plane:depth,steps:7,sides:88,tiles:2,sampleSurface:true,
      rough:t=>.265+.54*(1-smooth(.12,.37,t)),
      shape(p,x,y,t,a) {
        const lip=smooth(.11,.46,t), outer=smooth(.56,.81,t);
        const wall=smooth(.08,.26,t)*(1-smooth(.4,.49,t));
        const rib=Math.sin(181*t+1.36*Math.sin(3*a+5*t)+3.4*Math.abs(x))*wall;
        const crimp=Math.cos(36*a+1.5*Math.sin(a*5+19*t))*smooth(.38,.47,t)*(1-smooth(.54,.67,t));
        const muscle=Math.sin(19*a+.8*Math.sin(6*a+19*t))*smooth(.54,.67,t);
        const radial=.0023*rib+.0009*crimp+.0017*muscle+.0007*Math.cos(a*11-24*t);
        const jawWidth=.951+.122*y+.045*y*y+.28*outer*Math.max(0,y+.42);
        p.x*=jawWidth*(1+lip*(Math.abs(x)>.00001?wide(x)/x-1:0));
        p.x+=x*radial+.0025*Math.sin(t*12)*square(y);
        p.y+=radial*y-.0016*x+.083*lip*(wide(y)-y);
        p.z+=lip*(-.009*y+.008*x*x)-.0015*crimp+.0022*muscle-.0012*rib;
        return (.83+.26*rib+.093*crimp+.13*muscle+.064*Math.sin(7*a+27*t))*
          (1-wall*(.25+.52*y));
      }});
  const toothColor=palette([0,0x815449],[.26,0xb68f76],[.64,0xd8c5a6],[1,enamel]);
  function tooth(angle,i,top) {
    const a=angle+.018*Math.sin(i*5.9), u=Math.cos(a),v=Math.sin(a);
    const [x,y,z]=surface(6.87,a);
    const length=(top?.032:.015)*(.69+.31*Math.abs(v)+.23*Math.sin(17.1*i+.4));
    const w=(top?.00384:.00265)*(.93+.17*Math.cos(i*2.3));
    const point=(t,r)=>[x+length*t*(-u*(top?.31:.69)+.105*Math.sin(5*i)),
      y-length*t*(top?.56+.44*v:v-.13),
      z+.002-.005*Math.sin(t*2.7)+.006*t*t,w*r];
    b.sweep([point(-.14,.89),point(0,1.05),point(.27,.78),point(.72,.343),point(1,.025)],
      toothColor,{sides:8,steps:2,rough:.19});
  }
  for(let i=0;i<15;i++)tooth(.7+i*(Math.PI-1.4)/14,i,true);
  for(let i=0;i<27;i++)tooth(Math.PI+.02+i*(Math.PI-.04)/26,i,false);

  // Break the strands at different heights. A few tiny menisci catch
  // the beam, while most of each filament disappears against the throat.
  const thread=(path)=>b.sweep(path,0x987e71,{steps:3,sides:5,rough:.12});
  for(const [a,len,bow] of [[.68,.97,.004],[.96,.47,-.008],[1.16,.54,.004],
    [1.25,.16,.003],[1.86,.78,-.006],[2.04,.28,.003],[2.29,.98,-.004],[2.47,.68,.004]]) {
    const [x,y,z]=surface(6.93,a), [dx,dy,dz]=surface(6.89,tau-a);
    const point=(t,w)=>[x+(dx-x)*t+bow*Math.sin(Math.PI*t),y+(dy-y)*t,z+(dz-z)*t+.004*Math.sin(t*4),w];
    thread([point(0,.0011),point(.05,.00054),point(len*.52,.00022),point(len-.018,.00028),point(len,.00058)]);
    const end=point(len,0);
    b.oval(...end.slice(0,3),.00089,.0016,.00085,wet,.135,7);
  }
  const [x,y,z]=surface(8.56,Math.PI*1.5);
  thread([[x,y+.006,z,.0027],[x+.001,y-.006,z,.0013],[x,y-.023,z,.00048],
    [x-.001,y-.045,z,.00054],[x-.001,y-.052,z,.0016]]);
  b.oval(x-.001,y-.053,z,.0025,.004,.0026,0x978271,.134,9);
  b.build();
  return maw;
}

// A branching network in the luminous membrane. Wrap around the bulb
// horizontally and keep the pattern locked to the swinging stem.
let membrane;
function lampMap() {
  if(membrane)return membrane;
  const src=skinMap().image, n=src.width, bytes=new Uint8ClampedArray(n*n*4);
  const cell=(x,y)=>4*((x&255)+n*(y&255));
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const k=cell(i,j),a=tau*i/n, v=j/n, grain=src.data[k]/255-.76;
    const edge=Math.abs(Math.sin(6*a+1.4*Math.sin(a*3+14*v)+.65*Math.cos(5*a-25*v)+grain*3));
    const fork=Math.abs(Math.sin(9*a-16*v+.67*Math.cos(2*a+23*v)+grain*4));
    const vein=Math.max(0,1-6*edge)+.56*Math.max(0,1-9*fork)*Math.max(0,1-1.5*edge);
    const cloud=1+grain*.44;
    bytes.set([238*cloud-74*vein,212*cloud-148*vein,181*cloud-155*vein,255],k);
  }
  membrane=new THREE.DataTexture(new Uint8Array(bytes.buffer),n,n);
  membrane.wrapS=membrane.wrapT=THREE.RepeatWrapping;
  membrane.magFilter=THREE.LinearFilter;
  membrane.minFilter=THREE.LinearMipmapLinearFilter;
  membrane.generateMipmaps=membrane.needsUpdate=true;
  return membrane;
}

function lure(head,root,lampR,L) {
  const lean=pivot(head,'lure root',0,.151,-.041);
  const stalk=pivot(lean,'sway');
  // The arch swells directly into the sac. The glow fades up the hanging
  // end in local space; the tip pivot still aims the same gameplay light.
  const tip=pivot(stalk,'amber sac',-.148,-.049,-.117);
  const mat=hide(), skin=mat.onBeforeCompile;
  mat.customProgramCacheKey=()=>'M47-lure';
  mat.onBeforeCompile=shader=>{
    skin(shader);
    shader.uniforms.veins={value:lampMap()};
    shader.vertexShader='varying float heat;\n'+shader.vertexShader
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        heat=smoothstep(.097,.124,-position.x)*(1.-smoothstep(-.031,.025,position.y));`);
    shader.fragmentShader='varying float heat; uniform sampler2D veins;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>', `
        float face=abs(dot(nonPerturbedNormal,normalize(vViewPosition)));
        vec3 sac=texture2D(veins,vMapUv*vec2(1.,2.65)).rgb*vColor.rgb;
        sac*=mix(vec3(.3,.16,.09),vec3(1.13,1.08,.98),smoothstep(.03,1.,face));
        outgoingLight=mix(outgoingLight,sac+.28*totalSpecular,heat);
        #include <opaque_fragment>`);
  };
  const b=sculpt(stalk,mat,'Lamplighter • fishing arch and amber sac');
  b.sweep([[.004,-.021,.012,.023],[0,.018,-.005,.018],
    [-.021,.069,-.026,.011],[-.068,.098,-.056,.0096],
    [-.126,.078,-.084,.0088],[-.148,.042,-.103,.008],
    [-.149,.009,-.114,.008],[-.148,-.012,-.115,.0106],
    [-.148,-.026,-.115,.018],[-.148,-.04,-.116,.028],
    [-.148,-.055,-.117,.033],[-.148,-.069,-.118,.032],
    [-.148,-.083,-.117,.024],[-.148,-.092,-.117,.012],[-.148,-.095,-.117,.0005]],
    palette([0,tendon],[.2,ash],[.4,0xb49e85],[.57,0xff9b46],
      [.74,0xffbf71],[.88,0xffac59],[1,0xd26d29]),
    {sides:36,steps:5,rough:.27,shape(p,x,y,t,a) {
      const cord=Math.sin(a*6+t*7+.7*Math.sin(22*t));
      p.x+=.00036*x*cord;
      return .95+.079*cord+.044*Math.sin(14*a+52*t)+.19*THREE.MathUtils.smoothstep(t,.4,.74);
    }});
  b.build().castShadow=false;
  const glow=new THREE.SpotLight(0xffb54a,L.candela,lampR*2,L.hood,L.soft,2);
  tip.add(glow); glow.target.position.set(0,0,-L.ahead); root.add(glow.target);
  return {lean,stalk,glow};
}

export function lamplighter(H,lampR,L) {
  const root=new THREE.Group(), mat=hide(), hip=H*.5;
  const body=pivot(root,'rib cage',0,hip,0);
  trunk(body,mat);
  const neck=pivot(body,'neck',0,H*.27,-.14),n2=pivot(neck,'crest',0,.3),n3=pivot(n2,'atlas',0,.3);
  spine(neck,mat,true);
  spine(n2,mat,false);
  const head=pivot(n3,'skull',0,.06,-.08);
  head.rotation.x=Math.PI/2;
  crown(head,mat);
  const jaw=pivot(head,'hinge',0,.04,0),maw=scream(jaw,mat);
  const lamp=lure(head,root,lampR,L);
  const arms=sides.map(s=>limb(body,mat,s,false,hip));
  const legs=sides.map(s=>limb(root,mat,s,true,hip));
  function expression(bite=0,t=0) {
    const open=.5+.5*Math.sin(t*13.1);
    jaw.rotation.x=-.018-.014*Math.sin(t*2.4)-(.068+.028*open)*bite;
    maw.scale.set(1+.065*bite,.87+.018*Math.sin(t*2.3)+(.187+.062*open)*bite,1);
  }
  expression();
  return {root,body,neck,n2,n3,head,jaw,maw,...lamp,arms,legs,expression,stride:.95};
}

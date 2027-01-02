import * as THREE from 'three';
import { hide, palette, pivot, sculpt, skinMap } from './sculpt.js';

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
    // The collarbone forks under the skin where the shoulder rolls forward.
    b.sweep([[s*.012,.382,-.202,.01],[s*.071,.413,-.205,.02],
      [s*.146,.455,-.178,.022],[s*.189,.453,-.144,.029],
      [s*.216,.415,-.132,.02],[s*.221,.391,-.14,.006]],ridge,
      {sides:12,steps:4,rough:.34,shape:fold});
    b.sweep([[s*.028,.464,-.207,.009],[s*.076,.459,-.202,.022],
      [s*.129,.428,-.191,.018],[s*.173,.368,-.163,.004]],
      palette([0,shadow],[.48,ash],[1,tendon]),{sides:10,steps:4,rough:.38});
    b.sweep([[s*.074,.344,.028,.017],[s*.098,.43,.017,.056],
      [s*.088,.487,-.047,.029],[s*.06,.536,-.159,.012]],ash,{sides:11,steps:4});
  }
  b.sweep([[0,.217,-.139,.005],[0,.285,-.169,.012],[0,.332,-.206,.014],
    [0,.4,-.208,.014],[0,.431,-.201,.004]],ridge,{sides:10});
  b.build();
}

function spine(neck,crest,mat) {
  const name='Lamplighter • arched throat', b=sculpt(neck,mat,name);
  const pigment=new THREE.Color(), pale=new THREE.Color(0xc3b199), seam=new THREE.Color(0x613b44);
  const skin=b.sweep([[0,-.061,0,.053,.062],[0,-.023,0,.085,.086],
    [0,.042,.005,.089,.098],[0,.11,.008,.075,.086],
    [0,.18,.012,.066,.076],[0,.25,.011,.065,.072],
    [0,.32,.007,.069,.078],[0,.39,.006,.067,.079],
    [0,.46,.004,.07,.078],[0,.53,.002,.075,.086],
    [0,.592,-.009,.072,.078],[0,.654,-.036,.042,.049]],()=>pigment,{
      plane:up,sides:44,steps:11,rough:.34,tiles:2,sampleSurface:true,
      shape(p,x,y,t,a) {
        // Let the folds peter out on the stretched side of the arch.
        const pull=Math.sin(3*a+11*t)+.44*Math.sin(7*a-4*t);
        const wave=194*p.y+3.2*x+1.8*y+pull+1.65*Math.sin(24*p.y-2*a)+.62*Math.cos(63*p.y+3*a);
        const trough=square(.5+.5*Math.cos(wave)), lip=Math.sin(wave-.35);
        const bunch=Math.sin(Math.PI*t)*(.7+.21*y+.29*Math.sin(4*a-16*t));
        const line=(.0027*lip-.0038*trough)*bunch+.0024*Math.sin(10*a+1.4*pull);
        p.x+=x*line; p.z-=y*line;
        pigment.copy(pale).lerp(seam,.38*trough*bunch+.09*(1-y)+.1*square(pull));
        return .85+(.14*lip-.22*trough)*bunch+.08*Math.cos(11*a+7*t);
      }});
  for(const s of sides) for(let i=0;i<2;i++){
    const cord=Array.from({length:51},(_,j)=>{
      const t=j/50, a=tau/4+s*(.27+.55*i+.79*t+.13*Math.sin(7*t+i));
      const [x,y,z]=skin(1+9.36*t,a);
      const w=.0006+(.005-i*.002)*Math.sin(Math.PI*t)**.7;
      return [x-w*.7*Math.cos(a),y,z+w*.7*Math.sin(a),w,w];
    });
    b.sweep(cord,i?tendon:ash,{steps:1,sides:7,plane:up,rough:.3});
  }
  for(let i=0;i<14;i++){
    const a=-tau/4+.22+.08*Math.sin(i*2.4);
    const [x,y,z]=skin(1.97+.61*i+.056*Math.cos(i*1.76),a);
    const r=.01+.003*Math.sin(2.2*i)+.004*i/13;
    b.oval(x,y,z-.002,r,1.08*r,r,tendon,.29,10);
  }

  // The two links still drive the skull. A copy of the upper link's
  // turn at the base lets a single skin follow the quadratic curve
  // through their endpoints, rather than hinge halfway to the head.
  const tangent=new THREE.Bone();
  tangent.name='throat tangent';
  neck.add(tangent);
  const g=b.geometry(), p=g.attributes.position, length=2*crest.position.y;
  const joint=new Uint16Array(4*p.count), weight=new Float32Array(4*p.count);
  let radius=0;
  for(let i=0;i<p.count;i++){
    const t=THREE.MathUtils.clamp(p.getY(i)/length,0,1);
    joint[4*i+1]=1; joint[4*i+2]=2;
    weight[4*i]=1-t; weight[4*i+1]=t*(1-t); weight[4*i+2]=t*t;
    radius=Math.max(radius,Math.hypot(p.getX(i),p.getY(i)-length*t,p.getZ(i)));
  }
  g.setAttribute('skinIndex',new THREE.BufferAttribute(joint,4));
  g.setAttribute('skinWeight',new THREE.BufferAttribute(weight,4));
  const mesh=new THREE.SkinnedMesh(g,mat);
  mesh.name=name;
  mesh.castShadow=mesh.receiveShadow=true;
  neck.add(mesh);
  neck.updateWorldMatrix(true,true);
  mesh.bind(new THREE.Skeleton([neck,tangent,crest]));
  // Bound the three control points plus the thickest section. This
  // follows the bend for the crouched catch without a CPU reskin.
  const start=new THREE.Vector3(), tip=new THREE.Vector3();
  mesh.boundingSphere=new THREE.Sphere(crest.position.clone(),length/2+radius);
  mesh.boundingBox=new THREE.Box3();
  return () => {
    tangent.quaternion.copy(crest.quaternion);
    tip.copy(crest.position).applyQuaternion(crest.quaternion).add(crest.position);
    mesh.boundingBox.set(start,start).expandByPoint(crest.position).expandByPoint(tip).expandByScalar(radius);
  };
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

const eyeX=.063, eyeY=s=>.081+s*.0017, eyeR=.0214;
function socket(b,s,skin) {
  const X=eyeX*s,Y=eyeY(s),Z=-.084;
  // The pupil is the pole of the cornea, not a second sphere. The two
  // axes converge a little, looking down the bridge of the nose.
  const aim=new THREE.Vector3(s*.17,.078,1).normalize();
  const globe=[0,3,5.6,6.5,8.5,12,16,20,27,36,46,58,74,96,124,151,179].map(deg=>{
    const a=deg*tau/360,z=-eyeR*Math.cos(a);
    return [X+aim.x*z,Y+aim.y*z,Z+aim.z*z,eyeR*Math.sin(a)];
  });
  const iris=palette([0,0x060508],[.173,0x100c10],[.23,0x73685b],[.31,0xb5b7a8],
    [.38,0x95947e],[.44,0xeee9d8],[.56,0xe8e0d0],[.68,0xc4a799],[.8,0x693b3c],[1,0x321a22]);
  const milk=new THREE.Color(), blood=new THREE.Color(0x9f4943);
  b.sweep(globe,()=>milk,{plane:aim.toArray(),sides:48,steps:2,rough:.145,
    shape(p,x,y,t,a) {
      const vessel=Math.sin(7*a+1.4*Math.sin(3*a+s+11*t)+.33*Math.sin(47*t+5*a));
      const stain=THREE.MathUtils.smoothstep(t,.42,.66)*Math.max(0,1-3.6*Math.abs(vessel));
      milk.copy(iris(t)).lerp(blood,.69*stain);
      const fibre=.25*Math.sin(a*19+2*s+7*t)*Math.exp(-square((t-.3)/.083));
      const rim=THREE.MathUtils.smoothstep(Math.hypot(p.x-X,p.y-Y),.009,.019);
      return (.94+fibre-.45*rim)*(1-.13*y);
    }});

  // A rolled wet edge with a pinched inner corner. The lower lid sags
  // under the globe; the upper one folds back into the brow. Keep both
  // borders open and blend the last fold into the actual skull surface.
  const lid=palette([0,0x290e18],[.093,0xac6258],[.19,0x603638],[.29,0x321822],
    [.4,0x754341],[.51,0x502c34],[.64,0x895853],[.74,0x624047],[.89,0x967368],[1,0xb4a797]);
  b.sweep([[X,Y,Z+.0012,.0173,.0157],[X,Y,Z-.0015,.0178,.016],
    [X,Y,Z-.002,.0186,.0169],[X,Y,Z-.0006,.0195,.018],
    [X,Y,Z-.0026,.021,.0194],[X,Y,Z-.0009,.022,.021],
    [X,Y-.001,Z-.0038,.024,.023],[X,Y-.002,Z-.001,.027,.025],
    [X,Y-.003,Z-.0028,.03,.028],[X,Y-.004,Z+.0001,.034,.031],
    [X,Y-.005,Z+.0028,.039,.036]],lid,
    {plane:depth,sides:48,steps:3,startCap:false,endCap:false,rough:t=>.17+.21*t,
      shape(p,x,y,t,a) {
        const outer=s*x, lower=Math.max(0,-y), upper=Math.max(0,y);
        const pull=1-THREE.MathUtils.smoothstep(t,.28,.93);
        const wrinkle=Math.sin(4*a+s+13*t)+.37*Math.sin(11*a+2*s-9*t);
        p.y+=(.0014*outer-.0011*square(x)-.00165*lower+.00053*wrinkle)*pull;
        p.x+=s*(.0019*lower*(1-t)-.0009*upper+.00061*Math.sin(5*a+s))*pull;
        const r2=square(p.x-X)+square(p.y-Y);
        const rim=Z-Math.sqrt(Math.max(.000052,square(eyeR)-r2));
        const edge=THREE.MathUtils.smoothstep(t,.32,.96);
        const row=6+(p.y-.08)/.021;
        const face=skin(row,Math.acos(THREE.MathUtils.clamp(p.x/skin(row,0)[0],-1,1)));
        const lip=Math.sin(t*Math.PI)*(.00083*wrinkle-.0042*upper-.0015*lower);
        p.z+=THREE.MathUtils.lerp(rim,face[2],edge)-Z+lip;
        p.y=THREE.MathUtils.lerp(p.y,face[1],edge);
        return .82+.105*y+.11*wrinkle+.073*Math.sin(17*a+14*t);
      }});
}

// Local spill from the swinging sac, not the lowered cone that sweeps
// the dock. Use its live transform so the reflection follows the stalk
// in either eye. Only the face and moving jaw receive this light.
function lanternSkin(spill) {
  const mat=hide(), skin=mat.onBeforeCompile;
  mat.customProgramCacheKey=()=>'M47-face';
  mat.onBeforeCompile=shader=>{
    skin(shader);
    shader.uniforms.sacFrame=spill.frame;
    shader.uniforms.sacSpill=spill.strength;
    shader.vertexShader='uniform mat4 sacFrame; varying vec3 toSac;\n'+shader.vertexShader
      .replace('#include <project_vertex>', `#include <project_vertex>
        toSac=(viewMatrix*sacFrame[3]).xyz-mvPosition.xyz;`);
    shader.fragmentShader='uniform float sacSpill; varying vec3 toSac;\n'+shader.fragmentShader
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        if (sacSpill>0.) {
          vec3 ray=normalize(toSac);
          vec3 amber=vec3(1.,.43,.12)*(.006*sacSpill/(.016+dot(toSac,toSac)));
          float wrap=max(0.,.32+.68*dot(normal,ray));
          reflectedLight.directDiffuse+=amber*diffuseColor.rgb*wrap;
          float wet=1.-smoothstep(.18,.34,vFinish);
          float glint=saturate(dot(normal,normalize(ray+geometryViewDir)));
          reflectedLight.directSpecular+=amber*wet*wrap*pow(glint,24.);
        }`);
  };
  return mat;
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
    {plane:up,sides:104,steps:8,tiles:2,rough:t=>.31+.078*THREE.MathUtils.smoothstep(t,.64,.93),sampleSurface:true,
      shape(p,x,y,t,a) {
        const side=Math.abs(p.x), front=Math.max(0,y),dy=p.y-eyeY(Math.sign(p.x));
        const orbit=square((side-eyeX)/.033)+square(dy/.031);
        const eye=Math.exp(-square(orbit))*front;
        const brow=Math.exp(-square((side-eyeX)/.038)-square((dy-.034+.1*(side-eyeX))/.011))*front;
        const bag=Math.exp(-square((side-eyeX)/.047)-square((dy+.017)/.028))*front;
        const nose=Math.exp(-square(p.x/.032)-square((p.y-.061)/.037))*front;
        const slit=Math.exp(-square((side-.010+.28*(p.y-.061))/.0046)-square((p.y-.061)/.009))*front;
        const temple=Math.exp(-square((side-.084)/.025)-square((p.y-.045)/.021))*front;
        const line=.065+.19*(p.y-.015);
        const cheek=Math.sin(662*(side-line)+1.2*Math.sin(p.y*63))*
          Math.exp(-square((side-line)/.019)-square((p.y-.019)/.029))*front;
        const wrinkles=Math.cos(24*a+28*t+Math.sin(a*8-12*t));
        // A crooked arch over each socket and a furrow pinched up from
        // the bridge. The ridges share the skull surface with the lids.
        const arch=dy-.042+.21*(side-eyeX)+.003*Math.sin(89*p.x+1);
        const gather=front*Math.exp(-square((side-.047)/.052)-square((arch-.006)/.022));
        const crease=Math.cos(arch*418+1.3*Math.sin(71*p.x+53*p.y));
        const bridge=front*Math.exp(-square(p.x/.03)-square((p.y-.115)/.033));
        const scowl=Math.cos(316*(side-.14*(p.y-.108))+.8*Math.sin(122*p.y+37*p.x));
        const hollow=gather*square(.5+.5*crease)+bridge*square(.5+.5*scowl);
        p.z+=.031*eye-.011*brow-.018*nose+.004*slit-.006*temple+.0014*cheek+.00075*wrinkles
          +.0034*gather*crease+.0026*bridge*scowl+.0016*hollow;
        // Carve out the palate above the moving roof of the throat.
        const roof=(1-THREE.MathUtils.smoothstep(side,.032,.061))*
          (1-THREE.MathUtils.smoothstep(p.y,.019,.049))*THREE.MathUtils.smoothstep(-p.z,-.003,.061);
        p.y+=.017*roof;
        pigment.copy(bone).lerp(bruise,Math.min(1,1.25*bag+.42*eye+.28*gather+.4*hollow));
        return (.9-.29*eye-.11*(1-t)+.074*wrinkles-.22*cheek-.52*slit+.1*temple+.13*brow-.32*hollow)*(1-.87*roof);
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

// The unshadowed catch light used to leave a continuous white reflection
// all the way down the gullet. Bake how much of the opening each fold
// can see, including the shadow below the roof, into the moving jaw.
function scream(jaw,spill) {
  const maw=pivot(jaw,'throat');
  const mat=lanternSkin(spill), skin=mat.onBeforeCompile, aperture=[];
  mat.customProgramCacheKey=()=>'M47-mouth';
  mat.onBeforeCompile=shader=>{
    skin(shader);
    shader.vertexShader='attribute float aperture; varying float mouthLight;\n'+shader.vertexShader
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nmouthLight = aperture;');
    shader.fragmentShader='varying float mouthLight;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>', 'outgoingLight *= mouthLight;\n#include <opaque_fragment>');
  };
  const b=sculpt(maw,mat,'Lamplighter • open throat and curved teeth');
  const gum=palette([0,0x080407],[.15,0x25141b],[.27,0x58323c],[.37,0x6c4449],
    [.425,0x4a252d],[.48,0x9b605b],[.55,0xaa8377],[.66,0xb5a396],[.85,ash],[1,shadow]);
  const smooth=(a,d,v)=>THREE.MathUtils.smoothstep(v,a,d);
  const wide=v=>Math.sign(v)*Math.abs(v)**.74;
  // One surface from the closed back of the throat out over the lip
  // and down the chin. Returns exact attachment points on the triangles.
  const surface=b.sweep([[0,-.101,.048,.006,.012],[0,-.104,.023,.018,.037],
    [0,-.110,-.008,.029,.061],[0,-.116,-.036,.038,.084],
    [0,-.122,-.064,.045,.104],[0,-.127,-.091,.05,.117],
    [0,-.128,-.112,.052,.124],[0,-.128,-.122,.056,.128],
    [0,-.128,-.123,.061,.133],[0,-.126,-.114,.066,.138],
    [0,-.117,-.089,.071,.142],[0,-.098,-.052,.077,.142],
    [0,-.084,-.017,.078,.136],[0,-.07,.013,.068,.123],
    [0,-.056,.044,.046,.092],[0,-.05,.066,.002,.026]],gum,
    {plane:depth,steps:7,sides:88,tiles:2,sampleSurface:true,
      rough:t=>.255+.4*(1-smooth(.10,.32,t))+.07*smooth(.56,.82,t),
      shape(p,x,y,t,a) {
        const lip=smooth(.11,.46,t), outer=smooth(.56,.81,t);
        const floor=smooth(-.26,.96,-y), wall=smooth(.04,.14,t)*(1-smooth(.34,.43,t));
        // Broad, broken crescents. Roll the ridge toward the opening as
        // well as inward so its wet edge catches light from either eye.
        const phase=124*t+1.42*Math.sin(2*a+9*t)-3*x*x+.43*Math.sin(7*a-16*t);
        const rib=wall*Math.sin(phase)*(.77+.21*Math.sin(5*a+35*t)+.09*Math.sin(13*a-7*t));
        const relief=(.00135+.00235*floor)*rib;
        const crimp=Math.cos(31*a+1.5*Math.sin(a*5+19*t))*smooth(.38,.47,t)*(1-smooth(.54,.67,t));
        const muscle=Math.sin(19*a+.8*Math.sin(6*a+19*t))*smooth(.54,.67,t);
        const radial=-relief+.00075*crimp+.0017*muscle+.0007*Math.cos(a*11-24*t);
        const jawWidth=.951+.122*y+.045*y*y+.28*outer*Math.max(0,y+.42);
        p.x*=jawWidth*(1+lip*(Math.abs(x)>.00001?wide(x)/x-1:0));
        p.x+=x*radial+.0025*Math.sin(t*12)*square(y);
        p.y+=radial*y-.0016*x+.083*lip*(wide(y)-y);
        p.z+=lip*(-.009*y+.008*x*x)-.001*crimp+.0022*muscle-.84*relief;
        const recess=smooth(.045,.41,t)*(.035+.48*floor)*(.62+.34*rib);
        aperture.push(Math.round(255*THREE.MathUtils.lerp(.009+recess,1,smooth(.40,.475,t))));
        return .83+.27*rib+.093*crimp+.13*muscle+.064*Math.sin(7*a+27*t);
      }});
  // Swollen socket, narrow blood line, then a hook of stained enamel.
  // Each socket starts buried in the rim, even on the long side walls.
  const toothColor=palette([0,0x612e39],[.16,0xaa6c63],[.26,0x92534f],[.36,0x6a3430],
    [.43,0xaa7f64],[.59,0xcab393],[.84,enamel],[1,0xbda897]);
  function tooth(a,length,w,bend,top) {
    const u=Math.cos(a), v=Math.sin(a), [x,y,z]=surface(6.94,a);
    const rake=.73+.21*Math.sin(18*a);
    const point=(t,r)=>[
      x-length*u*t*(top?.14+.28*t:.57+.48*t)+bend*t*(1.65-t),
      y+length*t*(top?-.63-.37*v:.26-.69*v),
      z+.0015+length*t*(rake*t-.46),w*r,w*r*.87];
    b.sweep([point(-.23,.71),point(-.06,1.25),point(.068,1.21),point(.125,.89),
      point(.17,.81),point(.32,.77),point(.59,.5),point(.83,.245),point(1,.022)],
      toothColor,{sides:top?10:8,steps:1,rough:t=>t<.38?.235:.162,
        shape(p,c,s,t,f) {
          return (.79+.13*Math.sin(23*a)+.075*Math.cos(3*f+2*t))*(1-.32*t*t);
        }});
    return point(.94,0);
  }
  // Angle, exposed reach, root radius and lateral bend (millimetres).
  const upper=[[.60,24,4.1,1],[.736,29,4.3,-2],[.87,34,4.6,2],[1.014,26,4.1,-1],
    [1.17,39,4.6,3],[1.319,31,4.8,-2],[1.486,36,5.5,1],[1.625,30,5.4,-3],
    [1.789,38,4.7,2],[1.952,32,4.8,1],[2.106,24,4,-2],[2.23,34,4.3,-3],
    [2.381,27,4.2,2],[2.51,21,3.9,-1]];
  const tips=upper.map(([a,l,w,bend])=>tooth(a,l*.001,w*.001,bend*.001,true));
  for(let i=-16;i<=16;i++) {
    const q=i/16,a=1.5*Math.PI+1.59*q+.19*Math.sin(Math.PI*q)+.009*Math.sin(i*3.7);
    tooth(a,.014+.0026*Math.cos(2.46*i)-.003*q*q,.00335+.0005*Math.sin(4*i),
      .0014*Math.sin(1.7*i),false);
  }

  // Draw the saliva from the bent tips, not through the fangs. Two
  // strands still bridge the jaws; the others break into hanging beads.
  const thread=path=>b.sweep(path,0x856b60,{steps:3,sides:6,rough:.12});
  for(const [i,len,bow] of [[0,1,.004],[2,.41,-.006],[3,.62,-.003],[5,.06,.001],
    [8,.27,.004],[9,.49,.003],[11,1,-.004],[12,.54,.003]]) {
    const [x,y,z]=tips[i], [dx,dy,dz]=surface(6.89,tau-upper[i][0]);
    const point=(t,w)=>[x+(dx-x)*t+bow*Math.sin(Math.PI*t),y+(dy-y)*t,z+(dz-z)*t+.004*Math.sin(t*4),w];
    thread([point(0,.00091),point(len*.13,.00046),point(len*.54,.00025),point(len*.94,.00034),point(len,.00082)]);
    const end=point(len===1?.64:len,0);
    b.oval(...end.slice(0,3),.00102,.002,.001,wet,.135,7);
  }
  const [x,y,z]=surface(8.56,Math.PI*1.5);
  thread([[x,y+.006,z,.0027],[x+.001,y-.006,z,.0013],[x,y-.023,z,.00048],
    [x-.001,y-.045,z,.00054],[x-.001,y-.052,z,.0016]]);
  b.oval(x-.001,y-.053,z,.0025,.004,.0026,0x978271,.134,9);
  const mesh=b.build(), g=mesh.geometry;
  const light=new Uint8Array(g.attributes.position.count).fill(255);
  light.set(aperture);
  g.setAttribute('aperture',new THREE.BufferAttribute(light,1,true));
  return maw;
}

// A branching network in the luminous membrane. Wrap around the bulb
// horizontally and keep the pattern locked to the swinging stem.
let membrane;
function lampMap() {
  if(membrane)return membrane;
  const src=skinMap().image, n=src.width, bytes=new Uint8ClampedArray(n*n*4);
  // Grow the vessels once, not in the fragment shader. Each fork starts
  // on its parent; the thin tips end in clear membrane instead of a grid.
  const vessels=new Float32Array(n*n);
  let seed=47;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  function vein(x,y,dir,slope,length,width,depth) {
    const branches=depth?2+Math.floor(rand()*3):0;
    let fork=0, bend=0;
    for(let j=0;j<length && y>=0 && y<n;j++,y+=dir) {
      const t=j/length,r=width*(1-.93*t),spread=3*r+1;
      for(let i=Math.floor(x-spread);i<=x+spread;i++) {
        const k=n*y+THREE.MathUtils.euclideanModulo(i,n);
        const d=Math.abs(i-x)/(r+.27);
        vessels[k]=Math.max(vessels[k],Math.min(1,r*2)*(.78*Math.exp(-d*d)+.28*Math.exp(-.17*d*d)));
      }
      if(fork<branches && t>(fork+.6)/branches) {
        const turn=(fork++%2?1:-1)*(.24+.36*rand());
        vein(x,y,dir,slope*.25+turn,length*(.16+.26*rand()),width*.52,depth-1);
      }
      bend=.88*bend+.18*(rand()-.5);
      x+=slope+bend+(rand()-.5)*.61;
    }
  }
  for(let i=0;i<9;i++) {
    vein(n*(i+.6*rand())/9,0,1,.29*(rand()-.5),n*(.53+.46*rand()),1.6+1.3*rand(),2);
    vein(n*(i+.7*rand())/9,n-1,-1,.33*(rand()-.5),n*(.15+.35*rand()),.82+rand(),1);
  }
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const cell=j*n+i, k=4*cell,a=tau*i/n, v=j/n,grain=src.data[k]/255-.76;
    const cloud=.93+grain*.76+.083*Math.sin(5*a+9*v+2*Math.cos(a*3-23*v));
    const vessel=Math.min(1,vessels[cell]);
    bytes[k]=cloud*(255-238*vessel);
    bytes[k+1]=cloud*(227-225*vessel);
    bytes[k+2]=cloud*(168-166*vessel);
    bytes[k+3]=255;
  }
  membrane=new THREE.DataTexture(new Uint8Array(bytes.buffer),n,n);
  membrane.wrapS=THREE.RepeatWrapping;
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
    shader.vertexShader='varying vec2 sacUV; varying float heat;\n'+shader.vertexShader
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        sacUV=vec2(uv.x,(.009-position.y)/.104);
        heat=smoothstep(.097,.124,-position.x)*(1.-smoothstep(-.031,.025,position.y));`);
    shader.fragmentShader='varying vec2 sacUV; varying float heat; uniform sampler2D veins;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>', `
        float face=abs(dot(nonPerturbedNormal,normalize(vViewPosition)));
        vec3 sac=texture2D(veins,sacUV).rgb*vColor.rgb;
        float core=smoothstep(.17,.62,sacUV.y)*(1.-smoothstep(.74,1.,sacUV.y));
        sac*=mix(vec3(.18,.054,.025),vec3(1.27,1.08,.9),face*face*(.31+.69*core));
        outgoingLight=mix(outgoingLight,sac+min(.15*totalSpecular,vec3(.21)),heat);
        #include <opaque_fragment>`);
  };
  const b=sculpt(stalk,mat,'Lamplighter • fishing arch and amber sac');
  b.sweep([[.004,-.021,.012,.023],[0,.018,-.005,.018],
    [-.021,.069,-.026,.011],[-.068,.098,-.056,.0096],
    [-.126,.078,-.084,.0088],[-.148,.042,-.103,.008],
    [-.149,.009,-.114,.007],[-.148,-.012,-.115,.0091],
    [-.148,-.026,-.115,.015],[-.148,-.04,-.116,.024],
    [-.148,-.055,-.117,.032],[-.148,-.069,-.118,.0325],
    [-.148,-.083,-.117,.025],[-.148,-.092,-.117,.014],[-.148,-.095,-.117,.0005]],
    palette([0,tendon],[.2,ash],[.4,0x92715e],[.57,0xe47427],
      [.74,0xffc45c],[.88,0xffa934],[1,0xb94319]),
    {sides:36,steps:5,rough:.27,shape(p,x,y,t,a) {
      const cord=Math.sin(a*6+t*7+.7*Math.sin(22*t));
      p.x+=.00036*x*cord;
      return .95+.079*cord+.044*Math.sin(14*a+52*t)+.19*THREE.MathUtils.smoothstep(t,.4,.74);
    }});
  b.build().castShadow=false;
  const glow=new THREE.SpotLight(0xffb54a,L.candela,lampR*2,L.hood,L.soft,2);
  tip.add(glow); glow.target.position.set(0,0,-L.ahead); root.add(glow.target);
  // World X, Z and strength of the spill on the two loose panels.
  const crateSweep=new THREE.Vector3();
  const spill={frame:{value:tip.matrixWorld},strength:{value:0}};
  const home=glow.position.clone();
  function restLure() {
    glow.position.copy(home);
    glow.target.position.set(0,0,-L.ahead);
    crateSweep.set(0,0,0);
    spill.strength.value=0;
  }
  return {lean,stalk,glow,crateSweep,spill,restLure};
}

export function lamplighter(H,lampR,L) {
  const root=new THREE.Group(), mat=hide(), hip=H*.5;
  const body=pivot(root,'rib cage',0,hip,0);
  trunk(body,mat);
  const neck=new THREE.Bone(), n2=new THREE.Bone();
  neck.name='neck'; neck.position.set(0,H*.27,-.14); body.add(neck);
  n2.name='crest'; n2.position.y=.3; neck.add(n2);
  const n3=pivot(n2,'atlas',0,n2.position.y), curve=spine(neck,n2,mat);
  const head=pivot(n3,'skull',0,.06,-.08);
  head.rotation.x=Math.PI/2;
  const lamp=lure(head,root,lampR,L);
  crown(head,lanternSkin(lamp.spill));
  const jaw=pivot(head,'hinge',0,.04,0),maw=scream(jaw,lamp.spill);
  const arms=sides.map(s=>limb(body,mat,s,false,hip));
  const legs=sides.map(s=>limb(root,mat,s,true,hip));
  function swing(stride,time,reach=0,hook=0) {
    const left=-stride*.4-.2+Math.sin(time*1.3)*.08;
    const right=stride*.4-.2+Math.sin(time*1.3+2)*.08;
    arms[0].rotation.set(THREE.MathUtils.lerp(left,.45,reach),0,-.19*reach);
    arms[1].rotation.set(right*(1-reach)+.64*hook,0,.34*hook);
  }
  const aim=new THREE.Quaternion(), bend=new THREE.Quaternion();
  const look=new THREE.Euler(), skullRest=head.quaternion.clone().invert();
  function inspect(yaw,glance,sweep,across,t) {
    // Dip the light into the gap first. Let it swing clear of the teeth
    // as the head follows, then withdraw it before the stare breaks.
    lamp.stalk.rotation.y=sweep*(.22-.54*across);
    lamp.stalk.rotation.z+=sweep*(.32-.16*across);
    lamp.glow.position.y-=.68*sweep;
    lamp.spill.strength.value=lamp.glow.intensity*(.22*sweep+.78*glance);
    if (!glance) return;
    // Leave the feet pointing down the aisle. Distribute the twist
    // through the ribs and both links of the throat, then solve the
    // last joint in root space so the normal weave can't turn the face away.
    const turn=yaw*glance;
    body.rotation.y=.23*turn;
    neck.rotation.y=neck.rotation.y*(1-glance)+.45*turn;
    neck.rotation.z=.21*turn;
    n2.rotation.y=n2.rotation.y*(1-glance)+.19*turn;
    n2.rotation.z=.12*turn;
    aim.setFromEuler(look.set(.045,yaw,.18+.045*Math.sin(t*3),'YXZ')).multiply(skullRest);
    bend.copy(body.quaternion).multiply(neck.quaternion).multiply(n2.quaternion).invert().multiply(aim);
    n3.quaternion.slerp(bend,glance);
  }
  function coil(bite,t,step) {
    const hook=bite*(1+.075*Math.sin(7*t));
    // Blend from the last stride, never from the preceding display frame.
    swing(Math.sin(step.phase)*step.moving,step.t,bite,hook);
    if (!bite) return;
    // Drive the near shoulder out opposite the lamp. The tip bends back
    // by the exact compound turn, so the teeth and lure keep their aim.
    aim.copy(neck.quaternion).multiply(n2.quaternion).multiply(n3.quaternion);
    neck.rotation.x+=.26*bite;
    neck.rotation.z=.31*hook;
    n2.rotation.z+=.83*hook;
    bend.copy(neck.quaternion).multiply(n2.quaternion);
    n3.quaternion.copy(bend.invert()).multiply(aim);
  }
  function expression(bite=0,t=0) {
    curve();
    const open=.5+.5*Math.sin(t*13.1);
    jaw.rotation.x=-.018-.014*Math.sin(t*2.4)-(.068+.028*open)*bite;
    maw.scale.set(1+.065*bite,.87+.018*Math.sin(t*2.3)+(.187+.062*open)*bite,1);
  }
  expression();
  return {root,body,neck,n2,n3,head,jaw,maw,...lamp,arms,legs,expression,swing,coil,inspect,stride:.95};
}

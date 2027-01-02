import * as THREE from 'three';
import { hide, palette, pivot, profile, sculpt } from './sculpt.js';

// L7. One metre high, facing -Z. The ridges under the hide are part of
// the silhouette, as are the folds of the ears and the hooks on the toes.
const skin = 0xcabbaf, light = 0xdecfc0, shade = 0x97847f, fold = 0xb9958d;
const sides = [-1, 1], up = [0,1,0], along = [0,0,1], front = [0,0,-1];
const mix = (a,b,t) => a + (b-a) * t;
const sq = x => x*x;
const smooth = (lo,hi,t) => THREE.MathUtils.smoothstep(t,lo,hi);
const ridge = t => Math.exp(-t*t);
const ripple = (p, x, y, t, f) => .93 + .07 * Math.sin(f * 3 + 9*t) + .025 * Math.sin(15*f - 4*t);

// The long nails reach outside the beam. A small patch of reflected sky
// slides across them as the wrist turns; scratches stay stuck to the horn.
// A stripe spanning the whole sky drew a white loop around every knuckle.
function listenerHide() {
  const mat=hide(.3), base=mat.onBeforeCompile;
  mat.customProgramCacheKey=()=>'L7-horn-grain';
  mat.onBeforeCompile=shader=>{
    base(shader);
    shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      float polish = 1. - smoothstep(.14, .18, vFinish);
      vec3 sky = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix);
      float grain = .64 * (mottling - .76) + .36 * (sampledDiffuseColor.r - .76);
      float gloss = smoothstep(-.105, .086, grain);
      float glint = smoothstep(.924, .997, dot(sky, vec3(-.53, .65, .544)) + .14 * grain);
      float pane = smoothstep(.76, .99, dot(sky, vec3(.64, .715, -.28)) + .22 * grain);
      float edge = 1. - saturate(dot(normal, geometryViewDir));
      vec3 fill = mix(skinSky, vec3(skinSky.g), .87);
      reflectedLight.indirectSpecular += polish * fill *
        (.023 + .084 * max(sky.y, 0.) + .31 * edge * edge * edge
          + (.23 + .77 * gloss) * (.88 * glint + .35 * pane));
    `);
  };
  return mat;
}

function back(body, mat) {
  const b = sculpt(body, mat, 'Listener • rib cage and pelvis');
  b.sweep([[0,.04,-.465,.053,.061],[0,.053,-.385,.147,.16],
    [0,.087,-.255,.194,.204],[0,.113,-.11,.184,.221],
    [0,.164,.069,.141,.174],[0,.167,.207,.106,.118],
    [0,.138,.306,.137,.124],[0,.085,.437,.125,.113],[0,.061,.5,.018,.028]],
    (t,x,y) => y < -.35 ? shade : y < .09 ? 0xb4a39c : skin, {
      sides: 32, steps: 7, plane: along, tiles: 3,
      shape(p,x,y,t) {
        const rings = Math.sin((p.z + .06*y) * 97) * Math.sin(Math.PI * t);
        const spine = Math.exp(-sq(x*5)) * Math.max(y,0);
        p.x *= 1 + rings * .065;
        p.y += rings * (.012 + .004 * y) + spine * .026;
        return .87 + rings * .15 + spine * .21;
      },
    });
  for (let i=0; i<13; i++) {
    const z = -.31 + i*.055;
    const y = .363 - .64*sq(z+.013) - .047*Math.max(0, (z-.1)/.25);
    b.oval(0,y,z,.029,.027,.034,skin,.43,8);
  }
  for (const s of sides) {
    b.sweep([[s*.055,.275,-.098,.012],[s*.126,.275,-.195,.046],
      [s*.182,.188,-.286,.079],[s*.174,.065,-.322,.061],[s*.09,-.045,-.342,.015]],
      light,{sides:12,steps:3,shape:ripple});
    b.sweep([[s*.026,.253,-.23,.012],[s*.075,.188,-.328,.026],
      [s*.16,.105,-.36,.033],[s*.183,.06,-.332,.01]],skin);
    b.sweep([[s*.044,.221,.186,.013],[s*.079,.227,.289,.042],
      [s*.136,.114,.368,.071],[s*.132,.042,.345,.017]],skin,{shape:ripple});
  }
  b.build();
}

// Roll the membrane itself up into each ridge. The width is measured
// across the cup, where one section is about .62 of a half-width tall.
// Curves are sampled once during construction, never on animation frames.
function earFold(path) {
  const points=Array.from({length:8*(path.length-1)+1},(_,i)=>profile(path,i/8,3));
  return (section,u)=>{
    let d=12;
    for(const [row,x,r] of points)
      d=Math.min(d,(sq(.62*(section-row))+sq(u-x))/sq(r));
    return Math.exp(-d);
  };
}

function pinna(head, s, mat) {
  const joint = pivot(head, 'Listener ear '+s, s*.092,.034,.017);
  const e = sculpt(joint, mat, 'Listener • folded ear '+s);
  // The rim folds back on itself. The cartilage and branching vessels
  // below are pinned to this same cup, even when the ears turn apart.
  const flesh = palette([0,0x361618],[.21,0x9b4740],[.43,0xd57a6a],
    [.68,0xf4ac94],[.88,0xeec4ab],[1,0xc49e92]);
  const curl=earFold([[1.31,-.34,.09],[1.78,.02,.18],[2.31,.16,.2],
    [2.86,.11,.16],[3.28,-.13,.155],[3.45,-.45,.12],[3.39,-.64,.07]]);
  const fork=earFold([[2.04,.07,.13],[2.8,.32,.17],[3.52,.39,.15],
    [4.09,.21,.16],[4.5,-.09,.12],[4.67,-.41,.07]]);
  const ledge=earFold([[1.95,-.55,.08],[2.25,-.32,.145],[2.58,-.29,.13],
    [2.81,-.44,.1],[2.87,-.61,.065]]);
  const cup = e.sweep([[s*.013,-.059,.009,.009,.007],
    [s*.034,-.045,.006,.043,.018],[s*.056,-.015,.009,.059,.024],
    [s*.071,.023,.01,.072,.027],[s*.094,.069,.019,.088,.025],
    [s*.128,.11,.032,.092,.019],[s*.156,.145,.044,.079,.016],
    [s*.19,.169,.051,.055,.012],[s*.214,.181,.053,.022,.008],
    [s*.222,.182,.055,.001,.001]],
    (t,x,y) => y<0 ? fold : flesh(.46 + .43*x*x + .17*t
      - .61*ridge((t-.313)*6.4)*ridge((s*x+.42)*2)
      + .086*ridge((t-.61)*7)*ridge((s*x-.03)*2.1)), {
      plane:up, sides:64, steps:7, rough:t=>.29+.064*t, sampleSurface:true,
      shape(p,x,y,t) {
        const u=s*x, w=Math.sin(t*Math.PI), lip=ridge((Math.abs(u)-.856)*7);
        const furrow=Math.sin(28*t+u*3.2+Math.sin(10*t+u*5))+.46*Math.cos(47*t+5*u+s*.32);
        const canal=ridge((t-.313)*7.6)*ridge((u+.44)*2.9);
        const row=t*9+.098*furrow+s*.048, q=u+.026*Math.sin(t*19+s);
        const relief=y>0&&row<5.4 ? smooth(0,.45,y) * (
          1-(1-curl(row,q))*(1-.77*fork(row,q))+.73*ledge(row,q)) : 0;
        p.z += w*(.028*(1-x*x) - .027*x*x + .024*canal + .0042*furrow
          - .017*lip*(.86+.14*u)) - .008*ridge((t-.826)*9) - .016*relief;
        p.x += s*w*(.008*x*x*Math.sin(21*t+.27*s)+.009*ridge((t-.48)*15));
        p.y += w*(.011*u*u*Math.sin(t*15+u)+.006*u) + .009*s*t*t;
        return .83+.115*lip+.086*furrow-.48*canal+.23*relief+.048*Math.cos(t*41-7*u);
      },
    });
  // Interpolate in the folded surface's coordinates, not across empty
  // space between two points on the skin. Submerge most of each vein.
  function vein(path,color) {
    const points=Array.from({length:(path.length-1)*7+1},(_,i)=>{
      const [row,u,r]=profile(path,i/7,3);
      const [x,y,z]=cup(row,Math.acos(s*u));
      return [x,y,z+r*.54,r];
    });
    e.sweep(points,color,{sides:5,steps:1,rough:.39,axis:along});
  }
  vein([[3.7,.24,.0003],[4.43,.48,.0013],[5,.45,.0011],[5.51,.23,.00095],
    [6.15,.34,.00076],[6.64,.23,.00054],[7.73,.35,.0001]],0xb16658);
  vein([[5.51,.23,.0009],[5.78,.02,.0008],[6.12,-.06,.0005],[6.49,-.44,.0001]],0xc67c6e);
  vein([[4.43,.48,.00095],[4.8,.59,.0007],[5.03,.71,.0001]],0xb06256);
  vein([[5.8,.02,.00065],[5.51,-.17,.00058],[5.29,-.49,.00014]],0xbe6d62);
  vein([[6.15,.34,.00072],[6.52,.54,.00042],[7.01,.69,.0001]],0xbc7363);
  e.build();
  return joint;
}

const enamel=palette([0,0x5c3027],[.23,0x94664e],[.42,0xd8b586],[.74,0xf1dfb9],[1,0xe4d5ad]);
function fang(b,x,y,z,r,h,dx,dz,wear=0) {
  const bow=r*(.47+.21*Math.sin(x*126+z*71));
  b.sweep([[x-.08*dx,y-.31*h,z+.001,r*.64],[x,y+.068*h,z,r],
    [x+.19*dx,y+.42*h,z-bow,r*.77],[x+.59*dx,y+.78*h,z+.37*dz-bow*.65,r*(.36+.13*wear)],
    [x+dx,y+h,z+dz,r*(.025+.32*wear)]],(t,u,v)=>enamel(t+.05*v-.06*wear),
    {sides:10,steps:2,rough:t=>.204-.03*t+.04*wear,
      shape(p,u,v,t,f) {
        const chip=wear*smooth(.7,1,t);
        p.y+=r*chip*(.36*u-.12*v);
        return .93+.066*Math.cos(4*f+1.7*t+x*137)-.21*chip;
      }});
}

// Angle around the blind crown, then radius, length, inward hook,
// backsweep and root drop in millimetres, and wear at the tip. Leave
// a notch at the centre; the two rows have grown and worn differently.
const upperTeeth=[
  [-1.32,4.2,15,7,3,1.2,.66],[-1.17,4.8,22,9,4,2.2,.05],[-1.05,5.3,24,7,7,1,.23],
  [-.89,5.8,35,10,8,3.7,0],[-.745,4.9,23,6,5,1.4,.65],[-.579,7.2,48,11,10,2.7,0],
  [-.39,5.9,35,5,11,1.3,.1],[-.251,4.6,21,-1,6,2.5,.77],[-.115,6.1,31,6,9,.6,.1],
  [.132,6.5,37,4,11,1,0],[.289,4.9,28,6,7,3,.2],[.438,6.4,43,3,9,1.3,0],
  [.61,6.7,39,11,13,3.4,.19],[.749,4.9,18,4,5,1.1,.91],[.904,5.6,30,8,9,2.6,.07],
  [1.06,4.9,28,11,6,2,0],[1.219,4.3,17,6,4,1.2,.56],[1.345,4.1,18,7,5,1.9,.17],
];

function skull(head, mat, jaw, halves) {
  const name='Listener • blind crown, upper palate and fangs';
  const b = sculpt(head, mat, name);
  // Continue the skull around the gum and back into the palate. These
  // first three sections replace the cylinders formerly on each root.
  const mask=palette([0,0x441916],[1.1,0x88473c],[2,0xb8796a],[3,0xc28c7d],
    [4.5,0xc4a699],[6.6,0xcdbaad],[9.16,0xdecfc1],[11,0xb8a398]);
  const surface=b.sweep([[0,.019,-.012,.08,.11],[0,.012,-.013,.093,.123],
    [0,.0125,-.013,.099,.13],[0,.018,-.013,.103,.131],[0,.024,-.014,.107,.13],
    [0,.039,-.012,.118,.133],[0,.059,-.009,.125,.134],
    [0,.082,.001,.129,.13],[0,.11,.013,.121,.121],
    [0,.143,.022,.101,.102],[0,.169,.029,.062,.067],[0,.182,.034,.003,.003]],
    t=>mask(11*t),{plane:up,sides:144,steps:5,tiles:2,rough:t=>.222+.119*t,
      sampleSurface:true,startCap:false,
      shape(p,x,y,v,f) {
        const row=v*11, t=Math.max(0,(row-3)/8);
        const a=Math.atan2(x,y), u=Math.abs(a);
        const arch=(1-t)**2.8, muzzle=ridge((t-.16)*5.6);
        const furrow= ridge((u-.74-.56*t-.047*Math.sin(20*t))*10);
        const muscle= ridge((u-1.12-.38*t)*4.7);
        const crimp=Math.cos(32*a+.55+1.74*Math.sin(18*t+a*4))*ridge((row-3.72)*.94);
        const drape=Math.cos(u*37-18*t+1.43*Math.sin(t*19+u*4))*muscle*muzzle;
        const nasal=ridge((u-.117)*21)*ridge((t-.344)*16);
        const archway=ridge((u-.33)*4)*ridge((t-.395+.137*u)*14);
        let swell=0,drop=0;
        if(row<5.6&&u<1.6) for(const [angle,r,,,,sag] of upperTeeth) {
          const root=ridge((a-angle)/(.011*r));
          swell+=root;
          drop+=root*sag*.001;
        }
        const shoulder=swell*ridge((row-2.4)*.83);
        const scallop=ridge((row-1.4)*1.03);
        const notch=ridge(a*14);
        p.y += (-.055*x*x-.019*muscle+.0015*Math.cos(12*a+.55)+.0012*Math.sin(17*a))*arch
          + (.003*notch-drop)*scallop + .0016*crimp*t;
        p.z += (-.0065*y**5+.0016*Math.sin(28*a))*arch - .007*muzzle*y**5
          + .014*furrow*muzzle + .0045*nasal + .005*archway - .0039*shoulder*y
          - .0023*crimp - .005*drape - .0019*Math.cos(8*f-11*t);
        p.x *= 1 + .086*muscle*muzzle + .046*drape - .105*furrow*muzzle
          + .012*Math.sin(14*f+11*t) + .009*Math.cos(7*f-24*t) + .036*shoulder;
        return .86-.38*furrow*muzzle+.14*crimp+.145*drape-.53*nasal
          -.094*archway-.17*x*x+.056*Math.sin(f*7+t*15)-.1*arch+.16*shoulder-.18*scallop*swell;
      },
    });
  // The two breathing slits sit in dimples rather than circles on top
  // of the face. Follow the actual triangulated surface under the slits.
  for(const s of sides) {
    const slot=Array.from({length:9},(_,i)=>{
      const u=i/8, a=s*(.096+.043*u+.006*Math.sin(4*u));
      const [x,y,z]=surface(5.58+.35*u,Math.PI/2-a);
      return [x,y,z-.00033,.00019+.0013*Math.sin(Math.PI*u)];
    });
    b.sweep(slot,0x311c1d,{plane:up,sides:8,steps:1,rough:.66});
  }
  for(const [i,[a,r,len,hook,back,,wear]] of upperTeeth.entries()) {
    // Root and saliva both follow the finished geometry, including wear.
    const s=Math.sign(a), dx=-s*hook*.001, dz=back*.001;
    const [x,y,z]=surface(1.25,Math.PI/2-a);
    fang(b,x,y,z,r*.001,-len*.001,dx,dz,wear);
    if([2,5,6,10,12].includes(i)) {
      const end=y-len*.001, d=end-(len>37?.057:.034)-s*.012, tip=z+dz;
      b.sweep([[x+dx*.87,end+.004,tip-.003,.00095],[x+dx,end,tip,.00051],
        [x+dx+.001*s,end-.009,tip+.002,.00035],[x+dx-.003*s,d+.009,tip+.008,.00027],
        [x+dx-.004*s,d+.004,tip+.009,.00087],[x+dx-.004*s,d+.0017,tip+.009,.00158],
        [x+dx-.004*s,d,tip+.009,.00022]],0xa08a7e,{sides:7,steps:2,rough:.13});
    }
  }
  lining(head,mat,b,name,jaw,halves);
}

// The ceiling rolls into a dark, recessed throat. The floor of the
// mouth follows the common jaw; each stretchy cheek follows its own
// half of the split. Keep these surfaces in the crown's single draw.
function lining(head,mat,b,name,jaw,halves) {
  const indices=[],weights=[];
  function follow(joint,w) {
    indices.push(0,joint,0,0);
    weights.push(1-w,w,0,0);
  }
  const palate=palette([0,0x070305],[.23,0x130709],[.49,0x472122],[.71,0x693331],[.9,0x8d4e47],[1,0xac6e62]);
  // Sweep towards -Z with the sections facing back: the lit side is
  // the inside of the funnel, not an end cap behind the top teeth.
  b.sweep([[0,-.041,.043,.01,.009],[0,-.045,.016,.052,.04],
    [0,-.047,-.038,.089,.063],[0,-.043,-.079,.091,.061],
    [0,-.039,-.128,.085,.053]],palate,{
      plane:along,sides:56,steps:13,endCap:false,rough:t=>.74-.5*smooth(.16,.78,t),
      shape(p,x,y,t,f) {
        const bands=Math.sin(48*t+3.2*Math.abs(x)+.59*Math.cos(5*f+17*t));
        const end=smooth(.54,1,t), lower=smooth(-.07,.86,-y);
        const roll=smooth(.05,.43,t)*(1-smooth(.82,1,t))*(.5+.5*bands);
        const seam=ridge(11*x)*smooth(.35,.8,y);
        p.z+=end*(.063*x*x-.011+.036*lower)-.0027*roll;
        p.y+=end*(.009-.035*x*x)*Math.max(0,y)-(.0068*roll-.0021*seam)*y;
        p.x*=1-.065*roll+.011*Math.sin(f*9+11*t);
        follow(1,lower*smooth(.05,.86,t));
        return (.11+.85*smooth(.18,.9,t))*(.72+.56*roll-.27*seam);
      },
    });
  const inside=palette([0,0x381619],[.26,0x78413d],[.46,0xbc796e],
    [.55,0xd59283],[.71,0xd5ad9b],[1,0xb59b90]);
  // Cross the cheek from the back of the skull to the corner of the
  // mouth. Sink the bottom of each pleat into the actual outer gum in
  // the bind pose, then give it the same bone as that row of teeth.
  for(const [i,s] of sides.entries()) {
    const hinge=halves[i], rim=mandible(hinge,mat,s);
    b.sweep([[s*.072,-.017,.061,.016,.029],[s*.085,-.013,.02,.028,.05],
      [s*.095,-.016,-.023,.029,.058],[s*.093,-.015,-.057,.022,.051],
      [s*.082,-.017,-.085,.014,.04],[s*.073,-.02,-.103,.01,.032],
      [s*.067,-.026,-.113,.0015,.022]],
      (t,x)=>inside(.51+.45*s*x+.065*t),{
        plane:front,sides:32,steps:6,rough:t=>.345-.11*t,
        shape(p,x,y,t,f) {
          const foot=smooth(-.48,1,y), w=smooth(-.7,.82,y);
          const [a,h,d]=rim(.43+2.76*t,-Math.acos(s*.79));
          const pull=Math.sin(Math.PI*w), edge=smooth(.47,1,t);
          const cord=37*t+.9*Math.sin(4*f+9*t)+1.6*w+s*.32;
          const taut=Math.cos(cord), crease=ridge((t-.76+.09*w)*19);
          p.x=mix(p.x,hinge.position.x+a,foot)+s*(.0034*taut-.0039*crease-.008*pull)*edge;
          p.y=mix(p.y,jaw.position.y+h-.007,foot);
          p.z=mix(p.z,jaw.position.z+d,foot)-.0028*taut*pull-.005*edge*pull;
          follow(i+2,w);
          return .83+.15*taut-.27*crease-.31*Math.max(0,-s*x)+.07*Math.cos(7*f-10*t);
        },
      });
  }
  const g=b.geometry(), n=g.attributes.position.count, start=n-weights.length/4;
  const ids=new Uint16Array(n*4), blend=new Float32Array(n*4);
  for(let i=0;i<start;i++) blend[i*4]=1;
  ids.set(indices,start*4); blend.set(weights,start*4);
  g.setAttribute('skinIndex',new THREE.BufferAttribute(ids,4));
  g.setAttribute('skinWeight',new THREE.BufferAttribute(blend,4));
  const mesh=new THREE.SkinnedMesh(g,mat);
  mesh.name=name; mesh.castShadow=mesh.receiveShadow=true;
  head.add(mesh);
  head.updateWorldMatrix(true,true);
  mesh.bind(new THREE.Skeleton([head,jaw,...halves]));
  // Cover the whole swept jaw, not just the cheeks in the bind pose.
  mesh.boundingSphere=new THREE.Sphere(new THREE.Vector3(),.29);
}

function bone(parent,name,x,y,z) {
  const joint=new THREE.Bone();
  joint.name=name; joint.position.set(x,y,z); parent.add(joint);
  return joint;
}

// C8–9: each half fans out into a wet trough. Worn molars follow
// the outer lip; a smaller, sharper row curls in towards the tongue.
function mandible(hinge,mat,s) {
  const b=sculpt(hinge,mat,'Listener • mandible '+s);
  const gum=palette([0,0x42171a],[.23,0x894541],[.46,0xb16b60],
    [.68,0xd59584],[.86,0xdbb5a3],[1,0xb1948b]);
  // The rear of the split swings inward as the tips spread. Roll the
  // inner gum under the throat lining, clear of the cheek attachment
  // on the outside. Ease out before the first tooth samples row 2.79.
  const heel=t=>smooth(0,.13,t)*(1-smooth(.23,.38,t));
  const recess=(t,across)=>heel(t)*smooth(-.52,.94,-across);
  // Section, offset across the jaw, width and remaining crown height
  // (radii and heights in mm). The jaw narrows and doubles back at the
  // tip; bring the little incisors round the bend, away from the edge.
  const sockets=[
    [2.94,.46,5.4,9.7],[3.28,.49,5.8,8.3],[3.67,.44,6.5,10.4],
    [4.04,.48,6.1,8.6],[4.41,.49,5.8,9.5],[4.78,.45,5.6,7.1],
    [5.17,.46,5.9,10.2],[5.62,.43,5.3,8.7],[6.1,.32,4.6,6.9],
  ].map(([row,offset,r,h],i)=>[row+.031*Math.sin(i*5+s),offset+.034*Math.cos(i*4+s),
    r*.001,h*.001*(1+.16*Math.sin(i*2.3+s))]);
  const rim=b.sweep([[s*.006,-.001,.048,.01,.018],[s*.009,-.013,.011,.027,.035],
    [s*.006,-.032,-.036,.031,.025],[-s*.003,-.04,-.074,.036,.021],
    [-s*.013,-.049,-.109,.045,.02],[-s*.02,-.056,-.142,.041,.017],
    [-s*.023,-.06,-.164,.024,.013],[-s*.026,-.059,-.174,.003,.002]],
    (t,x,y)=>gum(.46+.16*s*x+.21*y+.09*t+.24*x*x-.29*recess(t,s*x)),
    {plane:front,sides:40,steps:10,sampleSurface:true,rough:t=>.33-.13*smooth(.19,.56,t)+.21*heel(t),
      shape(p,x,y,t,f) {
        const top=smooth(0,.52,-y)*smooth(.13,.41,t)*(1-smooth(.87,1,t));
        const across=s*x, outer=ridge((across-.76)*5.3), inner=ridge((across+.69)*4.7);
        const fold=Math.sin(54*t+2.8*across+1.2*Math.cos(3*f+8*t)+s)*Math.sin(Math.PI*t);
        // Carve the root hollows into the same surface that carries the
        // cheek and the teeth, leaving ridges of tissue between crowns.
        let hollow=0;
        if(top>0) for(const [row,offset] of sockets)
          hollow+=ridge((7*t-row)*6.8)*ridge((across-offset)*5.1);
        const pleat=Math.sin(116*t+4*across+1.8*fold)*ridge(2.4*across);
        const tuck=recess(t,across);
        p.y+=top*(.012*outer+.008*inner-.0024-.0037*hollow+.0014*pleat)+.0015*fold*y
          -.009*tuck*smooth(-.12,.75,-y);
        p.x+=.0019*fold*x+s*.014*tuck;
        return (.88+.11*fold+top*(.12*pleat+.18*outer+.12*inner-.32*hollow))*(1-.87*tuck);
      },
    });
  const ivory=palette([0,0x64362a],[.34,0xa16a50],[.63,0xe1bf91],[.8,0xe9cd9f],[1,0x915e40]);
  for(const [i,[row,offset,r,h]] of sockets.entries()) {
    const t=i/8, [x,y,z]=rim(row,-Math.acos(s*offset));
    const a=x-s*r*(.31+.21*Math.cos(i+s)), d=z+r*.3*Math.sin(3*i+s);
    b.sweep([[x,y-r,z,.65*r],[x,y,z,.93*r],[a,y+.56*h,d,r],
      [a,y+.87*h,d,.88*r],[a,y+h,d,.52*r],[a,y+.72*h,d,.1*r]],ivory,
      {plane:up,sides:10,steps:2,rough:.2,shape(p,u,v,t,f) {
        const notch=Math.cos(3*f+i+s)*smooth(.29,.79,t);
        p.y+=r*(.21*notch+.18*u*s-.12*v)*smooth(.2,.72,t);
        p.z+=r*.1*notch*v;
        return .89+.13*notch;
      }});
    const [u,v,w]=rim(row-.12,-Math.acos(-s*(.6-.17*t*t)));
    fang(b,u,v-.003,w,r*.79,h*(1.28+.25*t),-s*(.007+.004*t),.003+.003*t,
      .43+.26*Math.sin(8*i+s));
  }
  b.build();
  return rim;
}

function mouth(head, mat) {
  const jaw = bone(head,'Listener jaw',0,-.024,.005);
  const halves = sides.map(s=>bone(jaw,'Listener mandible '+s,s*.072,0,0));
  const tongue = pivot(head, 'Listener tongue',0,-.079,-.034);
  const b = sculpt(tongue,mat,'Listener • forked groove and curled tip');
  const taste=palette([0,0x230a0f],[.17,0x74312f],[.33,0xc78e83],[.52,0xe3ab9d],[.83,0xd18a80],[1,0x924e4a]);
  b.sweep([[0,.02,.04,.022,.013],[0,.008,-.034,.042,.021],[.002,-.002,-.074,.045,.022],
    [.009,-.018,-.105,.036,.02],[.012,-.054,-.131,.031,.017],
    [.005,-.094,-.145,.024,.015],[-.015,-.135,-.15,.017,.011],
    [-.044,-.161,-.143,.008,.006],[-.054,-.176,-.136,.001,.001]],
    taste,{sides:44,steps:8,rough:t=>.282-.105*smooth(.17,.42,t),
      shape(p,x,y,t,f,width,depth) {
        const dorsal=smooth(0,.52,-y)*(1-smooth(.68,.99,t));
        const u=x+.045*Math.sin(19*t);
        const groove=ridge(u*6.3), lobes=ridge((Math.abs(u)-.41)*4.9);
        const buds=Math.sin(t*107+6*Math.abs(u)+.74*Math.sin(17*f+7*t));
        const roll=.65*buds+.35*Math.cos(13*f-81*t);
        // The transported depth axis turns from down to back. Sink the
        // centre along it and lift the two banks, not the reverse.
        p.addScaledVector(depth,dorsal*(.009*groove-.0046*lobes+.0013*roll));
        p.addScaledVector(width,x*.0013*roll*Math.sin(Math.PI*t));
        return (.72+.34*t)*(.88+.09*roll+dorsal*(.13*lobes-.45*groove)-.18*x*x);
      },
    });
  b.build();
  return {jaw, halves, tongue};
}

// The muscle bows out below the elbow. Roll the paired cords into the
// same hide as it narrows, rather than laying tubes over the wrist.
function forearm(shin,s,[a,h,d]) {
  const paint = palette([0,fold],[.21,skin],[.4,light],[.65,skin],[.85,0xd4a399],[1,fold]);
  shin.sweep([[0,.017,.021,.026,.031],[0,0,0,.052,.051],
    [s*.013,h*.14,d*.13,.066,.068],[s*.034,h*.31,d*.29,.062,.069],
    [s*.043,h*.5,d*.47,.046,.052],[s*.038,h*.68,d*.66,.032,.038],
    [s*.031,h*.83,d*.81,.028,.031],[a,h*.94,d*.93,.038,.034],
    [a,h,d,.036,.035],[a,h-.014,d-.018,.016,.016]],paint,{
    sides:24,steps:3,rough:.315,
    shape(p,x,y,t,f,u,v) {
      const across = x*s + .26*y*Math.sin(5*t);
      const cord = ridge((across+.37)/.24) + .82*ridge((across-.34)/.21);
      const flex = smooth(.12,.36,t)*(1-smooth(.76,.94,t));
      const at = t+.022*x*s-.013*y;
      const crease = ridge((at-.735)/.021)+.82*ridge((at-.828)/.024);
      const belly = ridge((t-.32)/.19)*Math.cos(3*f*s+4*t);
      const relief = .005*belly + flex*(.006*cord-.002) - .003*crease;
      p.addScaledVector(u,x*relief).addScaledVector(v,y*relief);
      return .93 + .13*belly + .21*flex*(cord-.27) - .31*crease;
    },
  });
}

// The last ring of the palm splits into four loops. Each finger starts
// on its own loop, including the two shared corners of each web. There
// are no caps or intersecting cylinders between the wrist and the nails.
function forepalm(palm,s) {
  const paint = palette([0,fold],[.2,0xdbac9e],[.51,light],[.78,0xe1b4a6],[1,0xbd827a]);
  const path = [[0,.008,.027,.022,.019],[0,0,0,.039,.037],
    [s*.002,-.013,-.023,.048,.034],[s*.005,-.026,-.042,.065,.03],
    [s*.006,-.034,-.058,.078,.025],[s*.006,-.036,-.078,.08,.021]];
  const ring = palm.sweep(path,paint,{
    plane:front,sides:64,steps:3,rough:.29,endCap:false,sampleSurface:true,
    shape(p,x,y,t) {
      // Unwrap each face from the outside edge to the short inner digit.
      const lane = Math.acos(s*x)*4/Math.PI, i = Math.min(3,Math.floor(lane));
      const angle = Math.PI*(lane-i), lobe = Math.sin(angle);
      const spread = smooth(.18,.83,t), split = smooth(.67,1,t);
      const tendon = spread*(1-split);
      const crease = ridge((t-.33-.045*x*s-.018*y)/.043);
      const knuckle = .006+.04*(1.5-i)+.02*Math.cos(angle);
      p.x = mix(p.x,s*knuckle,spread);
      p.y = mix(p.y-y*(.009*lobe*lobe*tendon-.0035*crease),-.036-Math.sign(y)*.021*lobe,split);
      const edge = sq((p.x*s-.006)/.08);
      p.y -= .006*edge*spread;
      p.z += .016*edge*spread + .006*split*(1-lobe);
      return .97 + .24*tendon*lobe - .35*spread*sq(1-lobe) - .26*crease;
    },
  });
  const flesh = palette([0,0xbd827a],[.16,0xedc5af],[.33,0xce9081],[.49,0xe2b9a6],
    [.68,0xc3847c],[.81,0xeab29c],[.93,0x9e6156],[1,0x4b2629]);
  return (i,x,z)=>{
    const k=i-1.5, base=s*(.006+.04*k), joint=mix(base,x,.48);
    const start=-.078+.016*sq(k*.5), reach=t=>mix(start,z,t);
    const rootY=-.036-.006*sq(k*.5);
    palm.sweep([[base,rootY,start,.02,.021],[mix(base,x,.2),rootY,reach(.23),.019,.019],
      [joint,-.039,reach(.44),.021,.021],[mix(base,x,.66),-.047,reach(.62),.015,.016],
      [mix(base,x,.83),-.051,reach(.8),.014,.015],[x,-.049,z+.008,.022,.021],
      [x,-.045,z-.003,.019,.018],[x,-.045,z+.003,.012,.012]],flesh,{
      plane:front,sides:16,steps:3,startCap:false,endCap:false,rough:t=>.32-.075*smooth(.36,.78,t),
      shape(p,u,v,t) {
        if (t<.3) {
          // Ease out of the arch over the first joint. Each loop takes
          // one quarter of the palm's arc on each side of the hand.
          const lane = s>0 ? 3-i : i;
          const angle = (lane*Math.PI+Math.acos(u))*.25;
          const root = ring(path.length-1,v<0 ? -angle : angle);
          const arch = 1-smooth(0,.3,t);
          p.x += (root[0]-base-.02*u)*arch;
          p.y += (root[1]-rootY+.021*v)*arch;
          p.z += (root[2]-start)*arch;
        }
        const at=t+.027*s*u+.014*v;
        const line = ridge((at-.383)/.036)+.85*ridge((at-.568)/.032);
        const cord = ridge(u/.29)*Math.sin(Math.PI*t);
        p.y += v*(.0018*line-.0023*cord);
        return .95 + .18*cord - .31*line - .25*sq(u)*(1-smooth(0,.25,t));
      },
    });
  };
}

function limb(body, s, fore, mat) {
  const label = (fore ? 'fore' : 'hind') + (s<0 ? ' left' : ' right');
  const shoulder = pivot(body, label, s*(fore?.158:.121),fore?.095:.126,fore?-.293:.347);
  const joint = [s*(fore?.199:.19), fore?-.272:-.282, fore?.144:-.17];
  const end = [s*(fore?.036:.015),fore?-.293:-.273,fore?-.404:.37];
  const elbow = pivot(shoulder,label+' bend',...joint), hand = pivot(elbow,label+' wrist',...end);
  const [x,y,z] = joint, [a,h,d] = end;
  const top = sculpt(shoulder,mat,'Listener • '+label+' sinew');
  top.sweep([[-s*.043,.047,-.012,.024],[0,0,0,.085],
    [x*.47,y*.36,z*.38,fore?.084:.102],[x*.78,y*.65,z*.71,fore?.059:.074],
    [x*.91,y*.88,z*.91,.044],[x,y,z,.051],[x,-.021+y,z,.021]],skin,{sides:14,steps:3,shape:ripple,tiles:2});
  top.sweep([[s*.026,.013,-.038,.009],[x*.62,y*.34,z*.36-.052,.028],
    [x*.92,y*.68,z*.71-.029,.02],[x+s*.035,y,z,.006]],light,{sides:8});
  top.build();
  const shin = sculpt(elbow,mat,'Listener • '+label+' radius');
  if (fore) forearm(shin,s,end);
  else {
    shin.sweep([[0,.02,0,.027],[0,0,0,.049],[a*.32,h*.24,d*.22,.056],
      [a*.62,h*.61,d*.63,.032],[a*.9,h*.89,d*.91,.023],[a,h,d,.029]],
      (t)=>t<.8 ? skin : fold,{sides:12,steps:3,shape:ripple});
    shin.sweep([[s*.028,0,0,.006],[a*.31+s*.044,h*.3,d*.24,.012],
      [a*.72+s*.025,h*.66,d*.65,.01],[a+s*.019,h,d,.004]],light,{sides:7});
  }
  shin.build();
  const palm = sculpt(hand,mat,'Listener • '+label+' claws');
  const finger = fore && forepalm(palm,s);
  if (!fore) palm.sweep([[0,.016,.01,.017],[0,0,0,.026],[0,-.031,-.027,.046,.029],
    [s*.008,-.045,-.064,.069,.02],[s*.009,-.046,-.08,.052,.009]],skin,{sides:12});
  const size = fore ? 1 : .7;
  const digits=palette([0,shade],[.27,skin],[.53,light],[.71,fold],[.86,0xd3a595],[1,0x724440]);
  const horn=palette([0,0x8f6250],[.17,0x5e4235],[.34,0x32201b],[.65,0x181315],[1,0x0e0b0e]);
  for (let i=0; i<4; i++) {
    const k = i-1.5, pad = s*k*.035, x = s*(k*.074+.013)*size;
    const z = -(i===0?.119:i===3?.159:.191)*size;
    if (fore) finger(i,x,z);
    else palm.sweep([[0,-.011,-.01,.011],[pad,-.038,-.061,.02],
      [mix(pad,x,.39),-.035,z*.65,.014],[mix(pad,x,.61),-.041,z*.76,.017],
      [mix(pad,x,.84),-.055,z*.87,.013],[x,-.049,z+.006,.021],
      [x,-.045,z-.005,.016]],digits,{sides:8,steps:2,rough:.335,shape:ripple});
    const tip = fore ? (i===0 ? .075 : .147 - .012 * Math.abs(k)) : .042;
    const flare=s*k*tip, bow=fore?.023:.009;
    palm.sweep([[x,-.051,z+.015,.01],[x,-.045,z,.0165,.017],
      [x+flare*.09,-.044+bow*.53,z-tip*.19,.015,.017],
      [x+flare*.21,-.044+bow,z-tip*.45,.011,.014],
      [x+flare*.28,-.044+bow*.61,z-tip*.71,.0075,.011],
      [x+flare*.31,-.049,z-tip*.89,.004,.006],
      [x+flare*.3,-.077,z-tip,.00026]],horn,
      {sides:fore?14:9,steps:2,rough:t=>.112+.09*(1-smooth(0,.31,t)),
        shape:(p,x,y,t,f)=>.86+.14*Math.cos(6*f+t)+.1*y});
  }
  palm.build();
  // Two-link solve in the creature's sagittal plane. Preserve the lateral
  // spread of the joints and counter-rotate the wrist during the plant.
  const len1 = Math.hypot(y,z), len2 = Math.hypot(h,d);
  const rest1 = Math.atan2(-z,-y), rest2 = Math.atan2(-d,-h);
  function reach(down,forward,tilt) {
    const l = Math.min(len1+len2-.0001,Math.max(Math.abs(len2-len1)+.0001,Math.hypot(down,forward)));
    const base = Math.atan2(forward,down), dir = fore ? -1 : 1;
    const upper = base + dir * Math.acos((sq(len1)+sq(l)-sq(len2))/(2*len1*l)) - rest1;
    const lower = base - dir * Math.acos((sq(len2)+sq(l)-sq(len1))/(2*len2*l)) - rest2;
    shoulder.rotation.x = upper;
    elbow.rotation.x = lower-upper;
    hand.rotation.x = tilt-lower;
  }
  return { shoulder, reach, hand, s, fore };
}

export function listener(height) {
  const root = new THREE.Group(), model = pivot(root,'Listener L7'), rest = .56;
  model.scale.setScalar(height);
  const body = pivot(model, 'Listener chest',0,rest,0);
  const neck = pivot(body, 'Listener neck',0,.035,-.354);
  const head = bone(neck, 'Listener head',0,.042,-.225);
  const mat = listenerHide();
  back(body,mat);
  const n = sculpt(neck,mat,'Listener • throat');
  // Seat the neck inside the back of the skull, behind the throat's
  // deepest ring (+.043 from the head), not across the open palate.
  n.sweep([[0,.04,-.166,.061,.07],[0,.036,-.133,.09,.101],[0,.035,-.06,.121,.133],
    [0,.028,.058,.154,.142]],palette([0,0x1d0b10],[.21,shade],[.42,skin]),
    {plane:along,sides:16,steps:4,shape:ripple});
  n.build();
  const {jaw, halves, tongue} = mouth(head,mat);
  skull(head,mat,jaw,halves);
  const ears = sides.map(s=>pinna(head,s,mat));
  const limbs = [true,false].flatMap(front=>sides.map(s=>limb(body,s,front,mat)));
  const legs = limbs.map(l=>l.shoulder);
  const shapes = [{name:'head',joint:head.name,on:head,at:[0,.034,0],ball:[.127,.147,.152]}];
  function animate(phase,t,moving,hunt,search,bite=0,rise=0,low=0) {
    const w = Math.sin(phase), breath = Math.sin(t*2.2);
    moving *= 1-rise;
    body.position.y = rest + .013 * breath + .027 * Math.sin(phase*2)*moving - .052*search*(1-rise) + .47*rise;
    body.rotation.set(.024*Math.sin(t*1.1)+.49*bite+1.04*rise,0,w*.055*moving + Math.sin(t*.8)*.023*(1-moving));
    // Sink between the planted claws before solving the limbs. Counter
    // the neck dip so the mouth stays level and the tongue clears the floor.
    body.position.y = mix(body.position.y, .36 + .006 * breath, low);
    body.rotation.x *= 1 - .8 * low;
    body.rotation.z *= 1 - .8 * low;
    head.rotation.set(.68*low, 0, (.51 + .045*Math.sin(t*6))*low);
    const gape = .14 + .063*breath + .12*hunt + (.375+.09*Math.sin(t*13))*bite + .18*rise + .14*low;
    jaw.rotation.x = -gape;
    jaw.scale.setScalar(1);
    halves.forEach((j,i)=> { j.rotation.y = (i? -1:1) * (.16+.32*bite+.037*bite*Math.sin(t*13+i*.6)); });
    tongue.rotation.set(-.25 + .29*bite + .1*Math.sin(t*7) + .64*low,.084*Math.sin(t*4.7),.12*Math.sin(t*5.2));
    for (const {shoulder,hand,s,fore,reach} of limbs) {
      const sign = s * (fore?1:-1), lift = Math.max(0,Math.cos(phase)*sign) * moving;
      const down = body.position.y + shoulder.position.y - .08
        + shoulder.position.x*body.rotation.z - shoulder.position.z*body.rotation.x;
      const lead = (fore?.26:-.20)+w*sign*.208*moving;
      if (rise>0) {
        // Solve relative to the pitched chest. Keep the hind claws on
        // the tile; tuck the front pair, then unfold them over the lip.
        const pitch = body.rotation.x, cs = Math.cos(pitch), sn = Math.sin(pitch);
        const over = THREE.MathUtils.smoothstep(rise,.82,1);
        const y = body.position.y + shoulder.position.y*cs - shoulder.position.z*sn + shoulder.position.x*body.rotation.z;
        const plant = .08 + .106*lift + (fore ? 1.14*rise : 0);
        const forward = fore ? mix(lead,-.22,rise) + .69*over : mix(lead,-.05,rise);
        reach((y-plant)*cs+forward*sn, forward*cs-(y-plant)*sn, -pitch-.35*lift);
        shoulder.rotation.z = hand.rotation.y = 0;
      } else if (fore && bite>0) {
        // Reach around the muzzle below the cupped ears, hooks inward.
        reach(mix(down,.19,bite),mix(lead,.15,bite),.38*bite);
        shoulder.rotation.z = -.4*s*bite;
        hand.rotation.y = .94*s*bite;
      } else {
        reach(down-.106*lift,lead,-.35*lift);
        shoulder.rotation.z = 0;
        hand.rotation.y = 0;
      }
    }
  }
  function resetPose() {
    for (const j of [neck,...ears]) j.rotation.set(0,0,0);
    animate(0,0,0,0,0);
  }
  resetPose();
  return { root, mat, body, neck, head, jaw, ears, legs, shapes, animate, resetPose, stride: .94 };
}

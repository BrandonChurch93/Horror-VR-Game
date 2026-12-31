import * as THREE from 'three';
import { hide, palette, pivot, sculpt } from './sculpt.js';

// L7. One metre high, facing -Z. The ridges under the hide are part of
// the silhouette, as are the folds of the ears and the hooks on the toes.
const skin = 0xcabbaf, light = 0xdecfc0, shade = 0x97847f, fold = 0xb9958d;
const sides = [-1, 1], up = [0,1,0], along = [0,0,1], front = [0,0,-1];
const mix = (a,b,t) => a + (b-a) * t;
const sq = x => x*x;
const smooth = (lo,hi,t) => THREE.MathUtils.smoothstep(t,lo,hi);
const ridge = t => Math.exp(-t*t);
const ripple = (p, x, y, t, f) => .93 + .07 * Math.sin(f * 3 + 9*t) + .025 * Math.sin(15*f - 4*t);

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

function pinna(head, s, mat) {
  const joint = pivot(head, 'Listener ear '+s, s*.092,.034,.017);
  const e = sculpt(joint, mat, 'Listener • folded ear '+s);
  // The rim folds back on itself. The cartilage and branching vessels
  // below are pinned to this same cup, even when the ears turn apart.
  const flesh = palette([0,0x482527],[.21,0x97524c],[.43,0xcf857b],
    [.68,0xe3a69a],[.88,0xecd0b9],[1,0xc49e92]);
  const cup = e.sweep([[s*.013,-.059,.009,.009,.007],
    [s*.034,-.045,.006,.043,.018],[s*.056,-.015,.009,.059,.024],
    [s*.071,.023,.01,.072,.027],[s*.094,.069,.019,.088,.025],
    [s*.128,.11,.032,.092,.019],[s*.156,.145,.044,.079,.016],
    [s*.19,.169,.051,.055,.012],[s*.214,.181,.053,.022,.008],
    [s*.222,.182,.055,.001,.001]],
    (t,x,y) => y<0 ? fold : flesh(.43 + .47*x*x + .18*t
      - .59*ridge((t-.313)*6.4)*ridge((s*x+.42)*2)), {
      plane:up, sides:48, steps:5, rough:.345, sampleSurface:true,
      shape(p,x,y,t) {
        const u=s*x, w=Math.sin(t*Math.PI), lip=ridge((Math.abs(u)-.856)*7);
        const furrow=Math.sin(28*t+u*3.2+Math.sin(10*t+u*5))+.46*Math.cos(47*t+5*u);
        const canal=ridge((t-.313)*7.6)*ridge((u+.44)*2.9);
        p.z += w*(.028*(1-x*x) - .028*x*x + .021*canal + .005*furrow
          - .019*lip*(.86+.14*u)) - .008*ridge((t-.826)*9);
        p.x += s*w*(.008*x*x*Math.sin(21*t+.27*s)+.009*ridge((t-.48)*15));
        p.y += w*(.011*u*u*Math.sin(t*15+u)+.006*u) + .009*s*t*t;
        return .79+.14*lip+.092*furrow-.41*canal+.049*Math.cos(t*41-7*u);
      },
    });
  function trace(path,color,rough=.36,vein=false) {
    const points=[];
    for(let i=1;i<path.length;i++) {
      const a=path[i-1], d=path[i];
      const n=Math.ceil(4*(Math.abs(d[0]-a[0])+Math.abs(d[1]-a[1])));
      for(let j=i===1?0:1;j<=n;j++) {
        const u=j/n, p=cup(mix(a[0],d[0],u),Math.acos(s*mix(a[1],d[1],u)));
        const r=mix(a[2],d[2],u);
        p[2] += r*(vein?.31:.27);
        points.push([...p,r]);
      }
    }
    e.sweep(points,color,{sides:vein?5:9,steps:1,rough,axis:[0,0,1]});
  }
  trace([[1.35,-.21,.001],[1.9,.14,.008],[2.48,.19,.009],
    [3.1,.02,.008],[3.38,-.24,.008],[3.57,-.52,.003]],0xda9e90);
  trace([[2.55,.19,.008],[3.39,.41,.007],[4.27,.16,.005],
    [4.68,-.11,.005],[4.84,-.36,.001]],0xe0a494);
  trace([[2.05,-.5,.001],[2.29,-.37,.007],[2.55,-.41,.009],[2.87,-.68,.001]],fold);
  trace([[2.28,-.32,.001],[2.71,-.31,.007],[3.01,-.4,.006],[3.17,-.5,.0005]],0x482227,.6);
  trace([[3.7,.24,.001],[4.43,.48,.0015],[5,.45,.0011],[5.51,.23,.0009],
    [6.15,.34,.0007],[6.64,.23,.00046],[7.73,.35,.0001]],0xaa5e59,.46,true);
  trace([[5.4,.28,.0009],[5.78,.02,.0008],[6.12,-.06,.0005],[6.49,-.44,.0001]],0xb66e69,.44,true);
  trace([[4.39,.45,.0009],[4.8,.59,.0007],[5.03,.71,.0001]],0x9a5652,.44,true);
  e.build();
  return joint;
}

const enamel=palette([0,0x6e463c],[.27,0xb9926c],[.53,0xe4cc9f],[1,0xf3e3bf]);
function fang(b,x,y,z,r,h,dx,dz) {
  b.sweep([[x,y-.13*h,z+.002,r*.77],[x,y+.11*h,z,r],
    [x+.13*dx,y+.45*h,z-.003,r*.74],[x+.57*dx,y+.79*h,z+.3*dz-.002,r*.35],
    [x+dx,y+h,z+dz,.00014]],enamel,{sides:9,steps:2,rough:.185});
}

// From the centre of the upper lip to either corner of the smile.
function lip(a) {
  const x = Math.sin(a), f = Math.cos(a);
  return [.098*x, .016-.055*x*x+.0036*Math.cos(a*36+.55)+.0014*Math.sin(17*a),
    -.013-.127*f-.0065*f**5+.0021*Math.sin(43*a)];
}

function skull(head, mat, jaw, halves) {
  const name='Listener • blind crown, upper palate and fangs';
  const b = sculpt(head, mat, name);
  const mask=palette([0,0x9e665e],[.084,0xc49383],[.19,0xc4a699],
    [.45,0xcdbaad],[.77,0xdecfc1],[1,0xb8a398]);
  const surface=b.sweep([[0,.016,-.013,.098,.127],[0,.024,-.014,.107,.13],
    [0,.039,-.012,.118,.133],[0,.059,-.009,.125,.134],
    [0,.082,.001,.129,.13],[0,.11,.013,.121,.121],
    [0,.143,.022,.101,.102],[0,.169,.029,.062,.067],[0,.182,.034,.003,.003]],
    mask,{plane:up,sides:112,steps:6,tiles:2,rough:t=>.265+.076*t,
      sampleSurface:true,startCap:false,
      shape(p,x,y,t,f) {
        const a=Math.atan2(x,y), u=Math.abs(a), edge=lip(a);
        const arch=(1-t)**2.8, muzzle=ridge((t-.16)*5.6);
        const furrow= ridge((u-.74-.56*t-.047*Math.sin(20*t))*10);
        const muscle= ridge((u-1.12-.38*t)*4.7);
        const crimp=Math.cos(36*a+.55+1.36*Math.sin(18*t+a*4))*ridge((t-.071)*8);
        const drape=Math.cos(u*37-18*t+1.43*Math.sin(t*19+u*4))*muscle*muzzle;
        const nasal=ridge((u-.117)*21)*ridge((t-.344)*16);
        const archway=ridge((u-.33)*4)*ridge((t-.395+.137*u)*14);
        p.y += (edge[1]-.016)*arch - .021*muscle*arch + .0025*crimp*t;
        p.z += (edge[2]+.013+.127*y)*arch - .007*muzzle*y**5
          + .014*furrow*muzzle + .0045*nasal + .005*archway
          - .0034*crimp - .005*drape - .0022*Math.cos(8*f-11*t);
        p.x *= 1 + .086*muscle*muzzle + .046*drape - .105*furrow*muzzle
          + .012*Math.sin(14*f+11*t) + .009*Math.cos(7*f-24*t);
        return .86-.38*furrow*muzzle+.14*crimp+.145*drape-.53*nasal
          -.094*archway-.17*x*x+.056*Math.sin(f*7+t*15)-.1*arch;
      },
    });
  // The two breathing slits sit in dimples rather than circles on top
  // of the face. Follow the actual triangulated surface under the slits.
  for(const s of sides) {
    const slot=Array.from({length:9},(_,i)=>{
      const u=i/8, a=s*(.096+.043*u+.006*Math.sin(4*u));
      const [x,y,z]=surface(2.58+.35*u,Math.PI/2-a);
      return [x,y,z-.00033,.00019+.0013*Math.sin(Math.PI*u)];
    });
    b.sweep(slot,0x311c1d,{plane:up,sides:8,steps:1,rough:.66});
    const gum=palette([0,0xc5a398],[.48,0xb98879],[.84,0x88554d],[1,0x4e2626]);
    for(let i=0;i<9;i++) {
      const a=s*([.087,.235,.406,.582,.754,.91,1.061,1.205,1.333][i]+.013*Math.sin(i*9+s));
      const [x,y,z]=lip(a);
      const len=[.033,.024,.042,.054,.027,.036,.029,.02,.017][i]*(1+.12*Math.sin(i*7+s));
      const r=(i===3?.0074:.00565)*(1+.13*Math.cos(i*3+s));
      const dx=-s*(.002+.009*Math.sin(a*a+.12))+.0026*Math.sin(27*a);
      const dz=.005+.007*Math.cos(a);
      b.sweep([[x*1.07,y+.023,z+.015,.003],[x*1.02,y+.011,z+.007,r*1.81],
        [x,y+.002,z+.005,r*1.47],[x,y-.003,z+.003,r*.95]],
        gum,{sides:10,steps:3,rough:.28,shape:ripple});
      fang(b,x,y,z+.003,r,-len,dx,dz);
      if(i===3 || i===(s<0?6:1)) {
        const end=y-len, d=end-(i===3?.06:.034)-s*.014;
        b.sweep([[x+dx,end+.006,z+dz-.003,.001],[x+dx,end-.007,z+dz+.001,.00031],
          [x+dx*.91,d+.01,z+dz+.009,.00021],[x+dx*.86,d+.004,z+dz+.01,.00068],
          [x+dx*.86,d+.002,z+dz+.01,.0013],[x+dx*.86,d,z+dz+.01,.00014]],0xb9a798,
          {sides:6,steps:2,rough:.135});
      }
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
  const palate=palette([0,0x090409],[.41,0x12070d],[.73,0x39121b],[.91,0x603032],[1,0x834338]);
  // Sweep towards -Z with the sections facing back: the lit side is
  // the inside of the funnel, not an end cap behind the top teeth.
  b.sweep([[0,-.041,.043,.01,.009],[0,-.045,.016,.052,.04],
    [0,-.047,-.038,.089,.063],[0,-.043,-.079,.091,.061],
    [0,-.039,-.128,.085,.053]],palate,{
      plane:along,sides:56,steps:9,endCap:false,rough:t=>.83-.53*t,
      shape(p,x,y,t,f) {
        const bands=Math.sin(70*t+2*Math.cos(2*f)+.44*Math.cos(5*f+17*t));
        const end=smooth(.45,1,t), lower=smooth(-.07,.86,-y);
        p.z+=end*(.069*x*x-.008+.036*lower);
        p.y+=end*(.006-.033*x*x)*Math.max(0,y)+.004*t*y*bands;
        p.x*=1+.035*t*bands;
        follow(1,lower*smooth(.05,.86,t));
        return (.14+.64*end)*(.86+.22*bands);
      },
    });
  const inside=palette([0,0x33171a],[.27,0x683333],[.43,0x9d635c],
    [.52,0xb58476],[.72,0xc6a496],[1,0xb4968b]);
  for(const s of sides) {
    b.sweep([[s*.062,-.017,.061,.015,.025],[s*.078,-.012,.02,.032,.052],
      [s*.084,-.019,-.023,.037,.071],[s*.085,-.02,-.058,.033,.066],
      [s*.077,-.024,-.083,.026,.059],[s*.063,-.028,-.106,.018,.051],
      [s*.054,-.04,-.122,.008,.035],[s*.049,-.065,-.132,.003,.01]],
      (t,x)=>inside(.5+.5*s*x+.12*t),{
        plane:front,sides:28,steps:5,rough:.32,
        shape(p,x,y,t,f) {
          const w=smooth(-.75,.8,y), outer=s*x;
          const taut=Math.sin(41*t+.74*Math.sin(f*3+18*t)-2*y);
          const crease=ridge((t-.68+.12*y)*16);
          p.x+=s*(.0036*taut-.004*crease-.008*w*t+.012*(1-w)*t);
          p.z-=.0029*taut+.003*outer;
          follow(s<0?2:3,w);
          return .8+.15*taut-.25*crease-.22*Math.max(0,-outer);
        },
      });
  }
  const g=b.geometry(), n=g.attributes.position.count, start=n-weights.length/4;
  const ids=new Uint16Array(n*4), mix=new Float32Array(n*4);
  for(let i=0;i<start;i++) mix[i*4]=1;
  ids.set(indices,start*4); mix.set(weights,start*4);
  g.setAttribute('skinIndex',new THREE.BufferAttribute(ids,4));
  g.setAttribute('skinWeight',new THREE.BufferAttribute(mix,4));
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

function mouth(head, mat) {
  const jaw = bone(head,'Listener jaw',0,-.024,.005);
  const halves = sides.map(s=>{
    const hinge = bone(jaw,'Listener mandible '+s,s*.072,0,0);
    const b = sculpt(hinge,mat,'Listener • mandible '+s);
    const cheek=palette([0,0x562527],[.31,0x98635b],[.5,0xb1887b],[.83,0xcbad9b],[1,0xd5bdac]);
    b.sweep([[s*.006,-.001,.048,.01,.018],[s*.009,-.013,.011,.029,.04],
      [s*.01,-.035,-.036,.032,.032],[-s*.001,-.044,-.079,.032,.028],
      [-s*.014,-.052,-.115,.03,.024],[-s*.028,-.056,-.148,.025,.02],
      [-s*.034,-.058,-.162,.017,.015],[-s*.037,-.055,-.17,.003,.002]],
      (t,x,y)=>cheek(.48+.29*s*x+.31*y),{plane:front,sides:24,steps:4,rough:.315,
        shape(p,x,y,t,f) {
          const tuck=Math.sin(46*t+1.34*Math.cos(3*f+10*t)+s)*Math.sin(Math.PI*t);
          p.y+=.0033*tuck*y;
          p.x+=.0021*tuck*x;
          return .83+.19*tuck+.066*Math.cos(f*5-14*t);
        },
      });
    const row=t=>[s*(.004-.036*t*t),-.015-.024*t,-.025-.131*t];
    const gum=Array.from({length:21},(_,i)=>{
      const [x,y,z]=row(i/20);
      return [x,y-.008,z,.014+.003*Math.sin(2.71*i),.012];
    });
    b.sweep(gum,(t,x)=>s*x<-.45?0x74413a:0xad7369,{plane:front,sides:12,steps:2,rough:.245,shape:ripple});
    for(let i=0;i<11;i++) {
      const t=i/10, [x,y,z]=row(t), h=.017+.005*Math.cos(2.6*i+s)+.007*t;
      fang(b,x,y-.005,z,.0052,h,-s*(.009+.007*t),.005);
      if(i>0) fang(b,x-s*.011,y-.011,z+.005,.0038,h*.84,-s*.014,.003);
    }
    b.build();
    return hinge;
  });
  const tongue = pivot(head, 'Listener tongue',0,-.079,-.034);
  const b = sculpt(tongue,mat,'Listener • forked groove and curled tip');
  const taste=palette([0,0x2c0b10],[.19,0x9d5e5b],[.34,0xe3b4a9],[.68,0xf3ccbe],[1,0xe7ae9b]);
  b.sweep([[0,.026,.026,.025,.016],[0,.007,-.034,.045,.023],[.002,-.003,-.074,.047,.022],
    [.009,-.019,-.108,.037,.02],[.014,-.056,-.135,.031,.017],
    [.01,-.102,-.148,.026,.014],[-.009,-.139,-.155,.018,.011],
    [-.028,-.164,-.151,.009,.006],[-.031,-.177,-.143,.001,.001]],
    taste,{sides:34,steps:5,rough:.224,
      shape(p,x,y,t) {
        const groove=ridge(x*7)*(1-.86*t), papilla=Math.cos(t*109+4*Math.abs(x));
        p.x*=.86+.032*Math.sin(t*57);
        p.x-=.023*t*t;
        p.y-=y*(.006*groove-.0013*papilla);
        p.z+=y*(.006*groove-.0011*papilla);
        return (.69+.39*t)*(.94+.11*papilla-.47*groove);
      },
    });
  b.build();
  return {jaw, halves, tongue};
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
  shin.sweep([[0,.02,0,.027],[0,0,0,.049],[a*.32,h*.24,d*.22,.056],
    [a*.62,h*.61,d*.63,.032],[a*.9,h*.89,d*.91,.023],[a,h,d,.029]],
    (t)=>t<.8 ? skin : fold,{sides:12,steps:3,shape:ripple});
  shin.sweep([[s*.028,0,0,.006],[a*.31+s*.044,h*.3,d*.24,.012],
    [a*.72+s*.025,h*.66,d*.65,.01],[a+s*.019,h,d,.004]],light,{sides:7});
  shin.build();
  const palm = sculpt(hand,mat,'Listener • '+label+' claws');
  palm.sweep([[0,.016,.01,.017],[0,0,0,.026],[0,-.031,-.027,.046,.029],
    [s*.008,-.045,-.064,.069,.02],[s*.009,-.046,-.08,.052,.009]],skin,{sides:12});
  const size = fore ? 1 : .7;
  for (let i=0; i<4; i++) {
    const k = i-1.5, pad = s*k*.035, x = s*(k*.074+.013)*size;
    const z = -(i===0?.119:i===3?.159:.191)*size;
    palm.sweep([[0,-.011,-.01,.011],[pad,-.038,-.061,.018],
      [mix(pad,x,.44),-.04,z*.68,.012],[mix(pad,x,.79),-.057,z*.83,.012],
      [x,-.05,z,.014]],(t)=> t<.4 ? skin : fold,{sides:8});
    const tip = fore ? (i===0 ? .075 : .147 - .012 * Math.abs(k)) : .042;
    palm.sweep([[x,-.051,z+.014,.009],[x,-.045,z,.016],
      [x+s*k*tip*.16,-.039,z-tip*.34,.011],
      [x+s*k*tip*.28,-.051,z-tip*.72,.006],
      [x+s*k*tip*.3,-.077,z-tip,.00045]],(t)=>t<.25 ? 0x55443e : 0x201e21,
      {sides:9,steps:2,rough:.24});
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
  const mat = hide(.3);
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
  function animate(phase,t,moving,hunt,search,bite=0,rise=0) {
    const w = Math.sin(phase), breath = Math.sin(t*2.2);
    moving *= 1-rise;
    body.position.y = rest + .013 * breath + .027 * Math.sin(phase*2)*moving - .052*search*(1-rise) + .47*rise;
    body.rotation.set(.024*Math.sin(t*1.1)+.49*bite+1.04*rise,0,w*.055*moving + Math.sin(t*.8)*.023*(1-moving));
    const gape = .14 + .063*breath + .12*hunt + (.375+.09*Math.sin(t*13))*bite + .18*rise;
    jaw.rotation.x = -gape;
    jaw.scale.setScalar(1);
    halves.forEach((j,i)=> { j.rotation.y = (i? -1:1) * (.16+.32*bite+.037*bite*Math.sin(t*13+i*.6)); });
    tongue.rotation.set(-.25 + .29*bite + .1*Math.sin(t*7),.084*Math.sin(t*4.7),.12*Math.sin(t*5.2));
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
  return { root, body, neck, head, jaw, ears, legs, shapes, animate, resetPose, stride: .94 };
}

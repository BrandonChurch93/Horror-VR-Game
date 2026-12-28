import * as THREE from 'three';
import { complexion, pivot, sculpt } from './sculpt.js';

// L7. One metre high, facing -Z. The ridges under the hide are part of
// the silhouette, as are the folds of the ears and the hooks on the toes.
const skin = 0xcabbaf, light = 0xdecfc0, shade = 0x97847f, fold = 0xb9958d;
const ear = 0xd49084, gum = 0x935e58, throat = 0x10070a, ivory = 0xe1cba8;
const sides = [-1, 1], up = [0,1,0], along = [0,0,1];
const mix = (a,b,t) => a + (b-a) * t;
const sq = x => x*x;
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
  // A concave inner sheet running into a thick rolled helix. The ear
  // canal faces slightly out. Each ear can swivel without its opposite.
  e.sweep([[s*.006,-.054,0,.025,.011],[s*.05,-.024,.009,.054,.026],
    [s*.076,.023,.015,.067,.029],[s*.106,.072,.022,.074,.025],
    [s*.143,.119,.046,.071,.019],[s*.197,.163,.07,.054,.014],
    [s*.231,.184,.074,.026,.009],[s*.25,.193,.067,.002,.002]],
    (t,x,y) => y < 0 ? fold : Math.abs(x) > .83 ? 0xe2b7a8 : t < .32 ? 0xb46760 : ear, {
      plane:up, sides:28, steps:4, rough:.33,
      shape(p,x,y,t) {
        const lip = Math.abs(x) ** 4, cup = (1-sq(x)) * Math.sin(t*Math.PI);
        p.z += .025*cup - .027*lip + .007*Math.sin(t*20+s*x)
          + .004*cup*Math.cos(16*x+s*14*t);
        p.x += s*.006*lip*Math.sin(t*16);
        return .63 + .25*lip + .12*Math.sin(25*t + 2*x) + .10*Math.cos(16*x+s*14*t);
      },
    });
  e.sweep([[s*.005,-.016,-.009,.009],[s*.012,.034,-.018,.018],
    [s*.036,.075,-.017,.013],[s*.076,.119,.017,.011],
    [s*.151,.164,.042,.008],[s*.208,.183,.05,.006],[s*.249,.193,.064,.001]],
    0xe6bbaa, {sides:9, steps:3, rough:.38});
  e.sweep([[s*.026,-.036,-.006,.006],[s*.069,-.004,-.017,.012],
    [s*.08,.036,-.014,.01],[s*.067,.059,-.011,.009],
    [s*.043,.06,-.015,.007],[s*.019,.034,-.024,.003]],0xc9887b,{sides:9,steps:3});
  e.oval(s*.03,.012,-.013,.022,.03,.007,0x6c352f,.34,10);
  e.sweep([[s*.014,-.024,-.029,.006],[s*.04,.002,-.029,.012],
    [s*.025,.023,-.026,.008],[s*.012,.029,-.023,.002]],fold,{sides:9});
  e.build();
  return joint;
}

// The sockets, nostrils and creases follow one scalloped edge. The angle
// runs out from the centre to the back of the upper jaw on either side.
function lip(a) {
  const x = Math.sin(a), f = Math.cos(a);
  return [.096*x, .018-.057*x*x+.0028*Math.cos(a*35+.55),
    -.013-.127*f-.0065*f**5+.0018*Math.sin(43*a)];
}
function skull(head, mat) {
  const b = sculpt(head, mat, 'Listener • blind crown, upper palate and fangs');
  b.sweep([[0,.018,-.013,.096,.127],[0,.029,-.014,.106,.131],
    [0,.052,-.012,.116,.132],[0,.084,.006,.116,.128],
    [0,.132,.024,.102,.109],[0,.163,.034,.069,.073],[0,.182,.042,.006,.009]],
    (t,x,y) => t === 0 ? 0x915958 : t < .11 ? 0xb6877c : t < .24 ? 0xc3a397 : skin, {
      plane:up, sides:80, steps:6, tiles:2, rough:.34,
      shape(p,x,y,t,f) {
        const a = Math.atan2(x,y), arch = (1-t)**3;
        const wrinkle = Math.sin(a*28+1.3*Math.sin(14*t+5*a))+.45*Math.cos(41*a-22*t);
        const crease = Math.exp(-sq((Math.abs(a)-.78-.24*Math.sin(10*t))*11));
        const snarl = (wrinkle*.5 - crease)*arch;
        const bridge = Math.max(0,y)**5;
        p.y += (lip(a)[1]-.018)*arch+.002*Math.sin(13*f+20*t)*arch;
        p.z -= bridge*(.0065+.004*Math.sin(t*16)) + .007*snarl;
        p.x *= 1 + .043*snarl + .009*Math.sin(14*f+11*t);
        return .83+.32*snarl+.056*Math.sin(f*7+t*15)-.15*x*x-.07*arch;
      },
    });
  b.oval(0,-.030,.029,.095,.092,.082,shade);
  // A continuous soft palate. Each ridge recedes from the dental arch
  // towards the neck, even at the shallow corners of the mouth.
  b.oval(0,-.049,-.027,.091,.08,.036,throat,.94,28);
  for (let i=0;i<5;i++) {
    const path = Array.from({length:17},(_,j)=>{
      const a=(j-8)*.194, end=Math.cos(a);
      return [(.083-i*.006)*Math.sin(a),-.079+(.091-i*.011)*end,
        -.03 - (.097-i*.015)*end+.0024*Math.sin(6*a+i),.008*(.45+end),.009];
    });
    b.sweep(path, [0x67322e,0x40201d,0x291115,0x18080c,0x100609][i],
      {sides:8,steps:2,rough:.48+i*.09,axis:[0,0,1]});
  }
  for (const s of sides) {
    b.sweep([[s*.067,.113,-.025,.016],[s*.09,.057,-.049,.039],
      [s*.101,.009,-.062,.029],[s*.091,-.032,-.059,.018],
      [s*.081,-.073,-.025,.009]],0xad9087,{sides:14,steps:4,shape:ripple});
    // Two small holes, inset into a crease. No eyes or eye sockets.
    b.sweep([[s*.014,.041,-.149,.0006],[s*.021,.045,-.153,.0036],
      [s*.026,.049,-.149,.0006]],0xb28b80,{sides:9,steps:3});
    b.sweep([[s*.017,.043,-.155,.0004],[s*.021,.045,-.156,.0017],
      [s*.024,.047,-.154,.0003]],0x2a1213,{sides:7,steps:2,rough:.74});
    for (let j=0;j<4;j++) {
      const d=j*.005;
      b.sweep([[s*(.077+d),-.063,-.037,.002],[s*(.08+d),-.028,-.069,.0053],
        [s*(.077+d),-.002,-.097+d,.006],[s*(.066+d),.024,-.124+d,.0045],
        [s*(.05+d),.048+j*.003,-.126+d,.001]],j%2?0xb58a80:0x8a605c,{steps:4,sides:8,rough:.37});
    }
    for (let i=0; i<8; i++) {
      const a = s*([.144,.322,.509,.711,.887,1.068,1.211,1.366][i]+.012*Math.sin(i*9+s));
      const [x,y,z] = lip(a);
      const len = [.037,.026,.051,.034,.032,.023,.027,.022][i] * (1+.12*Math.sin(i*7+s));
      const thick = (i===2 ? .0073 : .0058)*(1+.15*Math.cos(i*3+s));
      const bend = s*(i===2?.0018:.0054)*Math.cos(i*.55);
      b.sweep([[x,y+.022,z+.014,.005],[x,y+.009,z+.007,thick*1.9],
        [x,y+.001,z+.005,thick*1.5],[x,y-.004,z+.002,thick*.96]],
        t=>t<.45?0xb98b80:t<.8?gum:0x613a34,{sides:11,steps:3,rough:.36,shape:ripple});
      b.sweep([[x,y+.004,z+.002,thick*.6],[x,y-.003,z+.001,thick],
        [x-bend*.24,y-len*.44,z-.002,thick*.72],
        [x-bend*.75,y-len*.83,z+.001,thick*.32],
        [x-bend,y-len,z+.006,.00022]],t=>t<.22?0x92643f:t<.42?0xc2a277:ivory,
        {sides:10,steps:3,rough:.29});
      if (i===2 || i===(s<0?4:1)) {
        const d = len+(i===2?.071:.037)+s*.012;
        b.sweep([[x-bend,y-len+.005,z+.005,.00094],[x-bend,y-len-.012,z+.006,.00032],
          [x-bend*.75,y-d+.013,z+.012,.00024],[x,y-d+.005,z+.013,.00094],
          [x,y-d+.002,z+.013,.0015],[x,y-d,z+.013,.00015]],0xb9a798,
          {sides:6,steps:2,rough:.16});
      }
    }
  }
  b.build();
}

function mouth(head, mat) {
  const jaw = pivot(head,'Listener jaw',0,-.024,.005);
  const halves = sides.map(s=>{
    const hinge = pivot(jaw,'Listener mandible '+s,s*.072,0,0);
    const b = sculpt(hinge,mat,'Listener • mandible '+s);
    b.sweep([[s*.012,.01,.047,.012,.026],[s*.011,-.011,.012,.032,.037],
      [s*.007,-.044,-.035,.034,.026],[-s*.007,-.058,-.09,.032,.022],
      [-s*.024,-.066,-.134,.026,.019],[-s*.038,-.063,-.161,.008,.007]],
      (t,x,y) => s*x<-.3 ? 0xa65953 : skin,{sides:16,steps:3,shape:ripple});
    b.sweep([[s*.01,-.018,.009,.004],[s*.001,-.022,-.042,.015],
      [-s*.007,-.034,-.09,.021],[-s*.032,-.043,-.147,.014],
      [-s*.039,-.056,-.16,.003]],gum,{rough:.34,steps:4,shape:ripple});
    for(let i=0;i<11;i++){
      const t = i/10, x = s*(.006 - t*t*.041), z = -.034-t*.113, y = -.012-.023*t;
      b.sweep([[x,y-.013,z,.007],[x-s*.002,y+.002,z,.0054],
        [x-s*.008,y+.013+.004*Math.sin(i*1.8),z+.002,.0005]],0xc4a47c,{sides:8,rough:.3});
      b.sweep([[x-s*.015,y-.007,z,.004],[x-s*.018,y+.001,z-.001,.005],
        [x-s*.02,y+.004,z-.004,.001]],0x967552,{sides:7,rough:.31});
    }
    b.build();
    return hinge;
  });
  const tongue = pivot(head, 'Listener tongue',0,-.079,-.034);
  const b = sculpt(tongue,mat,'Listener • forked groove and curled tip');
  b.sweep([[0,0,0,.026,.015],[0,-.01,-.037,.042,.023],[.002,-.023,-.085,.038,.021],
    [.009,-.05,-.119,.033,.018],[.012,-.096,-.14,.026,.016],
    [.005,-.139,-.151,.02,.014],[-.013,-.17,-.163,.013,.009],
    [-.028,-.189,-.16,.006,.004],[-.028,-.199,-.149,.0005,.001]],
    (t,x) => Math.abs(x)<.13 && t<.78 ? 0x73433d : 0xcb9991,{
      sides:26,steps:5,rough:.29,
      shape(p,x,y,t) {
        const groove = Math.max(0,1-4*Math.abs(x))*(1-t);
        p.x *= .77+.032*Math.sin(t*57);
        p.x -= .029*t*t;
        p.y += y * .003*groove;
        p.z -= y * .004*groove;
        return (.38+.48*t)*(.9+.14*Math.sin(t*85+4*Math.abs(x))-.2*groove);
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
  const head = pivot(neck, 'Listener head',0,.042,-.225);
  const mat = complexion();
  back(body,mat);
  const n = sculpt(neck,mat,'Listener • throat');
  n.sweep([[0,.04,-.235,.061,.07],[0,.036,-.162,.09,.101],[0,.035,-.06,.121,.133],
    [0,.028,.058,.154,.142]],skin,{plane:along,sides:16,steps:4,shape:ripple});
  n.build();
  skull(head,mat);
  const ears = sides.map(s=>pinna(head,s,mat));
  const {jaw, halves, tongue} = mouth(head,mat);
  const limbs = [true,false].flatMap(front=>sides.map(s=>limb(body,s,front,mat)));
  const legs = limbs.map(l=>l.shoulder);
  const shapes = [{name:'head',joint:head.name,on:head,at:[0,.034,0],ball:[.127,.147,.152]}];
  function animate(phase,t,moving,hunt,search,bite=0) {
    const w = Math.sin(phase), breath = Math.sin(t*2.2);
    body.position.y = rest + .013 * breath + .027 * Math.sin(phase*2)*moving - .052*search;
    body.rotation.set(.024*Math.sin(t*1.1)+.49*bite,0,w*.055*moving + Math.sin(t*.8)*.023*(1-moving));
    const gape = .14 + .063*breath + .12*hunt + (.39+.085*Math.sin(t*13))*bite;
    jaw.rotation.x = -gape;
    jaw.scale.setScalar(1);
    halves.forEach((j,i)=> { j.rotation.y = (i? -1:1) * (.22+.31*bite); });
    tongue.rotation.set(-.25 + .29*bite + .1*Math.sin(t*7),.084*Math.sin(t*4.7),.12*Math.sin(t*5.2));
    for (const {shoulder,hand,s,fore,reach} of limbs) {
      const sign = s * (fore?1:-1), lift = Math.max(0,Math.cos(phase)*sign) * moving;
      const down = body.position.y + shoulder.position.y - .08
        + shoulder.position.x*body.rotation.z - shoulder.position.z*body.rotation.x;
      const lead = (fore?.26:-.20)+w*sign*.208*moving;
      if (fore && bite>0) {
        reach(mix(down,.19,bite),mix(lead,.15,bite),.62*bite);
        shoulder.rotation.z = -.37*s*bite;
        hand.rotation.y = .75*s*bite;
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

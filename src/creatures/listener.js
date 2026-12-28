import * as THREE from 'three';
import { complexion, pivot, sculpt } from './sculpt.js';

// L7. One metre high, facing -Z. The ridges under the hide are part of
// the silhouette, as are the folds of the ears and the hooks on the toes.
const skin = 0xcabbaf, light = 0xdecfc0, shade = 0x97847f, fold = 0xb9958d;
const ear = 0xd68e80, gum = 0x85403d, throat = 0x210d14, ivory = 0xe9d3a3;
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
      plane:up, sides:24, steps:3, rough:.36,
      shape(p,x,y,t) {
        const lip = Math.abs(x) ** 4, cup = (1-sq(x)) * Math.sin(t*Math.PI);
        p.z += .025*cup - .027*lip + .007*Math.sin(t*20+s*x);
        p.x += s*.006*lip*Math.sin(t*16);
        return .73 + .25*lip + .06*Math.sin(25*t + 2*x);
      },
    });
  e.sweep([[s*.005,-.016,-.009,.009],[s*.012,.034,-.018,.018],
    [s*.042,.082,-.022,.014],[s*.09,.134,-.003,.011],
    [s*.154,.17,.026,.009],[s*.216,.188,.045,.006],[s*.251,.194,.065,.002]],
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

function skull(head, mat) {
  const b = sculpt(head, mat, 'Listener • blind crown, upper palate and fangs');
  b.sweep([[0,.006,-.017,.068,.097],[0,.023,-.015,.103,.115],
    [0,.047,-.012,.117,.126],[0,.084,.006,.116,.128],
    [0,.132,.024,.102,.109],[0,.163,.034,.069,.073],[0,.182,.042,.006,.009]],
    (t,x,y) => t < .13 && y > .23 ? fold : t < .24 ? 0xc6aba0 : skin, {
      plane:up, sides:40, steps:5, tiles:2, rough:.36,
      shape(p,x,y,t,f) {
        const snarl = Math.sin(f*16 + 1.2*Math.sin(t*13)) * (1-t)**3;
        const bridge = Math.max(0,y) ** 5;
        p.y -= .042 * x*x * (1-t)**3;
        p.z -= bridge * (.012 + .004 * Math.sin(t*16)) + .01 * snarl;
        p.x *= 1 + .045 * snarl;
        return .96 + .14 * snarl + .04 * Math.sin(f*7+t*15) - .11 * x*x;
      },
    });
  b.oval(0,-.030,.029,.095,.092,.082,shade);
  b.oval(0,-.041,-.042,.084,.082,.044,throat,.65,20);
  for (const s of sides) {
    b.sweep([[s*.067,.113,-.025,.016],[s*.09,.057,-.049,.039],
      [s*.104,.013,-.055,.033],[s*.091,-.029,-.059,.018],
      [s*.081,-.073,-.025,.009]],skin,{sides:12,steps:3,shape:ripple});
    // No eyes. Two small slits above the lip and creases at its corners.
    b.sweep([[s*.014,.053,-.147,.001],[s*.022,.058,-.148,.004],
      [s*.03,.063,-.143,.001]],0x31191b,{sides:8,steps:2});
    b.sweep([[s*.085,-.03,-.057,.007],[s*.09,.006,-.088,.014],
      [s*.067,.025,-.117,.01],[s*.048,.056,-.131,.004]],0xc4a498,{steps:3});
    b.sweep([[s*.084,-.048,-.044,.005],[s*.081,-.02,-.085,.012],
      [s*.059,.001,-.122,.014],[s*.026,.009,-.143,.014],[0,.012,-.148,.011]],
      gum,{sides:12,steps:3,rough:.28});
    for (let i=0; i<8; i++) {
      const u = (i+.58)/8.5, x = s * .092 * Math.sin(u*1.39);
      const y = .006 - .042*u*u, z = -.145 + .098*u*u;
      const len = [.027,.042,.034,.059,.032,.042,.026,.024][i] * (1+.10*Math.sin(i*7+s));
      const thick = i===3 ? .0102 : .0079;
      b.sweep([[x,y+.009,z+.003,thick*.6],[x,y-.002,z,thick],
        [x*1.01,y-len*.44,z-.003,thick*.72],
        [x*.965+s*.002*Math.sin(i*4),y-len*.83,z+.001,thick*.31],
        [x*.934,y-len,z+.007,.00035]],(t)=>t<.32 ? 0xb4976c : ivory,{sides:8,steps:2,rough:.28});
    }
    // Ribbed palate runs back into the shadowed throat.
    for(let i=0;i<4;i++) {
      const v = i*.009, z = -.048+i*.007;
      b.sweep([[s*(.084-v),-.067,z,.003],[s*(.078-v),-.028,z-.021,.006],
        [s*(.049-v),-.017,z-.042,.006],[0,-.009,z-.047,.004]],
        i > 1 ? 0x421921 : 0x5b2427,{sides:7,rough:.33});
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
    b.sweep([[s*.01,-.018,.009,.004],[s*.001,-.029,-.042,.016],
      [-s*.007,-.044,-.09,.017],[-s*.032,-.052,-.147,.013],
      [-s*.039,-.056,-.16,.003]],gum,{rough:.28});
    for(let i=0;i<8;i++){
      const t = i/7, x = s*(.006 - t*t*.041), z = -.034-t*.113, y = -.027-.023*t;
      b.sweep([[x,y-.007,z,.007],[x,y+.002,z,.006],
        [x-s*.006,y+.012+.006*Math.sin(i*1.8),z+.002,.0005]],0xd4b482,{sides:7,rough:.3});
    }
    b.build();
    return hinge;
  });
  const tongue = pivot(head, 'Listener tongue',0,-.054,-.031);
  const b = sculpt(tongue,mat,'Listener • forked groove and curled tip');
  b.sweep([[0,0,0,.026,.015],[0,-.01,-.037,.042,.023],[.002,-.023,-.085,.038,.021],
    [.009,-.05,-.119,.033,.018],[.012,-.096,-.14,.026,.016],
    [.005,-.139,-.151,.02,.014],[-.013,-.17,-.163,.013,.009],
    [-.028,-.189,-.16,.006,.004],[-.028,-.199,-.149,.0005,.001]],
    (t,x) => Math.abs(x)<.13 && t<.78 ? 0x99544f : 0xca8578,{
      sides:18,steps:3,rough:.24,
      shape(p,x,y,t) {
        const groove = Math.max(0,1-4*Math.abs(x))*(1-t);
        p.y += y * .008*groove;
        p.z -= y * .009*groove;
        return .92+.06*Math.sin(t*92)-.35*groove;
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
    const gape = .10 + .07*breath + .14*hunt + (.62+.11*Math.sin(t*13))*bite;
    jaw.rotation.x = -gape;
    jaw.scale.setScalar(1);
    halves.forEach((j,i)=> { j.rotation.y = (i? -1:1) * (.08+.36*bite); });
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

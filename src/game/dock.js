import * as T from 'three';
import { FORKS } from '../core/display-contact.js';
import { mulberry32 } from '../core/random.js';
import { animateKnock } from './knock.js';
import { handledLoad } from './handled-load.js';
import { form, finish } from './pressed-metal.js';

const zero = [0, 0, 0], sides = [-1, 1];
const iron = 0x383e42, alloy = 0xb4bfbb, rubber = 0x211f1f, oxide = 0x76412b;
const yellow = 0xe99124, lip = 0xffce66, red = 0xa33121, cream = 0xf5ddb3;
const unit = t => T.MathUtils.clamp(t, 0, 1);
const ease = t => 1 - (1 - unit(t)) ** 2;
const bounce = t => Math.sin(Math.PI * unit(t));

function palletJack(group, maker) {
  const root = new T.Group(), paint = finish(.47, .32), end = FORKS * 1000;
  const chassis = form('N1 · twin forks and hydraulic pump', paint, zero, ({bar, pin, add}) => {
    for (const s of sides) {
      const x = 199*s;
      bar('shoe', oxide, x, 57, -end/2, 149, 42, end-98);
      bar('fork', yellow, x, 76, -end/2, 152, 30, end-84);
      bar('rolled edge', lip, x+s*73, 88, -end/2, 6, 7, end-90);
      bar('skid', alloy, x, 91, -end+109, 99, 3, 105);
      add(new T.CylinderGeometry(75,75,36,16).scale(1,1,.7).translate(x,66,-end+53), yellow, 'nose');
      for (const z of [-end+98,-end+181]) {
        pin('roller', rubber, [x-56,36,z], [x+56,36,z], 36);
        pin('axle', alloy, [x-77,48,z], [x+77,48,z], 11);
      }
      bar('heel', yellow, x, 151, -95, 146, 134, 119);
      bar('cheek', lip, x+64*s, 157, -95, 14, 153, 119);
      pin('steering tyre', rubber, [s*38,90,90], [s*105,90,90], 90, 24);
      pin('hub', oxide, [s*105,90,90], [s*110,90,90], 63, 20);
      pin('hub cap', alloy, [s*110,90,90], [s*120,90,90], 25);
    }
    bar('crosshead', yellow, 0, 221, -87, 534, 92, 111);
    bar('stripe', iron, 0, 222, -29, 490, 68, 6);
    for (let j=-3;j<=3;j++) bar('chevron', lip, j*67, 222, -24, 34, 60, 4, 0, -.42);
    pin('jack', iron, [0,112,43], [0,292,43], 63, 20);
    pin('piston', alloy, [0,287,43], [0,337,43], 38);
    pin('hinge', oxide, [-93,272,94], [93,272,94], 38);
    pin('bolt', alloy, [-96,272,94], [96,272,94], 19, 6);
    for (const y of [168,242,283]) pin('band', yellow, [0,y,43], [0,y+12,43], 67);
  });
  const arm = form('N1 · hinged tiller', paint, [0,272,94], ({pin,bar}) => {
    pin('tube', iron, [0,272,94], [0,961,94], 26);
    pin('chrome', alloy, [0,353,94], [0,496,94], 28);
    pin('cuff', red, [0,818,94], [0,918,94], 29);
    for (const s of sides) {
      pin('yoke', iron, [0,934,94], [s*168,1004,94], 20);
      pin('hand guard', iron, [s*168,995,94], [s*168,1134,94], 20);
      pin('grip', rubber, [s*18,1133,94], [s*165,1133,94], 24);
      pin('ferrule', lip, [s*139,1133,94], [s*149,1133,94], 25);
    }
    pin('bridge', iron, [-170,1133,94], [170,1133,94], 18);
    bar('release', red, 0,1062,94,20,89,33,0,-.2);
  });
  root.add(chassis,arm);
  group.add(root);
  const motion = animateKnock({
    duration: 42,
    pose(f) {
      const roll = ease(f/31);
      root.position.set(maker.x+.05*roll, 0, maker.z-.22*roll);
      root.rotation.y = -.13*roll;
      // The handle folds forward onto the forks, not across the escape lane.
      arm.rotation.x = .06-1.805*unit(f/26)**1.6+.14*bounce((f-26)/10)+.035*bounce((f-36)/6);
    },
  },maker.i);
  return { ...motion, mesh:root, tall:1.157,
    state: () => ({ z:root.position.z, tiller:arm.rotation.x }) };
}

function oilDrum(group, maker) {
  const paint = finish(.5,.29), radius = .294;
  const drum = form('N2 · ribbed oil drum', paint, zero, ({sheet,pin,bar,add}) => {
    sheet('rolled steel', [0,8],[268,8,iron],[276,0,oxide],[294,0,alloy],[294,18,iron],
      [283,22,alloy],[283,245,red],[294,251,oxide],[294,266,alloy],[283,274,oxide],
      [283,309,red],[283,320,iron],[283,570,cream],[283,581,iron],[283,616,red],
      [294,624,oxide],[294,639,alloy],[283,645,oxide],[283,868,red],[294,873,alloy],
      [294,890,iron],[270,890,alloy],[270,871,oxide],[0,871,red]);
    for (const [x,z,r] of [[-171,86,36],[167,-85,23]]) {
      pin('collar', iron, [x,871,z], [x,879,z], r+8, 18);
      pin('bung', alloy, [x,878,z], [x,890,z], r, 8);
      bar('slot', rubber, x,890,z,r*1.4,2,8);
    }
    for (const a of [-.38,Math.PI-.38]) {
      // A black oil drop on the broad enamel band, legible from the hoist.
      add(new T.CylinderGeometry(49,49,9,22).rotateX(Math.PI/2).translate(0,416,282).rotateY(a),iron,'drop');
      add(new T.ConeGeometry(55,120,16).scale(1,1,.21).translate(0,487,282).rotateY(a),iron,'point');
      bar('glint',cream,-23,407,288,7,26,3,a,.36);
      for (const s of sides) for (let j=0;j<3;j++)
        bar('stencil',oxide,0,405+30*j,283,80-j*12,11,7,a+s*.5);
    }
    for (let i=0;i<26;i++)
      bar('scrape',i%3 ? oxide : alloy,0,(i%2?687:65)+(i*47)%135,283,16+(i*11)%50,4,3,i*2.4,i%3*.13);
  });
  drum.rotation.order = 'ZXY';
  group.add(drum);
  const motion = animateKnock({
    duration: 58,
    pose(f) {
      const angle = Math.PI/2*unit(f/28)**1.52 - .083*bounce((f-28)/9) - .02*bounce((f-37)/6);
      const drift = .24*ease((f-28)/30);
      // Pivot on the east rim, then roll on the two ribs along the wall.
      drum.position.set(maker.x+radius*(1-Math.cos(angle)),radius*Math.sin(angle),maker.z+drift);
      drum.rotation.set(0,-drift/radius,-angle,'ZXY');
    },
  },maker.i);
  return { ...motion, mesh:drum, tall:.891,
    state: () => ({ angle:-drum.rotation.z, roll:drum.rotation.y, z:drum.position.z }) };
}

function bottleCrate(group, maker) {
  const pine = 0xb36d37, dark = 0x714021, brass = 0xda9b51;
  // handledLoad applies the floor light to the carrier itself.
  const wood = new T.MeshStandardMaterial({ vertexColors:true, roughness:.67, metalness:.09 });
  const load = form('N3 · slatted returns crate', wood, zero, ({bar,pin}) => {
    bar('floor', dark, 0,8,0,324,16,202);
    for (const s of sides) {
      for (const h of [35,110]) {
        bar('slat', h===35 ? dark : pine, 0,h,s*110,334,43,17);
        bar('end', pine, s*158,h,0,18,43,203);
        bar('worn edge', brass, 0,h+20,s*110,333,4,18);
      }
      for (const d of sides) {
        bar('post', dark, s*140,71,d*91,18,128,18);
        bar('strap', iron, s*141,70,d*120,21,123,4);
        for (const h of [34,110])
          pin('rivet', alloy, [s*141,h,d*121], [s*141,h,d*125], 5, 8);
      }
      bar('marker', cream, 0,110,s*119,124,34,3);
      for (let k=-1;k<=1;k++) bar('stamp', red, k*28,110,s*122,14,25,4,0,-.32);
      pin('bail', alloy, [s*153,109,0], [s*153,300,0], 7);
      pin('clasp', brass, [s*141,110,0], [s*171,110,0], 14);
      pin('ferrule', brass, [s*67,300,0], [s*82,300,0], 17);
    }
    pin('bar', alloy, [-160,300,0], [160,300,0], 9);
    pin('grip', yellow, [-72,300,0], [72,300,0], 16);
  });
  const glass = finish(.18,.25), inks = [0x278b6a,0xb4561b,0x29778a];
  const bottles = form('N3 · six empties', glass, zero, ({add,pin}) => {
    const profile = [[0,16],[34,16],[40,23],[40,143],[37,155],[20,179],[15,191],
      [15,219],[19,221],[19,229],[12,230],[11,214],[0,211]].map(p=>new T.Vector2(...p));
    for (const s of sides) for (let i=-1;i<=1;i++) {
      const x = i*93, z = s*50;
      add(new T.LatheGeometry(profile,14).translate(x,0,z),inks[i*s+1],'bottle');
      pin('label',cream,[x,61,z],[x,87,z],41,14);
      pin('band',red,[x,76,z],[x,81,z],41.7,14);
      pin('lip',0xb6ded5,[x,225,z],[x,229,z],19.5,14);
      pin('mouth',rubber,[x,229,z],[x,230,z],11,14);
      pin('glint',0xade5cf,[x-16,96,z+s*36],[x-16,143,z+s*36],2);
    }
  });
  load.add(bottles);
  const carried = handledLoad(group,load,.11,.167);
  const count = 42, pieces = { as:'bottles', count, at:[0,0,0] }, random = mulberry32(3);
  const flights = [];
  const spill = form('N3 · shards and broken necks',glass,zero,({add,pin}) => {
    for (let i=0;i<count;i++) {
      const a = i*2.4, d = 242 + random()*318, x = Math.cos(a)*d, z = Math.sin(a)*d;
      flights.push({ x:x/1000, z:z/1000, lift:.32+random()*1.16 });
      if (i<6) pin('neck',inks[i%3],[x,17,z],[x+55*Math.sin(a),17,z-55*Math.cos(a)],16,10);
      else add(new T.ConeGeometry(12+random()*17,9,3).scale(1.8,1,.73).rotateY(a)
        .translate(x,6,z),[...inks,0xace9df,0xe2cb98][i%5],'shard');
    }
  });
  spill.visible = false;
  group.add(spill);
  // One dynamic mesh, one impact. A neck that clears the edge of the
  // bench has farther to fall than a shard that lands on the wood.
  const vertices = spill.geometry.attributes.position;
  const rest = vertices.array.slice();
  vertices.setUsage(T.DynamicDrawUsage);
  spill.geometry.boundingSphere.set(new T.Vector3(),1.25);
  let hit = null;
  function show(seconds) {
    if (!spill.visible) return carried.show(seconds);
    if (hit === null) return;
    const age = Math.max(0,seconds-hit), t = unit(age/.53);
    for (let i=0;i<count;i++) {
      const { start, end } = spill.userData.parts[i], p = flights[i];
      const u = unit(age/p.time), travel = p.range*ease(u)-1;
      const h = Math.max(-p.drop,.19 + age*(p.lift-4.905*age));
      for (let j=start;j<end;j++) {
        const k = 3*j;
        vertices.setXYZ(j,rest[k]+p.x*travel,rest[k+1]+h,rest[k+2]+p.z*travel);
      }
    }
    vertices.needsUpdate = true;
    load.rotation.z = .32*Math.sin(4*Math.PI*t)*(1-t)**2;
    load.position.y = pieces.at[1]+.167*Math.abs(Math.sin(load.rotation.z));
    if (t===1 && flights.every(p=>age>=p.time)) hit = null;
  }
  function place(q,held,seconds) {
    carried.place(q,held,seconds);
    bottles.visible = !q.broken;
    if (!q.broken) {
      hit = null;
      spill.visible = false;
      return null;
    }
    if (!spill.visible) {
      hit = seconds;
      spill.visible = true;
      spill.position.copy(load.position).toArray(pieces.at);
      for (const p of flights) {
        const floor = maker.support(q.x+p.x,q.z+p.z);
        // Don't send fragments from the floor up into the pallet stack.
        p.range = floor > q.y ? 0 : 1;
        p.drop = Math.max(0,q.y-floor);
        p.time = (p.lift + Math.sqrt(p.lift**2+19.62*(.19+p.drop)))/9.81;
      }
      show(seconds);
    }
    return pieces;
  }
  return { tall:carried.tall, gripHeight:.3, place, show,
    state: () => ({ full:bottles.visible, pieces:spill.visible ? count : 0 }) };
}

export function buildDock(group, makers) {
  const byCode = {};
  let bottles;
  for (const m of makers) {
    if (m.code === 'N1') byCode.N1 = palletJack(group,m);
    if (m.code === 'N2') byCode.N2 = oilDrum(group,m);
    if (m.code === 'N3') bottles = bottleCrate(group,m);
  }
  const metal = Object.values(byCode);
  return {
    byCode, bottles,
    reset: () => { for (const p of metal) p.reset(); },
    step: stamps => { for (const p of metal) p.step(stamps); },
    show(alpha,seconds) {
      for (const p of metal) p.show(alpha);
      bottles?.show(seconds);
    },
    state: () => ({ N1:byCode.N1?.state(), N2:byCode.N2?.state(), N3:bottles?.state() }),
  };
}

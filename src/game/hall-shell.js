// Natural history hall. Millimetres about the centre of the mammoth.
// Keep the raised work inside the recesses in hall.glb. The floor is a
// flush pattern on the stone, not another carpet or a movement rail.
import * as T from 'three';
import { form } from './pressed-metal.js';
import { trimMaterial } from './small-room.js';
import { hallCases } from './hall-cases.js';
import { deerCase } from './hall-deer.js';
import { wolfCase } from './hall-wolves.js';

const ink = 0x121f27, enamel = 0x183738, jade = 0x386360, patina = 0x6d9186;
const bronze = 0x63452e, brass = 0xa67841, gold = 0xd7b274, ivory = 0xffebc3;
const wine = 0x591525, velvet = 0x912032, scarlet = 0xb6363b;
const sides = [-1, 1], quarter = Math.PI/2;

// A pair of brass-edged bands split at the entrance and meet again
// between the dioramas at the Service doors. The two bends have vertical
// tangents at their ends. Sharing the edge samples avoids cracks at a run.
function aisle({ add }) {
  const v = (x,z) => new T.Vector2(x,z);
  const bend = new T.CubicBezierCurve(v(526,7180), v(526,5160), v(4040,4650), v(4040,2090));
  const half = [v(526,8320), ...bend.getPoints(24)];
  const path = [...half, ...half.slice().reverse().map(p => v(p.x,-p.y))];
  const normals = path.map((p,i) => {
    const d = path[i+1]?.clone().sub(path[i-1] ?? p) ?? p.clone().sub(path[i-1]);
    return v(-d.y,d.x).normalize();
  });
  const bands = [[-116,-98,bronze], [-98,-70,brass], [-70,70,enamel],
    [70,98,brass], [98,116,bronze], [-18,18,gold]];
  for (const side of sides) for (const [left,right,colour] of bands) {
    const pos = [], idx = [];
    path.forEach((point,i) => {
      for (const offset of [left,right]) {
        const p = point.clone().addScaledVector(normals[i],offset);
        pos.push(side*p.x, colour === gold ? 6 : 4, p.y);
      }
      const a = i*2;
      if (i) idx.push(a-2,a-1,a, a-1,a+1,a);
    });
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos,3));
    g.setIndex(side === 1 ? idx : idx.reverse());
    g.computeVertexNormals();
    add(g, colour, 'aisle inlay');
  }
}

// The panel reads from either end of the museum. It names the exhibit
// rather than promising a particular route, which changes with the alarm.
const type = {
  M: [[0,0,0,14,5,6,10,14,10,0]],
  A: [[0,0,5,14,10,0], [2,5,8,5]],
  O: [[0,3,0,11,3,14,7,14,10,11,10,3,7,0,3,0,0,3]],
  T: [[0,14,10,14], [5,14,5,0]],
  H: [[0,0,0,14], [10,0,10,14], [0,7,10,7]],
};

function plinth({ bar, pin }) {
  for (let k = 0; k < 4; k++) {
    const yaw = k*quarter, long = k%2 === 0;
    const face = long ? 1900 : 3400, width = long ? 6760 : 3760;
    const relief = (name,c,x,y,depth,w,h,d,lean) =>
      bar(name,c,x,y,face-depth,w,h,d,yaw,lean);
    relief('dais field', ink, 0,250,26,width,278,14);
    for (const s of sides) {
      relief('dais brass', brass, 0,250+s*118,15,width,30,13);
      relief('dais lip', gold, 0,250+s*101,9,width,10,8);
      const span = long ? 2150 : 1720;
      const x = s*(width/2-94-span/2);
      relief('dais jade', jade, x,250,15,span,150,10);
      relief('dais rail', bronze, x,250,9,span,44,6);
      for (let i = -1; i <= 1; i++) {
        const u = x+i*span*.36;
        relief('dais seal', gold, u,250,6,116,116,6,Math.PI/4);
        relief('dais stone', enamel, u,250,2,78,78,3,Math.PI/4);
      }
    }
    if (long) for (const [i,letter] of [...'MAMMOTH'].entries()) {
      for (const stroke of type[letter]) for (let j=2; j<stroke.length; j+=2) {
        const [a,b,c,d] = stroke.slice(j-2,j+2);
        relief('mammoth type', ivory, (i-3)*274+(a+c-10)*5.5, 250+(b+d-14)*5.5,
          12, 25, Math.hypot(c-a,d-b)*11+14, 16, Math.atan2(a-c,d-b));
      }
    }
  }
  // Sleeve the eight wooden stanchions, leaving their rope knots exposed.
  for (const s of sides) for (let i=0; i<4; i++) {
    const x = (2*i-3)*3310/3, z = s*1810;
    pin('rope ferrule', brass, [x,574,z], [x,625,z], 41);
    pin('rope collar', gold, [x,1214,z], [x,1250,z], 36);
    pin('rope finial', brass, [x,1344,z], [x,1382,z], 54);
  }
}

function piers({ bar }) {
  for (const z of [-4500,4500]) for (const x of [-9500,-5000,5000,9500]) {
    // The two piers by the velvet curtains borrow the runner's red and
    // gold. Their pennants are visible above the drinks trolley from D16.
    const carpet = z > 0 && x < 0;
    for (let k = 0; k < 4; k++) {
      const yaw = k*quarter, c = Math.round(Math.cos(yaw)), s = Math.round(Math.sin(yaw));
      const panel = (name,tint,u,y,d,w,h,t,lean) =>
        bar(name,tint,x*c-z*s+u,y,z*c+x*s+d,w,h,t,yaw,lean);
      panel('pier foot', bronze, 0,510,434,834,214,12);
      panel('pier shoe', enamel, 0,510,442,818,124,6);
      panel('pier rim', brass, 0,595,444,836,28,9);
      panel('pier cap', brass, 0,11210,436,836,96,20);
      for (const sign of sides) {
        panel('pier reed', jade, sign*349,5890,433,79,10546,12);
        panel('pier bead', bronze, sign*318,5890,441,18,10546,7);
      }
      // The broad stone faces looking away from the aisles stay bare.
      if (z*c+x*s > 0 && !carpet) continue;
      if (carpet && k !== 0 && k !== 1) continue;
      const field = carpet ? velvet : enamel, rim = carpet ? wine : jade;
      panel('silk', rim, 0,3250,432,540,3780,8);
      panel('silk face', field, 0,3270,437,444,3740,5);
      for (const sign of sides) {
        panel('selvedge', brass, sign*238,3250,438,20,3760,8);
        panel('fold', carpet ? scarlet : jade, sign*189,3270,441,28,3720,5);
      }
      panel('banner rail', bronze, 0,5158,437,612,60,18);
      panel('banner fringe', gold, 0,1393,443,536,34,8);
      // A stylised fern on the hanging. The blade pairs narrow upwards.
      panel('stem', brass, 0,2850,442,20,2080,7);
      for (const sign of sides) for (let i=0; i<4; i++) {
        const len = 358-i*38;
        panel('frond', carpet ? gold : patina, sign*len*.21,2310+i*299,444,
          42,len,6,-sign*.46);
      }
      panel('drop', gold, 0,1775,441,168,168,6,Math.PI/4);
      panel('drop jewel', rim, 0,1775,446,102,102,5,Math.PI/4);
    }
  }
}

// Tall crown above the existing illuminated plate: still recognisable
// over the ribs of the mount, with an unobstructed view through the door.
function service({ bar, add }) {
  for (const s of sides) {
    const x = 917*s;
    bar('service jamb', ink, x,1296,-8300,416,2592,44);
    bar('service panel', jade, x,1290,-8271,317,1740,18);
    bar('service reveal', gold, 739*s,1240,-8268,44,1700,21);
    bar('service shoe', bronze, x,198,-8266,412,396,58);
    for (let i=-1; i<=1; i++)
      bar('service flute', i ? patina : brass, x+74*i,1290,-8253,34,1570-112*Math.abs(i),19);
    bar('service boss', brass, x,2352,-8266,138,138,18,0,Math.PI/4);
  }
  bar('service lintel', enamel, 0,2195,-8293,1412,182,46);
  bar('service bead', gold, 0,2145,-8268,1414,32,14);
  bar('service cornice', bronze, 0,2660,-8284,2374,114,126);
  bar('service cornice lip', brass, 0,2625,-8214,2380,26,19);
  // A pair of sweeping tusks and a fluted seven-part palmette.
  for (let i=-3; i<=3; i++) {
    const h = 1910-101*i*i, x = i*192;
    bar('crown field', enamel, x,2717+h/2,-8335,187,h,42);
    bar('crown leaf', jade, x,2707+h/2,-8302,133,h-76,34);
    bar('crown spine', i ? brass : gold, x,2698+h/2,-8276,34,h-158,26);
    bar('crown tip', gold, x,2688+h,-8305,183,53,91);
  }
  for (const s of sides) {
    const points = [];
    for (let i=0; i<=20; i++) {
      const a = i*Math.PI/40, thickness = 184*(1-i/21);
      points.push([s*(82+1200*Math.sin(a)), 2780+1250*(1-Math.cos(a)), thickness, a]);
    }
    const g = new T.PlaneGeometry(1,1,1,20), pos = g.attributes.position;
    for (const [i,[x,y,w,a]] of points.entries()) for (const j of [0,1]) {
      const t = s*(j-.5)*w;
      pos.setXYZ(2*i+j,x-s*t*Math.sin(a),y+t*Math.cos(a),-8236);
    }
    g.computeVertexNormals();
    add(g, ivory, 'ivory tusk');
  }
}

export function buildHallShell(parent, room, furniture, wood, plaster) {
  const trim = form('Great Hall trim', trimMaterial(room), [0,0,0], p => {
    aisle(p);
    plinth(p);
    piers(p);
    service(p);
    hallCases(p, furniture, wood, plaster);
  });
  trim.position.set(30,0,21.5);
  trim.userData.room = room.id;
  parent.add(trim);
  for (const make of [deerCase, wolfCase]) {
    const exhibit = make(furniture, plaster, trim.material);
    if (!exhibit) continue;
    exhibit.userData.room = room.id;
    parent.add(exhibit);
  }
}

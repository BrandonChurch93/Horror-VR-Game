import * as T from 'three';
import { floorLit } from '../core/play.js';
import { POSTS } from '../core/display-contact.js';
import { finish, form } from './pressed-metal.js';
import { animateKnock } from './knock.js';
import { pinstripes } from './service-turn.js';
import { trimMaterial } from './small-room.js';

const walnut = 0x542c1e, oak = 0x995934, ebony = 0x281a17;
const brass = 0xc78940, gilt = 0xf3c06d, patina = 0x72502f;
const sides = [-1,1], quarter = Math.PI/2;
function rebound(t, start, span) {
  const x = T.MathUtils.clamp((t-start)/span, 0, 1);
  return 4*x*(1-x);
}

function easel(group, maker, portrait) {
  // A splayed stand with a toothed rack, clamp and gilded slip. The
  // canvas and its frame share a rigid transform through both impacts.
  const stand = form('N24 · Conservator’s easel', finish(.52,.16), [0,0,0], ({bar,pin,add}) => {
    for (const s of sides) {
      const x = 324*s;
      bar('shoe', ebony, x, 16, 0, 82, 32, 400);
      bar('foot', oak, x, 47, 0, 66, 38, 381);
      for (const z of [-177,177]) bar('end cap', brass, x, 46, z, 69, 41, 21);
      bar('stile', walnut, 207*s, 844, -6, 58, 1627, 57, 0, s*.145);
      bar('bead', oak, 207*s, 844, 24, 24, 1627, 6, 0, s*.145);
      pin('brace', patina, [x,63,-171], [268*s,428,-31], 12);
      for (const y of [224,663,1602]) {
        const u = s*(330-.146*y);
        pin('washer', brass, [u,y,22],[u,y,41], 13);
        pin('bolt', ebony, [u,y,40],[u,y,44], 6, 6);
      }
    }
    bar('cross brace', walnut, 0, 224, -9, 634, 51, 42);
    bar('spine', oak, 0, 1040, -73, 79, 1690, 80);
    bar('top block', walnut, 0, 1844, -153, 103, 55, 94);
    bar('rack', patina, 0, 1120, -28, 23, 1500, 12);
    for (let i = 0; i < 9; i++) bar('tooth', brass, 0, 409+i*32, -20, 25, 9, 9);
    bar('rest', walnut, 0, 702, 62, 730, 46, 191);
    bar('lip', brass, 0, 724, 152, 726, 12, 12);
    bar('backing', ebony, 0, 1173, 69, 698, 896, 60);
    for (const s of sides) {
      bar('rail', oak, 0, 1173+422*s, 107, 698, 52, 31);
      bar('rail', oak, 323*s, 1173, 107, 52, 793, 31);
      for (const [a,w,z,c] of [[0,11,127,brass], [10,6,122,patina], [17,5,128,gilt], [40,10,125,brass]]) {
        bar('fillet', c, 0, 1173+s*(402+a), z, 2*(303+a)+w, w, 12);
        bar('fillet', c, s*(303+a), 1173, z, w, 2*(402+a)-w, 12);
      }
      for (const t of sides) {
        const x = s*324, y = 1173+t*423;
        bar('lozenge', brass, x, y, 130, 30, 30, 11, 0, Math.PI/4);
        add(new T.SphereGeometry(10,8,6).translate(x,y,135), gilt, 'stud');
      }
    }
    bar('jaw', oak, 0, 1641, 61, 264, 40, 192);
    bar('stop', patina, 0, 1628, 151, 91, 61, 18);
    pin('clamp', brass, [0,1640,157], [0,1640,187], 14);
    bar('wing nut', gilt, 0, 1640, 186, 62, 11, 14, 0, .34);
  });
  stand.userData.room = 'paintings';
  if (portrait) {
    portrait.colorSpace = T.SRGBColorSpace;
    portrait.anisotropy = 4;
    const canvas = new T.Mesh(new T.PlaneGeometry(.602,.800),
      new T.MeshStandardMaterial({ map: portrait, roughness: .69 }));
    canvas.name = 'The Night Keeper';
    canvas.position.set(0,1.173,.106);
    floorLit(canvas.material);
    canvas.receiveShadow = true;
    stand.add(canvas);
  }
  group.add(stand);
  const motion = animateKnock({
    duration: 66,
    pose(f) {
      // Fall west along the clear wall, then roll onto the two back
      // stops, face up. The shoe supports the first pivot. The rear
      // edge of the same shoe supports the second, including the bounce.
      const k = Math.min(1,f/35), roll = Math.max(0, Math.min(1,(f-35)/20));
      const tip = quarter*k*(.24 + .76*k);
      const a = quarter*roll*(.47 + .53*roll) - .104*rebound(f,55,7) - .031*rebound(f,62,4);
      stand.rotation.set(-a,0,tip);
      stand.position.set(maker.x - .365*(1-Math.cos(tip)),
        .365*Math.sin(tip)*Math.cos(a) + .2*Math.sin(a),
        maker.z + .22*T.MathUtils.smoothstep(f,15,55));
    },
  }, maker.i);
  return { ...motion, mesh: stand, tall: stand.geometry.boundingBox.max.y,
    state: () => ({ tip: stand.rotation.z, roll: -stand.rotation.x, painted: !!portrait }) };
}

// The casting, lamps and alcove all share paintings_metal. Replace only
// the two static strands and their four stanchions on the rope strip.
function releasePosts(geo, m) {
  const p = geo?.attributes?.position, ix = geo?.index;
  if (!p || !ix || geo.groups.length) return false;
  const on = k => Math.abs(p.getX(k)-m.x) < 2 && Math.abs(p.getZ(k)-m.z) < .2 && p.getY(k) < 1;
  const keep = [];
  for (let i = 0; i < ix.count; i += 3) {
    const a = ix.getX(i), b = ix.getX(i+1), c = ix.getX(i+2);
    if (!on(a) || !on(b) || !on(c)) keep.push(a,b,c);
  }
  if (ix.count - keep.length !== 320*3) return false;
  geo.setIndex(keep);
  return true;
}

function rope(down) {
  const points = [], path = [];
  for (let i = 0; i <= 20; i++) {
    const t = i/20, bow = Math.sin(Math.PI*t);
    path.push(new T.Vector3(1.75*t, down ? .092 : .817-.277*bow,
      down ? -.076+.022*Math.sin(t*5*Math.PI) : -.026-.017*bow));
  }
  const tube = new T.TubeGeometry(new T.CatmullRomCurve3(path),32,.026,9);
  for (let i = 0; i < tube.attributes.position.count; i++) {
    const ring = Math.floor(i/10), gold = ring < 2 || ring > 30;
    const c = new T.Color(gold ? brass : 0x9d2026).multiplyScalar(.81 + .19*Math.cos(i*.62));
    points.push(c.r,c.g,c.b);
  }
  return tube.setAttribute('color', new T.Float32BufferAttribute(points,3));
}

function posts(group, maker) {
  const root = new T.Group(), metal = finish(.37,.57);
  root.name = 'N25 · Brass and velvet';
  root.position.set(maker.x,0,maker.z);
  group.add(root);
  // The strip is still solid on the walking map after a knock. Keep a
  // visible raised plinth there; the falling shafts stay over it.
  root.add(form('Rope sockets',metal,[0,0,0],({bar,pin}) => {
    bar('plinth',walnut,50,31,0,3700,62,200);
    for (const s of sides) bar('brass toe',brass,50,52,s*99,3700,12,5);
    for (const x of POSTS) {
      pin('socket',patina,[x*1000,60,0],[x*1000,82,0],91,18);
      pin('collar',brass,[x*1000,82,0],[x*1000,111,0],50,16);
    }
  }));
  const post = form('Hinged stanchion',metal,[0,112,0],({pin,add}) => {
    pin('stem',brass,[0,112,0],[0,846,0],21,14);
    for (const [y,h,r,c] of [[112,135,34,patina],[135,189,30,brass],[178,196,36,gilt],
      [747,786,27,brass],[783,792,33,gilt],[792,832,34,patina],[828,842,36,brass]])
      pin('moulding',c,[0,y,0],[0,h,0],r,14);
    add(new T.SphereGeometry(34,16,10).translate(0,866,0),gilt,'finial');
  });
  const shafts = POSTS.map((x,i) => {
    const p = i ? post.clone() : post;
    p.position.x = x;
    root.add(p);
    return p;
  });
  const cord = rope(false), loose = rope(true);
  for (const name of ['position','normal']) cord.morphAttributes[name] = [loose.attributes[name]];
  const velvet = finish(.86,.05);
  const strands = POSTS.slice(0,2).map(x => {
    const m = new T.Mesh(cord, velvet);
    m.name = 'Velvet cord';
    m.position.x = x;
    m.castShadow = m.receiveShadow = true;
    root.add(m);
    return m;
  });
  const motion = animateKnock({
    duration: 51,
    pose(f) {
      // The clips drop free first; the caps then ring against the base.
      strands.forEach((m,i) => {
        const t = T.MathUtils.clamp((f-i*2)/22,0,1);
        m.morphTargetInfluences[0] = t*t - .053*rebound(f,22+2*i,9);
      });
      shafts.forEach((p,i) => {
        const t = f - i*4, k = T.MathUtils.clamp(t/30,0,1);
        p.rotation.z = (i === 2 ? 1 : -1) *
          (quarter*k*(.32+.68*k) - .15*rebound(t,30,8) - .032*rebound(t,38,5));
      });
    },
  },maker.i);
  return { ...motion, mesh: root, tall: .9, state: () => ({
    angles: shafts.map(p => p.rotation.z), cords: strands.map(m => m.morphTargetInfluences[0]),
  }) };
}

// Brass and enamel in the parquet between the two arches. The S turn
// fits between the portrait's feet and the end of the partition. No
// arrows in the floor: it also leads back to Antiquities on other jobs.
function galleryInlay(room) {
  const path = [[51500,30180,-1,0]];
  function arc(x,z,r,start,end,joined=false) {
    const side = Math.sign(start-end);
    for (let i=joined ? 1 : 0; i<=12; i++) {
      const a = start + (end-start)*i/12, c = Math.cos(a), s = Math.sin(a);
      path.push([x+r*c,z+r*s,side*c,side*s]);
    }
  }
  arc(50850,30600,650,0,quarter);
  arc(45370,31950,700,-quarter,-Math.PI);
  // The two curves share the steering point at (44.67, 31.95).
  arc(44120,31950,550,0,quarter,true);
  path.push([40180,32500,0,-1]);
  const mesh = form('Paintings · arch inlay', trimMaterial(room), [46000,0,31000], p => pinstripes(p,path));
  mesh.castShadow = false;
  return mesh;
}

export function buildGallery(group, metal, makers, portrait, room) {
  group.add(galleryInlay(room));
  const painting = makers.find(m => m.code === 'N24'), rope = makers.find(m => m.code === 'N25');
  const byCode = {};
  if (painting) byCode.N24 = easel(group,painting,portrait);
  if (rope && releasePosts(metal,rope)) byCode.N25 = posts(group,rope);
  const props = Object.values(byCode);
  return {
    byCode,
    step: stamps => { for (const p of props) p.step(stamps); },
    reset: () => { for (const p of props) p.reset(); },
    show: alpha => { for (const p of props) p.show(alpha); },
    state: () => Object.fromEntries(Object.entries(byCode).map(([id,p]) => [id,p.state()])),
  };
}

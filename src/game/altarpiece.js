import * as T from 'three';
import { mulberry32 } from '../core/random.js';
import { form } from './pressed-metal.js';
import { trimMaterial } from './small-room.js';

// The Workshop bake batches the old work_sheeted with the walls and
// the figure across the aisle. Only cut a complete, isolated island:
// five quads plus the three 24-sided courses in rooms/workshop.py.
function removeBlock(g, top, f) {
  const p = g?.attributes?.position, index = g?.index;
  if (!p || !index || g.groups.length) return false;
  const inside = i => p.getX(i) >= f.x0 - .001 && p.getX(i) <= f.x1 + .001 &&
    p.getZ(i) >= f.y0 - .001 && p.getZ(i) <= f.y1 + .001 &&
    p.getY(i) >= top - .001 && p.getY(i) <= f.h + .001;
  const keep = [];
  for (let j = 0; j < index.count; j += 3) {
    const a = index.getX(j), b = index.getX(j+1), c = index.getX(j+2);
    const count = Number(inside(a)) + Number(inside(b)) + Number(inside(c));
    if (!count) keep.push(a,b,c);
    else if (count !== 3) return false;
  }
  if (index.count - keep.length !== (10 + 3*24*2)*3) return false;
  g.setIndex(keep);
  return true;
}

const sides = [-1, 1], tau = Math.PI * 2;
const gold = 0xd2a05c, tarnish = 0x8c5d32, oak = 0x573525, recess = 0x241b1c;
const claret = 0x702a25, robe = 0x253437, bone = 0xc6af82, hollow = 0x130f0e;

// A mortuary mask under a punched nimbus. The fingers and eye hollows
// sit proud of the painted panels, so that the shadows move with the beam.
function carving(room) {
  return form('Workshop · the silent triptych', trimMaterial(room), [0,0,0], ({bar, pin, add}) => {
    const oval = (name, colour, x,y,z, w,h,d, tilt = 0) => {
      add(new T.SphereGeometry(1, 12, 8).scale(w,h,d).rotateZ(tilt).translate(x,y,z), colour, name);
    };
    // A solid carcass, including the back. Keep the map's waist-to-eye
    // obstruction even where the conservator has drawn up the sheet.
    bar('carcass', oak, 0,443,0, 1876,886,936);
    bar('plinth', recess, 0,30,0, 1910,60,1016);
    bar('gilt foot', gold, 0,61,0, 1906,13,1010);
    bar('predella', claret, 0,108,483, 1860,82,48);
    for (const y of [76,138,153]) bar('fillet', y===138 ? tarnish : gold, 0,y,509, 1870,8,11);
    for (let i = -9; i <= 9; ++i) {
      bar('lozenge', i%2 ? gold : tarnish, i*96,108,511, 24,24,7, 0,Math.PI/4);
    }
    for (const s of sides) {
      bar('wing', robe, s*622,514,473, 530,721,14);
      for (let i = 0; i < 3; ++i) {
        const x = s*(445+i*176);
        bar('lancet', recess, x,427,485, 142,494,16);
        for (const side of sides) {
          const u = x+side*72;
          bar('mullion', tarnish, u,427,496, 17,508,16);
          pin('ogive', gold, [u,681,497], [x,797,497], 10,6);
        }
        bar('leaf', gold, x,459,495, 18,308,10);
        bar('leaf tip', tarnish, x,599,501, 47,47,10, 0,Math.PI/4);
      }
      const x = s*325;
      pin('fluted post', tarnish, [x,152,493], [x,707,493], 27,8);
      bar('flute', gold, x,431,520, 10,515,5);
      for (const y of [172,196,666,689]) bar('capital', gold, x,y,494, 76,13,62);
      pin('arch', gold, [x,697,492], [s*124,859,492], 19,8);
    }
    bar('icon ground', claret, 0,515,473, 598,720,8);
    pin('gold leaf', tarnish, [0,599,479], [0,599,487], 193,32);
    add(new T.TorusGeometry(195,10,6,40).translate(0,599,491), gold, 'nimbus');
    for (let i = 0; i < 26; ++i) {
      const a = tau*i/26, r = i%2 ? 243 : 213;
      const ray = d => [d*Math.sin(a), 599+d*Math.cos(a), 490];
      pin('sunburst', gold, ray(122), ray(r), i%2 ? 6 : 4,5);
    }
    oval('mantle', robe, 0,319,485, 235,165,40);
    oval('veil', hollow, 0,534,505, 136,220,26,-.13);
    oval('mask', bone, 0,572,521, 89,135,36,-.13);
    for (const s of sides) {
      oval('socket', hollow, s*39,600-s*5,553, 28,16,6,s*.19-.13);
      pin('tear', recess, [s*39,594-s*5,553], [s*35,545-s*10,554], 3,5);
      pin('mantle edge', gold, [s*184,400,516], [s*33,172,529], 9,6);
      pin('sleeve', robe, [s*212,205,486], [s*77,324,513], 42,8);
      pin('cuff', tarnish, [s*84,317,518], [s*70,331,520], 42,8);
      oval('palm', bone, s*59,368,531, 34,56,15,-s*.48);
      for (let j = 0; j < 4; ++j) {
        const x = s*(20+j*14);
        pin('finger', bone, [x+9*s,400,538], [x-s*12,507-j*13,559], 6.1,6);
      }
    }
    oval('nose', 0xad8a5c, 0,559,558, 12,32,9,-.13);
    oval('mouth', hollow, -7,512,553, 23,11,5,-.13);
  });
}

function ticking() {
  if (!globalThis.document?.createElement) return null;
  const c = document.createElement('canvas'), w = c.width = 1024, h = c.height = 512;
  const g = c.getContext('2d'), random = mulberry32(36049);
  g.fillStyle = '#baa98b'; g.fillRect(0,0,w,h);
  for (const x of [93,922]) {
    g.fillStyle = '#66433a';
    for (const d of [-11,10]) g.fillRect(x+d,0,2,h);
    g.fillRect(x-5,0,10,h);
  }
  g.fillStyle = '#612a24';
  for (const y of [h-42,h-34,h-16]) g.fillRect(0,y,w,y===h-34 ? 13 : 3);
  for (let x=0; x<w; x+=8) g.fillRect(x,h-7,5,2);
  // Oxidised patches, warp and weft break up the smooth highlight.
  for (let i=0; i<82; i++) {
    const x=random()*w, y=random()*h, r=8+random()*64;
    const stain=g.createRadialGradient(x,y,0,x,y,r);
    stain.addColorStop(0,'#44200e24'); stain.addColorStop(.78,'#38170b17'); stain.addColorStop(1,'#38170b00');
    g.fillStyle=stain; g.fillRect(x-r,y-r,2*r,2*r);
  }
  for (let x=0; x<w; x+=3) {
    g.fillStyle = random()<.5 ? '#fff2cb1b' : '#26100a1b';
    g.fillRect(x,0,1,h); g.fillRect(0,x/2,w,1);
  }
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// One indexed cover over three peaks. The front hem is caught on the
// centre finial, the other three hems hang almost to the worktop.
function shroud(room) {
  const pos = [], rgb = [], uv = [], index = [];
  const smooth = T.MathUtils.smoothstep;
  const point = (x,z,t,u,top) => {
    const a = Math.abs(x), b = Math.abs(z);
    const corner = smooth(a,.86,1)*smooth(b,.8,1);
    const lift = z > 0 ? smooth(z,.76,1)*(1-smooth(Math.abs(x-.06),.04,.94)) : 0;
    const q = x*6.3 + z*4.2 + lift*(1-t)*2.2;
    const fold = .64*Math.sin(8*q+Math.sin(3*q+t*3)) + .36*Math.sin(13*q-t*2.4);
    const edge = .022 + .033*(1+Math.cos(2.6*q)) + .809*lift + .012*fold;
    const crest = .919 + Math.max(0,.381-.89*a,.161-.74*Math.abs(a-.689))*(1-.42*b*b);
    const hem = .016*(1-smooth(t,0,.09)), pull = smooth(t,.82,1);
    const ripple = (.016+.005*(1-t))*fold*(1-corner);
    const width = .976 + ripple - .032*pull + .02*corner + hem*.18;
    const depth = .574 + ripple - .028*pull + .019*corner + hem*.18;
    const y = edge+(crest-edge)*t - .011*(1-fold)*t;
    const shade = (.79 + .21*fold) * (.63+.37*smooth(t,0,.23)) * (1-.2*corner);
    pos.push(x*width,y,z*depth);
    rgb.push(shade,shade,shade);
    if (top) uv.push(.15+u*.7,.49+z*.36);
    else uv.push(u,t);
  };
  function patch(nx,nz,vertex) {
    const start = pos.length/3;
    for (let j=0; j<=nz; ++j) for (let i=0; i<=nx; ++i) {
      vertex(i/nx,j/nz);
      if (i && j) {
        const d = start+j*(nx+1)+i, a = d-nx-2;
        index.push(a,a+1,d, a,d,d-1);
      }
    }
  }
  const w=80, d=48;
  patch(w,d,(u,v) => point(2*u-1,1-2*v,1,u,true));
  for (const s of sides) {
    patch(w,16,(u,t) => point(s*(2*u-1),s,t,u,false));
    patch(d,16,(u,t) => point(s,s*(1-2*u),t,u,false));
  }
  const g = new T.BufferGeometry();
  for (const [key,values] of Object.entries({position:pos,color:rgb,uv})) {
    g.setAttribute(key,new T.Float32BufferAttribute(values,key==='uv'?2:3));
  }
  g.setIndex(index); g.computeVertexNormals();
  const mat = trimMaterial(room);
  mat.map = ticking(); mat.roughness = .97; mat.metalness = 0;
  mat.side = T.DoubleSide;
  const cloth = new T.Mesh(g,mat);
  cloth.name = 'Workshop · raised linen';
  cloth.castShadow = cloth.receiveShadow = true;
  return cloth;
}

export function buildAltarpiece(group, plaster, room, furniture) {
  const f = furniture.find(o => o.id === 'work_sheeted');
  const table = furniture.find(o => o.id === 'work_table');
  if (!f || !table || !removeBlock(plaster,table.h,f)) return null;
  const piece = new T.Group();
  piece.name = f.name; piece.userData.room = room.id;
  piece.position.set((f.x0+f.x1)/2,table.h,(f.y0+f.y1)/2);
  piece.scale.set((f.x1-f.x0)/2,(f.h-table.h)/1.3,(f.y1-f.y0)/1.2);
  piece.add(carving(room), shroud(room));
  group.add(piece);
  return piece;
}

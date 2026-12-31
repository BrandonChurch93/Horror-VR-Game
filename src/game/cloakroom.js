import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { floorLit } from '../core/play.js';
import { mulberry32 } from '../core/random.js';
import { hardware } from './repair-hardware.js';
import { lowSlideStay, trackedSlide } from './sliding-handles.js';

const brass = 0xc89354, light = 0xf1ce8a, hide = 0x3c241e, oak = 0x562e21;
const smooth = T.MathUtils.smoothstep;

// The room supplies the wooden rail, both standards, feet and end boards.
// The enamel HIDE / CLOSED plate sits on a raised shoe above the hangers.
function headboard(root) {
  const p = hardware(root);
  for (const side of [-1,1]) {
    p.barrel(brass,-.30,1.77,.574*side,.036,.042);
    p.barrel(oak,-.30,1.84,.60*side,.021,.15,true);
    p.add(new T.SphereGeometry(.038,12,8),brass,-.30,1.93,.60*side);
    p.box(oak,-.421,1.876,.60*side,.27,.06,.049);
    for (const y of [.946,1.154,1.256,1.384]) {
      p.box(brass,-.329,y,.60*side,.09,.033,.038);
    }
  }
  p.box(oak,-.54,1.89,0,.046,.084,1.258);
  p.box(brass,-.541,1.93,0,.049,.012,1.263);
  p.box(brass,-.544,1.89,0,.05,.20,.636);
  p.box(hide,-.568,1.89,0,.005,.181,.614);
  const m = p.finish('Cloakroom · oak and brass header');
  floorLit(m.material); m.receiveShadow = true;
}

function tweed() {
  if (!globalThis.document?.createElement) return null;
  const c = document.createElement('canvas'), n = c.height = c.width = 256;
  const g = c.getContext('2d'), cloth = g.createImageData(n,n), rand = mulberry32(21);
  for (let y=0; y<n; y++) for (let x=0; x<n; x++) {
    const twill = ((x & 8 ? -x : x) + y) & 3;
    const gray = 212 + 27*rand() + (twill < 2 ? 14 : -13) + (x%8 === 0 ? -16 : 0);
    const i = (y*n+x)*4;
    cloth.data[i] = cloth.data[i+1] = cloth.data[i+2] = gray;
    cloth.data[i+3] = 255;
  }
  g.putImageData(cloth,0,0);
  const map = new T.CanvasTexture(c);
  map.wrapS = map.wrapT = T.RepeatWrapping; map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

// Cut a garment facing +Z in its own coordinates. All sections run
// hem to shoulder, with the pleats deepening below the waist.
function tailoring(p, ink, rings, count, pleat = 0) {
  const points = [], uv = [], tris = [];
  for (const [j,[y,x,z,w,d]] of rings.entries()) {
    for (let i=0; i<count; i++) {
      const a = i*2*Math.PI/count, u = Math.sin(a), v = Math.cos(a);
      const fold = Math.sin(10*a + .7*Math.cos(3*a+y*5)) * pleat * (1-smooth(y,.23,1.28));
      const hem = j < 2 ? fold*.53 + pleat*u*.36 : 0;
      points.push(x+w*u, y+hem, z+(d+fold)*v);
      uv.push(i/count, y);
      if (!j) continue;
      const b = j*count+i, c = j*count+(i+1)%count;
      tris.push(b-count,c-count,b, b,c-count,c);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(tris); g.computeVertexNormals();
  p.add(g,ink,0,0,0);
}

function coat({ wool, facing, piping, hem, button, rest, pass, peek }) {
  const p = hardware();
  const cord = (ink, radius, points, segments = 8) => {
    const path = new T.CatmullRomCurve3(points.map(v => new T.Vector3(...v)));
    p.add(new T.TubeGeometry(path,segments,radius,6),ink,0,0,0);
  };
  // The wire stays round the room's pole at y=1.77 in all three poses.
  cord(brass,.005,[[0,1.63,0],[0,1.717,0],[0,1.751,.024],[0,1.79,.016],
    [0,1.792,-.017],[0,1.764,-.026]],16);
  cord(oak,.014,[[-.21,1.535,0],[0,1.643,0],[.21,1.535,0]]);
  tailoring(p,wool,[
    [hem+.01,0,0,.199,.061],[hem,0,0,.218,.076],[hem+.024,0,0,.218,.077],
    [.76,-.009,.001,.197,.077],[.96,-.005,0,.177,.071],[1.07,0,0,.168,.074],
    [1.23,0,0,.175,.079],[1.445,0,0,.199,.09],[1.541,0,0,.213,.073],
    [1.571,0,0,.187,.057],[1.625,0,0,.081,.049],[1.627,0,0,.059,.033],
  ],40,.014);
  tailoring(p,hide,[[1.573,0,0,.072,.043],[1.658,0,0,.068,.045]],20);
  tailoring(p,facing,[[1.579,0,0,.1,.075],[1.649,0,0,.081,.061],
    [1.665,0,0,.073,.054],[1.663,0,0,.066,.046]],24);
  for (const s of [-1,1]) {
    const wrist = .227*s, y = .938+.017*s;
    tailoring(p,wool,[[y,wrist,.04,.048,.045],[1.06,.244*s,.027,.054,.052],
      [1.185,.253*s,.008,.06,.054],[1.212,.247*s,.006,.055,.049],
      [1.273,.245*s,0,.064,.056],[1.485,.215*s,0,.066,.064],
      [1.54,.201*s,0,.055,.053],[1.562,.184*s,0,.028,.036]],16);
    tailoring(p,facing,[[y+.01,wrist,.04,.04,.038],[y,wrist,.04,.055,.05],
      [y+.068,.237*s,.032,.058,.054],[y+.074,.237*s,.032,.053,.052]],16);
    p.barrel(button,wrist,y+.036,.091,.009,.008);
    // Raised notched lapels with a rolled edge and a slant pocket.
    const corners = [[.064*s,1.65,.047],[.147*s,1.554,.067],[.099*s,1.549,.081],
      [.151*s,1.501,.074],[.014*s,1.277,.091],[.018*s,1.449,.108]];
    const lapel = new T.BufferGeometry();
    lapel.setAttribute('position',new T.Float32BufferAttribute(corners.flat(),3));
    lapel.setAttribute('uv',new T.Float32BufferAttribute(Array(12).fill(0),2));
    lapel.setIndex([0,1,2, 0,2,5, 5,2,3, 5,3,4]); lapel.computeVertexNormals();
    p.add(lapel,facing,0,0,0);
    for (let k=1; k<=4; k++) cord(piping,.0026,[corners[k-1],corners[k]],2);
    p.add(new T.BoxGeometry(.109,.033,.013).rotateZ(s*.26).rotateY(s*.3),facing,.115*s,.898,.064);
    for (let i=0; i<4; i++) {
      const y = 1.285-i*.101, z = .082-i*.002;
      p.add(new T.CylinderGeometry(.011,.014,.009,12).rotateX(Math.PI/2),button,.052*s,y,z);
      p.barrel(light,.052*s,y,z+.005,.006,.002);
    }
  }
  cord(piping,.003,[[.025,hem+.015,.075],[.02,.77,.082],[.018,.993,.075],[.018,1.29,.085]]);
  const g = p.finish('').geometry, pos = g.attributes.position;
  for (let i=0; i<pos.count; i++) {
    g.attributes.uv.setXY(i,(pos.getX(i)+pos.getZ(i)*.42)*1.9,pos.getY(i)*1.9);
  }
  // The shoulders turn edge-on and the sleeves gather as the hangers
  // run to the ends. Tuck the window-side lining behind the sightline.
  function drape([along, width, angle, back]) {
    const out = pos.clone(), c = Math.cos(angle), s = Math.sin(angle);
    for (let i=0; i<pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const fall = 1-smooth(y,1.624,1.725);
      const turn = smooth(y,1.665,1.716);
      out.setXYZ(i,-.30 + back*fall + (x*s-z*c)*width*(1-turn)-turn*z, y,
        along + (x*c+z*s)*width*(1-turn)+turn*x);
    }
    const skin = new T.BufferGeometry().setIndex(g.index).setAttribute('position',out);
    skin.computeVertexNormals();
    return skin.attributes;
  }
  const shapes = [rest, pass, peek].map(drape);
  for (const key of ['position','normal']) {
    g.setAttribute(key,shapes[0][key]);
    g.morphAttributes[key] = [shapes[1][key],shapes[2][key]];
  }
  return g;
}

export function buildCloakroom(group, wood, h) {
  if (!wood?.attributes?.position || group.getObjectByName(h.name)) return null;
  const root = new T.Group();
  root.name = h.name; root.position.set(h.x,0,h.z); group.add(root);
  headboard(root);
  // At rest the two outer coats face farther down the aisle, their
  // cuffs behind the brass runners. Keep the open and peek poses:
  // they leave a view of the Lobby all the way to the front glass.
  const cloth = mergeGeometries([
    coat({ wool:0x73433e, facing:0x422932, piping:0xc89366, hem:.38, button:brass,
      rest:[-.396,.70,-.38,.136], pass:[-.478,.51,-.97,.117], peek:[-.455,.59,-.95,.12] }),
    coat({ wool:0x36535b, facing:0x1e323a, piping:0xad9579, hem:.59, button:0x849693,
      rest:[.409,.67,.39,.133], pass:[.522,.42,1.13,.129], peek:[.529,.43,1.16,.135] }),
    coat({ wool:0xaa7547, facing:0x684126, piping:0xd2a367, hem:.286, button:hide,
      rest:[0,1,.016,.11], pass:[.382,.52,.75,.092], peek:[.409,.59,.81,.143] }),
  ]);
  const coats = new T.Mesh(cloth,new T.MeshStandardMaterial({
    vertexColors:true, map:tweed(), roughness:.91, side:T.DoubleSide, emissive:0x0a0909,
  }));
  floorLit(coats.material); coats.receiveShadow = coats.castShadow = true;
  coats.name = 'Cloakroom · overcoats'; root.add(coats);
  return trackedSlide(root,h,coats,.60,1.89,{
    removable:true, offset:.255, outsideSide:-1, inset:.64, insideStay:lowSlideStay,
  });
}

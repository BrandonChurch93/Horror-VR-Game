// Finish the counter and mirror in rest.py without moving J12, its
// lamp or the playable boundary. Local units: mm from the rear centre.
import * as T from 'three';
import { mulberry32 } from '../core/random.js';
import { floorLit } from '../core/play.js';
import { finish, form } from './pressed-metal.js';

const ink = 0x142529, enamel = 0x254844, jade = 0x426965, lip = 0x81978a;
const bronze = 0x60452c, brass = 0xae834b, gilt = 0xd6ba80;
const taps = [-900, 0, 900], sides = [-1, 1], origin = [0, 0, 0];

function cabinet({ bar, pin }) {
  bar('plinth', ink, 0, 366, 552, 3200, 730, 6);
  bar('kick', bronze, 0, 57, 557, 3200, 18, 5);
  bar('skirt', enamel, 0, 80, 561, 3200, 32, 14);
  bar('apron', jade, 0, 675, 561, 3200, 87, 14);
  bar('inlay', brass, 0, 648, 569, 3198, 6, 3);
  for (const s of sides) {
    bar('end', enamel, 1602*s, 390, 276, 6, 660, 548);
    for (const off of [450, 1350, 1540]) {
      bar('stile', jade, s*off, 365, 563, 88, 550, 18);
      for (const i of [-1, 0, 1])
        bar('flute', i === 0 ? lip : enamel, s*off+i*20, 365, 573, 8, 468-42*Math.abs(i), 4);
    }
    for (const x of taps) {
      const mid = x+s*202;
      bar('leaf', enamel, mid, 363, 559, 396, 528, 10);
      bar('recess', ink, mid, 357, 565, 332, 435, 3);
      bar('field', jade, mid, 357, 567, 307, 411, 5);
      for (const k of sides) {
        bar('bead', lip, mid+k*159, 358, 568, 4, 424, 4);
        bar('bead', lip, mid, 358+k*212, 568, 322, 4, 4);
      }
      pin('rose', bronze, [x+s*55, 538, 568], [x+s*55, 538, 574], 28, 8);
      pin('pull', brass, [x+s*55, 538, 574], [x+s*55, 538, 588], 17);
    }
  }
}

// Join successive rounded rectangles, rolling from the flat deck over
// the lip into the bowl. The jet lands 185 mm from the wall: keep
// its splash just above the glaze, clear of the baked 680 mm floor.
function basin(add, x) {
  const profile = [
    [258, 175, 9, 782], [251, 169, 24, 786, 0x68675a],
    [244, 164, 35, 791, 0xdfd8bb], [222, 147, 53, 792, 0xbcbdaa],
    [215, 140, 57, 787, 0x8a9d92], [201, 134, 68, 732, 0x708883],
    [178, 128, 84, 692, 0x80928b], [145, 122, 83, 681.5, 0x97a398],
    [28, 28, 27, 681, 0x89968d],
  ];
  let last;
  for (const [w, d, r, y, tint] of profile) {
    const ring = [], index = [];
    for (let c = 0; c < 4; c++) {
      const u = (c === 0 || c === 3 ? 1 : -1)*(w-r), v = (c < 2 ? 1 : -1)*(d-r);
      for (let i = 0; i <= 6; i++) {
        const a = (c+i/6)*Math.PI/2;
        ring.push(x+u+r*Math.cos(a), y, 300+v+r*Math.sin(a));
      }
    }
    if (last) {
      const n = ring.length/3;
      for (let i = 0; i < n; i++) {
        const j = (i+1)%n;
        index.push(i, i+n, j, j, i+n, j+n);
      }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(last.concat(ring), 3));
      g.setIndex(index); g.computeVertexNormals();
      add(g, tint, 'bowl');
    }
    last = ring;
  }
}

function porcelain({ add, bar, pin }) {
  // Leave the three holes open. Thin stone skins cover the original
  // square-cut plaster right up to the underside of the rolled rims.
  const stone = 0x747e77;
  bar('rear deck', stone, 0, 781, 97.5, 3200, 2, 105);
  bar('front deck', stone, 0, 781, 504, 3200, 2, 108);
  for (const s of sides) {
    bar('deck', stone, s*450, 781, 300, 440, 2, 300);
    bar('deck', stone, s*1365, 781, 300, 470, 2, 300);
    bar('return', stone, s*1603, 749, 277, 8, 66, 554);
  }
  bar('fascia', stone, 0, 749, 558, 3214, 66, 16);
  bar('bullnose', 0xa4ada0, 0, 773, 568, 3214, 13, 8);
  bar('drip', bronze, 0, 719, 567, 3214, 14, 10);
  bar('drip edge', brass, 0, 725, 572, 3214, 4, 3);
  for (const x of taps) {
    basin(add, x);
    pin('drain', bronze, [x, 681, 300], [x, 685, 300], 33, 24);
    pin('strainer', lip, [x, 685, 300], [x, 687, 300], 27, 20);
    for (let i = 0; i < 7; i++) {
      const a = Math.PI*i/3, r = i ? 16 : 0, u = x+Math.cos(a)*r, v = 300+Math.sin(a)*r;
      pin('hole', ink, [u, 687, v], [u, 688, v], 5, 8);
    }
    if (x !== 900) {
      pin('foot', bronze, [x, 782, 75], [x, 789, 75], 24, 16);
      pin('pipe', lip, [x, 808, 75], [x, 795, 185], 12);
      pin('nozzle', brass, [x, 779, 185], [x, 805, 185], 15);
    }
  }
}

function surround({ bar, pin }) {
  const roll = mulberry32(0x5a17), tiles = [0x51746e, 0x52726c, 0x69857a, 0x5a7974, 0x4b6763];
  // Two courses of crackle glaze. Stop either side of the 380 x 144
  // plate: its face stands just 3 mm clear of the original wall.
  for (let row = 0; row < 2; row++) {
    for (let x = -1500; x < 1600; x += 200) {
      if (x === 900 || x === 700 || x === 1100) {
        if (x === 900) continue;
        const s = Math.sign(x-900);
        bar('cut tile', jade, 900+s*254, 900+row*100, 6, 88, 96, 12);
      } else {
        bar('glazed tile', tiles[Math.floor(roll()*tiles.length)], x, 900+row*100, 6, 196, 96, 12);
      }
    }
  }
  for (const s of sides) {
    bar('plate side', bronze, 900+s*201, 950, 6, 18, 192, 12);
    bar('plate cap', bronze, 900, 950+s*85, 6, 384, 18, 12);
    bar('plate trim', brass, 900, 950+s*82, 13, 380, 4, 2);
    bar('frame', bronze, 0, 1500+s*427, 31, 3010, 58, 14);
    bar('jamb', bronze, s*1476, 1500, 31, 58, 800, 14);
    for (const [off, w, col] of [[0, 26, enamel], [21, 9, brass], [-20, 8, gilt]]) {
      bar('fillet', col, 0, 1500+s*(427+off), 40, 2950+2*off, w, 6);
      bar('fillet', col, s*(1475+off), 1500, 40, w, 854+2*off, 6);
    }
    // Stepped brass corners and two narrow mullions like the ribs on
    // the dryer. The centre of each pane lines up with a tap.
    bar('mullion', bronze, 450*s, 1500, 26, 27, 806, 19);
    bar('mullion edge', brass, 450*s, 1500, 37, 12, 806, 5);
    for (const k of sides) {
      const y = 1500+427*k;
      for (let i = 0; i < 3; i++) {
        bar('flourish', i === 1 ? gilt : brass, (1410+16*i)*s, y-k*i*10, 44, 150-32*i, 5, 4);
        bar('flourish', brass, (1475-10*i)*s, y-k*(65-i*16), 44, 5, 150-32*i, 4);
      }
      for (const x of [450*s, 1475*s]) {
        bar('keystone', bronze, x, y, 47, 42, 42, 9, 0, Math.PI/4);
        pin('boss', brass, [x, y, 51], [x, y, 56], 16, 8);
        pin('rivet', gilt, [x, y, 56], [x, y, 58], 6, 8);
      }
    }
  }
  for (let i = 0; i < 98; i++) {
    const x = (roll()-.5)*2860, y = roll() < .72 ? 1093 : 1907;
    bar('worn edge', roll() < .5 ? bronze : jade, x, y+roll()*5-2.5, 43.6, 4+roll()*32, 1+roll()*3, 1.4);
  }
}

// A tarnished mirror only resolves the big shapes. Intersect each eye's
// reflected ray with the opposite stalls and side walls rather than
// rendering a second museum per eye. Wear stays on the glass itself.
const silver = `
varying vec3 vGlass;
uniform sampler2D uFoxing;
uniform float uRoomLight;
uniform vec3 uHip[3], uMask[3];

float hazeBox(vec2 p, vec2 r, float blur) {
  vec2 edge = abs(p)-r;
  return 1.0-smoothstep(-blur, blur, max(edge.x, edge.y));
}
vec3 reflection() {
  vec2 glass = vGlass.xy-vec2(37., 1.5);
  vec2 ray = (vGlass.xy-cameraPosition.xy)/max(.05, cameraPosition.z-vGlass.z);
  vec2 dirt = texture2D(uFoxing, glass*.89).rg;
  vec2 cloud = texture2D(uFoxing, glass*vec2(.15,.12)).rg;
  float grain = dirt.x-.5;
  float mist = texture2D(uFoxing, glass*vec2(.32,.025)).y;
  ray += .009*(cloud+vec2(grain, mist)-1.);
  vec2 p = vGlass.xy+ray*(38.4-vGlass.z);
  float dx = mod(p.x-36.5+.63333, 1.26666)-.63333;
  float wall = hazeBox(p-vec2(36.5,1.05), vec2(1.9,1.05),.038);
  float panel = hazeBox(vec2(dx,p.y-1.05),vec2(.36,.90),.031);
  float line = hazeBox(vec2(dx,p.y-1.05),vec2(.315,.855),.024);
  float rail = hazeBox(vec2(dx,p.y-2.043),vec2(1.,.029),.026);
  float latch = hazeBox(vec2(dx-.215,p.y-1.02),vec2(.068,.032),.04);
  float side = (2.85-sign(ray.x)*glass.x)/max(.001,abs(ray.x));
  vec2 end = vec2(vGlass.z,vGlass.y)+vec2(1.,ray.y)*side;
  float door = hazeBox(end-vec2(37.5,1.15),vec2(.70,1.15),.085);
  float arch = hazeBox(end-vec2(37.5,1.15),vec2(.79,1.24),.06)-door;
  float tile = smoothstep(.14,.22,abs(fract(p.y*4.)-.5));
  vec3 room = vec3(.39,.46,.48)*(.64+.08*tile+.21*clamp(p.y*.4,0.,1.));
  room *= 1.-.48*door+.32*arch;
  vec3 stalls = vec3(.22,.31,.30)*(.91-.69*panel+.39*line)+vec3(.32,.27,.19)*(latch+rail);
  room = mix(room, stalls, wall);
  room *= .48+.52*smoothstep(-.06,1.65,p.y);
  float lit = hazeBox(end-vec2(36.29,2.71),vec2(.27,.058),.05)*step(ray.x,0.);
  float ceiling = hazeBox(vGlass.xy+ray*(37.5-vGlass.z)-vec2(37.,2.95),vec2(.34,.05),.08);
  room += vec3(.86,.69,.45)*(lit+.88*ceiling*uRoomLight);
  // A moving shadow must belong to a real, awake hunter. Project both
  // joints so a bow towards the stall also lowers the shape in the glass.
  for (int i = 0; i < 3; i++) {
    if (uHip[i].z > 0.) {
      vec2 hip = uHip[i].xy-vGlass.xy-ray*(uHip[i].z-vGlass.z);
      vec2 head = uMask[i].xy-vGlass.xy-ray*(uMask[i].z-vGlass.z);
      vec2 spine = head-hip;
      float k = clamp(-dot(hip,spine)/max(.001,dot(spine,spine)),0.,1.);
      float body = length(hip+k*spine);
      float feet = length(vec2(hip.x,max(0.,hip.y)));
      room *= .19+.81*smoothstep(.10,.31,min(body,feet));
    }
  }
  float rim = min(min(1.45-abs(glass.x),.40-abs(glass.y)),abs(abs(glass.x)-.45)-.012);
  float lost = 1.-smoothstep(-.007,.009,rim-.105*(cloud.x-.32)-.043*grain);
  float runs = smoothstep(.48,.88,mist)*(.86-glass.y);
  vec3 film = vec3(.19,.265,.29)*(.32+.45*cloud.y+.25*runs+.24*grain);
  return mix(room+film, vec3(.24,.205,.159)*(.65+grain),lost);
}`;

function buildGlass(rigs) {
  const roll = mulberry32(0x51a7), texels = new Uint8Array(256*256*2);
  for (let i = 0; i < texels.length; i++) texels[i] = roll()*256;
  const noise = new T.DataTexture(texels, 256, 256, T.RGFormat);
  noise.wrapS = noise.wrapT = T.RepeatWrapping;
  noise.magFilter = T.LinearFilter; noise.minFilter = T.LinearMipmapLinearFilter;
  noise.generateMipmaps = noise.needsUpdate = true;
  const hip = taps.map(() => new T.Vector3()), head = taps.map(() => new T.Vector3());
  const light = { value: 0 };
  const mat = new T.MeshStandardMaterial({ color: 0x33413d, roughness: .52, metalness: .32 });
  mat.customProgramCacheKey = () => 'rest-silver';
  mat.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, {
      uFoxing: { value: noise }, uRoomLight: light, uHip: { value: hip }, uMask: { value: head },
    });
    shader.vertexShader = 'varying vec3 vGlass;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nvGlass = (modelMatrix * vec4(position, 1.)).xyz;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\n'+silver)
      .replace('#include <opaque_fragment>', `
        vec3 silvering = reflection();
        vec3 veil = outgoingLight / (vec3(1.) + outgoingLight * 3.);
        outgoingLight = silvering * (veil + vec3(.020,.033,.056) + uRoomLight*vec3(.10,.085,.06));
        #include <opaque_fragment>`);
  };
  floorLit(mat);
  const mesh = new T.Mesh(new T.PlaneGeometry(2.902, .802), mat);
  mesh.name = 'Restrooms silvered glass';
  mesh.position.set(0, 1.5, .018);
  mat.addEventListener('dispose', () => noise.dispose());
  function show(walkers, on) {
    light.value = on ? 1 : 0;
    for (const p of hip) p.z = 0;
    for (const { id, x, z, awake } of walkers) {
      if (!awake || x < 34.15 || x > 39.85 || z < 35.18 || z > 38.4) continue;
      const rig = rigs?.[id];
      if (!rig?.root.visible) continue;
      rig.body.getWorldPosition(hip[id]);
      rig.head.getWorldPosition(head[id]);
    }
  }
  return { mesh, show };
}

export function buildSinkWall(parent, sinks, rigs) {
  const group = new T.Group(), glass = buildGlass(rigs);
  group.name = 'Restrooms vanity'; group.userData.room = 'rest';
  group.position.set((sinks.x0+sinks.x1)/2, 0, sinks.y0);
  const paint = finish(.61, .14), glaze = finish(.4, .08);
  group.add(form('Vanity and mirror frame', paint, origin, tools => {
    cabinet(tools); surround(tools);
  }), form('Glazed basins', glaze, origin, porcelain), glass.mesh);
  parent.add(group);
  return glass.show;
}

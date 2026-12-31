import * as THREE from 'three';
import { floorLit } from '../core/play.js';
import { hardware } from './repair-hardware.js';

export const confessional = {
  // The brass and enamel stand 32 mm proud of the oak. Set the
  // leaves back from the fixed grip to clear the curled fingertips.
  name: 'Confessional', depth: .565, hinge: .396, pull: .65, offset: .18,
  shadow: '#331b1b', metal: '#c18847', rim: '#ffd89a', patina: '#675331',
};
const oak = '#78442d', walnut = '#46241f', recess = '#2b1719', glint = '#e3ab63';
const bronze = '#97633d', wine = '#822a31', sides = [-1, 1];

// The west face, including the original solid "lattice", is recessed
// into the gallery's single oak mesh. Leave its surrounding panels,
// threshold and baked light intact. Fall back if the relief changes.
export function cutConfessional(g, h) {
  const v = g?.attributes?.position, index = g?.index;
  if (!v || index?.count !== 3786 || g.groups.length) return false;
  const keep = [];
  for (let i = 0; i < index.count; i += 3) {
    let door = true;
    for (let j = i; j < i+3; j++) {
      const k = index.getX(j), depth = h.x-v.getX(k);
      door &&= depth >= .569 && depth <= .601 && Math.abs(v.getZ(k)-h.z) <= .401 &&
        v.getY(k) >= .199 && v.getY(k) <= 2.101;
    }
    if (!door) keep.push(index.getX(i),index.getX(i+1),index.getX(i+2));
  }
  if (index.count - keep.length !== 70*3) return false;
  g.setIndex(keep);
  return true;
}

function finish(parts, name, grain = null) {
  const mesh = parts.finish('Confessional · ' + name, {
    map: grain, roughness: grain ? .78 : .48, metalness: grain ? 0 : .23,
    emissive: grain ? '#0a0604' : '#140e0b',
  });
  if (grain) {
    const { position: p, uv } = mesh.geometry.attributes;
    for (let i=0; i<p.count; i++) uv.setXY(i, p.getX(i)+p.getZ(i), p.getY(i));
  }
  floorLit(mesh.material);
  mesh.receiveShadow = true;
  return mesh;
}

function rail(p, ink, z, x, y, u, v, width, depth) {
  const g = new THREE.BoxGeometry(Math.hypot(u-x,v-y),width,depth).rotateZ(Math.atan2(v-y,u-x));
  p.add(g,ink,(x+u)/2,(y+v)/2,z);
}

function flower(p, x, y, z, r) {
  p.add(new THREE.TorusGeometry(r,.005,5,16),bronze,x,y,z);
  for (let j=0; j<4; j++) {
    const a = j*Math.PI/2;
    p.add(new THREE.TorusGeometry(r*.4,.004,5,10),glint,
      x+Math.cos(a)*r*.45,y+Math.sin(a)*r*.45,z+.003);
  }
  p.add(new THREE.SphereGeometry(.013,8,6),bronze,x,y,z+.006);
}

function leaf(root, side, grain) {
  const pin = new THREE.Group(), { depth, hinge } = confessional;
  pin.position.set(side*hinge,0,depth);
  root.add(pin);
  const p = hardware(pin), trim = hardware(pin);
  const x = u => side*(u-hinge), mid = x(.20);
  p.box(oak,mid,.532,0,.394,.659,.044);
  p.box(walnut,mid,2.013,0,.394,.166,.044);
  p.box(walnut,x(.37),1.392,0,.045,1.11,.042);
  p.box(oak,x(.349),1.395,.02,.026,1.14,.023);
  p.box(walnut,mid,.818,0,.396,.071,.063);
  p.box(oak,mid,1.925,0,.396,.052,.059);
  for (const y of [.249,.786,.853,1.913,2.061])
    trim.box(bronze,mid,y,0,.39,.012,.068);
  for (const face of sides) {
    p.box(walnut,mid,.51,face*.022,.309,.465,.013);
    p.box(oak,mid,.51,face*.031,.272,.421,.012);
    for (const s of sides) {
      rail(trim,bronze,face*.04,mid,.312,mid+s*.115,.51,.012,.01);
      rail(trim,bronze,face*.04,mid,.708,mid+s*.115,.51,.012,.01);
    }
  }
  flower(trim,mid,.51,.044,.066);
  // Open diamonds run down the side lights, not across the player's
  // face. The low central lancet frames even a hunter on all fours.
  for (let j=0; j<4; j++) {
    const y = .86+j*.263;
    for (const s of sides) {
      const u = x(.25+s*.10);
      rail(trim,bronze,0,x(.25),y,u,y+.1315,.013,.022);
      rail(trim,bronze,0,u,y+.1315,x(.25),y+.263,.013,.022);
    }
    trim.barrel(glint,x(.25),y,0,.016,.028);
  }
  for (const u of [.15,.33]) trim.box(bronze,x(u),1.39,0,.012,1.066,.016);
  for (const y of [1.05,1.32]) {
    // Back the pull and push sockets without running a centre stile
    // through the sightline to a Listener at the threshold.
    p.box(walnut,x(.17),y,0,.104,.227,.041);
    trim.box(bronze,x(.17),y,.022,.09,.208,.009);
    trim.box(wine,x(.17),y,.028,.07,.187,.008);
  }
  rail(trim,glint,0,x(.15),1.765,x(.08),1.861,.018,.026);
  rail(trim,glint,0,x(.08),1.861,x(.003),1.905,.018,.026);
  for (const u of [.08,.2,.32]) flower(trim,x(u),1.996,.028,.042);
  for (const y of [.331,.818,1.904]) {
    trim.barrel(bronze,0,y,.027,.017,.131,true);
    trim.box(bronze,x(.306),y,.04,.182,.033,.01);
    trim.barrel(glint,x(.227),y,.049,.014,.009);
  }
  finish(p,'carved oak',grain);
  finish(trim,'open lattice');
  return pin;
}

export function buildConfessional(root, grain) {
  const p = hardware(root), trim = hardware(root);
  // The room mesh only has its outward faces. The guard can turn
  // round, look up or crouch inside this one.
  p.box(walnut,0,1.23,-.593,1.88,2.42,.066);
  p.box(recess,0,2.411,0,1.90,.058,1.2);
  p.box(walnut,0,.068,0,1.89,.11,1.18);
  p.box(walnut,0,.153,.549,.832,.094,.103);
  p.box(walnut,0,2.264,.536,.834,.33,.084);
  for (const side of sides) {
    p.box(walnut,side*.921,1.219,0,.054,2.42,1.146);
    p.box(walnut,side*.661,1.219,.539,.523,2.42,.062);
    for (let j=0; j<5; j++) {
      p.box(j%2 ? oak : walnut,side*(.094+j*.184),1.21,-.556,.172,2.33,.02);
      p.box(j%2 ? oak : walnut,side*.891,1.21,.45-j*.225,.016,2.33,.209);
    }
    for (const y of [.28,1.15,2.06]) {
      p.box(oak,side*.887,y,0,.041,.072,1.1);
      p.box(oak,side*.461,y,-.538,.93,.072,.041);
    }
    // Turned uprights just outside the two hinges.
    for (const u of [.449,.897]) {
      trim.barrel(walnut,side*u,1.163,.618,.046,1.97,true);
      for (const y of [.237,.312,1.144,2.029,2.108]) {
        trim.barrel(bronze,side*u,y,.618,.055,.046,true);
        trim.barrel(glint,side*u,y+.022,.618,.056,.009,true);
      }
    }
    for (const y of [.647,1.653]) flower(trim,side*.665,y,.61,.112);
  }
  for (const y of [.174,2.143,2.389]) {
    trim.box(walnut,0,y,.62,1.935,.067,.044);
    trim.box(bronze,0,y+.024,.646,1.942,.014,.012);
  }
  finish(p,'lining',grain);
  finish(trim,'pilasters');
  const lock = hardware(root);
  lock.box(recess,0,1.05,.697,1.05,.081,.044);
  for (const s of sides) {
    lock.box(bronze,s*.463,1.05,.686,.068,.169,.162);
    lock.barrel(glint,s*.463,1.05,.772,.022,.018);
  }
  lock.add(new THREE.TorusGeometry(.044,.01,6,14),bronze,0,1.057,.74);
  lock.box(glint,0,.994,.74,.129,.098,.055);
  lock.barrel(recess,0,1,.771,.012,.009);
  lock.box(recess,0,.989,.771,.012,.027,.009);
  const bolt = finish(lock,'padlocked bar');
  bolt.visible = false;
  return { leaves: sides.map(s => leaf(root,s,grain)), bolt };
}

import * as THREE from 'three';
import { floorLit } from '../core/play.js';
import { hardware } from './repair-hardware.js';

export const gildedShrine = {
  name: 'Gilded shrine in the tomb', depth: .496, hinge: .538, offset: 0, pull: .60,
  shadow: '#35241c', patina: '#764422', metal: '#c28a43', rim: '#ffdd8a',
};

// The sarcophagus and shrine share antiq_metal. H17 normally takes its
// 58 triangles first. Test the footprint and front before changing anything.
export function cutGildedShrine(g, h) {
  const p = g?.attributes?.position, index = g?.index;
  if (!p || ![858, 858-58*3].includes(index?.count) || g.groups.length) return false;
  const keep = [];
  let front = 0;
  for (let i=0; i<index.count; i+=3) {
    const triangle = index.array.subarray(i, i+3);
    const inside = triangle.every(k => Math.abs(p.getX(k)-h.x) < .601 && Math.abs(p.getZ(k)-h.z) < .601
      && p.getY(k) >= -.001 && p.getY(k) < 2.001);
    if (!inside) keep.push(...triangle);
    else if (triangle.every(k => Math.abs(p.getZ(k)-h.z-.6) < .001)) front++;
  }
  if (front !== 12 || index.count-keep.length !== 114*3) return false;
  g.setIndex(keep);
  return true;
}

const sides = [-1, 1], { shadow, patina, metal, rim } = gildedShrine;
const gold = '#eaba60', blue = '#1b4565', lapis = '#132739', ebony = '#17171e';
const turquoise = '#52bbb0', red = '#b74222', clay = '#7d2920';
function finish(p, name) {
  const mesh = p.finish('Gilded shrine · ' + name, { metalness: .29, roughness: .48, emissive: '#100d09' });
  mesh.receiveShadow = true;
  floorLit(mesh.material);
  return mesh;
}

// Each guardian looks toward the seam. Cut the lapis inlay and black
// silhouette in the same local space as the hinge, not on a room decal.
function jackal(p, x) {
  const inlay = (color, z, points) => {
    const shape = new THREE.Shape(points.map(([u,y]) => new THREE.Vector2(x(u), y)));
    p.add(new THREE.ShapeGeometry(shape), color, 0, 0, z);
  };
  p.barrel(patina, x(.266), .67, .027, .142, .009);
  p.barrel(gold, x(.266), .67, .033, .134, .006);
  p.barrel(red, x(.266), .67, .038, .121, .006);
  inlay(ebony, .043, [[.087,.653],[.172,.698],[.208,.743],[.237,.749],[.22,.87],[.259,.84],
    [.271,.766],[.319,.866],[.319,.809],[.289,.707],[.316,.583],[.421,.423],[.439,.322],
    [.427,.287],[.45,.254],[.45,.196],[.425,.217],[.402,.268],[.26,.268],[.251,.291],
    [.276,.31],[.339,.313],[.278,.369],[.264,.433],[.236,.477],[.209,.305],[.204,.27],
    [.117,.27],[.126,.292],[.171,.308],[.188,.539],[.228,.637],[.107,.626]]);
  inlay(gold, .046, [[.184,.555],[.21,.586],[.328,.566],[.347,.531],[.254,.505],[.183,.522]]);
  inlay(turquoise, .049, [[.191,.551],[.207,.57],[.323,.551],[.331,.539],[.254,.519],[.191,.534]]);
  inlay(rim, .046, [[.172,.689],[.212,.707],[.238,.699],[.203,.68]]);
  inlay(ebony, .049, [[.191,.691],[.209,.704],[.219,.695],[.206,.684]]);
  p.barrel(gold, x(.219), .503, .05, .019, .009);
  p.box(gold, x(.253), .262, .043, .344, .009, .009);
}

function leaf(root, side) {
  const { hinge, depth } = gildedShrine;
  const pivot = new THREE.Group(), x = u => side * (u-hinge);
  pivot.position.set(side*hinge, 0, depth);
  root.add(pivot);
  const p = hardware(pivot);
  p.box(shadow, x(.27), .734, 0, .531, 1.27, .038);
  p.box(metal, x(.27), .728, .018, .522, 1.239, .012);
  p.box(lapis, x(.27), .548, .024, .411, .69, .009);
  jackal(p, x);
  for (const u of [.035,.5]) {
    p.box(patina, x(u), .732, .029, .052, 1.238, .015);
    p.box(gold, x(u), .732, .038, .036, 1.212, .009);
    p.box(blue, x(u), .732, .044, .016, 1.197, .004);
    for (const y of [.22,.49,.787,1.16,1.276])
      p.box(rim, x(u), y, .047, .027, .015, .005);
  }
  p.box(blue, x(.27), 1.107, .023, .408, .337, .012);
  for (const y of [.158, .916, 1.325]) {
    p.box(patina, x(.27), y, .033, .523, .047, .019);
    p.box(rim, x(.27), y+.018, .045, .522, .007, .007);
    p.box(gold, x(.27), y-.009, .045, .522, .016, .007);
    p.barrel(metal, 0, y, .043, .019, .094, true);
  }
  // Banded reeds on the jamb; leave a plain field for the XR plate.
  for (let i=0; i<6; i++) {
    const u = .115+i*.058;
    p.box(turquoise, x(u), 1.228, .033, .039, .062, .006);
    p.box(rim, x(u), 1.208, .037, .039, .012, .005);
  }
  p.box(shadow, x(.033), 1.05, .041, .065, .28, .017);
  p.box(metal, x(.034), 1.05, .05, .055, .256, .006);
  // The push bar is mounted on the back. The two leaves end below
  // the lookout; no post runs through the middle of a passing face.
  p.box(lapis, x(.268), .724, -.02, .46, 1.166, .009);
  for (const y of [.138,.912,1.333]) {
    p.box(metal, x(.27), y, -.025, .519, .05, .016);
    p.box(gold, x(.27), y+.017, -.035, .51, .007, .006);
  }
  for (const u of [.036,.503]) p.box(patina, x(u), .743, -.027, .033, 1.17, .018);
  // Carry the full upper socket behind the push bar at 1.414 m.
  // Keep the metal local to the handle, not across the lookout.
  p.box(metal, x(.15), 1.32, -.022, .079, .268, .023);
  finish(p, side < 0 ? 'west guardian' : 'east guardian');
  return pivot;
}

export function buildGildedShrine(root) {
  const p = hardware(root);
  p.box(shadow, 0, .042, 0, 1.2, .084, 1.2);
  p.box(metal, 0, .084, 0, 1.184, .018, 1.182);
  p.box(lapis, 0, 1, -.57, 1.18, 1.85, .06);
  // Carry the cornice from the back. The high opening wraps around
  // both sides: the Statue enters through the west doorway, not head on.
  for (const side of sides) {
    const x = side*.56;
    p.box(blue, x, .716, -.006, .071, 1.272, 1.104);
    p.box(blue, x, 1.646, -.338, .071, .599, .446);
    for (const z of [-.524,-.134,.5]) {
      const height = z > 0 ? 1.26 : 1.867;
      p.box(patina, x, .09+height/2, z, .082, height, .095);
      p.box(gold, x, .09+height/2, z+.046, .066, height, .015);
      p.box(blue, x, .09+height/2, z+.055, .023, height-.041, .008);
    }
    for (const y of [.139,.903,1.337]) {
      p.box(metal, x, y, -.01, .084, .043, 1.11);
      p.box(rim, x, y+.014, -.01, .088, .009, 1.113);
    }
    for (let i=0; i<7; i++) {
      const u = .115+i*.056;
      const feather = new THREE.BoxGeometry(.043, .085+i*.012, .016).rotateZ(-side*.44);
      p.add(feather, i%2 ? turquoise : gold, side*u, 1.57+i*.02, -.528);
    }
    p.add(new THREE.BoxGeometry(.348,.024,.02).rotateZ(side*.392), gold, side*.286,1.711,-.522);
    p.box(metal, side*.474, 1.01, -.53, .029, 1.8, .023);
  }
  p.barrel(gold, 0, 1.626, -.52, .111, .021);
  p.barrel(red, 0, 1.626, -.505, .093, .012);
  p.box(shadow, 0, 1.979, -.025, 1.196, .058, 1.15);
  p.box(metal, 0, 1.965, .558, 1.215, .027, .119);
  p.box(blue, 0, 2.012, .557, 1.228, .07, .119);
  p.box(gold, 0, 2.059, .544, 1.248, .025, .17);
  p.box(shadow, 0, 2.025, .619, .623, .195, .088);
  for (let i=-10; i<=10; i++) if (Math.abs(i)>5)
    p.box(i%2 ? gold : turquoise, i*.057, 2.012, .62, .039, .057, .009);
  finish(p, 'sun and cornice');

  const wire = hardware(root);
  for (const s of sides) {
    for (const dy of [-.014,.014])
      wire.add(new THREE.BoxGeometry(1.218,.018,.018).rotateZ(s*.429), rim, 0, .987+dy, .623);
    for (const y of [.734,1.24]) wire.barrel(metal, s*.556, y, .58, .029, .116);
  }
  wire.barrel(clay, 0, .987, .64, .098, .038);
  wire.barrel(red, 0, .987, .664, .082, .013);
  for (const s of sides) wire.add(new THREE.BoxGeometry(.112,.018,.008).rotateZ(s*.785), rim, 0,.987,.674);
  const bolt = finish(wire, 'wire and seal');
  bolt.visible = false;
  return { leaves: sides.map(side => leaf(root, side)), bolt };
}

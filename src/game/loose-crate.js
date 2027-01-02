import * as THREE from 'three';
import { floorLit } from '../core/play.js';
import { hardware } from './repair-hardware.js';

// Both halves swing clear on entry. The room's pull is exactly on the
// centre seam, 70 cm out from the guard, not on either corner post.
export const looseCrate = {
  name: 'Crate with a loose side', depth: .599, hinge: .616, offset: 0, pull: .70,
  shadow: '#2b201b', metal: '#b1844c', rim: '#ffda9a', patina: '#76573d',
};

// Replace just crate_hide. The tall, open crate the Lamplighter comes
// from shares this wood mesh, as do the pallets and the other freight.
export function cutLooseCrate(g, h) {
  const p = g?.attributes?.position, index = g?.index;
  if (!p || index?.count !== 6228 || g.groups.length) return false;
  const within = i => Math.abs(p.getX(i)-h.x) <= .701 && Math.abs(p.getZ(i)-h.z) <= .701
    && p.getY(i) >= -.001 && p.getY(i) <= 2.101;
  const keep = [];
  for (let i=0; i<index.count; i+=3) {
    const a = index.getX(i), b = index.getX(i+1), c = index.getX(i+2);
    if (!within(a) || !within(b) || !within(c)) keep.push(a,b,c);
  }
  if (index.count-keep.length !== 314*3) return false;
  g.setIndex(keep);
  return true;
}

const sides = [-1,1], timber = ['#986239','#b17d4e','#916041','#bd8752','#a66f44','#ac794d','#98683f'];
const end = '#64412d', batten = '#bb8a53', iron = '#393835', zinc = '#968978', rust = '#85412d';
// The outer faces take the real spotlight. Only the wood around the
// opening picks up reflected amber inside. Use world coordinates so
// both eyes and both moving leaves see the same patch of light.
function reflectedLure(material, sweep) {
  material.customProgramCacheKey = () => 'loose-crate-spill';
  material.onBeforeCompile = shader => {
    shader.uniforms.crateSweep = { value: sweep };
    shader.vertexShader = 'varying vec3 cratePoint;\n' + shader.vertexShader
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        cratePoint = (modelMatrix * vec4(transformed, 1.)).xyz;`);
    shader.fragmentShader = 'varying vec3 cratePoint; uniform vec3 crateSweep;\n' + shader.fragmentShader
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        vec2 offset = (cratePoint.xz - crateSweep.xy) * vec2(2.7, 5.);
        float lip = 4.8 * (abs(cratePoint.y - 1.61) - .305);
        float spill = crateSweep.z * exp(-dot(offset, offset) - lip * lip);
        totalEmissiveRadiance += diffuseColor.rgb * vec3(.078, .036, .009) * spill;`);
  };
}

function finish(parts, name, grain, sweep) {
  const mesh = parts.finish('Loose crate · '+name, {
    map: grain ?? null, roughness: grain ? .86 : .54, metalness: grain ? 0 : .32, emissive: '#0c0907',
  });
  if (grain) {
    const { position:p, uv } = mesh.geometry.attributes;
    for (let i=0; i<p.count; i++) uv.setXY(i,p.getX(i)+p.getZ(i),p.getY(i));
  }
  if (sweep) reflectedLure(mesh.material, sweep);
  floorLit(mesh.material);
  mesh.receiveShadow = true;
  return mesh;
}

function half(root, side, grain, sweep) {
  const { hinge, depth } = looseCrate;
  const pivot = new THREE.Group(), x = u => side*(u-hinge);
  pivot.position.set(side*hinge,0,depth);
  root.add(pivot);
  const wood = hardware(pivot), trim = hardware(pivot);
  // Below the missing boards, a separate lower gap catches the close,
  // low approach. Keep wood behind both the exterior and return sockets.
  for (let i=0; i<6; i++)
    wood.box(timber[(i+(side>0?1:0))%7],x(.307),.193+i*.179,0,.602,.169,.046);
  wood.box(end,x(.306),1.274,0,.603,.049,.046);
  wood.box(batten,x(.15),1.31,0,.088,.169,.048);
  for (const u of [.045,.568]) {
    wood.box(batten,x(u),.71,.029,.076,1.199,.03);
    wood.box(end,x(u),.71,-.027,.071,1.2,.016);
    for (const y of [.156,.873,1.262]) trim.barrel(zinc,x(u),y,.045,.008,.007);
  }
  wood.add(new THREE.BoxGeometry(.751,.083,.033).rotateZ(side*.958),batten,x(.304),.513,.026);
  // A rosette at the seam and steel bands across the boards. Put the
  // direction plate on the opposite leaf from the player's live hand.
  trim.box(iron,x(.034),1.05,.039,.068,.291,.018);
  for (const y of [.182,.81,1.244]) {
    trim.box(iron,x(.308),y,.05,.609,.051,.012);
    trim.box(zinc,x(.308),y+.022,.057,.598,.004,.004);
    trim.barrel(iron,0,y,.057,.017,.121,true);
    for (const u of [.058,.498,.57]) trim.barrel(zinc,x(u),y,.057,.01,.008);
    for (const s of sides) trim.barrel(zinc,0,y+s*.058,.057,.019,.011,true);
  }
  // Twin "this way up" shipping stencils, clear of the working plate.
  for (const u of [.397,.483]) {
    trim.box(rust,x(u),1.042,.024,.019,.148,.004);
    for (const s of sides)
      trim.add(new THREE.BoxGeometry(.056,.019,.004).rotateZ(-s*.94),rust,x(u)+s*.016,1.094,.025);
  }
  trim.box(rust,x(.44),.956,.024,.172,.016,.004);
  finish(wood,'loose boards',grain,sweep);
  finish(trim,'hinges and shipping marks');
  return pivot;
}

export function buildLooseCrate(root, grain, sweep) {
  const wood = hardware(root), trim = hardware(root);
  for (let i=0; i<11; i++)
    wood.box(timber[(i+3)%7],0,.121+i*.181,-.651,1.298,.178,.049);
  wood.box(end,0,2.047,0,1.389,.105,1.383);
  wood.box(end,0,.049,0,1.385,.095,1.37);
  wood.box(batten,0,2.012,.653,1.397,.174,.089);
  wood.box(batten,0,.053,.649,1.397,.099,.098);
  for (const side of sides) {
    // The west-side opening faces the van. The front gap faces the
    // Storage door and the lane back out to the Service corridor.
    for (let i=0; i<7; i++)
      wood.box(timber[(i+2)%7],side*.649,.193+i*.179,-.02,.055,.169,1.222);
    for (const z of [-.646,.615]) {
      wood.box(batten,side*.656,1.047,z,.086,2.09,.107);
      for (const y of [.178,1.246,2.013])
        trim.box(iron,side*.695,y,z,.014,.093,.157);
    }
    for (const y of [.178,.81,1.246])
      trim.box(iron,side*.679,y,-.012,.012,.048,1.189);
    wood.box(batten,side*.649,1.964,-.012,.081,.112,1.225);
    for (const y of [.102,1.239,2.02]) {
      trim.box(iron,side*.574,y,.698,.233,.079,.013);
      for (const u of [.493,.646]) trim.barrel(zinc,side*u,y,.709,.013,.013);
    }
  }
  finish(wood,'packing case',grain,sweep);
  finish(trim,'corner irons');
  // Cross-nail the two uprights together, not a loose panel floating
  // on the approach marker. Leave the red refusal grip reachable.
  const nails = hardware(root);
  for (const s of sides) {
    const tilt = s*.335, z = .729+s*.022;
    nails.add(new THREE.BoxGeometry(1.409,.132,.041).rotateZ(tilt),s>0 ? batten : timber[0],0,1.591,z);
    for (const u of [-.66,-.614,.614,.66]) {
      const y = 1.591 + u*Math.tan(tilt) + (Math.abs(u)>.64?.026:-.026);
      nails.barrel(iron,u,y,z+.022,.016,.011);
      nails.barrel(zinc,u,y,z+.029,.008,.007);
    }
  }
  const bolt = finish(nails,'cross-nailed braces',grain);
  bolt.visible = false;
  return { leaves: sides.map(side=>half(root,side,grain,sweep)), bolt };
}

import * as THREE from 'three';

// Merges many simple shapes into one mesh with a colour per corner. Used by the grey-box and by stand-ins.
const _v = new THREE.Vector3();
const _m4 = new THREE.Matrix4();
const _m3 = new THREE.Matrix3();
const _col = new THREE.Color();
const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);
const BOX_FACE = ['x+', 'x-', 'y+', 'y-', 'z+', 'z-'];   // the order three's box is made in, six index numbers a face

export class Mesher {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.i = []; }
  get empty() { return this.p.length === 0; }
  add(geo, m4, hex, skip = -1) {
    _col.set(hex);
    const pos = geo.attributes.position, nor = geo.attributes.normal;
    const base = this.p.length / 3;
    _m3.getNormalMatrix(m4);
    for (let k = 0; k < pos.count; k++) {
      _v.fromBufferAttribute(pos, k).applyMatrix4(m4);
      this.p.push(_v.x, _v.y, _v.z);
      this.u.push(_v.x, _v.z);
      _v.fromBufferAttribute(nor, k).applyMatrix3(_m3).normalize();
      this.n.push(_v.x, _v.y, _v.z);
      this.c.push(_col.r, _col.g, _col.b);
    }
    const idx = geo.index.array;
    for (let k = 0; k < idx.length; k++) if (skip < 0 || Math.floor(k / 6) !== skip) this.i.push(base + idx[k]);
    return this;
  }
  // a box by its corners. x: across the building, y: up, z: back to front. `without` leaves one face undrawn
  // ('x+', 'x-', 'y+', 'y-', 'z+', 'z-': the face that looks that way), for a face nothing may ever see.
  box(x0, y0, z0, x1, y1, z1, hex, without = '') {
    _m4.makeScale(Math.max(1e-4, x1 - x0), Math.max(1e-4, y1 - y0), Math.max(1e-4, z1 - z0)).setPosition((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    return this.add(UNIT_BOX, _m4, hex, BOX_FACE.indexOf(without));
  }
  cyl(cx, cz, rTop, rBot, y0, y1, hex, seg = 20) {
    const g = new THREE.CylinderGeometry(rTop, rBot, y1 - y0, seg);
    _m4.makeTranslation(cx, (y0 + y1) / 2, cz);
    this.add(g, _m4, hex); g.dispose();
    return this;
  }
  ball(cx, cy, cz, rx, ry, rz, hex) {
    const g = new THREE.SphereGeometry(1, 16, 12);
    _m4.makeScale(rx, ry, rz).setPosition(cx, cy, cz);
    this.add(g, _m4, hex); g.dispose();
    return this;
  }
  rod(ax, ay, az, bx, by, bz, r, hex, seg = 8) {
    const d = new THREE.Vector3(bx - ax, by - ay, bz - az);
    const len = d.length();
    const g = new THREE.CylinderGeometry(r, r, len, seg);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    const m = new THREE.Matrix4().compose(new THREE.Vector3((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2), q, new THREE.Vector3(1, 1, 1));
    this.add(g, m, hex); g.dispose();
    return this;
  }
  // a flat rectangle facing up (a floor) or down (a ceiling)
  flat(x0, z0, x1, z1, y, hex, up = true) {
    const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0);
    _m4.makeRotationX(up ? -Math.PI / 2 : Math.PI / 2).setPosition((x0 + x1) / 2, y, (z0 + z1) / 2);
    this.add(g, _m4, hex); g.dispose();
    return this;
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    g.setIndex(this.p.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(this.i, 1) : new THREE.Uint16BufferAttribute(this.i, 1));
    g.computeBoundingSphere();
    return g;
  }
}

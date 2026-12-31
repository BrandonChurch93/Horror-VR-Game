// Compartments of the two glazed cases in the Great Hall, in millimetres.
// The east end wall is thicker to take the keeper door.
import * as T from 'three';

export function paint(g, colourAt) {
  const p = g.attributes.position, paint = new T.Float32BufferAttribute(new Float32Array(p.count*3),3);
  for (let i=0;i<p.count;i++) {
    const c = colourAt(i,p.getX(i),p.getY(i),p.getZ(i));
    paint.setXYZ(i,c.r,c.g,c.b);
  }
  return g.setAttribute('color',paint);
}

export function oval(x,y,z,a,b,c,tilt=0) {
  return new T.SphereGeometry(1,8,5).scale(a,b,c).rotateZ(tilt).translate(x,y,z);
}

export function lining({bar,pin},left,right) {
  const centre=(left+right)/2, span=right-left;
  const brass=0xd3a259, enamel=0x193738;
  for (const s of [-1,1]) {
    const x=centre+(span/2-30)*s, y=1760+834*s;
    bar('reveal',enamel,x,1760,14726,48,1712,42);
    bar('reveal',enamel,centre,y,14726,span-108,44,42);
    bar('bead',brass,x-17*s,1760,14751,9,1696,8);
    bar('bead',brass,centre,y-16*s,14751,span-96,9,8);
    for (const t of [-1,1]) {
      const corner=1760+818*t;
      pin('corner brace',brass,[x-17*s,corner-168*t,14751],[x-185*s,corner,14751],6,6);
      bar('corner stud',brass,x-68*s,corner-51*t,14751,28,28,8,0,Math.PI/4);
    }
  }
}

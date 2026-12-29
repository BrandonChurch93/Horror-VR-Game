// Half extents of the oak top, in metres. The short side faces the
// Security doorway. The stand stays behind when the tray is taken.
export const TRAY_PAD = { x: 0.17, z: 0.225 };

export function overStand(stand, x, z, margin = 0) {
  return Math.abs(x - stand.x) <= TRAY_PAD.x + margin &&
         Math.abs(z - stand.y) <= TRAY_PAD.z + margin;
}

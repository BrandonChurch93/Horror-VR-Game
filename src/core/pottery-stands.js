// The two oak supports are part of the room mesh, but not its walking
// grid. Their footprints remain solid after the pots are gone.
export const POT_OFFSETS = [-0.30, 0, 0.30];

export function onPotteryStand(a, table, x, z, margin) {
  if (a && (x - a.x) ** 2 + (z - a.y) ** 2 < (.18 + margin) ** 2) return true;
  return !!table && Math.abs(x - table.x) < .5 + margin && Math.abs(z - table.y) < .3 + margin;
}

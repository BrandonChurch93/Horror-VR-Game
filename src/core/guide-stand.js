// Local metres, with the folding map projecting into the north aisle.
// The hem yields by 12 mm before the body comes up against the shelf.
export const GUIDE_STAND = { foot: .222, side: .145, lip: .4, halfMap: .081, give: .012 };

export function touchesStand(dx, dz, radius) {
  const { foot, side, lip, halfMap, give } = GUIDE_STAND;
  return Math.abs(dx) < foot + radius && Math.abs(dz) < side + radius ||
    Math.abs(dx) < halfMap + radius && dz < 0 && dz > -(lip - give + radius);
}

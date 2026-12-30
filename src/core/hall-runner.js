// West from the Lobby arch to the hollow tree. World metres, shared by
// the woven surface and the guard's footfalls. Stone beyond either edge.
export const HALL_RUNNER = { west: 20.36, east: 28.16, north: 27.5, south: 29.3 };
// The exhibit is a hollow tree. From the arch the player sees the cloth.
export const HALL_COVER = 'Red curtains';
export const WOOL_HEIGHT = 0.009;
// The shelf centre sits this far south of the bottle pickup, towards the wall.
export const TROLLEY_INSET = 0.4;

export function onHallRunner(x, z) {
  const r = HALL_RUNNER;
  return x >= r.west && x <= r.east && z >= r.north && z <= r.south;
}

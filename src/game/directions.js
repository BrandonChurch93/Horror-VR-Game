// The guard and the camera being watched can be in different rooms.
// Read only faults that have already sounded, in the same order as the tablet.
export const FAULT = {
  J1: 'Breaker', J2: 'Phone', J3: 'Climate alarm', J4: 'Burst pipe', J5: 'Roller door', J6: 'Motion sensor',
  J7: 'Open case', J8: 'Window', J9: 'PA', J10: 'Fire panel', J11: 'Cameras', J12: 'Tap',
};

export function makeDirections(nav, sim, jobs, walkable) {
  const room = (node) => nav.rooms[nav.room[node]];
  const jobByCode = new Map(jobs.map((job) => [job.code, job]));
  // Follow the *walkable* path until it crosses a threshold. A straight
  // bearing to Storage from the office would point through a solid wall.
  function firstExit(from, job) {
    const here = room(from);
    if (!job || here.id === job.room) return null;
    let n = from;
    for (let hops = 0; n !== job.node && hops < nav.N; hops++) {
      const next = sim.nextHop(n, job.node);
      if (next === n) break;
      const there = room(next);
      if (there !== here) {
        const door = nav.doors.find((d) => (d.a === here.id && d.b === there.id) || (d.b === here.id && d.a === there.id));
        return door ? { door, there } : null;
      }
      n = next;
    }
    return null;
  }

  // The pipe is behind two banks of shelving. A bearing to the valve
  // through a rack would tell a guard at the south door to walk into it.
  // Prefer the signed lane; if a second obstacle blocks that too, follow
  // the route to its next usable bend. Test body clearance, not eye height.
  function valveApproach(b, from, job) {
    const clear = (x, z) => walkable(b.x, b.z, x, z);
    if (clear(job.x, job.z)) return null;
    for (const z of [5, 9.25]) {
      if (clear(job.x, z)) return { x: job.x, z };
    }
    let n = from;
    for (let i = 0; i < nav.N && n !== job.node; i++) {
      const next = sim.nextHop(n, job.node);
      if (next === n || (n !== from && !clear(nav.x[next], nav.y[next]))) break;
      n = next;
    }
    return { x: nav.x[n], z: nav.y[n] };
  }

  let lastNode, lastJob, exit, bend;
  return (b, night) => {
    const node = sim.nodeAt(b.x, b.z);
    const from = node < 0 ? night.P.node : node;
    const here = room(from);
    const job = jobByCode.get(night.jobs.find((j) => j.fixedAt < 0)?.code);
    if (lastNode !== from || lastJob !== job) {
      exit = firstExit(from, job);
      bend = job?.code === 'J4' && here.id === job.room ? valveApproach(b, from, job) : null;
      lastNode = from;
      lastJob = job;
    }
    const at = { room: here.id, here: here.name };
    if (!job || (!exit && job.room !== here.id)) return at;
    // Recompute the bearing even on a stationary turn. In the destination
    // room, point at the actual control rather than its approach position.
    const dx = (exit?.door.x ?? bend?.x ?? job.wx) - b.x;
    const dz = (exit?.door.y ?? bend?.z ?? job.wz) - b.z;
    const sin = Math.sin(b.yaw), cos = Math.cos(b.yaw);
    const angle = Math.atan2(dx * cos - dz * sin, -dx * sin - dz * cos);
    const turn = Math.abs(angle) < Math.PI / 5 ? 'Ahead' : Math.abs(angle) > 3 * Math.PI / 4 ? 'Behind you' : angle < 0 ? 'Left' : 'Right';
    const target = job.code === 'J4' ? (bend ? 'Valve aisle' : 'Valve wheel') : 'Red light';
    return { ...at, code: job.code, door: exit?.door.code ?? null, next: exit?.there.name ?? target, turn };
  };
}

// Desktop uses one line. A headset can break at this same boundary without
// separating "Behind you" from the name of the door.
export const DISPATCH_BREAK = '   ·   ';

// A short dispatch, never a waypoint glued to the player's field of view.
// Interaction instructions, cover, a raised tablet and nearby danger take priority.
export function dispatch(session, b, directions, key) {
  const { night, cfg } = session;
  if (b.tablet || b.phase !== 'free' || b.prompt) return null;
  const latest = night.jobs.at(-1);
  if (!latest) return night.t < 5 ? { text: directions.here + DISPATCH_BREAK + key + ' for cameras and alarms' } : null;
  const fixed = night.jobs.filter((j) => j.fixedAt >= 0);
  const lastFix = fixed.reduce((most, j) => !most || j.fixedAt >= most.fixedAt ? j : most, null);
  if (lastFix && lastFix.fixedAt >= latest.brokeAt && night.t - lastFix.fixedAt < 4) {
    const text = fixed.length === cfg.jobs.count ? 'All faults fixed' + DISPATCH_BREAK + 'Survive until 6 AM'
      : 'Repair complete' + DISPATCH_BREAK + fixed.length + ' of ' + cfg.jobs.count + ' fixed';
    // Focus clears at green. Let VR keep the confirmation off the same part
    // without trying to infer the finished job from the next route or text.
    return { text, repair: lastFix.code };
  }
  if (latest.fixedAt >= 0 || night.t - latest.brokeAt >= 8) return null;
  const job = session.body.jobs.find((j) => j.code === latest.code);
  const alert = (FAULT[latest.code] ?? job.what) + ' in ' + session.roomName(job);
  const hint = latest.code !== directions.code ? key + ' for alarms' : directions.turn + ': ' + directions.next;
  return { text: alert + DISPATCH_BREAK + hint };
}

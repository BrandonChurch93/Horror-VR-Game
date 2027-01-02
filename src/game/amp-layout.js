// Local to the Sculpture court wall (right, up, out into the room).
// Used by the moving hardware and the controller paths, including the
// small fallback shapes when the mounted cabinet isn't available.
export const ampLayout = {
  kind: 'moves', off: 0.33, height: 1.55,
  parts: [
    { kind: 'leaf', name: 'cupboard door', hinge: -0.15, dir: 1, w: 0.3, tall: 0.31, up: -0.045, from: 0, to: 90, grip: 0.25, ends: 0.5 },
    { kind: 'slide', name: 'plug', a: [-0.05, 0, -0.05], b: [-0.05, 0, 0.07], size: [0.05, 0.05, 0.06],
      plate: { size: [0.1, 0.1, 0.01], at: [-0.05, 0, -0.045] }, ends: 1 },
  ],
};

// From the controller arc to the centre of the brass shaft, along the
// swinging door's normal. The controller still travels the original arc.
export const ampPull = { z: .061, radius: .018 };

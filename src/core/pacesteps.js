// The decisions of holding the pace, with nothing of the page in them (pace.js applies them to the drawing size).
// Given the time between each two pictures, it says which step of the drawing size to draw at.
//
// p (config/showcase.json, tiers.<setting>.draw.pace):
//   steps   the drawing size as a share of the full size, from full downward, e.g. [1, 0.85, 0.7]
//   window  how many pictures are looked at before a decision
//   slow    a window is slow when its middle picture took more than this many times the pace's picture time
//   calm    how many windows in a row must hold the pace before a step up is tried; doubled (up to `most`) each time
//           a step up does not hold, so a size that is just too large is not tried again and again
//   pause   a gap longer than this many ms is a pause (the tab was hidden, a file was loading), not a slow picture
// goal: the pace's picture time in ms.
// No clock is read here and nothing is random: the same times give the same steps.
export function makeSteps(p, goal) {
  const s = { at: 0, need: p.calm, held: 0, tried: false, times: [], changes: 0 };
  return {
    get at() { return s.at; },
    get share() { return p.steps[s.at]; },
    get changes() { return s.changes; },
    get waitsFor() { return s.need; },
    // dt: ms between two pictures. Answers true when the step changed.
    feed(dt) {
      if (!(dt > 0) || dt > p.pause) return false;
      s.times.push(dt);
      if (s.times.length < p.window) return false;
      const t = s.times.sort((a, b) => a - b), mid = t[t.length >> 1], was = s.at;
      s.times = [];
      if (mid > goal * p.slow) {
        if (s.tried) s.need = Math.min(s.need * 2, p.most);   // the step up did not hold: wait twice as long before the next
        s.tried = false; s.held = 0;
        if (s.at < p.steps.length - 1) s.at++;
      } else {
        s.tried = false;
        if (s.at > 0 && ++s.held >= s.need) { s.at--; s.held = 0; s.tried = true; }
      }
      if (s.at !== was) s.changes++;
      return s.at !== was;
    },
  };
}

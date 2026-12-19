// The stand-ins are made here, off the page's own thread, so that making 200 sounds in code never holds up a picture.
// Asked with { seed }; answers one { name, cue } for each cue (the samples are handed over, not copied), then { done }.
// The same makers and the same seed as on the page: the samples are the same wherever they are made.
import { makeBank } from './bank-make.js';

self.onmessage = (e) => {
  const bank = makeBank(e.data.seed);
  for (const name of bank.names) {
    const cue = bank.get(name);
    self.postMessage({ name, cue }, cue ? cue.ch.map((c) => c.buffer) : []);
  }
  self.postMessage({ done: true });
};

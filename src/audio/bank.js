// The bank of stand-ins, as the game and every tool take it: makeBank(seed) and levelOf(name), the same as ever. The
// makers themselves are in bank-make.js. This file adds one thing to them, the worker that makes the stand-ins off the
// page's thread (bank-worker.js), and it is the only file that names it: the worker is made of bank-make.js, and a
// packer (Vite) refuses a worker whose own code names the worker again.
import { makeBank as make } from './bank-make.js';
export { levelOf } from './bank-make.js';

// Vite packs a worker, with everything it imports, into the built site only where it reads `new Worker(new URL(…,
// import.meta.url))` word for word; any other name for the constructor leaves the worker's file as it is, with imports
// that the built site does not have. So the constructor is called `Worker` here. It is the one handed to inWorker(W):
// the browser's own, or the one a test gives in its place.
const start = (Worker) => new Worker(new URL('./bank-worker.js', import.meta.url), { type: 'module' });

export function makeBank(seed) { return make(seed, start); }

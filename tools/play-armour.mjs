// The kind `armour`: the three creatures in the Armour hall, the second rough room, flashlight off, 5 m off: can each be made
// out? Asked by the lead on Dec 12 (1:10 AM MT). The check itself, its ways and its measure are in tools/play-dock.mjs.
import { runIn } from './play-dock.mjs';
export const kind = 'armour';
export const run = (ctx, opt = {}) => runIn(ctx, opt, 'armour');

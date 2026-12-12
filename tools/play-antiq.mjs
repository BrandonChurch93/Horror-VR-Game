// The kind `antiq`: the three creatures in Antiquities, the fourth rough room (play-10), flashlight off, 5 m off: can each be
// made out? Asked by the lead on Dec 12 (2:33 AM MT). The check itself, its ways and its measure are in tools/play-dock.mjs.
import { runIn } from './play-dock.mjs';
export const kind = 'antiq';
export const run = (ctx, opt = {}) => runIn(ctx, opt, 'antiq');

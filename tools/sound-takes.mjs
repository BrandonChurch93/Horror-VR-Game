// npm run sound:takes
// Counts the plan of takes (src/audio/takes.js) and holds it to what kit/11-SOUND.md states. CALLS NOTHING: it reads a
// table and the names of the bank, and no more. No key is read, nothing is fetched, no credit is spent.
//   --write   write the table out as src/audio/TAKES.md (without it: say whether that page is the table's own)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { count, page } from '../src/audio/takes.js';
import { makeBank } from '../src/audio/bank.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), file = path.join(ROOT, 'src/audio/TAKES.md');
const names = makeBank().names, c = count(names), text = page(names);
if (process.argv.includes('--write')) fs.writeFileSync(file, text);
const same = fs.existsSync(file) && fs.readFileSync(file, 'utf8') === text;
console.log(`${c.calls} calls planned for one take of everything, none made: ${c.effects.calls} sound effects (${c.effects.seconds} s, ${c.effects.loops} asked to loop), ${c.music.calls} pieces of music (${c.music.seconds} s), ${c.speech.calls} of speech (${c.speech.characters} characters; the line ${c.speech.line}, its audition sample ${c.speech.sample}).`);
console.log(`By stage: ${Object.entries(c.stages).map(([s, n]) => `${s}: ${n}`).join(', ')}. By group, seconds: ${Object.entries(c.groups).map(([g, s]) => `${g} ${s}`).join(', ')}. The longest effect prompt has ${c.longest} characters.`);
console.log(`${c.none.length} cues of the bank have no take in the kit's list (named at the foot of src/audio/TAKES.md).`);
console.log(c.bad.length ? `sound:takes FAIL: ${c.bad.join('; ')}` : `sound:takes PASS: every group's seconds are the kit's, every length and prompt is inside what ElevenLabs states, every name is in the bank.${same ? ' src/audio/TAKES.md is the table\'s own.' : ' src/audio/TAKES.md IS NOT the table\'s own: run with --write.'} No credit is guessed and no call is made.`);
process.exit(c.bad.length || !same ? 1 : 0);

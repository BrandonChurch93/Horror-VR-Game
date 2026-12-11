// Loads the world for Node tests. Default: path search on demand, as the game ships. { table: true }: the Round 15 all-pairs table.
import fs from 'node:fs';
import path from 'node:path';
import { makeWorld } from '../../src/sim/night.js';
import { makePaths } from '../../src/sim/paths.js';

export function loadWorld(dir, { table = false, losTable = true, keep = null } = {}) {
  const nav = JSON.parse(fs.readFileSync(path.join(dir, 'nav.json'), 'utf8'));
  const sb = fs.readFileSync(path.join(dir, 'sight.u8'));
  const sight = new Uint8Array(sb.buffer, sb.byteOffset, sb.length);
  if (table) {
    const b = fs.readFileSync(path.join(dir, 'dist.u16'));
    return makeWorld({ nav, sight, table: new Uint16Array(b.buffer, b.byteOffset, nav.N * nav.N), losTable });
  }
  return makeWorld({ nav, sight, paths: makePaths(nav, { keep: keep ?? nav.N }), losTable });
}

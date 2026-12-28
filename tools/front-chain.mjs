// Bake the forged iron and brass from the mechanical study, not the
// study's scene, cameras or Node dependencies. Run: node tools/front-chain.mjs
import { writeFileSync } from 'node:fs';
import { model } from './lib/shackle-model.mjs';
import { finishes } from './lib/shackle-object.mjs';

const { parts, details } = model();
const xyz = [], colour = [], triangles = [];
const units = 10000; // 0.1 mm per unit, local to the centre of the lock's chain
for (const { p, f } of parts) {
  const index = new Map();
  for (const { name, abc } of f) for (const i of abc) {
    const key = name + ':' + i;
    if (!index.has(key)) {
      index.set(key, colour.length);
      xyz.push(...p[i].toArray().map(v => Math.round(v * units)));
      colour.push(finishes[name]);
    }
    triangles.push(index.get(key));
  }
}
const data = { units, travel: details.travel, xyz, colour, triangles };
writeFileSync('data/front-chain.json', JSON.stringify(data) + '\n');
console.log('Front door chain:', colour.length, 'vertices,', triangles.length / 3, 'triangles');

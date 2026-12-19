// Keep the first failure on its original worker, never count a different
// package (or an arbitrary development server) as the repaired night.
import assert from 'node:assert/strict';
import {original,rung,outage,pins,inspectBuild} from './comfort-release.mjs';

export function breakerBuild(dir){
  const pkg=inspectBuild(dir),release=pins(pkg.summary.game);
  assert([original,rung,outage].includes(release),'Not a switch test target');
  pkg.site.release=release;
  return pkg;
}

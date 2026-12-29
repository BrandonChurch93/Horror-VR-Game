// Use the installed geometry in the optional handle studies too.
import { alms } from '../../src/game/coin-tray.js';
export { alms };

// Swap only the drawing, after the game tray has followed the grip.
// Restore the original before the next rule sample.
export function mount({pool,things,i,o},build=alms){
  const tray=things.group.getObjectByName('N29 donation tray');
  if(o.code!=='N29'||o.takes!=='coins'||Math.abs(o.tall-.3377)>1e-6||things.as(i)!=='tray'||!tray)
    throw new Error('Not the Lobby donation tray');
  const mesh=build();
  let replaced=false,detached=false;
  mesh.visible=false;things.group.add(mesh);
  function rest(){
    if(replaced)tray.visible=true;
    replaced=false;mesh.visible=false;
  }
  function sync(){
    if(detached)throw new Error('Detached tray');
    rest();
    if(!tray.visible||o.broken)return;
    tray.parent.add(mesh);
    mesh.position.copy(tray.position);mesh.quaternion.copy(tray.quaternion);
    tray.visible=false;replaced=true;
    mesh.visible=true;
  }
  function remove(){
    if(detached)return;
    rest();mesh.removeFromParent();mesh.geometry.dispose();mesh.material.dispose();detached=true;
  }
  return {mesh,sync,rest,remove};
}

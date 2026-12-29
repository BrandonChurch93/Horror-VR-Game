// Keep the old tray-versus-tins fixture on the same geometry as play.
import { tins } from '../../src/game/paint-tins.js';
export { tins };

// After the game has updated the held anchor, substitute the drawing
// in the N7 slot only. Return ownership before the next simulation
// sample, even if a test ends with one glove still holding the tins.
export function mount({pool,things,i,o}){
  if(o.code!=='N7'||o.tall!==.3377||things.as(i)!=='copy')throw new Error('Not the Workshop copy');
  const {api}=pool,mesh=tins();let replaced=false,detached=false;
  mesh.visible=false;things.group.add(mesh);
  function rest(){
    if(replaced)api.showCopy('N7',true);
    replaced=false;mesh.visible=false;
  }
  function sync(){
    if(detached)throw new Error('Detached tins');
    rest();
    const copy=api.copyAt('N7');
    if(!copy.shown||o.broken)return;
    const [y,x,z]=copy.turn;
    mesh.position.fromArray(copy.at);mesh.rotation.set(x,y,z,'YXZ');
    api.showCopy('N7',false);
    if(api.copyAt('N7').shown)throw new Error('N7 visibility is pinned');
    replaced=true;mesh.visible=true;
  }
  function remove(){
    if(detached)return;
    rest();mesh.removeFromParent();mesh.geometry.dispose();mesh.material.dispose();detached=true;
  }
  return {mesh,sync,rest,remove};
}

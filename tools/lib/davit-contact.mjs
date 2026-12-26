// Components shared between the fixed and perturbed runs, independent
// of the pose solver. A negative bound alone does not prove a contact.
import {Box3} from 'three';
import {hit} from './outrigger-room.mjs';
export function mouth(list){
  // A stalk is supposed to start inside the head. Do not count that
  // attachment as a fault. The glass, by contrast, must clear the skull.
  const boxes=name=>list.filter(f=>f.name===name)
    .map(f=>({...f,box:new Box3().setFromPoints(f.tri)}));
  const targets={jaw:boxes('jaw'),maw:boxes('maw'),head:boxes('head')};
  const crossings={};
  for(const f of list)if(f.name==='bulb'||f.name==='stalk'||f.name==='upper neck'){
    for(const [name,faces] of Object.entries(targets)){
      if(name==='head'&&f.name!=='bulb')continue;
      const key=f.name+'/'+name;if(crossings[key])continue;
      const witness=hit(f,faces);
      if(witness)crossings[key]=witness[2];
    }
  }
  return crossings;
}

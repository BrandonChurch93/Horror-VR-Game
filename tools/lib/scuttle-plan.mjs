// R744. Overhead map for the cupboard comparison. Both trajectories
// use the same world basis. No inference of a hit from a 2D overlap.
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {V,points,round,xyz,west,east,front,back,obstacle,crossing} from './scuttle-scene.mjs';
const eq=assert.deepStrictEqual;
const xz=p=>[round(p.x),round(p.z)];
// The head is convex. The doors are drawn in plan as silhouettes of
// their full triangles, so their inset pressings survive the turn.
function hull(faces){
  const a=Array.from(new Set(faces.flatMap(f=>f.tri)),xz).sort(([a,b],[x,y])=>a-x||b-y);
  function arc(pts){
    const stack=[];
    for(const [x,y] of pts){
      while(stack.length>1){
        const [i,j]=stack.at(-2),[u,v]=stack.at(-1);
        if((u-i)*(y-j)-(v-j)*(x-i)>0)break;
        stack.pop();
      }
      stack.push([x,y]);
    }
    return stack.slice(0,-1);
  }
  const outline=arc(a).concat(arc([...a].reverse()));
  assert(outline.length>=3);
  return outline;
}
const centre=a=>V().setFromMatrixPosition(a.world);
export function tracks(){
  const plans=[{path:[]},{path:[]}];
  const add=({q,alt,row,c,panels})=>{
    const {t}=row;if(t>17)return;
    for(const [j,s] of [q,alt].entries()){
      const plan=plans[j],head=s.actor[1];
      eq(head.name,'head');eq(t,plan.path.length-1);
      const at=centre(head);if(j)eq(xyz(at),row.skull);
      plan.path.push(xz(at));
      if(t!==8)continue;
      const walls=obstacle(j?panels:c.set);
      const hits=walls.flatMap(w=>{
        const v=crossing(head,w);return v?[[w.name,v.point]]:[];
      });
      eq(hits,j?[]:[['west',[48.5,.777689,12.71651]]]);
      Object.assign(plan,{head:hull(head.faces),doors:walls.slice(4).map(w=>hull(w.faces)),
        eyes:points(s).slice(0,2).map(xz),hits});
    }
  };
  return {plans,add};
}
export async function overhead(plans){
  eq(plans[0].eyes,plans[1].eyes);eq(plans[0].path[0],plans[1].path[0]);
  const v=['<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640" font-family="DejaVu Sans">'];
  const add=s=>v.push(s),ink='#f0f3f6',type='#a9c2d3',steel='#95a9ba';
  const scale=250,X=x=>+(36+(x-47.45)*scale).toFixed(3),Y=z=>+(70+(z-11.1)*scale).toFixed(3);
  const pair=([x,z])=>X(x)+','+Y(z);
  const at=(x,y,text,fill=ink,size=23,bold=false)=>add('<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+fill+'" font-weight="'+(bold?'bold':'normal')+'">'+text+'</text>');
  const path=(d,stroke,w,fill='none')=>add('<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>');
  function dot([x,z],r,c,rim='#101c28'){
    add('<circle cx="'+X(x)+'" cy="'+Y(z)+'" r="'+r+'" fill="'+c+'" stroke="'+rim+'" stroke-width="2"/>');
  }
  for(const [i,p] of plans.entries()){
    eq(p.path.length,19);
    const accent=i?'#64dcc6':'#ff9c77',a=X(west),b=X(east),d=Y(front),e=Y(back);
    add('<g transform="translate('+(640*i)+' 0)"><rect width="638" height="640" fill="#101c28"/>');
    for(let t=0;t<9;t++){
      const x=a+(t-4)*62.5,y=d+(t-5)*62.5;
      if(y>70&&y<540)path('M24 '+y+'H614','#203144',1.3);
      path('M'+x+' 77V542','#203144',1.3);
    }
    at(28,47,i?'Trial  /  Open doors':'Original  /  Shut doors',ink,28,true);
    path('M468 39v9h125v-9',type,2.5);at(495,35,'50 cm',type,20);
    path('M'+a+' '+d+'V'+e+'H'+b+'V'+d,steel,6,'#25394a');
    for(const f of p.doors)path('M'+f.map(pair).join('L')+'Z','#cbd9e3',4,'#cbd9e3');
    const [l,r]=p.eyes;
    path('M'+pair(l)+'L'+pair(r),ink,2);
    for(const pt of p.eyes)dot(pt,6,ink);
    at(X(l[0])+18,Y(l[1])+7,'Guard',ink);
    at(347,e+33,'Cupboard',type,22);
    path('M'+p.head.map(pair).join('L')+'Z',accent,2.5,i?'#22625f':'#793f3b');
    path('M'+p.path.map(pair).join('L'),accent,3.7);
    for(const [j,pt] of p.path.entries()){
      const [px,pz]=pt;
      assert(X(px)>30&&X(px)<600&&Y(pz)>75&&Y(pz)<535);
      dot(pt,j===9?7:j===18?9:4.4,accent);
    }
    const [x,z]=p.path.at(-1);
    at(X(x)+15,Y(z)+8,'+17',ink,22,true);
    at(X(p.path[0][0])-44,Y(p.path[0][1])-20,'Start',type,21);
    if(!i){
      const [x,,z]=p.hits[0][1];
      path('M'+a+' '+(Y(z)-23)+'v46','#ff584a',7);
      dot([x,z],8,'#ff594a','#ffe8df');
    }
    add('<rect y="564" width="638" height="76" fill="#17293a"/>');
    at(28,612,i?'+8   /   Turning toward the gap':'+8   /   Head hits the side panel',accent,26,true);
    add('</g>');
  }
  add('</svg>');
  const pixels=await sharp(Buffer.from(v.join(''))).removeAlpha().raw().toBuffer();
  eq(pixels.length,1280*640*3);
  return {pixels,notes:{source:'plan',scale,step:8,plans}};
}

// Controller requests in millimetres. The first grip is *on the door*.
// Do not test the plug by using E to skip that grip, or by pretending
// that one press equals a swing. The hand goes through all four quadrants
// of the quarter circle. The open hand then goes to the socket.
export function sequence(test){
  const rows=[];
  const act=(tag,steps,down,mm,photo=false,part='slide')=>rows.push({tag,steps,down,mm,photo,part});
  act('door',1,true,0,false,'leaf');
  for(let i=1;i<=4;i++)act('swing'+i,15,true,i/4,i===2,'leaf');
  act('loose',4,false,1,false,'leaf');
  act('open',6,false,0,true);
  if(test==='late'){
    // Move first, THEN close 100 mm down the line. Stay absolutely
    // still for two seconds. A closing edge and a sustained grip are
    // deliberately separate samples. Give the real pull a new grip.
    act('reach',4,false,100);
    act('grip',1,true,100,true);
    act('second',60,true,100);
    act('park',60,true,100,true);
    act('free',5,false,100);
    act('back',10,false,0);
    act('again',1,true,0);
    for(let i=1;i<=4;i++)act('out'+i,15,true,30*i,i===2||i===4);
  }else if(test==='snap'){
    // Fast full stroke, release immediately, then take it again
    // right where the hand stopped. No further pull for 120 steps.
    act('grip',1,true,0,true);
    for(let i=1;i<=3;i++)act('quick'+i,5,true,40*i,i===3);
    act('free',1,false,120,true);
    act('pause',60,false,120);
    act('again',1,true,120,true);
    act('second',60,true,120);
    act('park',60,true,120,true);
    // Still holding, retrace the line before a real pull. Do not
    // award any work for the return itself.
    act('back',15,true,0,true);
    for(let i=1;i<=4;i++)act('out'+i,15,true,30*i,i===3);
  }else throw Error(test);
  act('end',30,true,120,true);
  act('release',30,false,120,true);
  return rows;
}

// This function runs in the page. X.hold only supplies the measured
// number of fixed body steps per display. Every step uses the game's
// normal input processing, even on a long wait with no new sample.
export async function grips({hand,period}){
  const d=window.__court,X=window.__gameXR,F=window.__fx,H=window.__headset,C=H.controllers[hand];
  const {check,history:h}=d;
  const [leaf,slide]=F.piece('J9').parts;
  check(leaf.kind==='leaf'&&slide.kind==='slide'&&Math.abs(slide.length-.12)<1e-9,'not the stand-in pair');
  const path=[leaf,slide].map(v=>({kind:v.kind,length:v.length,points:v.way}));
  const native=X.after;
  let tag='calibrate',asked=null;
  const wrap=async n=>{
    check(n>0&&n<=60,'body clock');
    const before=X.state().game.steps;
    X.hold(true,n);d.calls++;
    const s=await native(n);
    check(s.presenting&&s.phase==='night'&&s.views===2&&s.game.steps===before+n&&
      s.source==='VR sticks and hands'&&s.wish.hands===2,'input dropped '+tag);
    const q=d.hand(s);
    h.hand.push({...q,tag,n,asked,xyz:[C.position.x,C.position.y,C.position.z],
      lightAt:s.fix.right?.grip,body:[s.game.x,s.game.z],fixed:F.fault('J9').fixedAt});
    return s;
  };
  X.after=wrap;
  F.light(.25,1.48,36.91);
  C.setButtonValueImmediate('squeeze',0);
  await F.hand('grip',...leaf.way[0]);
  // Close just after a tick. The first rule update with a grip must
  // see movement along the hinge, not the separate still-door defect.
  const k=X.state().game.steps;
  tag='align';await wrap(period-(k-1)%period);
  d.act=async a=>{
    tag=a.tag;
    asked=a.part==='leaf'?F.wayAt(leaf,a.mm):F.wayAt(slide,a.mm/(1000*slide.length));
    if(a.rise)asked[1]+=a.rise/1000;
    F.put('grip',...asked);C.setButtonValueImmediate('squeeze',Number(a.down));
    const s=await wrap(a.steps),q=d.hand(s);
    check(Math.hypot(...q.grip.map((x,i)=>x-asked[i]))<.0005,'grip missed '+tag);
    if(tag==='open')check(q.worked===1&&q.turn===1&&!q.grab&&!q.held.some(Boolean),
      'door did not open: '+JSON.stringify(q));
    return q;
  };
  return path;
}

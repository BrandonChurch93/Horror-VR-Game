// R454. Positions on the J9 quarter circle are fractions of a swing,
// not straight-line distances. A vertical offset tests contact range
// without changing the angle. The two controls never share a grip.
// The visibility check uses the same actions but takes six of the
// controller pictures after its three pre-grip blink observations.
export const arcShots=Object.freeze({
  park:'take',swing2:'swing',open:'half',out2:'pull',end:'fixed',release:'green'
});
export function swing(){
  const path=[];
  function move(tag,steps,down,mm,photo=false,rise=0,part='leaf'){
    path.push({tag,steps,down,mm,photo,part,rise});
  }
  // First close outside the grip sphere. Coming back with an already
  // closed hand must not take the handle. Then take it for two seconds.
  move('high',9,false,0,false,121);
  move('miss',1,true,0,false,121);
  move('pass',15,true,0);
  move('free',5,false,0);
  move('grip',1,true,0,true);
  // Draw the handle after the first callback, before any long wait.
  // The control build reads the drawn position, once per display.
  move('firstTick',15,true,0);
  move('second',45,true,0);
  move('park',60,true,0,true);
  move('cross',15,true,0,true,150);
  move('down',15,true,0);
  // Let go. Close one quadrant of the sweep ahead. Neither waiting
  // there nor retracing the path to the starting point is a swing.
  move('let',5,false,0);
  move('reach',9,false,.25);
  move('late',1,true,.25);
  move('lateTick',15,true,.25);
  move('lateStill',45,true,.25,true);
  move('return',15,true,0);
  // Swing 45 degrees, back up and redo the last 22.5. Release,
  // take the same handle, hold it still for another second.
  move('swing1',15,true,.25);
  move('swing2',15,true,.5,true);
  move('reverse',15,true,.25);
  move('repeat',15,true,.5,true);
  move('loose',15,false,.5);
  move('retake',1,true,.5);
  move('half',60,true,.5,true);
  move('swing3',15,true,.75,true);
  move('swing4',15,true,1,true);
  move('drop',4,false,1);
  move('open',6,false,0,true,0,'slide');
  move('socket',1,true,0,false,0,'slide');
  for(let i=1;i<=4;i++)move('out'+i,15,true,30*i,i===2,0,'slide');
  move('end',30,true,120,true,0,'slide');
  move('release',30,false,120,true,0,'slide');
  return path;
}

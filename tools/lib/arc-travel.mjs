// Lead 961. Contact-level J9 tests, alongside the existing plug suite.
// All paths are derived here in degrees, not read from the handle model.
// Each case begins at the same desk and reaches the natural fault.
export function sweeps({per,exercise,arc,xyz}){
  // Distance up the hinge axis or away from the hinge in its plane
  // must not change the angular position of the hand.
  function at(deg,up=0,out=0){
    const p=arc(deg/90),a=deg*Math.PI/180;
    return [p[0]+out*Math.sin(a)/1000,p[1]+up/1000,p[2]-out*Math.cos(a)/1000];
  }
  function run(label,body){
    exercise(per,'arc-'+label,api=>{
      const {stay,contact,grip}=api;
      const take=(angle=0,up=0,ok=true)=>{
        const p=at(angle,up);stay(17,p,false);contact(1,p,true);grip(ok);
      };
      const turn=(a,b,n=60)=>{
        for(let i=0;i<n;){
          const dt=Math.min(per,n-i);i+=dt;
          contact(dt,at(a+(b-a)*i/n),true);
        }
      };
      body({...api,take,turn});
    });
  }
  // Four updates in one second. Exercise both sides of every half
  // update, including the exact boundary. A 1 degree motion is not
  // a 22.5 degree movement. No duplicate count for waiting at the end.
  const angles=[0,1,22.5,45,67.5,90];
  for(const d of [11.25,33.75,56.25,78.75])angles.push(d-.01,d,d+.01);
  for(const d of angles)run('degrees-'+d,({take,turn,wait,mark})=>{
    take();turn(0,d);wait(120);mark('stop',Math.round(d/22.5)/4);
  });
  for(const mm of [119,121])run('take-'+mm,({take,wait,stay,grip,mark})=>{
    take(0,mm,mm<120);wait(30);mark('still',0);
    stay(60,at(0));grip(mm<120);mark('already-down',0);
  });
  for(const mm of [199,201])run('hold-'+mm,({take,contact,grip,mark})=>{
    take();contact(1,at(0,mm),true);grip(mm<200);mark('held',0);
  });
  run('late',({take,wait,mark,turn})=>{
    take(22.5);wait(120);mark('still',0);turn(22.5,0,15);mark('back',0);
    turn(0,90);wait(45);mark('open',1);
  });
  for(const [name,dy,dr] of [['vertical',150,0],['radial',0,150],['inward',0,-150]]){
    run(name,({take,stay,mark})=>{
      take();stay(60,at(0,dy,dr));mark('off-axis',0);stay(30,at(0));mark('back',0);
    });
  }
  run('jitter',({take,stay,mark})=>{
    take();for(let i=0;i<60;i++)stay(2,at(i%2));mark('still',0);
  });
  run('repeat',({take,turn,wait,mark})=>{
    take();turn(0,45,30);wait(30);mark('half',.5);
    for(let i=1;i<=6;i++){
      turn(45,22.5,15);turn(22.5,45,15);wait(15);mark('repeat'+i,.5);
    }
    turn(45,90,30);wait(60);mark('open',1);
  });
  run('retake',({take,turn,wait,mark})=>{
    take();turn(0,45,30);wait(30);mark('half',.5);
    for(let i=1;i<=6;i++){
      take(45);
      wait(15);mark('still'+i,.5);
    }
    turn(45,90,30);wait(60);mark('open',1);
  });
  run('snap',({take,turn,wait,pause,mark})=>{
    take();turn(0,90,15);mark('fast',.25);pause(60);mark('release',.25);
    take(45);wait(120);mark('still',.25);
    turn(45,22.5,15);mark('return',.25);turn(22.5,90,60);wait(60);mark('open',1);
  });
  run('restart',({take,turn,wait,start,mark})=>{
    take();turn(0,90);wait(60);mark('first',1);
    start();take(22.5);wait(120);mark('next',0);turn(22.5,0,15);turn(0,90);wait(60);mark('again',1);
  });
  run('keyboard',({take,turn,wait,pause,key,mark})=>{
    take();turn(0,22.5,15);wait(30);mark('first',.25);
    pause(15);key(15);mark('E',.5);take(45);wait(120);mark('still',.5);
    turn(45,90,30);wait(60);mark('open',1);key(60);mark('finished',2);
  });
  run('both',({take,turn,wait,mark,stay,pull,held})=>{
    take();turn(0,90,60);wait(30);mark('open',1);
    stay(15,xyz(0),false);stay(1,xyz(0));held(true);wait(60);mark('socket',1);
    pull(0,120,60);wait(60);mark('fixed',2);
  });
}

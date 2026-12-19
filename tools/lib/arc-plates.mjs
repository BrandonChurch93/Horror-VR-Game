// Full 1280 x 640 stereo draws. Captions give the measured rule time,
// not the real time spent waiting for the emulator. See also plug-plates.
export async function arcPlates(page){
  const left='new-left-arc',right='new-right-arc';
  {
    const p=page(773,'Left glove holding the PA door still before and after the fix in emulated VR');
    p.label('Before: a still grip earned 0.25 s','Left glove   /   48.00 s',{h:60});
    await p.row(['old-left-arc','park',2882,48,.25]);
    p.label('Now: the door stays shut','Same grip   /   48.00 s',{h:60});
    await p.row([left,'park',2882,48,0]);
    p.label('Gripping farther along the arc','No swing   /   49.75 s',{h:60});
    await p.row([left,'lateStill',2987,49.75,0]);
    await p.done();
  }
  {
    const p=page(774,'Right glove swinging the door halfway, taking it again and opening it in emulated VR');
    p.label('Halfway through the swing','Right glove   /   50.50 s',{h:60});
    await p.row([right,'swing2',3032,50.5,.5]);
    p.label('Let go and grip again: still 45°','Held still   /   52.25 s',{h:60});
    await p.row([right,'half',3138,52.25,.5]);
    p.label('Full swing: ready for the plug','90°   /   52.75 s',{h:60});
    await p.row([right,'swing4',3168,52.75,1]);
    await p.done();
  }
  {
    const p=page(775,'Pulling the PA plug after the swing, green signal and keyboard repair');
    p.label('Left: halfway through the pull','60 mm   /   53.25 s',{h:60});
    await p.row([left,'out2',3209,53.25,1.5]);
    p.label('Right: repaired and released','120 mm   /   54.75 s',{h:60});
    await p.row([right,'release',3299,54.75,2]);
    p.label('Holding E   /   46.00 s','Clear tablet   /   48.50 s',{h:60,two:true});
    await p.row(['new-key','half',2761,46,1],['new-key','clear',2911,48.5,2]);
    await p.done();
  }
}

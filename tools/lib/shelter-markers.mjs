// A 3-D instance is not proof that the player sees it. Keep the actual
// per-instance transforms AND a small lossless sample from the screenshot
// across the face of each *expected* board (also when it isn't there).
import assert from 'node:assert/strict';
import {Matrix4,Vector3,Quaternion,Color} from 'three';
import {size} from './shelter-route.mjs';

const eq=assert.deepEqual;
const green=new Color('#2f5a3a').toArray(),brown=new Color('#7a5a36').toArray();
function origin(face){
  const [x,,z]=face.marker,yaw=Math.atan2(x-face.exit[0],z-face.exit[1]);
  return new Matrix4().makeRotationY(yaw).setPosition(x,0,z);
}
function pieces(face){
  const h=face.tall;
  const post=x=>[[x,h/2,0],[.06,h,.06],0];
  return [post(-.4),post(.4),[[0,h,0],[.86,.06,.06],0],
    ...[[.3,.22],[.55,-.18],[.8,.12]].map(([y,r])=>[[0,h*y,0],[1,.14,.05],r]),
    post(-.4),post(.4)].map(([at,scale,angle])=>origin(face).multiply(new Matrix4().compose(
      new Vector3(...at),new Quaternion().setFromAxisAngle(new Vector3(0,0,1),angle),new Vector3(...scale))));
}
export function readFrames([matrices,colours,glows]){
  eq([matrices.length,colours.length],[glows.length*16,glows.length*3]);
  const frames=[];
  for(let k=0;k+8<=glows.length;k++){
    let match=true;
    for(let i=0;i<8;i++){
      const tint=i<3?green:brown;
      if(Math.abs(glows[k+i]-(i<3?.25:.06))>1e-6||
        tint.some((v,j)=>Math.abs(v-colours[(k+i)*3+j])>1e-6)){match=false;break;}
    }
    if(match){
      frames.push(matrices.slice(16*k,16*(k+8)));k+=7;
    }
  }
  eq(frames.length,23);return frames;
}
export function verifyFrames(faces,frames,shut,hidden){
  eq(frames.length,Object.keys(faces).length);
  for(const [ix,[code,face]] of Object.entries(faces).entries()){
    const closed=shut.includes(code);
    const active=pieces(face).flatMap((m,i)=>{
      const drawn=i<3?!closed&&code!==hidden:closed;
      return (drawn?m:new Matrix4().makeScale(0,0,0)).toArray();
    });
    eq(frames[ix].length,active.length);
    assert(active.every((v,j)=>Math.abs(v-frames[ix][j])<5e-6),code+' unexpected marker');
  }
}
export function pixels(rgb,face,camera){
  const {width,height}=size;eq(rgb.length,width*height*3);
  const projection=new Matrix4().fromArray(camera.projection).multiply(new Matrix4().fromArray(camera.inverse));
  // Sample the near face, avoiding both uprights and the aiming dot.
  return pieces(face).slice(3,6).map((m,row)=>{
    const line=[];
    for(let i=-5;i<=5;i++){
      const v=new Vector3(.066*i,0,-.5).applyMatrix4(m).applyMatrix4(projection);
      const x=Math.floor((v.x+1)*width/2),y=Math.floor((1-v.y)*height/2);
      assert(v.z>-1&&v.z<1&&x>0&&y>0&&x<width-1&&y<height-1,'board out of picture: '+row);
      if(Math.hypot(x-width/2,y-height/2)<7)continue;
      const patch=[];
      for(let j=y-1;j<=y+1;j++){
        const at=3*(j*width+x-1);
        patch.push(...rgb.subarray(at,at+9));
      }
      line.push([x,y,Buffer.from(patch).toString('base64')]);
    }
    assert(line.length>=7);return line;
  });
}

import { Matrix4, Vector3 } from 'three'
import shots from './shots.json'

// Heights and offsets use the reference sheet's eye line and chin in metres.
// Keep the horizontal axis and smile constant as the lens orbits in degrees.
export const poses = {
  'claude-front': {seconds:3.14, rider:'head', angle:0, offset:-.019},
  'claude-right30':{seconds:3.14, rider:'head', angle:30, offset:-.017},
  'claude-right60':{seconds:3.14, rider:'head', angle:60, offset:-.014},
  'claude-side':  {seconds:3.14, rider:'head', angle:90, offset:-.011},
  'claude-left30':{seconds:3.14, rider:'head', angle:-30,offset:-.011},
  'claude-left60':{seconds:3.14, rider:'head', angle:-60,offset:.004},
  'claude-left':  {seconds:3.14, rider:'head', angle:-90,offset:.011},
  'ds-front':     {seconds:2.29, rider:'dsHead', angle:0, offset:-.027},
  'ds-turn':      {seconds:2.29, rider:'dsHead', angle:45, offset:-.021},
  'ds-side':      {seconds:2.29, rider:'dsHead', angle:90, offset:-.012},
  'claude-eye':   {seconds:3.14, rider:'head', lens:shots.lashes},
  'claude-hair':  {seconds:0, rider:'head', lens:shots.breezeSide},
  'claude-back': {seconds:0, rider:'head', lens:shots.nape},
  'shirt':        {seconds:0, rider:'head', lens:shots.blouse},
  'pin':          {seconds:0, rider:'head', lens:shots.brooch},
  'skirt':        {seconds:.37, rider:'head', lens:shots.dress},
  'hem':          {seconds:.21, rider:'head', lens:shots.stitch},
  'claude-tips':  {seconds:0, rider:'head', lens:shots.copperEnds},
  'ds-fringe':    {seconds:2.29, rider:'dsHead', lens:shots.bangs},
  'ds-temple':    {seconds:2.29, rider:'dsHead', lens:shots.temple},
  'ds-curls':     {seconds:2.29, rider:'dsHead', lens:shots.curls},
  'ds-tail':      {seconds:0, rider:'dsHead', lens:shots.whale},
  'ds-bowl':      {seconds:0, rider:'dsHead', lens:shots.meal},
  'ds-lace':      {seconds:0, rider:'dsHead', lens:shots.apron}
}

// Orbit the same point throughout the sweep. The reference shots above
// keep their original lateral offsets for comparison with the drawings.
for(const actor of ['claude','ds']) {
  const {seconds,rider}=poses[actor+'-front']
  const passenger=actor==='ds'
  const base={seconds,rider,offset:0,lift:passenger?.041:.017,height:passenger?.582:.45}
  poses[actor+'-axes']={actor,rider,seconds}
  poses[actor+'-top']={...base,angle:0,pitch:60}
  poses[actor+'-rear']={...base,angle:180}
  poses[actor+'-form']={...base,angle:45,form:true,height:passenger?.366:.338}
}

export function turnPose(name) {
  const match=/^(claude|ds)-(form|hair):(-?\d{1,3}):(-?\d{1,2})$/.exec(name)
  if(!match || Math.abs(match[3])>360 || Math.abs(match[4])>90)throw Error('未知转面角度 '+name)
  const [,actor,mode,yaw,pitch]=match
  const preset=actor+(mode==='form'?'-form':'-rear')
  return {...poses[preset],preset,angle:Number(yaw),pitch:Number(pitch)}
}

export function studioLens(player,metadata,pose) {
  if(pose.lens)return pose.lens
  const {seconds,rider,angle,offset,pitch=0}=pose
  const passenger=rider==='dsHead'
  const model=player.step(seconds,'figure')
  model.updateMatrixWorld()
  const transform=new Matrix4().fromArray(passenger?metadata.passenger:metadata.portrait)
  transform.premultiply(model.getObjectByName(rider).matrixWorld)
  const aim=new Vector3().setFromMatrixPosition(transform)
  const normal=new Vector3().setFromMatrixColumn(transform,0).setY(0).normalize()
  normal.applyAxisAngle(new Vector3(0,1,0),-angle*Math.PI/180)
  aim.addScaledVector(new Vector3(normal.z,0,-normal.x),offset)
  aim.y+=pose.lift??(passenger?.00889:.01025)
  const tilt=pitch*Math.PI/180
  // At the pole keep a sub-pixel horizontal direction for lookAt's up vector.
  normal.multiplyScalar(Math.max(1e-8,Math.cos(tilt))).setY(Math.sin(tilt))
  const eye=aim.clone().addScaledVector(normal,5.4)
  const height=pose.height??(passenger?.517:.368)
  return {eye:eye.toArray(),aim:aim.toArray(),height,width:height}
}

export const lapSeconds=360
const step=2*Math.PI/lapSeconds

// Close each harmonic on a whole number of cycles. The change in angular
// speed is always below half a cycle in six minutes (0.00873 rad/s).
export const lapRate=omega=>step*Math.round(omega/step)

// Leave the opening expression cues exactly on their storyboard frames.
// Ease the following cues over the lap so both moving characters, including
// the outstretched arms, meet the first pose with the same velocity.
export function phrase(time,period) {
  const t=time%lapSeconds
  const u=Math.max(0,(t-period)/(lapSeconds-period))
  const shift=Math.round(lapSeconds/period)*period-lapSeconds
  return (t+shift*u*u*(3-2*u))%period
}

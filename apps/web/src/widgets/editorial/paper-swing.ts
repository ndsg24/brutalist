import { Euler } from 'three/src/math/Euler.js';
import { Matrix4 } from 'three/src/math/Matrix4.js';
import { degToRad } from 'three/src/math/MathUtils.js';

// The CSS transform origin is the eyelet. Sample the hanging tag once per gesture,
// then let the compositor play the poses on the original, clickable artwork.
export function paperSwingFrames(
  currentTransform: string,
  swingDegrees: number,
  twistDegrees: number,
  duration: number,
  release: boolean,
): Keyframe[] {
  const matrix = new Matrix4();
  const rotation = new Euler(0, 0, 0, 'ZXY');

  if (currentTransform !== 'none') {
    matrix.fromArray(new DOMMatrixReadOnly(currentTransform).toFloat64Array());
    rotation.setFromRotationMatrix(matrix, 'ZXY');
  }

  const swing = degToRad(swingDegrees);
  const twist = degToRad(twistDegrees);
  const initialRoll = release ? swing : rotation.z;
  const initialPitch = rotation.x;
  const initialYaw = rotation.y;
  const samples = 32;

  return Array.from({ length: samples + 1 }, (_, index) => {
    const progress = index / samples;
    const time = (duration * progress) / 1000;
    const decay = Math.exp(-4.6 * time) * (1 - progress * progress);
    const roll =
      initialRoll * Math.cos(17 * time) + (release ? 0 : swing * 1.5 * Math.sin(17 * time));
    const yaw =
      initialYaw * Math.cos(22 * time) +
      (release ? swing * 0.52 : twist * 1.5) * Math.sin(22 * time);
    const pitch = initialPitch * Math.cos(14 * time) + Math.abs(swing) * 0.24 * Math.sin(14 * time);
    rotation.set(pitch * decay, yaw * decay, roll * decay, 'ZXY');
    matrix.makeRotationFromEuler(rotation);

    return { transform: 'perspective(760px) matrix3d(' + matrix.elements.join(',') + ')' };
  });
}

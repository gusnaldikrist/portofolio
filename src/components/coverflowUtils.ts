/**
 * Pure circular index helpers for the 5-project Spatial Coverflow.
 */
export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

export function getNeighborIndices(activeIndex: number, length: number) {
  return {
    prevIndex: wrapIndex(activeIndex - 1, length),
    nextIndex: wrapIndex(activeIndex + 1, length),
  };
}

/**
 * Computes the shortest signed offset (-2, -1, 0, +1, +2) around a circular ring.
 */
export function getSignedCircularOffset(
  index: number,
  activeIndex: number,
  length: number
): number {
  if (length <= 0) return 0;
  let diff = wrapIndex(index - activeIndex, length);
  if (diff > length / 2) {
    diff -= length;
  }
  return diff;
}

/**
 * Computes continuous shortest signed distance for smooth rAF 3D interpolation.
 */
export function getContinuousCircularOffset(
  index: number,
  continuousPos: number,
  length: number
): number {
  if (length <= 0) return 0;
  let d = (((index - continuousPos) % length) + length) % length;
  if (d > length / 2) {
    d -= length;
  }
  return d;
}

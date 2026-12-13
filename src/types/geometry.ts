/** A position in world or local coordinates. */
export interface Point {
  x: number;
  y: number;
}

/** An axis-aligned rectangle described by its edges. */
export interface Bounds {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

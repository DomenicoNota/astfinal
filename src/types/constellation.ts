import type { Point } from './geometry';

/** A star's shape data, in coordinates local to its constellation. */
export interface StarGeometry extends Point {
  id: string;
  /** Visual size multiplier. Defaults to 1. */
  size?: number;
  /** Brightness from 0 to 1. Defaults to 0.9. */
  brightness?: number;
  /** A star drawn in the sky but with no title, text or click/focus behaviour. */
  decorative?: boolean;
}

/** A line between two stars, given by their ids. */
export type StarConnection = readonly [from: string, to: string];

/** The geometric shape of a constellation. */
export interface ConstellationGeometry {
  stars: StarGeometry[];
  connections: StarConnection[];
}

/** The reading content attached to one star. */
export interface StarContent {
  title: string;
  /** Paragraphs separated by a blank line. */
  text: string;
}

/** Reflection content for every star, keyed by star id. */
export type ConstellationContent = Record<string, StarContent>;

/** An optional faint drawing shown behind a focused constellation. */
export interface ConstellationIllustration {
  src: string;
  /** Placement of the image, in local constellation coordinates. */
  x: number;
  y: number;
  width: number;
  height: number;
  /** Opacity once revealed. Defaults to 0.35. */
  opacity?: number;
}

/** Everything needed to render and explore one constellation. */
export interface ConstellationDefinition {
  id: string;
  title: string;
  author: string;
  topic: string;
  description: string;
  /** Centre of the constellation in world coordinates. */
  position: Point;
  geometry: ConstellationGeometry;
  content: ConstellationContent;
  /** Star ids in the order they should be read. */
  readingOrder: string[];
  illustration?: ConstellationIllustration;
  accentColor?: string;
  /** If set, "next" past this constellation's last star opens this one's first star directly, skipping its overview stop. */
  continuesInto?: string;
}

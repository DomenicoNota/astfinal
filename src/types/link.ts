/** One endpoint of a sky link: a star inside a specific constellation. */
export interface SkyLinkEndpoint {
  constellationId: string;
  starId: string;
}

/** A faint connection drawn between two different constellations. */
export interface SkyLink {
  from: SkyLinkEndpoint;
  to: SkyLinkEndpoint;
}

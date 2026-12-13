import { type ReactNode, useRef } from 'react';
import { useCamera } from '../../features/camera/useCamera';
import type { CameraState } from '../../types/camera';

interface SkyViewportProps {
  camera: CameraState;
  reducedMotion: boolean;
  className: string;
  children: ReactNode;
}

/**
 * The full-screen SVG window onto the world.
 * Its viewBox is owned by the camera hook, never by React props.
 */
export function SkyViewport({ camera, reducedMotion, className, children }: SkyViewportProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  useCamera(svgRef, camera, reducedMotion);

  return (
    <svg
      ref={svgRef}
      className={className}
      preserveAspectRatio="xMidYMid meet"
      role="group"
      aria-label="Night sky of constellations"
    >
      {children}
    </svg>
  );
}

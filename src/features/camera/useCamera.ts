import { type RefObject, useLayoutEffect, useRef } from 'react';
import type { CameraState } from '../../types/camera';
import { camerasEqual, easeInOutCubic, toViewBox } from './cameraMath';
import { planCameraPath } from './cameraPath';

/**
 * Moves an SVG's viewBox smoothly toward the target camera state.
 *
 * Animation frames write straight to the DOM, so React never re-renders
 * during a transition. A new target interrupts the current transition
 * and continues from wherever the camera is, so rapid clicks are safe.
 */
export function useCamera(
  svgRef: RefObject<SVGSVGElement>,
  target: CameraState,
  reducedMotion: boolean,
): void {
  const current = useRef<CameraState>(target);
  const { x, y, zoom } = target;

  useLayoutEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const destination = { x, y, zoom };
    const from = current.current;
    svg.setAttribute('viewBox', toViewBox(from));
    if (reducedMotion || camerasEqual(from, destination)) {
      current.current = destination;
      svg.setAttribute('viewBox', toViewBox(destination));
      return;
    }

    const path = planCameraPath(from, destination);
    const startTime = performance.now();
    let frameId = 0;
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / path.duration, 1);
      current.current = path.at(easeInOutCubic(progress));
      svg.setAttribute('viewBox', toViewBox(current.current));
      if (progress < 1) frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [svgRef, x, y, zoom, reducedMotion]);
}

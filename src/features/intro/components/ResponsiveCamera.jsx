import { useLayoutEffect } from "react";
import { useStore, useThree } from "@react-three/fiber";
import { MathUtils } from "three";

import { CAMERA, getBreakpoint } from "../config/introConfig";

function ResponsiveCamera() {
  const store = useStore();
  const width = useThree((state) => state.size.width);
  const height = useThree((state) => state.size.height);

  useLayoutEffect(() => {
    const { camera } = store.getState();

    const { padding, elevation } = getBreakpoint(width);

    const aspect = width / Math.max(height, 1);

    const verticalFov = MathUtils.degToRad(CAMERA.fov);

    const horizontalFov = 2 * Math.atan(Math.tan(verticalFov / 2) * aspect);

    // Fit the visible cube faces, rather than a full bounding sphere.
    const halfWidth = 1.05;
    const halfHeight = 0.98;

    const distance =
      Math.max(
        halfHeight / Math.tan(verticalFov / 2),
        halfWidth / Math.tan(horizontalFov / 2),
      ) * padding;

    const elevationRadians = MathUtils.degToRad(elevation);
    const azimuthRadians = MathUtils.degToRad(CAMERA.azimuth);

    const targetY = aspect < 0.7 ? 0.08 : 0;

    camera.position.set(
      -Math.sin(azimuthRadians) * Math.cos(elevationRadians) * distance,
      targetY + Math.sin(elevationRadians) * distance,
      Math.cos(azimuthRadians) * Math.cos(elevationRadians) * distance,
    );

    camera.fov = CAMERA.fov;
    camera.lookAt(0, targetY, 0);
    camera.updateProjectionMatrix();
  }, [store, width, height]);

  return null;
}

export default ResponsiveCamera;

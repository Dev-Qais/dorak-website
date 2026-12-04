import { useCallback, useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import {
  LinearFilter,
  LinearMipmapLinearFilter,
  MathUtils,
  SRGBColorSpace,
} from "three";

import Face from "./Face";

import {
  BOX,
  TEXTURE_URLS,
  TEXTURE_ORDER,
  TEXTURE_ROTATION_DEG,
} from "../config/introConfig";

const TEXTURE_URL_LIST = TEXTURE_ORDER.map((key) => TEXTURE_URLS[key]);

function DorakBox({ groupRef, lidRef, onReady }) {
  const maxAnisotropy = useThree((state) =>
    state.gl.capabilities.getMaxAnisotropy(),
  );

  const configureTextures = useCallback(
    (loaded) => {
      const list = Array.isArray(loaded) ? loaded : [loaded];

      list.forEach((texture, index) => {
        texture.colorSpace = SRGBColorSpace;

        texture.anisotropy = Math.min(8, maxAnisotropy);

        texture.generateMipmaps = true;
        texture.minFilter = LinearMipmapLinearFilter;
        texture.magFilter = LinearFilter;

        texture.center.set(0.5, 0.5);

        texture.rotation = MathUtils.degToRad(
          TEXTURE_ROTATION_DEG[TEXTURE_ORDER[index]] ?? 0,
        );

        texture.needsUpdate = true;
      });
    },
    [maxAnisotropy],
  );

  const [top, left, front] = useTexture(TEXTURE_URL_LIST, configureTextures);

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  const H = BOX.size / 2;
  const HALF_PI = Math.PI / 2;

  return (
    <group ref={groupRef} name="DorakBox">
      {/* Main Body */}
      <group name="Body">
        <Face
          name="Outer_Front"
          position={[0, 0, H]}
          rotation={[0, 0, 0]}
          map={front}
        />

        <Face
          name="Outer_Left"
          position={[-H, 0, 0]}
          rotation={[0, -HALF_PI, 0]}
          map={left}
        />

        <Face
          name="Outer_Back"
          position={[0, 0, -H]}
          rotation={[0, Math.PI, 0]}
          color={BOX.hiddenFaceColor}
        />

        <Face
          name="Outer_Right"
          position={[H, 0, 0]}
          rotation={[0, HALF_PI, 0]}
          color={BOX.hiddenFaceColor}
        />

        <Face
          name="Outer_Bottom"
          position={[0, -H, 0]}
          rotation={[HALF_PI, 0, 0]}
          color={BOX.bottomColor}
        />
      </group>

      {/* Original Lid */}
      <group ref={lidRef} name="Lid_Hinge" position={[0, H, -H]}>
        <Face
          name="Lid_Outer"
          position={[0, 0, H]}
          rotation={[-HALF_PI, 0, 0]}
          map={top}
          doubleSided
        />
      </group>
    </group>
  );
}

export default DorakBox;

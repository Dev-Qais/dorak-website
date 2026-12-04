import Face from "./Face";

import { BOX, COLORS } from "../config/introConfig";

function PlaceholderBox({ groupRef, lidRef }) {
  const H = BOX.size / 2;
  const HALF_PI = Math.PI / 2;

  return (
    <group ref={groupRef} name="DorakBoxPlaceholder">
      <Face
        name="Placeholder_Front"
        position={[0, 0, H]}
        color={COLORS.cream}
      />

      <Face
        name="Placeholder_Left"
        position={[-H, 0, 0]}
        rotation={[0, -HALF_PI, 0]}
        color={COLORS.cream}
      />

      <Face
        name="Placeholder_Back"
        position={[0, 0, -H]}
        rotation={[0, Math.PI, 0]}
        color={COLORS.cream}
      />

      <Face
        name="Placeholder_Right"
        position={[H, 0, 0]}
        rotation={[0, HALF_PI, 0]}
        color={COLORS.cream}
      />

      <Face
        name="Placeholder_Bottom"
        position={[0, -H, 0]}
        rotation={[HALF_PI, 0, 0]}
        color={COLORS.cream}
      />

      <group ref={lidRef} position={[0, H, -H]}>
        <Face
          name="Placeholder_Lid"
          position={[0, 0, H]}
          rotation={[-HALF_PI, 0, 0]}
          color={COLORS.navy}
          doubleSided
        />
      </group>
    </group>
  );
}

export default PlaceholderBox;

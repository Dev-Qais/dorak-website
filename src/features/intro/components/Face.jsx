import { DoubleSide } from "three";
import { BOX } from "../config/introConfig";

function Face({ name, position, rotation, map, color, doubleSided = false }) {
  return (
    <mesh name={name} position={position} rotation={rotation}>
      <planeGeometry args={[BOX.size, BOX.size]} />

      <meshBasicMaterial
        map={map ?? null}
        color={map ? "#ffffff" : color}
        toneMapped={false}
        side={doubleSided ? DoubleSide : undefined}
      />
    </mesh>
  );
}

export default Face;

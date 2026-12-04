import { Vector2 } from "three";

import { COLORS, PIP_LAYOUTS } from "../config/introConfig";

// شكل ثابت لا يتغيّر بين الرسمات، لذلك يُبنى مرة واحدة على مستوى الوحدة.
const CHESS_PROFILE = [
  new Vector2(0, -0.42),
  new Vector2(0.25, -0.42),
  new Vector2(0.3, -0.36),
  new Vector2(0.21, -0.28),
  new Vector2(0.16, -0.12),
  new Vector2(0.12, 0.03),
  new Vector2(0.2, 0.16),
  new Vector2(0.26, 0.24),
  new Vector2(0.22, 0.3),
  new Vector2(0.11, 0.3),
  new Vector2(0.1, 0.38),
  new Vector2(0.19, 0.43),
  new Vector2(0.16, 0.48),
  new Vector2(0, 0.48),
];

function FacePips({ value, rotation = [0, 0, 0] }) {
  return (
    <group rotation={rotation}>
      {PIP_LAYOUTS[value].map(([x, y], index) => (
        <mesh key={`${value}-${index}`} position={[x, y, 0.224]}>
          <sphereGeometry args={[0.027, 12, 12]} />
          <meshBasicMaterial color={COLORS.navy} />
        </mesh>
      ))}
    </group>
  );
}

export function Dice({ objectRef }) {
  return (
    <group ref={objectRef} scale={0}>
      <mesh>
        <boxGeometry args={[0.45, 0.45, 0.45]} />
        <meshBasicMaterial color={COLORS.cream} toneMapped={false} />
      </mesh>

      <FacePips value={1} />
      <FacePips value={6} rotation={[0, Math.PI, 0]} />
      <FacePips value={2} rotation={[0, Math.PI / 2, 0]} />
      <FacePips value={5} rotation={[0, -Math.PI / 2, 0]} />
      <FacePips value={3} rotation={[-Math.PI / 2, 0, 0]} />
      <FacePips value={4} rotation={[Math.PI / 2, 0, 0]} />
    </group>
  );
}

export function ChessPiece({ objectRef }) {
  return (
    <group ref={objectRef} scale={0}>
      <mesh>
        <latheGeometry args={[CHESS_PROFILE, 36]} />
        <meshBasicMaterial color={COLORS.navy} toneMapped={false} />
      </mesh>

      <mesh position={[0, 0.1, 0]}>
        <torusGeometry args={[0.2, 0.018, 8, 32]} />
        <meshBasicMaterial color={COLORS.yellow} toneMapped={false} />
      </mesh>

      <mesh position={[0, 0.53, 0]}>
        <sphereGeometry args={[0.09, 20, 20]} />
        <meshBasicMaterial color={COLORS.orange} toneMapped={false} />
      </mesh>
    </group>
  );
}

export function PlayingCard({ objectRef }) {
  return (
    <group ref={objectRef} scale={0}>
      <mesh>
        <boxGeometry args={[0.52, 0.76, 0.035]} />
        <meshBasicMaterial color={COLORS.cream} toneMapped={false} />
      </mesh>

      <mesh position={[0, 0, 0.019]}>
        <planeGeometry args={[0.43, 0.66]} />
        <meshBasicMaterial color={COLORS.navy} toneMapped={false} />
      </mesh>

      <mesh position={[0, 0, 0.022]}>
        <circleGeometry args={[0.105, 32]} />
        <meshBasicMaterial color={COLORS.orange} toneMapped={false} />
      </mesh>

      <mesh position={[0, 0, 0.024]}>
        <circleGeometry args={[0.043, 24]} />
        <meshBasicMaterial color={COLORS.yellow} toneMapped={false} />
      </mesh>
    </group>
  );
}

export function GameCoin({ objectRef }) {
  return (
    <group ref={objectRef} scale={0}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.29, 0.29, 0.11, 48]} />
        <meshBasicMaterial color={COLORS.orange} toneMapped={false} />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.058]}>
        <torusGeometry args={[0.205, 0.018, 8, 40]} />
        <meshBasicMaterial color={COLORS.yellow} toneMapped={false} />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.059]}>
        <circleGeometry args={[0.13, 32]} />
        <meshBasicMaterial color={COLORS.navy} toneMapped={false} />
      </mesh>
    </group>
  );
}

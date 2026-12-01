import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { gsap } from "gsap";
import { TextureLoader, SRGBColorSpace } from "three";

const COLORS = {
  navy: "#121F3B",
  orange: "#F47929",
  yellow: "#FFC233",
  cream: "#FFF2EB",
  background: "#FFFBF8",
};

function Particles() {
  const points = useRef();

  const [positions] = useState(() => {
    const values = new Float32Array(500 * 3);

    for (let i = 0; i < 500; i++) {
      values[i * 3] = (Math.random() - 0.5) * 13;
      values[i * 3 + 1] = (Math.random() - 0.5) * 8;
      values[i * 3 + 2] = (Math.random() - 0.5) * 9;
    }

    return values;
  });

  useFrame((_, delta) => {
    if (!points.current) return;

    points.current.rotation.y += delta * 0.018;
    points.current.rotation.x += delta * 0.006;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        color={COLORS.orange}
        size={0.022}
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function Chest({ chestRef, lidRef }) {
  const [frontTexture, sideTexture, patternTexture, lidTexture] = useLoader(
    TextureLoader,
    [
      "/assets/intro/box-front.png",
      "/assets/intro/box-side.png",
      "/assets/intro/box-pattern.png",
      "/assets/intro/box-lid.png",
    ],
  );

  [frontTexture, sideTexture, patternTexture, lidTexture].forEach((texture) => {
    texture.colorSpace = SRGBColorSpace;
  });

  return (
    <group ref={chestRef} position={[0, -0.35, 0]} scale={0.01}>
      {/* Main box */}
      <mesh castShadow receiveShadow position={[0, -0.05, 0]}>
        <boxGeometry args={[2.5, 1.65, 2.05]} />

        {/* Right side */}
        <meshStandardMaterial
          attach="material-0"
          map={sideTexture}
          roughness={0.55}
        />

        {/* Left side */}
        <meshStandardMaterial
          attach="material-1"
          map={sideTexture}
          roughness={0.55}
        />

        {/* Top */}
        <meshStandardMaterial
          attach="material-2"
          color={COLORS.navy}
          roughness={0.5}
        />

        {/* Bottom */}
        <meshStandardMaterial
          attach="material-3"
          color={COLORS.navy}
          roughness={0.6}
        />

        {/* Front */}
        <meshStandardMaterial
          attach="material-4"
          map={frontTexture}
          roughness={0.5}
        />

        {/* Back */}
        <meshStandardMaterial
          attach="material-5"
          map={sideTexture}
          roughness={0.55}
        />
      </mesh>

      {/* Orange inner rim */}
      <mesh position={[0, 0.79, 0]}>
        <boxGeometry args={[2.56, 0.09, 2.1]} />
        <meshStandardMaterial color={COLORS.orange} roughness={0.45} />
      </mesh>

      {/* Front orange detail */}
      <mesh position={[0, -0.05, 1.035]}>
        <boxGeometry args={[2.52, 0.045, 0.035]} />
        <meshStandardMaterial color={COLORS.yellow} />
      </mesh>

      {/* Lid - pivot at the back edge */}
      <group ref={lidRef} position={[0, 0.82, -0.98]}>
        <mesh castShadow receiveShadow position={[0, 0.14, 0.98]}>
          <boxGeometry args={[2.58, 0.3, 2.12]} />

          {/* Right */}
          <meshStandardMaterial attach="material-0" color={COLORS.navy} />

          {/* Left */}
          <meshStandardMaterial attach="material-1" color={COLORS.navy} />

          {/* Outer top */}
          <meshStandardMaterial
            attach="material-2"
            map={lidTexture}
            roughness={0.5}
          />

          {/* Inner bottom */}
          <meshStandardMaterial
            attach="material-3"
            map={patternTexture}
            roughness={0.6}
          />

          {/* Front edge */}
          <meshStandardMaterial attach="material-4" color={COLORS.orange} />

          {/* Back edge */}
          <meshStandardMaterial attach="material-5" color={COLORS.navy} />
        </mesh>

        {/* Lid orange rim */}
        <mesh position={[0, -0.025, 1.02]}>
          <boxGeometry args={[2.58, 0.045, 0.06]} />
          <meshStandardMaterial color={COLORS.orange} />
        </mesh>
      </group>
    </group>
  );
}

function Dice({ diceRef }) {
  return (
    <group ref={diceRef} position={[-0.2, -0.1, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.55, 0.55, 0.55]} />
        <meshStandardMaterial color={COLORS.cream} roughness={0.28} />
      </mesh>

      {[
        [0, 0, 0.281],
        [0.281, 0, 0],
        [0, 0.281, 0],
      ].map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color={COLORS.orange} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function ChessPiece({ pieceRef }) {
  return (
    <group ref={pieceRef}>
      <mesh castShadow position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.28, 0.34, 0.13, 32]} />
        <meshStandardMaterial color={COLORS.navy} roughness={0.3} />
      </mesh>

      <mesh castShadow position={[0, -0.16, 0]}>
        <cylinderGeometry args={[0.13, 0.23, 0.3, 32]} />
        <meshStandardMaterial color={COLORS.orange} roughness={0.3} />
      </mesh>

      <mesh castShadow position={[0, 0.12, 0]}>
        <sphereGeometry args={[0.2, 24, 24]} />
        <meshStandardMaterial color={COLORS.cream} roughness={0.25} />
      </mesh>

      <mesh castShadow position={[0, 0.42, 0]}>
        <coneGeometry args={[0.18, 0.48, 4]} />
        <meshStandardMaterial color={COLORS.orange} roughness={0.3} />
      </mesh>

      <mesh position={[0, 0.68, 0]}>
        <sphereGeometry args={[0.11, 20, 20]} />
        <meshStandardMaterial color={COLORS.yellow} />
      </mesh>
    </group>
  );
}

function PlayingCard({ cardRef }) {
  return (
    <group ref={cardRef}>
      <mesh castShadow>
        <boxGeometry args={[0.62, 0.9, 0.035]} />
        <meshStandardMaterial color={COLORS.cream} roughness={0.35} />
      </mesh>

      <mesh position={[0, 0, 0.021]}>
        <planeGeometry args={[0.48, 0.75]} />
        <meshBasicMaterial color={COLORS.navy} />
      </mesh>

      <mesh position={[0, 0, 0.024]}>
        <torusGeometry args={[0.12, 0.012, 8, 32]} />
        <meshBasicMaterial color={COLORS.yellow} />
      </mesh>
    </group>
  );
}

function Scene({ timelineRef }) {
  const chestRef = useRef();
  const lidRef = useRef();
  const diceRef = useRef();
  const chessRef = useRef();
  const cardRef = useRef();
  const tokenRef = useRef();
  const lightRef = useRef();

  useEffect(() => {
    const timeline = gsap.timeline();
    timelineRef.current = timeline;

    gsap.set(
      [
        diceRef.current.scale,
        chessRef.current.scale,
        cardRef.current.scale,
        tokenRef.current.scale,
      ],
      {
        x: 0.001,
        y: 0.001,
        z: 0.001,
      },
    );

    timeline
      .to(
        chestRef.current.scale,
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 1.5,
          ease: "elastic.out(1, 0.65)",
        },
        0.3,
      )
      .fromTo(
        chestRef.current.rotation,
        { y: -1.2, x: 0.25 },
        {
          y: -0.35,
          x: -0.08,
          duration: 1.8,
          ease: "power3.out",
        },
        0.3,
      )
      .to(
        lidRef.current.rotation,
        {
          x: -2.05,
          duration: 1.4,
          ease: "power3.inOut",
        },
        2.2,
      )
      .to(
        lightRef.current,
        {
          intensity: 7,
          duration: 0.45,
          ease: "power2.out",
        },
        2.5,
      )
      .to(
        lightRef.current,
        {
          intensity: 2.5,
          duration: 1.2,
        },
        3,
      )

      // Dice
      .to(
        diceRef.current.scale,
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 0.7,
          ease: "back.out(2)",
        },
        2.8,
      )
      .to(
        diceRef.current.position,
        {
          x: -2.25,
          y: 1.45,
          z: 0.7,
          duration: 1.4,
          ease: "power3.out",
        },
        2.8,
      )
      .to(
        diceRef.current.rotation,
        {
          x: 5.5,
          y: 6.5,
          z: 2.5,
          duration: 1.5,
          ease: "power3.out",
        },
        2.8,
      )

      // Chess piece
      .to(
        chessRef.current.scale,
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 0.7,
          ease: "back.out(2)",
        },
        3,
      )
      .to(
        chessRef.current.position,
        {
          x: 2.15,
          y: 1.15,
          z: 0.5,
          duration: 1.5,
          ease: "power3.out",
        },
        3,
      )
      .to(
        chessRef.current.rotation,
        {
          x: 0.3,
          y: 4.5,
          z: -0.3,
          duration: 1.5,
        },
        3,
      )

      // Playing card
      .to(
        cardRef.current.scale,
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 0.7,
          ease: "back.out(2)",
        },
        3.15,
      )
      .to(
        cardRef.current.position,
        {
          x: 2.25,
          y: -0.9,
          z: 0.5,
          duration: 1.5,
          ease: "power3.out",
        },
        3.15,
      )
      .to(
        cardRef.current.rotation,
        {
          x: 1.1,
          y: 3.8,
          z: -0.8,
          duration: 1.5,
        },
        3.15,
      )

      // Token
      .to(
        tokenRef.current.scale,
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 0.7,
          ease: "back.out(2)",
        },
        3.3,
      )
      .to(
        tokenRef.current.position,
        {
          x: -2.1,
          y: -1.15,
          z: 0.8,
          duration: 1.5,
          ease: "power3.out",
        },
        3.3,
      )
      .to(
        tokenRef.current.rotation,
        {
          x: 4,
          y: 3,
          z: 1.5,
          duration: 1.5,
        },
        3.3,
      );

    return () => {
      timeline.kill();
    };
  }, [timelineRef]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (chestRef.current && timelineRef.current?.progress() >= 1) {
      chestRef.current.position.y = -0.35 + Math.sin(t * 1.1) * 0.045;

      chestRef.current.rotation.y = -0.35 + Math.sin(t * 0.45) * 0.035;
    }

    if (diceRef.current && timelineRef.current?.progress() >= 1) {
      diceRef.current.position.y = 1.45 + Math.sin(t * 1.7) * 0.025;
    }
  });

  return (
    <>
      <color attach="background" args={[COLORS.background]} />
      <fog attach="fog" args={[COLORS.background, 9, 19]} />

      <ambientLight intensity={1.15} />
      <hemisphereLight args={[COLORS.cream, COLORS.navy, 1.2]} />

      <spotLight
        position={[4, 7, 5]}
        angle={0.55}
        penumbra={0.8}
        intensity={45}
        color="#FFFFFF"
        castShadow
      />

      <pointLight position={[-4, 2, 2]} intensity={12} color={COLORS.orange} />

      <pointLight
        ref={lightRef}
        position={[0, 0.2, 1]}
        intensity={0}
        color={COLORS.yellow}
        distance={8}
      />

      <Particles />

      <Chest chestRef={chestRef} lidRef={lidRef} />

      <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.2}>
        <Dice diceRef={diceRef} />
      </Float>

      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.15}>
        <ChessPiece pieceRef={chessRef} />
      </Float>

      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.2}>
        <PlayingCard cardRef={cardRef} />
      </Float>

      <Float speed={1.7} rotationIntensity={0.3} floatIntensity={0.2}>
        <mesh ref={tokenRef} castShadow>
          <cylinderGeometry args={[0.38, 0.38, 0.12, 48]} />
          <meshStandardMaterial color={COLORS.orange} roughness={0.3} />
        </mesh>
      </Float>

      <ContactShadows
        position={[0, -2.15, 0]}
        opacity={0.25}
        scale={9}
        blur={2.5}
        far={4}
      />

      <EffectComposer>
        <Bloom
          intensity={0.65}
          luminanceThreshold={0.55}
          luminanceSmoothing={0.8}
        />
        <Vignette eskil={false} offset={0.25} darkness={0.22} />
      </EffectComposer>
    </>
  );
}

function Intro({ onFinish }) {
  const [exiting, setExiting] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const timelineRef = useRef(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    const revealTimer = setTimeout(() => {
      setRevealed(true);
    }, 4700);

    const finishTimer = setTimeout(handleFinish, 8500);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(finishTimer);
    };
  }, []);

  function handleFinish() {
    if (finishedRef.current) return;

    finishedRef.current = true;
    setExiting(true);

    setTimeout(() => {
      sessionStorage.setItem("dorak-intro-seen", "true");
      onFinish();
    }, 700);
  }

  return (
    <section className={`intro-screen ${exiting ? "intro-screen--exit" : ""}`}>
      <div className="intro-top-glow" />

      <button className="intro-skip" onClick={handleFinish}>
        تخطي المقدمة <span>←</span>
      </button>

      <div className="intro-canvas">
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [0, 1.1, 8.5], fov: 38 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: "high-performance",
          }}
        >
          <Scene timelineRef={timelineRef} />
        </Canvas>
      </div>

      <div className={`intro-brand ${revealed ? "intro-brand--visible" : ""}`}>
        <span className="intro-brand-kicker">WELCOME TO THE WORLD OF PLAY</span>

        <h1>DORAK</h1>

        <p>اللعب بيجمعنا</p>

        <span className="intro-brand-line" />
      </div>

      <div className="intro-footer">
        <span>عالم من المرح بانتظارك</span>

        <div className="intro-progress">
          <span />
        </div>
      </div>
    </section>
  );
}

export default Intro;

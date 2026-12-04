import { Suspense, useCallback, useEffect, useRef, useState } from "react";

import { useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { gsap } from "gsap";

import { COLORS, BOX, INTRO_DURATION } from "../config/introConfig";

import DorakBox from "./DorakBox";
import PlaceholderBox from "./PlaceholderBox";
import ResponsiveCamera from "./ResponsiveCamera";

import { Dice, ChessPiece, PlayingCard, GameCoin } from "./GameObjects";

function IntroScene({
  timelineRef,
  titleRef,
  sloganRef,
  progressRef,
  onFinish,
}) {
  const [boxReady, setBoxReady] = useState(false);

  const viewportWidth = useThree((state) => state.size.width);
  const viewportHeight = useThree((state) => state.size.height);

  const aspect = viewportWidth / Math.max(viewportHeight, 1);

  const orbitScale =
    aspect < 0.62 ? 0.58 : aspect < 0.9 ? 0.72 : aspect < 1.25 ? 0.86 : 1;

  const handleBoxReady = useCallback(() => {
    setBoxReady(true);
  }, []);

  const boxRef = useRef();
  const lidRef = useRef();

  const diceRef = useRef();
  const chessRef = useRef();
  const cardRef = useRef();
  const coinRef = useRef();

  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    const objects = [
      diceRef.current,
      chessRef.current,
      cardRef.current,
      coinRef.current,
    ];

    if (
      !boxReady ||
      objects.some((object) => !object) ||
      !boxRef.current ||
      !lidRef.current
    ) {
      return;
    }

    const timeline = gsap.timeline({
      onComplete: () => onFinishRef.current?.(),
    });

    timelineRef.current = timeline;

    const orbitSettings = [
      { radius: 1.5 * orbitScale, phase: 0 },
      { radius: 1.65 * orbitScale, phase: Math.PI / 2 },
      { radius: 1.48 * orbitScale, phase: Math.PI },
      { radius: 1.62 * orbitScale, phase: Math.PI * 1.5 },
    ];

    const orbitStates = orbitSettings.map(({ phase }) => ({
      radius: 0.05,
      angle: phase,
      height: 0.95,
    }));

    const placeObject = (object, state) => {
      object.position.set(
        Math.cos(state.angle) * state.radius,
        state.height + Math.sin(state.angle * 2) * 0.18,
        Math.sin(state.angle) * state.radius,
      );
    };

    // Initial state
    gsap.set(lidRef.current.rotation, {
      x: 0,
      y: 0,
      z: 0,
    });

    gsap.set([titleRef.current, sloganRef.current], {
      autoAlpha: 0,
      y: 58,
      scale: 0.96,
      transformOrigin: "50% 50%",
    });

    gsap.set(progressRef.current, {
      scaleX: 0,
      transformOrigin: "right center",
    });

    objects.forEach((object, index) => {
      const state = orbitStates[index];

      placeObject(object, state);

      gsap.set(object.scale, {
        x: 0,
        y: 0,
        z: 0,
      });

      gsap.set(object.rotation, {
        x: 0,
        y: 0,
        z: 0,
      });
    });

    // 1.35 - 2.3s: Lid opens
    timeline.to(
      lidRef.current.rotation,
      {
        x: -1.85,
        duration: 0.95,
        ease: "power3.inOut",
      },
      1.35,
    );

    // 2.1 - 2.8s: Objects emerge
    objects.forEach((object, index) => {
      const start = 2.05 + index * 0.16;
      const state = orbitStates[index];

      timeline.to(
        object.scale,
        {
          x: 0.72,
          y: 0.72,
          z: 0.72,
          duration: 0.55,
          ease: "back.out(1.7)",
        },
        start,
      );

      timeline.to(
        state,
        {
          radius: orbitSettings[index].radius,
          height: (1.18 + (index % 2) * 0.14) * (aspect < 0.62 ? 0.9 : 1),
          duration: 0.7,
          ease: "power3.out",
          onUpdate: () => placeObject(object, state),
        },
        start,
      );
    });

    // 2.8 - 5.0s: Orbit around each other
    objects.forEach((object, index) => {
      const state = orbitStates[index];

      timeline.to(
        state,
        {
          angle: state.angle + Math.PI * 4,
          duration: 2.15,
          ease: "none",
          onUpdate: () => placeObject(object, state),
        },
        2.8,
      );

      timeline.to(
        object.rotation,
        {
          x: index % 2 === 0 ? 5.2 : -4.7,
          y: index % 2 === 0 ? 6.2 : -5.8,
          z: index % 2 === 0 ? 1.8 : -1.5,
          duration: 2.15,
          ease: "none",
        },
        2.8,
      );
    });

    // 4.95 - 5.8s: Objects return inside
    objects.forEach((object, index) => {
      const state = orbitStates[index];

      timeline.to(
        state,
        {
          radius: 0.03,
          height: 0.92,
          duration: 0.72,
          ease: "power3.in",
          onUpdate: () => placeObject(object, state),
        },
        4.95,
      );

      timeline.to(
        object.scale,
        {
          x: 0,
          y: 0,
          z: 0,
          duration: 0.55,
          ease: "power2.in",
        },
        5.3,
      );
    });

    // 5.75 - 6.65s: Lid closes
    timeline.to(
      lidRef.current.rotation,
      {
        x: 0,
        duration: 0.9,
        ease: "power3.inOut",
      },
      5.75,
    );

    // 6.65 - 7.8s: Arabic brand name appears
    timeline.to(
      titleRef.current,
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.95,
        ease: "power3.out",
      },
      6.72,
    );

    timeline.to(
      sloganRef.current,
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "power3.out",
      },
      7.05,
    );

    // Progress
    timeline.to(
      progressRef.current,
      {
        scaleX: 1,
        duration: INTRO_DURATION,
        ease: "none",
      },
      0,
    );

    // Keep the title visible until finish
    timeline.to(
      {},
      {
        duration: 0.2,
      },
      7.8,
    );

    return () => {
      timeline.kill();

      if (timelineRef.current === timeline) {
        timelineRef.current = null;
      }
    };
  }, [
    boxReady,
    timelineRef,
    titleRef,
    sloganRef,
    progressRef,
    orbitScale,
    aspect,
  ]);

  return (
    <>
      <color attach="background" args={[COLORS.cream]} />

      <ResponsiveCamera />

      {/* Box */}
      <Suspense fallback={<PlaceholderBox groupRef={boxRef} lidRef={lidRef} />}>
        <DorakBox groupRef={boxRef} lidRef={lidRef} onReady={handleBoxReady} />
      </Suspense>

      {/* Game objects */}
      <Dice objectRef={diceRef} />
      <ChessPiece objectRef={chessRef} />
      <PlayingCard objectRef={cardRef} />
      <GameCoin objectRef={coinRef} />

      {/* Original shadow */}
      <ContactShadows
        position={[0, -BOX.size / 2 - 0.002, 0]}
        opacity={0.28}
        scale={8}
        blur={2.6}
        far={2}
        resolution={512}
        color="#121F3B"
      />
    </>
  );
}

export default IntroScene;

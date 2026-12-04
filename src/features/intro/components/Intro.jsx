import { useCallback, useEffect, useRef, useState } from "react";

import { Canvas } from "@react-three/fiber";
import { gsap } from "gsap";

import { NoToneMapping, SRGBColorSpace } from "three";

import { CAMERA, getBreakpoint } from "../config/introConfig";
import IntroScene from "./IntroScene";

function Intro({ onFinish }) {
  const [finished, setFinished] = useState(false);

  const timelineRef = useRef(null);
  const titleRef = useRef(null);
  const sloganRef = useRef(null);
  const progressRef = useRef(null);

  const finishedRef = useRef(false);
  const exitTimerRef = useRef(null);

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;

    finishedRef.current = true;

    timelineRef.current?.kill();

    setFinished(true);

    exitTimerRef.current = window.setTimeout(() => {
      sessionStorage.setItem("dorak-intro-seen", "true");
      onFinish?.();
    }, 650);
  }, [onFinish]);

  useEffect(() => {
    return () => {
      window.clearTimeout(exitTimerRef.current);
      timelineRef.current?.kill();
    };
  }, []);

  const maxDpr =
    typeof window !== "undefined" ? getBreakpoint(window.innerWidth).maxDpr : 2;

  return (
    <section
      className={`
        fixed inset-0 z-[9999]
        h-[100dvh] w-full
        overflow-hidden
        bg-[#FFF2EB]
        transition-opacity duration-700 ease-in-out
        ${finished ? "pointer-events-none opacity-0" : "opacity-100"}
      `}
      aria-label="DORAK introduction"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, #ffffff 0%, #fff2eb 65%, #f5e5d9 100%)",
        }}
      />

      {/* Skip */}
      <button
        type="button"
        onClick={finishIntro}
        disabled={finished}
        className="
          absolute right-4 top-4 z-30
          rounded-full
          border border-[#121F3B]/20
          bg-white/60
          px-4 py-2.5
          text-xs font-bold text-[#121F3B]
          backdrop-blur-xl
          transition-all duration-300
          hover:border-[#F47929]
          hover:bg-white
          hover:text-[#F47929]
          disabled:cursor-not-allowed
          sm:right-8 sm:top-8
          sm:px-5 sm:text-sm
        "
      >
        تخطي المقدمة
        <span className="mr-2">←</span>
      </button>

      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <Canvas
          dpr={[1, maxDpr]}
          camera={{
            fov: CAMERA.fov,
            near: 0.1,
            far: 60,
            position: [0, 2, 10],
          }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: NoToneMapping,
            outputColorSpace: SRGBColorSpace,
          }}
        >
          <IntroScene
            timelineRef={timelineRef}
            titleRef={titleRef}
            sloganRef={sloganRef}
            progressRef={progressRef}
            onFinish={finishIntro}
          />
        </Canvas>
      </div>

      {/* Brand name and slogan */}
      <div
        className="
          pointer-events-none
          absolute bottom-[12%] left-1/2 z-20
          flex -translate-x-1/2
          flex-col items-center gap-3
          sm:bottom-[14%]
        "
      >
        <div
          ref={titleRef}
          dir="rtl"
          aria-label="دورك"
          className="
            whitespace-nowrap
            text-[clamp(2.6rem,8vw,5.5rem)]
            font-bold leading-none
            tracking-normal text-[#121F3B]
          "
          style={{
            fontFamily: "inherit",
            textShadow: "0 4px 20px rgba(18,31,59,0.10)",
          }}
        >
          دورك
        </div>

        <div
          ref={sloganRef}
          dir="rtl"
          className="
            whitespace-nowrap
            text-[clamp(0.82rem,2.4vw,1.25rem)]
            font-semibold tracking-wide
            text-[#F47929]
          "
          style={{
            fontFamily: "inherit",
            textShadow: "none",
          }}
        >
          العب أكثر، ادفع أقل
        </div>
      </div>

      {/* Footer and progress */}
      <div
        className="
          pointer-events-none
          absolute bottom-6 left-1/2 z-20
          flex w-[min(88%,420px)]
          -translate-x-1/2
          flex-col items-center gap-3
          text-[#121F3B]/65
          sm:bottom-8
        "
      >
        <span className="text-xs font-medium sm:text-sm">
          عالم من اللعب بانتظارك
        </span>

        <div
          className="
            h-[2px] w-full overflow-hidden
            rounded-full bg-[#121F3B]/10
          "
        >
          <span
            ref={progressRef}
            className="
              block h-full w-full
              origin-right scale-x-0
              rounded-full
              bg-gradient-to-l
              from-[#FFC233] to-[#F47929]
              shadow-[0_0_12px_rgba(244,121,41,0.35)]
            "
          />
        </div>
      </div>
    </section>
  );
}

export default Intro;

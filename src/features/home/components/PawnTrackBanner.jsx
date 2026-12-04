import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Dices, RotateCcw } from "lucide-react";

import FeaturedGameCard from "./FeaturedGameCard";
import { GAMES } from "../data/featuredGames";

function getCircularDelta(index, activeIndex, total) {
  let delta = index - activeIndex;

  if (delta > total / 2) delta -= total;
  if (delta < -total / 2) delta += total;

  return delta;
}

function PawnTrackBanner({ className = "" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const [hasRolled, setHasRolled] = useState(false);

  const timerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const handleRoll = () => {
    if (isRolling || GAMES.length < 2) return;

    setIsRolling(true);
    setHasRolled(true);

    const targetIndex = Math.floor(Math.random() * GAMES.length);

    // نضمن أن النتيجة مختلفة عن اللعبة الحالية
    const nextTarget =
      targetIndex === activeIndex
        ? (targetIndex + 1) % GAMES.length
        : targetIndex;

    const distance = (nextTarget - activeIndex + GAMES.length) % GAMES.length;

    const totalSteps = GAMES.length * 2 + distance;

    let currentStep = 0;
    let currentIndex = activeIndex;

    const roll = () => {
      currentIndex = (currentIndex + 1) % GAMES.length;
      currentStep++;

      setActiveIndex(currentIndex);

      if (currentStep < totalSteps) {
        const progress = currentStep / totalSteps;
        const delay = 65 + progress * 170;

        timerRef.current = setTimeout(roll, delay);
      } else {
        setActiveIndex(nextTarget);
        setIsRolling(false);
      }
    };

    timerRef.current = setTimeout(roll, 100);
  };

  return (
    <section
      dir="rtl"
      className={`${className} mt-8 overflow-hidden rounded-3xl bg-navy px-5 py-9 text-white md:mt-12 md:px-8 md:py-10 lg:px-12 lg:py-12`}
    >
      <div className="flex flex-col-reverse items-center gap-8 md:flex-row md:justify-between md:gap-8">
        {/* Right Side - Information */}
        <div className="w-full text-center md:flex-1 md:text-right">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-[navy]/35 px-4 py-2 text-xs font-bold text-[#FFC233] sm:text-sm">
            <Sparkles size={15} />
            كسر الحيرة للمبتدئين
          </span>

          <h3 className="mb-3 text-2xl font-extrabold leading-relaxed md:text-3xl">
            محتار شو تلعب الليلة؟
            <span className="block text-orange">ارمِ النرد!</span>
          </h3>

          <p className="mb-5 text-sm leading-7 text-white/70 md:text-base">
            خلّي الحظ يختار سهرتك القادمة واكتشف لعبة جديدة تناسبك أنت وأصحابك.
          </p>

          {/* Categories */}
          <div className="mb-5 flex flex-wrap justify-center gap-2 md:justify-start">
            <span className="rounded-lg border border-white/15 bg-[#FFC233] px-3 py-2 text-[10px] font-bold text-white/85 sm:text-xs">
              الاكثر طلباً
            </span>
            {["عائلي وضحك", "ذكاء واستراتيجية", "سريع"].map((item) => (
              <span
                key={item}
                className="rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-[10px] font-bold text-white/85 sm:text-xs"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Info */}
          <div className="mb-7 flex flex-wrap justify-center gap-2 md:justify-start">
            {["2–4 لاعبين", "3–6 لاعبين", "حتى 30 د", "60+ د"].map((item) => (
              <span
                key={item}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[10px] font-bold text-white/70"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Main Roll Button */}
          <button
            type="button"
            onClick={handleRoll}
            disabled={isRolling}
            className="mx-auto flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 border-white/20 bg-orange px-6 py-3 text-sm font-black text-white shadow-[3px_3px_0_#FFC233] transition hover:-translate-y-1 hover:shadow-[4px_5px_0_#FFC233] disabled:cursor-not-allowed disabled:opacity-70 md:mx-0"
          >
            <Dices size={19} />
            {isRolling ? "عم نختار لعبتك..." : "ارمِ النرد"}
          </button>
        </div>

        {/* Left Side - Game Cards */}
        <div className="flex w-full shrink-0 flex-col items-center md:w-[300px] lg:w-[330px]">
          {/* Cards Fan */}
          <div className="relative flex h-[360px] w-full items-center justify-center sm:h-[390px]">
            {GAMES.map((game, index) => {
              const delta = getCircularDelta(index, activeIndex, GAMES.length);

              const distance = Math.abs(delta);
              const active = delta === 0;
              const hidden = distance > 2;

              return (
                <motion.div
                  key={game.id}
                  initial={false}
                  animate={{
                    x: delta * 42,
                    y: active ? 0 : distance * 13,
                    rotate: delta * 7,
                    scale: active ? 1 : 0.88,
                    opacity: hidden ? 0 : active ? 1 : 0.7,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: isRolling ? 300 : 220,
                    damping: isRolling ? 18 : 22,
                  }}
                  className="absolute left-1/2 top-1/2"
                  style={{
                    width: "245px",
                    height: "340px",
                    marginLeft: "-122.5px",
                    marginTop: "-170px",
                    zIndex: 10 - distance,
                    pointerEvents: active ? "auto" : "none",
                  }}
                >
                  <FeaturedGameCard game={game} active={active} />
                </motion.div>
              );
            })}

            {/* Rolling Effect */}
            <AnimatePresence>
              {isRolling && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{
                    opacity: [0.2, 0.7, 0.2],
                    scale: [0.96, 1.03, 0.96],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 0.45,
                    repeat: Infinity,
                  }}
                  className="pointer-events-none absolute inset-3 z-30 rounded-3xl border-2 border-orange"
                />
              )}
            </AnimatePresence>
          </div>

          {/* Try Again Button */}
          <AnimatePresence>
            {hasRolled && !isRolling && (
              <motion.button
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                type="button"
                onClick={handleRoll}
                className="text-white/60 mt-4 flex items-center gap-2"
              >
                <Dices size={18} />
                جرّب حظك مرة تانية
                <RotateCcw size={18} />
              </motion.button>
            )}
          </AnimatePresence>

          
        </div>
      </div>
    </section>
  );
}

export default PawnTrackBanner;

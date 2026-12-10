import { useCallback, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

import FeaturedGameCard from "./FeaturedGameCard";
import useFeaturedGamesAnimation from "../hooks/useFeaturedGamesAnimation";
import { GAMES } from "../data/featuredGames";



const CATEGORIES = [
  "جميع الألعاب",
  "ألعاب استراتيجية",
  "ألعاب سهرة",
  "ألعاب عائلية",
  "الأكثر طلباً",
  "باقات مختارة",
];

function getCircularDelta(index, activeIndex, total) {
  let delta = index - activeIndex;

  if (delta > total / 2) delta -= total;
  if (delta < -total / 2) delta += total;

  return delta;
}

export default function FeaturedGamesFan({
  games = GAMES,
  onOpenGame,
  onViewCatalog,
  onAddToCart,
}) {
  const pointerStart = useRef(null);

  const {
    activeIndex,
    setActiveIndex,
    screenWidth,
    layout,
    goToNext,
    goToPrevious,
    shouldReduceMotion,
    spring,
  } = useFeaturedGamesAnimation(games.length);

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === "ArrowLeft") goToPrevious();
      if (event.key === "ArrowRight") goToNext();
    },
    [goToNext, goToPrevious],
  );

  const handlePointerDown = useCallback((event) => {
    pointerStart.current = event.clientX;
  }, []);

  const handlePointerUp = useCallback(
    (event) => {
      if (pointerStart.current === null) return;

      const difference = event.clientX - pointerStart.current;

      if (Math.abs(difference) > 40) {
        difference > 0 ? goToPrevious() : goToNext();
      }

      pointerStart.current = null;
    },
    [goToNext, goToPrevious],
  );

  const repeatedCategories = useMemo(() => [...CATEGORIES, ...CATEGORIES], []);

  if (!games.length) return null;

  return (
    <section
      dir="rtl"
      className="w-full mt-4 px-4 py-6 sm:mt-10 sm:px-6 sm:py-14 lg:mt-0 lg:px-10 lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1360px]">
        <div className="overflow-hidden rounded-[24px] border-2 border-[#121F3B] bg-[#121F3B] shadow-[0_6px_0_#EAD7C9] sm:rounded-[30px] lg:rounded-[36px]">
          {/* Category Marquee */}
          <div className="flex h-[62px] items-center overflow-hidden ">
            <motion.div
              className="flex w-max items-center gap-4"
              animate={shouldReduceMotion ? undefined : { x: ["0%", "50%"] }}
              transition={{
                duration: 35,
                ease: "linear",
                repeat: Infinity,
              }}
            >
              {repeatedCategories.map((category, index) => (
                <span
                  key={`${category}-${index}`}
                  className="flex shrink-0 mt-4 items-center gap-2 rounded-lg border border-[#121F3B] bg-[#FFF2EB] px-3 py-2 text-[10px] font-black text-[#121F3B] shadow-[2px_2px_0_#F47929] sm:text-xs"
                >
                  <span className="h-2 w-2 rounded-full bg-[#F47929]" />
                  {category}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Section Header */}
          <div className="flex flex-wrap items-center justify-center gap-4 px-4 pt-4 pb-2 sm:px-7 sm:py-6 md:justify-between lg:px-9">
            {/* المثلث ملتصق بكلمة «باقات» */}
            <div className="flex items-center justify-center gap-2">
              <span className="text-[#F47929]">◀</span>
              <h2 className="text-lg font-black text-white sm:text-2xl lg:text-[30px]">
                باقات وألعاب مختارة
                <span className="mr-2 text-[#FFC233]">لسهرتك</span>
              </h2>
            </div>

            {/* ديسكتوب: الرابط أعلى القسم (في الموبايل ينتقل لأسفل البطاقات) */}
            <button
              type="button"
              onClick={onViewCatalog}
              className="hidden md:inline-block rounded-lg px-4 py-2 text-[11px] bg-white font-bold text-navy transition hover:border-[#F47929] hover:bg-[#F47929] sm:text-xs"
            >
              عرض الكتالوج الكامل
              <ArrowLeft className="mr-2 inline" size={14} />
            </button>
          </div>

          {/* Cards Fan */}
          <div
            className="relative h-[clamp(330px,96vw,400px)] w-full touch-pan-y overflow-hidden sm:h-[540px] lg:h-[590px]"
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              pointerStart.current = null;
            }}
            tabIndex={0}
            aria-label="الألعاب المختارة"
          >
            {games.map((game, index) => {
              const delta = getCircularDelta(index, activeIndex, games.length);

              const distance = Math.abs(delta);
              const active = delta === 0;
              const hidden = distance > 2;

              const scale = active
                ? 1
                : distance === 1
                  ? layout.sideScale
                  : layout.outerScale;

              const x = delta * layout.step;
              const rotate = delta * (screenWidth < 640 ? 7 : 9);
              const y = active ? 0 : distance === 1 ? 18 : 38;

              return (
                <motion.div
                  key={game.id}
                  initial={false}
                  animate={{
                    x,
                    y,
                    rotate,
                    scale,
                    opacity: hidden ? 0 : 1,
                  }}
                  transition={spring}
                  onClick={() => {
                    if (!active) setActiveIndex(index);
                  }}
                  className="absolute left-1/2 top-1/2 cursor-pointer"
                  style={{
                    width: layout.width,
                    height: layout.height,
                    marginLeft: `calc(${layout.width} / -2)`,
                    marginTop: `calc(${layout.height} / -2)`,
                    zIndex: 20 - distance,
                    transformOrigin: "center center",
                    pointerEvents: hidden ? "none" : "auto",
                  }}
                  aria-hidden={hidden}
                >
                  <FeaturedGameCard
                    game={game}
                    active={active}
                    onDetails={() => onOpenGame?.(game)}
                    onAddToCart={() => onAddToCart?.(game)}
                  />
                </motion.div>
              );
            })}

            {/* Previous */}
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="اللعبة السابقة"
              className="absolute left-3 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#121F3B] bg-white text-[#121F3B] shadow-[3px_3px_0_#F47929] transition hover:scale-105 sm:left-5 sm:h-12 sm:w-12"
            >
              <ArrowLeft size={20} />
            </button>

            {/* Next */}
            <button
              type="button"
              onClick={goToNext}
              aria-label="اللعبة التالية"
              className="absolute right-3 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#121F3B] bg-white text-[#121F3B] shadow-[3px_3px_0_#F47929] transition hover:scale-105 sm:right-5 sm:h-12 sm:w-12"
            >
              <ArrowRight size={20} />
            </button>

            {/* Pagination */}
            <div className="absolute bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2">
              {games.map((game, index) => (
                <button
                  key={game.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`عرض ${game.name}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-7 bg-[#F47929]"
                      : "w-2 bg-white/40 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* موبايل: «تصفّح الكتالوج» في نهاية القسم أسفل البطاقات */}
          <div className="flex justify-center px-4 pb-5 pt-1 md:hidden">
            <button
              type="button"
              onClick={onViewCatalog}
              className="inline-flex items-center justify-center gap-2 border-0 bg-transparent px-2 py-2 text-sm font-extrabold !text-white shadow-none transition-colors hover:!text-[#F47929]"
            >
              تصفّح الكتالوج
              <ArrowLeft size={18} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

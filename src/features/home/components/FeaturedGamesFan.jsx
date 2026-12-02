
import { useRef } from "react";
import { motion } from "framer-motion";
import FeaturedGameCard from "./FeaturedGameCard";
import useFeaturedGamesAnimation from "../hooks/useFeaturedGamesAnimation";

const games = [
  {
    id: "equinox",
    name: "إكوينوكس",
    englishName: "Equinox",
    category: "ألعاب سهرة",
    price: "28,000",
    image: "/images/games/equinox.jpg",
  },
  {
    id: "metropolys",
    name: "متروبوليس",
    englishName: "Metropolys",
    category: "استراتيجية",
    price: "25,000",
    image: "/images/games/metropolys.jpg",
  },
  {
    id: "mafia",
    name: "مافيا",
    englishName: "Mafia",
    category: "ألعاب سهرة",
    description: "خداع وتحقيق جماعي لسهرات الأصدقاء",
    players: "6–12",
    duration: "30 د",
    age: "+10",
    price: "25,000",
    image: "/images/games/mafia.jpg",
  },
  {
    id: "catan",
    name: "كاتان",
    englishName: "Catan",
    category: "استراتيجية",
    price: "55,000",
    image: "/images/games/catan.jpg",
    ownership: "أو تملّكها بعد التجربة",
  },
  {
    id: "deception",
    name: "ديسبشن",
    englishName: "Deception",
    category: "استراتيجية",
    price: "30,000",
    image: "/images/games/deception.jpg",
  },
];

const tickerItems = [
  "تجمّع الأصدقاء",
  "سهرة العائلة",
  "ألعاب استراتيجية",
  "باقات 3 ألعاب",
  "تملّكها بعد التجربة",
  "تحدّي ثنائي",
];

function FeaturedGamesFan({
  onOpenGame,
  onViewCatalog,
  onAddToCart,
}) {
  const pointerStart = useRef(null);

  const {
    activeIndex,
    setActiveIndex,
    getDelta,
    getCardAnimation,
    goToPrevious,
    goToNext,
    spring,
    shouldReduceMotion,
    viewport,
  } = useFeaturedGamesAnimation(games.length);

  const handlePointerDown = (event) => {
    pointerStart.current = event.clientX;
  };

  const handlePointerUp = (event) => {
    if (pointerStart.current === null) return;

    const difference = event.clientX - pointerStart.current;

    if (Math.abs(difference) > 45) {
      if (difference > 0) {
        goToNext();
      } else {
        goToPrevious();
      }
    }

    pointerStart.current = null;
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") goToPrevious();
    if (event.key === "ArrowRight") goToNext();
  };

  const repeatedTickerItems = [...tickerItems, ...tickerItems];

  return (
    <section
      dir="rtl"
      className="w-full bg-white px-3 pb-12 pt-10 sm:px-5 sm:pb-16 sm:pt-12 lg:px-10 lg:pb-20 lg:pt-14"
    >
      {/* Outer Container */}
      <div className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-0">
        {/* Navy Catalog Container */}
        <div className="flex w-full max-w-[1280px] flex-col items-center overflow-hidden rounded-[24px] border-2 border-[#121F3B] bg-[#121F3B] pb-[52px] pt-6 shadow-[0_6px_0_0_#EAD7C9] sm:rounded-[30px] lg:rounded-[36px]">
          {/* Category Marquee */}
          <div className="flex h-[62px] w-full shrink-0 items-center overflow-hidden bg-[#121F3B]">
            <motion.div
              className="flex w-max shrink-0 items-center gap-[18px]"
              animate={
                shouldReduceMotion
                  ? undefined
                  : { x: ["0%", "-50%"] }
              }
              transition={{
                duration: 35,
                ease: "linear",
                repeat: Infinity,
              }}
            >
              {repeatedTickerItems.map((item, index) => (
                <div
                  key={`${item}-${index}`}
                  className="flex shrink-0 items-center gap-[18px]"
                >
                  <span className="inline-flex h-[38px] items-center gap-2 whitespace-nowrap rounded-[10px] border-[1.5px] border-[#121F3B] bg-[#FFF2EB] px-3 text-xs font-extrabold text-[#121F3B] shadow-[2px_2px_0_#F47929] sm:px-4 sm:text-[13px]">
                    {item}
                    <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#F47929]" />
                  </span>

                  {index % 2 === 0 ? (
                    <span className="text-xs text-[#F47929]">◀</span>
                  ) : (
                    <span className="text-sm text-[#FFC233]">✦</span>
                  )}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Header Wrap */}
          <div className="flex min-h-[104px] w-full flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={onViewCatalog}
              className="flex h-[42px] shrink-0 items-center justify-center rounded-[10px] border-[1.5px] border-[#FFF2EB] bg-[#FFF2EB]/[0.08] px-[18px] text-xs font-extrabold text-[#FFF2EB] shadow-[3px_3px_0_#F47929] transition-colors hover:bg-[#F47929] sm:text-[13px]"
            >
              عرض الكتالوج الكامل ←
            </button>

            <h2 className="flex flex-wrap items-center gap-2 text-[23px] font-black leading-tight text-white sm:text-[28px] lg:text-[32px]">
              باقات وألعاب مختارة
              <span className="text-[#FFC233]">لسهرتك</span>
              <span className="text-lg text-[#F47929]">◀</span>
            </h2>
          </div>

          {/* Featured Games Fan */}
          <div
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              pointerStart.current = null;
            }}
            className="relative h-[520px] w-full touch-pan-y overflow-hidden outline-none sm:h-[540px] lg:h-[564px]"
            aria-label="الألعاب المختارة"
          >
            {games.map((game, index) => {
              const delta = getDelta(index);
              const distance = Math.abs(delta);
              const isActive = delta === 0;

              const cardAnimation = getCardAnimation(delta);

              const cardSize = isActive
                ? viewport === "mobile"
                  ? "h-[460px] w-[min(88vw,340px)]"
                  : viewport === "tablet"
                    ? "h-[470px] w-[340px]"
                    : "h-[500px] w-[380px]"
                : distance === 1
                  ? viewport === "mobile"
                    ? "h-[370px] w-[260px]"
                    : viewport === "tablet"
                      ? "h-[380px] w-[280px]"
                      : "h-[400px] w-[300px]"
                  : viewport === "tablet"
                    ? "h-[345px] w-[255px]"
                    : "h-[356px] w-[265px]";

              const isHiddenOnMobile =
                viewport === "mobile" && distance > 1;

              return (
                <div
                  key={game.id}
                  className="absolute left-1/2 top-4 -translate-x-1/2"
                >
                  <motion.div
                    initial={false}
                    animate={cardAnimation}
                    transition={spring}
                    onClick={() => {
                      if (!isActive) setActiveIndex(index);
                    }}
                    aria-hidden={isHiddenOnMobile}
                    className={`
                      ${cardSize}
                      ${isActive ? "cursor-default" : "cursor-pointer"}
                      ${isHiddenOnMobile ? "pointer-events-none" : ""}
                    `}
                  >
                    <FeaturedGameCard
                      game={game}
                      isActive={isActive}
                      onOpenGame={() => onOpenGame?.(game)}
                      onAddToCart={() => onAddToCart?.(game)}
                    />
                  </motion.div>
                </div>
              );
            })}

            {/* Previous Button */}
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="اللعبة السابقة"
              className="absolute left-2 top-[42%] z-40 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#121F3B] bg-white text-lg font-extrabold text-[#121F3B] shadow-[3px_3px_0_#F47929] transition hover:-translate-y-0.5 sm:left-4 sm:top-1/2 sm:h-12 sm:w-12"
            >
              ←
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={goToNext}
              aria-label="اللعبة التالية"
              className="absolute right-2 top-[42%] z-40 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#121F3B] bg-white text-lg font-extrabold text-[#121F3B] shadow-[3px_3px_0_#F47929] transition hover:-translate-y-0.5 sm:right-4 sm:top-1/2 sm:h-12 sm:w-12"
            >
              →
            </button>

            {/* Pagination */}
            <div className="absolute bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center justify-center gap-2">
              {games.map((game, index) => (
                <button
                  key={game.id}
                  type="button"
                  aria-label={`اختر ${game.name}`}
                  aria-current={
                    index === activeIndex ? "true" : undefined
                  }
                  onClick={() => setActiveIndex(index)}
                  className={`
                    h-2 rounded-full transition-all duration-300
                    ${
                      index === activeIndex
                        ? "w-7 bg-[#F47929]"
                        : "w-2 bg-white/35 hover:bg-white/70"
                    }
                  `}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedGamesFan;

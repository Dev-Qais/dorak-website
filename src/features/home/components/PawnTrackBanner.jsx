import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Clock3, Users, Plus, Check, Dices, RotateCcw } from "lucide-react";

import DiceRollButton from "../../../components/shared/dice/DiceRollButton";
import { useCatalogProducts } from "../../../hooks/catalog/useCatalogProducts";
import useCartStore from "../../../store/cartStore";

// قسم «محتار شو تلعب الليلة؟ ارمِ النرد!» (Dice_Widget_Interactive)
// يعتمد على منتجات الكتالوج الحقيقية من GET /products.

// جو السهرة
const MOOD_FILTERS = [
  { id: "all", label: "الكل", test: () => true },
  {
    id: "family",
    label: "عائلي",
    test: (p) => /عائل|family/i.test(`${p.categoryName} ${p.categorySlug}`),
  },
  { id: "strategy", label: "استراتيجية", test: (p) => p.type === "strategy" },
  { id: "quick", label: "سريع", test: (p) => p.playTime > 0 && p.playTime <= 30 },
];

// اللاعبون والوقت (اختيار واحد، والضغط مرة ثانية يلغيه)
const PLAY_FILTERS = [
  { id: "p2-4", label: "2-4", ltr: true, test: (p) => p.playersMin <= 4 && p.playersMax >= 2 },
  { id: "p5", label: "+5", ltr: true, test: (p) => p.playersMax >= 5 },
  { id: "t30", label: "≤ 30 د", test: (p) => p.playTime > 0 && p.playTime <= 30 },
  { id: "t60", label: "+60 د", test: (p) => p.playTime >= 60 },
];

// ألوان البطاقات المائلة خلف البطاقة المختارة
const BACK_CARDS = [
  { color: "#FBBF24", rotate: 5, x: 12 },
  { color: "#6D4092", rotate: -12, x: -16 },
  { color: "#F47929", rotate: -6, x: -6 },
];

const formatPrice = (price) => new Intl.NumberFormat("ar-SY").format(price);

function formatPlayers(product) {
  const { playersMin, playersMax } = product;
  return playersMin === playersMax
    ? `${playersMin}`
    : `${playersMin}–${playersMax}`;
}

function getProductImage(product) {
  return product.cover || product.bundleImages?.[0] || product.images?.[0] || null;
}

function FilterChip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 rounded-md border px-1.5 py-1 text-[10.5px] font-bold leading-4 transition-colors sm:rounded-lg sm:px-3 sm:py-1.5 sm:text-xs ${
        active
          ? "border-[#FBBF24] bg-[#FBBF24] text-navy"
          : "border-white/15 bg-white/10 text-white/85 hover:bg-white/20"
      }`}
    >
      {children}
    </button>
  );
}

function PawnTrackBanner({ className = "" }) {
  const { data, isLoading, isError } = useCatalogProducts({ limit: 100 });
  const addToCart = useCartStore((state) => state.addToCart);

  const [mood, setMood] = useState("all");
  const [play, setPlay] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const [hasRolled, setHasRolled] = useState(false);
  const [addedId, setAddedId] = useState(null);
  const [brokenImages, setBrokenImages] = useState(() => new Set());

  const timerRef = useRef(null);
  const addedTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
      clearTimeout(addedTimerRef.current);
    };
  }, []);

  const products = useMemo(() => {
    const items = data?.items || [];
    const moodTest = MOOD_FILTERS.find((f) => f.id === mood)?.test;
    const playTest = PLAY_FILTERS.find((f) => f.id === play)?.test;

    return items.filter(
      (item) => (!moodTest || moodTest(item)) && (!playTest || playTest(item)),
    );
  }, [data, mood, play]);

  const total = products.length;
  const current = total ? products[activeIndex % total] : null;

  const changeFilter = (setter, value) => {
    clearTimeout(timerRef.current);
    setIsRolling(false);
    setActiveIndex(0);
    setter(value);
  };

  const handleRoll = () => {
    if (isRolling || total === 0) return;

    setHasRolled(true);

    if (total === 1) {
      setActiveIndex(0);
      return;
    }

    setIsRolling(true);

    const startIndex = activeIndex % total;
    let target = Math.floor(Math.random() * total);
    if (target === startIndex) target = (target + 1) % total;

    const distance = (target - startIndex + total) % total;
    const totalSteps = total * 2 + distance;

    let step = 0;
    let index = startIndex;

    const roll = () => {
      index = (index + 1) % total;
      step++;
      setActiveIndex(index);

      if (step < totalSteps) {
        const progress = step / totalSteps;
        timerRef.current = setTimeout(roll, 65 + progress * 170);
      } else {
        setActiveIndex(target);
        setIsRolling(false);
      }
    };

    timerRef.current = setTimeout(roll, 100);
  };

  const handleAddToCart = () => {
    if (!current?.available) return;

    addToCart(current, { mode: "rent" });
    setAddedId(current.id);

    clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => setAddedId(null), 1800);
  };

  const image = current ? getProductImage(current) : null;
  const isAdded = current && addedId === current.id;

  return (
    <section
      dir="rtl"
      className={`${className} overflow-hidden rounded-[24px] bg-[#121F3B] p-4 text-white md:mt-12 md:rounded-3xl md:px-8 md:py-10 lg:px-12 lg:py-12`}
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
        {/* المعلومات + الفلاتر + زر النرد */}
        <div className="w-full md:flex-1">
          <h3 className="mb-4 text-center text-xl font-extrabold leading-relaxed md:mb-3 md:text-right md:text-3xl">
            محتار شو تلعب الليلة؟
            <span className="block text-orange">ارمِ النرد!</span>
          </h3>

          <p className="mb-5 hidden text-base leading-7 text-white/70 md:block">
            خلّي الحظ يختار سهرتك القادمة واكتشف لعبة جديدة تناسبك أنت وأصحابك.
          </p>

          {/* بادجات الفلترة */}
          <div className="mb-2.5 flex flex-wrap items-center gap-[3px] sm:gap-1">
            <span className="shrink-0 text-[10.5px] font-bold text-white/60 sm:text-xs">
              جو السهرة:
            </span>
            {MOOD_FILTERS.map((filter) => (
              <FilterChip
                key={filter.id}
                active={mood === filter.id}
                onClick={() => changeFilter(setMood, filter.id)}
              >
                {filter.label}
              </FilterChip>
            ))}
          </div>

          <div className="mb-5 flex flex-wrap items-center gap-[3px] sm:gap-1 md:mb-7">
            <span className="shrink-0 text-[10.5px] font-bold text-white/60 sm:text-xs">
              اللاعبون والوقت:
            </span>
            {PLAY_FILTERS.map((filter) => (
              <FilterChip
                key={filter.id}
                active={play === filter.id}
                onClick={() =>
                  changeFilter(setPlay, play === filter.id ? null : filter.id)
                }
              >
                {filter.ltr ? <bdi dir="ltr">{filter.label}</bdi> : filter.label}
              </FilterChip>
            ))}
          </div>

          {/* زر النرد: فوق بطاقة اللعبة في الموبايل */}
          <div className="flex justify-center px-5 md:justify-start">
            <DiceRollButton
              onClick={handleRoll}
              isRolling={isRolling}
              className={total === 0 ? "pointer-events-none opacity-60" : ""}
            />
          </div>
        </div>

        {/* بطاقة اللعبة المختارة */}
        <div className="flex w-full shrink-0 flex-col items-center md:w-[300px] lg:w-[330px]">
          <div className="relative mt-2 mb-3 h-[370px] w-[268px] sm:h-[390px] sm:w-[276px]">
            {/* البطاقات المائلة الملوّنة خلفها */}
            {BACK_CARDS.map((card) => (
              <span
                key={card.color}
                aria-hidden="true"
                className="absolute inset-0 rounded-[20px] border-2 border-white/80"
                style={{
                  backgroundColor: card.color,
                  transform: `translateX(${card.x}px) rotate(${card.rotate}deg)`,
                }}
              />
            ))}

            <AnimatePresence mode="popLayout" initial={false}>
              <motion.article
                key={current?.id ?? (isLoading ? "loading" : "empty")}
                initial={{ opacity: 0, rotate: -6, scale: 0.94 }}
                animate={{ opacity: 1, rotate: -2, scale: 1 }}
                exit={{ opacity: 0, rotate: 4, scale: 0.94 }}
                transition={{ duration: isRolling ? 0.08 : 0.25 }}
                className="absolute inset-0 flex flex-col overflow-hidden rounded-[20px] border-2 border-navy bg-white text-navy shadow-[4px_4px_0_#F47929]"
              >
                {isLoading ? (
                  <div className="flex flex-1 animate-pulse flex-col">
                    <div className="flex-1 bg-[#EAD7C9]" />
                    <div className="space-y-2 p-3">
                      <div className="h-3 w-2/3 rounded bg-navy/10" />
                      <div className="h-3 w-1/2 rounded bg-navy/10" />
                    </div>
                  </div>
                ) : !current ? (
                  <div className="flex flex-1 flex-col items-center justify-center gap-3 p-5 text-center">
                    <Dices size={34} className="text-orange" />
                    <p className="text-sm font-bold">
                      {isError
                        ? "تعذّر تحميل الألعاب حالياً"
                        : "ما في ألعاب تطابق هالاختيار"}
                    </p>
                    {!isError && (
                      <button
                        type="button"
                        onClick={() => {
                          setMood("all");
                          setPlay(null);
                          setActiveIndex(0);
                        }}
                        className="text-xs font-bold text-orange underline"
                      >
                        إظهار كل الألعاب
                      </button>
                    )}
                  </div>
                ) : (
                  <>
                    <Link
                      to={`/catalog/${current.slug}`}
                      className="relative block min-h-0 flex-1 overflow-hidden bg-[#EAD7C9]"
                      tabIndex={isRolling ? -1 : 0}
                    >
                      {image && !brokenImages.has(image) ? (
                        <img
                          src={image}
                          alt={current.name}
                          draggable="false"
                          className="h-full w-full select-none object-cover"
                          onError={() =>
                            setBrokenImages((prev) => new Set(prev).add(image))
                          }
                        />
                      ) : (
                        // صورة المنتج غير متوفرة من الخادم: بديل بهوية دورك
                        <span className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#FFF2EB] px-4 text-center">
                          <img
                            src="/assets/dice/dice-5.svg"
                            alt=""
                            className="h-auto w-14 -rotate-6"
                          />
                          <span className="text-base font-black text-navy">
                            {current.name}
                          </span>
                        </span>
                      )}

                      {current.categoryName && (
                        <span className="absolute right-2.5 top-2.5 rounded-lg border border-navy bg-[#FBBF24] px-2.5 py-1 text-[10px] font-black text-navy shadow-[2px_2px_0_#121F3B]">
                          {current.categoryName}
                        </span>
                      )}
                    </Link>

                    <div className="shrink-0 p-3">
                      <h4 className="truncate text-sm font-black">{current.name}</h4>

                      <div className="mt-2 flex items-center justify-around gap-1 rounded-lg bg-[#FFF2EB] px-2 py-1.5 text-[10px] font-bold">
                        <span className="flex items-center gap-1">
                          <Users size={12} />
                          {formatPlayers(current)}
                        </span>
                        {current.playTime > 0 && (
                          <span className="flex items-center gap-1">
                            <Clock3 size={12} />
                            {current.playTime} د
                          </span>
                        )}
                      </div>

                      {/* السعر + «أضف للسلة +» داخل البطاقة البيضاء */}
                      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#EFE6E0] pt-2.5">
                        <div className="min-w-0 text-right text-[#121F3B]">
                          <strong className="block whitespace-nowrap text-sm font-black leading-tight">
                            {formatPrice(current.rentalPrice)} ل.س
                          </strong>
                          <span className="block whitespace-nowrap text-[11px] text-[#47546A]">
                            إيجار أسبوع كامل
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={handleAddToCart}
                          disabled={isRolling || !current.available}
                          className="flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-xl border-[1.5px] border-[#121F3B] bg-[#F47929] px-3.5 py-2 text-xs font-extrabold !text-white -rotate-[1.5deg] shadow-[-2px_2px_0_#121F3B] transition active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {!current.available ? (
                            "غير متوفرة"
                          ) : isAdded ? (
                            <>
                              أُضيفت
                              <Check size={14} />
                            </>
                          ) : (
                            <>
                              أضف للسلة
                              <Plus size={14} />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </motion.article>
            </AnimatePresence>
          </div>

          {/* جرّب مرة تانية */}
          <AnimatePresence>
            {hasRolled && !isRolling && total > 1 && (
              <motion.button
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                type="button"
                onClick={handleRoll}
                className="mt-3 flex items-center gap-2 text-sm text-white/60"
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

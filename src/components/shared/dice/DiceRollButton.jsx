import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import DiceFace from "./DiceFace";

// زر «ارمِ النرد!» (Client/DiceRoll_Button)
// - عادي: زر برتقالي عريض بحافة سفلية ذهبية وخطوط حركة كرتونية.
// - Hover: يميل قليلاً وتظهر خطوط الاهتزاز على الحافة اليسرى.
// - أثناء الرمي: يختفي النص ويقفز داخله نرد يدور ويتنقّل بين الأوجه.
function DiceRollButton({
  onClick,
  isRolling = false,
  label = "ارمِ النرد!",
  rollingLabel = "عم نختار لعبتك...",
  className = "",
}) {
  const [face, setFace] = useState(5);

  // تبديل وجه النرد بسرعة طوال مدة الرمي
  useEffect(() => {
    if (!isRolling) return undefined;

    const interval = setInterval(() => {
      setFace((current) => {
        let next = current;
        while (next === current) next = Math.floor(Math.random() * 6) + 1;
        return next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [isRolling]);

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isRolling}
      aria-label={isRolling ? rollingLabel : label}
      aria-busy={isRolling}
      className={`group relative flex h-14 w-full max-w-[300px] items-center justify-center rounded-2xl bg-orange px-8 text-lg font-black text-white shadow-[0_6px_0_#FBBF24] transition-[transform,box-shadow] duration-200 ease-out hover:-rotate-2 hover:shadow-[0_8px_0_#FBBF24] active:translate-y-1 active:rotate-0 active:shadow-[0_2px_0_#FBBF24] disabled:cursor-wait disabled:hover:rotate-0 md:w-auto md:min-w-[240px] ${className}`}
    >
      {/* شرطتا الحركة في الزاوية العلوية اليمنى */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute -right-4 -top-4 size-6 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      >
        <path d="M6 14 L12 8" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
        <path d="M13 18 L19 12" stroke="#F47929" strokeWidth="3" strokeLinecap="round" />
      </svg>

      {/* خطوط اهتزاز مقوّسة على الحافة اليسرى (تظهر عند التمرير) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 20 40"
        className="pointer-events-none absolute -left-5 top-1/2 h-10 w-5 -translate-y-1/2 opacity-40 transition-all duration-200 group-hover:-translate-x-1 group-hover:opacity-100"
      >
        <path d="M14 8 Q6 20 14 32" fill="none" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
        <path d="M7 13 Q2 20 7 27" fill="none" stroke="#F47929" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      <AnimatePresence mode="wait" initial={false}>
        {isRolling ? (
          <motion.span
            key="dice"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.15 }}
            className="flex flex-col items-center"
          >
            <motion.span
              className="block"
              animate={{ y: [0, -9, 0], rotate: [0, 180, 360] }}
              transition={{ duration: 0.48, repeat: Infinity, ease: "easeInOut" }}
            >
              <DiceFace value={face} size={30} className="!rounded-lg" />
            </motion.span>

            {/* ظل صغير تحت النرد */}
            <motion.span
              className="mt-0.5 block h-1 w-6 rounded-[50%] bg-navy/35"
              animate={{ scaleX: [1, 0.55, 1], opacity: [0.9, 0.45, 0.9] }}
              transition={{ duration: 0.48, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.span>
        ) : (
          <motion.span
            key="label"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export default DiceRollButton;

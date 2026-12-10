
import { motion } from "framer-motion";
import { Package, QrCode, Crown } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "اختر باقتك أو لعبتك",
    description:
      "تصفّح باقات الـ3 ألعاب أو الألعاب الاستراتيجية حسب ذوق مجموعتك.",
    icon: Package,
    dice: 1,
    color: "#F47929",
    mobileColor: "#F47929",
  },
  {
    number: "02",
    title: "استلم وتعلّم بدقيقة عبر QR",
    description:
      "توصلك ألعابك لباب البيت جاهزة، مع فيديو شرح سريع لقواعد كل لعبة.",
    icon: QrCode,
    dice: 2,
    color: "#FFC233",
    mobileColor: "#FBBF24",
  },
  {
    number: "03",
    title: "العب لأسبوع أو تملّكها",
    description:
      "استمتع باللعب أسبوعاً كاملاً، وإذا أحببت اللعبة تملّكها بخصم قيمة الإيجار.",
    icon: Crown,
    dice: 3,
    color: "#70449A",
    mobileColor: "#6D4092",
  },
];

const pawnPositions = ["83.33%", "50%", "16.66%"];
const pawnLinePositions = [833, 500, 167];

function Pawn() {
  return (
    <svg
      viewBox="0 0 48 64"
      fill="none"
      className="h-9 w-7 md:h-12 md:w-9"
      aria-hidden="true"
    >
      <path
        d="M24 3C18.75 3 14.5 7.25 14.5 12.5C14.5 16.3 16.75 19.55 20 21.1L11 48H37L28 21.1C31.25 19.55 33.5 16.3 33.5 12.5C33.5 7.25 29.25 3 24 3Z"
        fill="#F47929"
      />
      <path
        d="M8 48H40L44 57C44.8 59 43.35 61 41.2 61H6.8C4.65 61 3.2 59 4 57L8 48Z"
        fill="#121F3B"
      />
      <path
        d="M18 11C18 7.7 20.7 5 24 5"
        stroke="#FFC233"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Dice({ value, color, active }) {
  const dots = {
    1: [[20, 20]],
    2: [[12, 12], [28, 28]],
    3: [[12, 12], [20, 20], [28, 28]],
  };

  return (
    <motion.span
      animate={{
        backgroundColor: color,
        scale: active ? 1.08 : 1,
        rotate: active ? 0 : -4,
      }}
      transition={{ duration: 0.25 }}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-navy shadow-[2px_2px_0_#121F3B] md:h-11 md:w-11"
    >
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        {dots[value].map(([cx, cy], index) => (
          <circle key={index} cx={cx} cy={cy} r="3.5" fill="white" />
        ))}
      </svg>
    </motion.span>
  );
}

function PawnTrackCards({ activeStep, onStepChange }) {
  return (
    <div className="relative">
      {/* Dashed connection to the banner */}
      <svg
  className="pointer-events-none absolute left-0 top-full z-10 hidden h-12 w-full overflow-visible md:block"
  viewBox="0 0 1000 48"
  preserveAspectRatio="none"
>
  <motion.path
    d={`M ${pawnLinePositions[activeStep]} 0 Q ${
      pawnLinePositions[activeStep] + 8
    } 24 ${pawnLinePositions[activeStep]} 48`}
    fill="none"
    stroke="#F47929"
    strokeWidth="2.5"
    strokeDasharray="7 7"
    strokeLinecap="round"
    initial={false}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.3 }}
  />
</svg>

      {/* Pawn - Knight-like jump */}
      <motion.div
        className="absolute top-[-29px] z-20 hidden -translate-x-1/2 md:block"
        initial={false}
        animate={{
          left: pawnPositions[activeStep],
          y: [0, -30, 0],
          rotate: [0, -8, 8, 0],
        }}
        transition={{
          left: {
            type: "spring",
            stiffness: 240,
            damping: 20,
          },
          y: {
            duration: 0.55,
            ease: "easeOut",
          },
          rotate: {
            duration: 0.55,
            ease: "easeInOut",
          },
        }}
      >
        <Pawn />
      </motion.div>

      {/* Cards (موبايل): عمودية مدمجة بعرض الشاشة، النرد على اليمين */}
      <div className="flex flex-col gap-3 md:hidden">
        {steps.map((step) => (
          <div
            key={step.number}
            className="flex items-center gap-3 rounded-2xl border-[1.5px] border-[#121F3B] bg-white p-3.5 text-right shadow-[3px_3px_0_#121F3B]"
          >
            <Dice value={step.dice} color={step.mobileColor} active={false} />

            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-black text-navy">{step.title}</h3>
              <p className="mt-0.5 text-[11px] leading-5 text-gray-600">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Cards (ديسكتوب) */}
      <div className="hidden grid-cols-1 gap-3 md:grid md:grid-cols-3 md:gap-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = activeStep === index;

          return (
            <motion.button
              key={step.number}
              type="button"
              onMouseEnter={() => onStepChange(index)}
              onFocus={() => onStepChange(index)}
              className={`relative flex min-h-[145px] flex-col rounded-[20px] border-2 bg-white p-4 text-right transition-all duration-300 md:min-h-[140px] md:p-5 ${
                isActive
                  ? "border-orange shadow-[5px_5px_0_#F47929]"
                  : "border-navy shadow-[5px_5px_0_#121F3B] hover:border-orange"
              }`}
            >
              <div className="mb-3 flex w-full items-center justify-between">
                <Dice
                  value={step.dice}
                  color={step.color}
                  active={isActive}
                />

                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cream text-navy">
                  <Icon size={18} strokeWidth={2} />
                </span>
              </div>

              <span className="mb-2 text-sm font-black text-orange">
                الخطوة {step.number}
              </span>

              <h3 className="mb-2 text-base font-black text-navy md:text-[17px]">
                {step.title}
              </h3>

              <p className="text-xs leading-6 text-gray-600 md:text-[13px]">
                {step.description}
              </p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export default PawnTrackCards;

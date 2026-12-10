import { useEffect, useState } from "react";

// شاشة التحميل بحجر النرد (Loader_Dice_2D)
// صور الأوجه موجودة في public/assets/dice وتتبدّل كل 180ms.
const DICE_FACES = [
  "/assets/dice/dice-5.svg",
  "/assets/dice/dice-6.svg",
  "/assets/dice/dice-3.svg",
  "/assets/dice/dice-4.svg",
];

const FACE_INTERVAL = 180;

// Preload فور تحميل التطبيق (هذا الملف يُستورد في App.jsx)
// حتى لا تتأخر أي صورة عند أول ظهور للشاشة.
if (typeof window !== "undefined") {
  DICE_FACES.forEach((src) => {
    const image = new Image();
    image.src = src;
  });
}

/**
 * visible=false يبدأ الاختفاء التدريجي (Fade-out)؛
 * المكوّن الأب هو من يزيله من الصفحة بعد انتهاء الانتقال.
 */
function PageLoader({ label = "جارٍ التحميل...", visible = true }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((current) => (current + 1) % DICE_FACES.length);
    }, FACE_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      dir="rtl"
      role="status"
      aria-live="polite"
      aria-hidden={!visible}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFF8F4] transition-opacity duration-300 ease-out ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div aria-hidden="true" className="flex flex-col items-center">
        <img
          src={DICE_FACES[step]}
          alt=""
          width={60}
          height={60}
          draggable="false"
          className="dorak-dice-bounce block size-[60px] select-none object-contain"
        />

        {/* ظل بيضاوي كحلي يتقلّص عند الارتفاع ويتّسع عند الهبوط */}
        <span className="dorak-dice-shadow mt-3 block h-2.5 w-14 rounded-[50%] bg-[#121F3B]/25 blur-[2px]" />
      </div>

      <span className="sr-only">{label}</span>
    </div>
  );
}

export default PageLoader;

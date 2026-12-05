import { Check } from "@phosphor-icons/react";

const STEPS = [
  { number: 1, label: "بيانات التوصيل" },
  { number: 2, label: "تأكيد الطلب" },
];

/** مؤشّر الخطوتين أعلى صفحتي إتمام الطلب والتأكيد. */
function CheckoutStepper({ current = 1, variant = "chip" }) {
  // النسخة البسيطة المستخدمة في صفحة التأكيد: دوائر ونص وخط واصل بلا إطارات.
  if (variant === "plain") {
    return (
      <ol dir="rtl" className="flex items-center gap-3">
        {STEPS.map((step, index) => {
          const isDone = current > step.number;
          const isOn = isDone || current === step.number;

          return (
            <li key={step.number} className="flex items-center gap-3">
              <span className="flex items-center gap-2 text-xs font-bold">
                <span
                  className={`flex size-6 items-center justify-center rounded-full text-[11px] font-extrabold ${
                    isOn
                      ? "bg-[#F47929] text-white"
                      : "border-[1.5px] border-[#EAD7C9] bg-white text-[#94A3B8]"
                  }`}
                >
                  {isDone ? <Check size={13} weight="bold" /> : step.number}
                </span>

                <span className={isOn ? "text-[#121F3B]" : "text-[#94A3B8]"}>
                  {step.label}
                </span>
              </span>

              {index < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`h-[2px] w-12 ${
                    isDone ? "bg-[#F47929]" : "bg-[#EAD7C9]"
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    );
  }

  return (
    <ol dir="rtl" className="flex flex-wrap items-center gap-2">
      {STEPS.map((step) => {
        const isDone = current > step.number;
        const isActive = current === step.number;
        const isOn = isDone || isActive;

        return (
          <li
            key={step.number}
            aria-current={isActive ? "step" : undefined}
            className={`inline-flex items-center gap-2 rounded-full border-[1.5px] px-3 py-1.5 text-[12px] font-bold ${
              isOn
                ? "border-[#F47929] bg-[#FFF2EB] text-[#121F3B]"
                : "border-[#EAD7C9] bg-[#FFF9F5] text-[#94A3B8]"
            }`}
          >
            <span
              className={`flex size-5 items-center justify-center rounded-full text-[10px] font-bold ${
                isOn ? "bg-[#F47929] text-white" : "bg-[#EAD7C9] text-white"
              }`}
            >
              {isDone ? <Check size={11} weight="bold" /> : step.number}
            </span>

            <span>{step.label}</span>
          </li>
        );
      })}
    </ol>
  );
}

export default CheckoutStepper;


import { useState } from "react";
import SectionHeading from "../../../components/ui/SectionHeading";
import PawnTrackCards from "./PawnTrackCards";
import PawnTrackBanner from "./PawnTrackBanner";

function PawnTrack() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="how-it-works" className="scroll-mt-24 rounded-3xl bg-cream px-4 py-7 sm:mx-0 md:px-6 md:py-8 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-7xl">
        {/* عنوان الموبايل: الشارة + العنوان + وصف مختصر */}
        <div className="mb-5 text-center md:hidden">
          <span className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#EAD7C9] bg-[#FFF2EB] px-3 py-1 text-[11px] font-bold text-navy">
            <span className="size-1.5 rounded-full bg-orange" />
            سهرتك جاهزة بدقائق
          </span>
          <h2 className="text-[22px] font-black text-navy">كيف تعمل دورك؟</h2>
          <p className="mt-1 text-xs leading-6 text-gray-600">
            ثلاث خطوات بسيطة تفصلك عن سهرة مليئة بالمتعة.
          </p>
        </div>

        <SectionHeading
          title="كيف تعمل دورك؟"
          description="ثلاث خطوات بسيطة تفصلك عن سهرة مليئة بالمتعة."
          align="center"
          className="mb-10 hidden md:mb-14 md:block"
        />

        <PawnTrackCards
          activeStep={activeStep}
          onStepChange={setActiveStep}
        />

        {/* Desktop Banner */}
        <div className="hidden md:block">
          <PawnTrackBanner />
        </div>
      </div>
    </section>
  );
}

export default PawnTrack;

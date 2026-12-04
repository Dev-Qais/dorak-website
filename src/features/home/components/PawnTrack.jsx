
import { useState } from "react";
import SectionHeading from "../../../components/ui/SectionHeading";
import PawnTrackCards from "./PawnTrackCards";
import PawnTrackBanner from "./PawnTrackBanner";

function PawnTrack() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="how-it-works" className="rounded-3xl bg-cream px-6 py-8 sm:mx-0 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="كيف تعمل دورك؟"
          description="ثلاث خطوات بسيطة تفصلك عن سهرة مليئة بالمتعة."
          align="center"
          className="mb-10 md:mb-14"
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

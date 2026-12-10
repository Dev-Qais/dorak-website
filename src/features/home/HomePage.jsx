import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Hero from "./components/Hero";
import FeaturedGamesFan from "./components/FeaturedGamesFan";
import PawnTrack from "./components/PawnTrack";
import B2BSection from "./components/B2BSection";
import PawnTrackBanner from "./components/PawnTrackBanner";
import FAQSection from "./components/FAQSection";

import useCartStore from "../../store/cartStore";

function HomePage() {
  const addToCart = useCartStore((state) => state.addToCart);
  const navigate = useNavigate();
  const location = useLocation();

  // زر «ارمِ النرد» في الشريط السفلي ينقل إلى /#dice-roll.
  // location.key يتغيّر مع كل ضغطة، فيعمل التمرير حتى لو كنا في الصفحة نفسها.
  useEffect(() => {
    if (location.hash !== "#dice-roll") return;

    document
      .getElementById("dice-roll")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [location.hash, location.key]);

  return (
    // overflow-x-clip يمنع أي تمرير أفقي في الموبايل دون كسر التمرير للأقسام
    <div className="overflow-x-clip">
      <Hero />

      <FeaturedGamesFan
        onAddToCart={(game) => {
          addToCart(game);
          navigate("/cart");
        }}
        onViewCatalog={() => navigate("/catalog")}
      />

      <PawnTrack />
      <B2BSection />

      {/* نسخة الموبايل من قسم رمي النرد (نسخة الديسكتوب داخل PawnTrack) */}
      <span
        id="dice-roll"
        className="mx-4 mb-2 mt-2 block scroll-mt-24 md:hidden"
      >
        <PawnTrackBanner />
      </span>

      <FAQSection />
    </div>
  );
}

export default HomePage;

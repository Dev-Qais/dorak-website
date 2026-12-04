
import { useNavigate } from "react-router-dom";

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

  return (
    <>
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

      <span className="block mt-8 mb-10 mx-5 sm:hidden">
        <PawnTrackBanner />
      </span>

      <FAQSection />
    </>
  );
}

export default HomePage;

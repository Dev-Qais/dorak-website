
import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const SPRING = {
  type: "spring",
  stiffness: 260,
  damping: 24,
};

function getViewport() {
  if (typeof window === "undefined") return "desktop";

  if (window.innerWidth < 640) return "mobile";
  if (window.innerWidth < 1024) return "tablet";

  return "desktop";
}

export default function useFeaturedGamesAnimation(totalGames) {
  const [activeIndex, setActiveIndex] = useState(2);
  const [viewport, setViewport] = useState(getViewport);

  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleResize = () => setViewport(getViewport());

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getDelta = useCallback(
    (index) => {
      if (!totalGames) return 0;

      let delta = index - activeIndex;

      if (delta > Math.floor(totalGames / 2)) {
        delta -= totalGames;
      }

      if (delta < -Math.floor(totalGames / 2)) {
        delta += totalGames;
      }

      return delta;
    },
    [activeIndex, totalGames],
  );

  const goToPrevious = useCallback(() => {
    if (!totalGames) return;

    setActiveIndex(
      (current) => (current + 1) % totalGames,
    );
  }, [totalGames]);

  const goToNext = useCallback(() => {
    if (!totalGames) return;

    setActiveIndex(
      (current) => (current - 1 + totalGames) % totalGames,
    );
  }, [totalGames]);

  const getCardAnimation = useCallback(
    (delta) => {
      const distance = Math.abs(delta);

      if (shouldReduceMotion) {
        return {
          x: 0,
          y: 0,
          rotate: 0,
          scale: 1,
          opacity: distance === 0 ? 1 : 0,
          zIndex: distance === 0 ? 30 : 0,
        };
      }

      if (distance === 0) {
        return {
          x: 0,
          y: -16,
          rotate: 0,
          scale: 1,
          opacity: 1,
          zIndex: 30,
        };
      }

      if (distance === 1) {
        const offset = {
          mobile: 112,
          tablet: 155,
          desktop: 190,
        }[viewport];

        return {
          x: delta * offset,
          y: 14,
          rotate: delta * 10,
          scale: viewport === "mobile" ? 0.76 : 0.92,
          opacity: 1,
          zIndex: 20,
        };
      }

      const offset = {
        mobile: 190,
        tablet: 270,
        desktop: 340,
      }[viewport];

      return {
        x: delta * offset,
        y: 42,
        rotate: delta * 18,
        scale: viewport === "mobile" ? 0.58 : 0.82,
        opacity: viewport === "mobile" ? 0 : 1,
        zIndex: 10,
      };
    },
    [shouldReduceMotion, viewport],
  );

  return {
    activeIndex,
    setActiveIndex,
    getDelta,
    getCardAnimation,
    goToPrevious,
    goToNext,
    spring: shouldReduceMotion ? { duration: 0 } : SPRING,
    shouldReduceMotion,
    viewport,
  };
}

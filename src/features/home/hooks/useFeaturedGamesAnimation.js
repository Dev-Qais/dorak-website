
import { useCallback, useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";

const SPRING = {
  type: "spring",
  stiffness: 260,
  damping: 24,
};

function getInitialWidth() {
  return typeof window !== "undefined" ? window.innerWidth : 1200;
}

export default function useFeaturedGamesAnimation(totalGames) {
  const [rawActiveIndex, setRawActiveIndex] = useState(2);
  const [screenWidth, setScreenWidth] = useState(getInitialWidth);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Keep the active index valid without synchronously setting state in an effect.
  const activeIndex = totalGames
    ? rawActiveIndex % totalGames
    : 0;

  const goToNext = useCallback(() => {
    if (!totalGames) return;

    setRawActiveIndex(
      (current) => ((current % totalGames) - 1 + totalGames) % totalGames
    );
  }, [totalGames]);

  const goToPrevious = useCallback(() => {
    if (!totalGames) return;

    setRawActiveIndex(
      (current) => ((current % totalGames) + 1) % totalGames
    );
  }, [totalGames]);

  const layout = useMemo(() => {
    if (screenWidth < 640) {
      return {
        step: screenWidth * 0.245,
        width: "min(76vw, 310px)",
        height: "clamp(340px, 112vw, 430px)",
        sideScale: 0.78,
        outerScale: 0.65,
      };
    }

    if (screenWidth < 1024) {
      return {
        step: Math.min(screenWidth * 0.22, 210),
        width: "clamp(260px, 38vw, 340px)",
        height: "clamp(390px, 54vw, 470px)",
        sideScale: 0.86,
        outerScale: 0.75,
      };
    }

    return {
      step: Math.min(screenWidth * 0.16, 230),
      width: "clamp(300px, 27vw, 380px)",
      height: "clamp(430px, 36vw, 500px)",
      sideScale: 0.88,
      outerScale: 0.78,
    };
  }, [screenWidth]);

  return {
    activeIndex,
    setActiveIndex: setRawActiveIndex,
    screenWidth,
    layout,
    goToNext,
    goToPrevious,
    shouldReduceMotion,
    spring: shouldReduceMotion ? { duration: 0 } : SPRING,
  };
}

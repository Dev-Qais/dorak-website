import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export const TIMELINE_DURATION = 11.9;

const EASE_BOX_OPEN = [0.22, 1, 0.36, 1];
const EASE_COVER_POP = [0.45, 1.45, 0.8, 1];
const EASE_PANEL_HOLD = [0.5, 0, 0.5, 1];

export const INITIAL_MOTION_VARS = {
  '--motion-design-transform': 'initial',
  '--motion-design-transform-inverse': 'initial',
  '--motion-layout-transform': 'translate(0px)',
};

export function useHeroAnimation(autoPlay = true) {
  const prefersReducedMotion = useReducedMotion();
  const [manualFlipped, setManualFlipped] = useState(false);

  const shouldAnimate = autoPlay && !prefersReducedMotion;
  const repeat = shouldAnimate ? Infinity : 0;

  const toggleManualFlip = () => {
    if (!shouldAnimate) {
      setManualFlipped((prev) => !prev);
    }
  };

  // 1. حركة قلب البطاقة الرئيسية (Stage Flipper)
  const flipperMotion = {
    initial: shouldAnimate ? { rotateY: 0 } : false,
    animate: shouldAnimate
      ? { rotateY: [0, 0, 180] }
      : { rotateY: manualFlipped ? 180 : 0 },
    transition: shouldAnimate
      ? {
          rotateY: {
            duration: TIMELINE_DURATION,
            times: [0, 0.9328, 1],
            ease: ['linear', 'easeInOut'],
            repeat,
          },
        }
      : { duration: 0.65, ease: 'easeInOut' },
  };

  // 2. اختفاء الواجهة الأمامية لحظة اكتمال الالتفاف
  const frontPanelMotion = {
    initial: shouldAnimate ? { opacity: 1 } : false,
    animate: shouldAnimate
      ? { opacity: [1, 1, 0, 0] }
      : { opacity: manualFlipped ? 0 : 1 },
    transition: shouldAnimate
      ? {
          opacity: {
            duration: TIMELINE_DURATION,
            times: [0, 0.9663, 0.9664, 1],
            ease: [EASE_PANEL_HOLD, 'linear', 'linear'],
            repeat,
          },
        }
      : { duration: 0.25 },
  };

  // 3. حركة انضغاط الصندوق وميله عند الفتح
  const boxMotion = {
    initial: shouldAnimate
      ? {
          '--motion-origin-x': 50,
          '--motion-origin-y': 50,
          '--motion-scale-y': 1,
          rotateX: -16,
          rotateY: 32,
        }
      : false,
    animate: shouldAnimate
      ? {
          '--motion-scale-y': [1, 1, 0.94, 1, 1],
          rotateX: [-16, -16, -12, -12],
        }
      : {
          '--motion-origin-x': 50,
          '--motion-origin-y': 50,
          '--motion-scale-y': 1,
          rotateX: -12,
          rotateY: 32,
        },
    transition: shouldAnimate
      ? {
          '--motion-scale-y': {
            duration: TIMELINE_DURATION,
            times: [0, 0.0504, 0.0655, 0.105, 1],
            ease: ['linear', 'easeInOut', EASE_BOX_OPEN, 'linear'],
            repeat,
          },
          rotateX: {
            duration: TIMELINE_DURATION,
            times: [0, 0.0655, 0.105, 1],
            ease: ['linear', EASE_BOX_OPEN, 'linear'],
            repeat,
          },
        }
      : { duration: 0 },
  };

  // 4. حركة غطاء الصندوق العلوي
  const lidMotion = {
    initial: shouldAnimate ? { rotateX: 90, z: '-72px' } : false,
    animate: shouldAnimate
      ? { rotateX: [90, 90, 270, 270] }
      : { rotateX: 270, z: '-72px' },
    transition: shouldAnimate
      ? {
          rotateX: {
            duration: TIMELINE_DURATION,
            times: [0, 0.0655, 0.105, 1],
            ease: ['linear', EASE_BOX_OPEN, 'linear'],
            repeat,
          },
        }
      : { duration: 0 },
  };

  // 5. حركات أغلفة الألعاب الثلاثة (Equinox, Jenga, Metropolys)
  const coversMotion = {
    cover1: {
      initial: shouldAnimate
        ? {
            '--motion-origin-x': 50,
            '--motion-origin-y': 50,
            '--motion-scale-x': 0.82,
            '--motion-scale-y': 0.82,
            '--motion-translate-x': 155,
            '--motion-translate-y': 208,
            opacity: 0,
            rotateY: 0,
            rotateZ: 0,
            z: '-40px',
          }
        : false,
      animate: shouldAnimate
        ? {
            '--motion-scale-x': [0.82, 0.82, 1, 1],
            '--motion-scale-y': [0.82, 0.82, 1, 1],
            '--motion-translate-x': [155, 155, 0, 0],
            '--motion-translate-y': [208, 208, 0, 0, 6, 0, -6, 0, 6, 0, -6, 0, 0],
            opacity: [0, 0, 1, 1],
            rotateY: [0, 0, 8, 8],
            rotateZ: [0, 0, -14, -14, -13, -14, -15, -14, -13, -14, -15, -14, -14],
            z: ['-40px', '-40px', '44px', '44px'],
          }
        : {
            '--motion-origin-x': 50,
            '--motion-origin-y': 50,
            '--motion-scale-x': 1,
            '--motion-scale-y': 1,
            '--motion-translate-x': 0,
            '--motion-translate-y': 0,
            opacity: 1,
            rotateY: 8,
            rotateZ: -14,
            z: '44px',
          },
      transition: shouldAnimate
        ? {
            '--motion-scale-x': { duration: TIMELINE_DURATION, times: [0, 0.0992, 0.1622, 1], ease: ['linear', EASE_COVER_POP, 'linear'], repeat },
            '--motion-scale-y': { duration: TIMELINE_DURATION, times: [0, 0.0992, 0.1622, 1], ease: ['linear', EASE_COVER_POP, 'linear'], repeat },
            '--motion-translate-x': { duration: TIMELINE_DURATION, times: [0, 0.0992, 0.1622, 1], ease: ['linear', EASE_COVER_POP, 'linear'], repeat },
            '--motion-translate-y': {
              duration: TIMELINE_DURATION,
              times: [0, 0.0992, 0.1622, 0.2815, 0.3613, 0.4412, 0.521, 0.6008, 0.6807, 0.7605, 0.8403, 0.9202, 1],
              ease: ['linear', EASE_COVER_POP, 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'linear'],
              repeat,
            },
            opacity: { duration: TIMELINE_DURATION, times: [0, 0.0992, 0.1176, 1], ease: ['linear', 'easeOut', 'linear'], repeat },
            rotateY: { duration: TIMELINE_DURATION, times: [0, 0.0992, 0.1622, 1], ease: ['linear', EASE_COVER_POP, 'linear'], repeat },
            rotateZ: {
              duration: TIMELINE_DURATION,
              times: [0, 0.0992, 0.1622, 0.2815, 0.3613, 0.4412, 0.521, 0.6008, 0.6807, 0.7605, 0.8403, 0.9202, 1],
              ease: ['linear', EASE_COVER_POP, 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'linear'],
              repeat,
            },
            z: { duration: TIMELINE_DURATION, times: [0, 0.0992, 0.1622, 1], ease: ['linear', EASE_COVER_POP, 'linear'], repeat },
          }
        : { duration: 0 },
    },
    cover2: {
      initial: shouldAnimate
        ? {
            '--motion-origin-x': 50,
            '--motion-origin-y': 50,
            '--motion-scale-x': 0.82,
            '--motion-scale-y': 0.82,
            '--motion-translate-x': 0,
            '--motion-translate-y': 262,
            opacity: 0,
            rotateZ: 0,
            z: '-40px',
          }
        : false,
      animate: shouldAnimate
        ? {
            '--motion-scale-x': [0.82, 0.82, 1.04, 1.04],
            '--motion-scale-y': [0.82, 0.82, 1.04, 1.04],
            '--motion-translate-y': [262, 262, 0, 0, 6, 0, -6, 0, 6, 0, -6, 0, 0],
            opacity: [0, 0, 1, 1],
            rotateZ: [0, 0, 1, 0, -1, 0, 1, 0, -1, 0, 0],
            z: ['-40px', '-40px', '56px', '56px'],
          }
        : {
            '--motion-origin-x': 50,
            '--motion-origin-y': 50,
            '--motion-scale-x': 1.04,
            '--motion-scale-y': 1.04,
            '--motion-translate-x': 0,
            '--motion-translate-y': 0,
            opacity: 1,
            rotateZ: 0,
            z: '56px',
          },
      transition: shouldAnimate
        ? {
            '--motion-scale-x': { duration: TIMELINE_DURATION, times: [0, 0.084, 0.1471, 1], ease: ['linear', EASE_COVER_POP, 'linear'], repeat },
            '--motion-scale-y': { duration: TIMELINE_DURATION, times: [0, 0.084, 0.1471, 1], ease: ['linear', EASE_COVER_POP, 'linear'], repeat },
            '--motion-translate-y': {
              duration: TIMELINE_DURATION,
              times: [0, 0.084, 0.1471, 0.2395, 0.3193, 0.3992, 0.479, 0.5588, 0.6387, 0.7185, 0.7983, 0.8782, 1],
              ease: ['linear', EASE_COVER_POP, 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'linear'],
              repeat,
            },
            opacity: { duration: TIMELINE_DURATION, times: [0, 0.084, 0.1025, 1], ease: ['linear', 'easeOut', 'linear'], repeat },
            rotateZ: {
              duration: TIMELINE_DURATION,
              times: [0, 0.2395, 0.3193, 0.3992, 0.479, 0.5588, 0.6387, 0.7185, 0.7983, 0.8782, 1],
              ease: ['linear', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'linear'],
              repeat,
            },
            z: { duration: TIMELINE_DURATION, times: [0, 0.084, 0.1471, 1], ease: ['linear', EASE_COVER_POP, 'linear'], repeat },
          }
        : { duration: 0 },
    },
    cover3: {
      initial: shouldAnimate
        ? {
            '--motion-origin-x': 50,
            '--motion-origin-y': 50,
            '--motion-scale-x': 0.82,
            '--motion-scale-y': 0.82,
            '--motion-translate-x': -155,
            '--motion-translate-y': 232,
            opacity: 0,
            rotateY: 0,
            rotateZ: 0,
            z: '-40px',
          }
        : false,
      animate: shouldAnimate
        ? {
            '--motion-scale-x': [0.82, 0.82, 1, 1],
            '--motion-scale-y': [0.82, 0.82, 1, 1],
            '--motion-translate-x': [-155, -155, 0, 0],
            '--motion-translate-y': [232, 232, 0, 0, -6, 0, 6, 0, -6, 0, 6, 0, -6, -6],
            opacity: [0, 0, 1, 1],
            rotateY: [0, 0, -8, -8],
            rotateZ: [0, 0, 14, 14, 13, 14, 15, 14, 13, 14, 15, 14, 13, 13],
            z: ['-40px', '-40px', '44px', '44px'],
          }
        : {
            '--motion-origin-x': 50,
            '--motion-origin-y': 50,
            '--motion-scale-x': 1,
            '--motion-scale-y': 1,
            '--motion-translate-x': 0,
            '--motion-translate-y': 0,
            opacity: 1,
            rotateY: -8,
            rotateZ: 14,
            z: '44px',
          },
      transition: shouldAnimate
        ? {
            '--motion-scale-x': { duration: TIMELINE_DURATION, times: [0, 0.1143, 0.1773, 1], ease: ['linear', EASE_COVER_POP, 'linear'], repeat },
            '--motion-scale-y': { duration: TIMELINE_DURATION, times: [0, 0.1143, 0.1773, 1], ease: ['linear', EASE_COVER_POP, 'linear'], repeat },
            '--motion-translate-x': { duration: TIMELINE_DURATION, times: [0, 0.1143, 0.1773, 1], ease: ['linear', EASE_COVER_POP, 'linear'], repeat },
            '--motion-translate-y': {
              duration: TIMELINE_DURATION,
              times: [0, 0.1143, 0.1773, 0.2101, 0.2437, 0.3235, 0.4034, 0.4832, 0.563, 0.6429, 0.7227, 0.8025, 0.8824, 1],
              ease: ['linear', EASE_COVER_POP, 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'linear'],
              repeat,
            },
            opacity: { duration: TIMELINE_DURATION, times: [0, 0.1143, 0.1328, 1], ease: ['linear', 'easeOut', 'linear'], repeat },
            rotateY: { duration: TIMELINE_DURATION, times: [0, 0.1143, 0.1773, 1], ease: ['linear', EASE_COVER_POP, 'linear'], repeat },
            rotateZ: {
              duration: TIMELINE_DURATION,
              times: [0, 0.1143, 0.1773, 0.2101, 0.2437, 0.3235, 0.4034, 0.4832, 0.563, 0.6429, 0.7227, 0.8025, 0.8824, 1],
              ease: ['linear', EASE_COVER_POP, 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'easeInOut', 'linear'],
              repeat,
            },
            z: { duration: TIMELINE_DURATION, times: [0, 0.1143, 0.1773, 1], ease: ['linear', EASE_COVER_POP, 'linear'], repeat },
          }
        : { duration: 0 },
    },
  };

  // 6. قفزة قطعة الشطرنج والنرد
  const propBounceMotion = (zValue) => ({
    initial: shouldAnimate ? { '--motion-translate-y': 0, z: zValue } : false,
    animate: shouldAnimate
      ? { '--motion-translate-y': [0, 0, -10, 0, 0] }
      : { '--motion-translate-y': 0, z: zValue },
    transition: shouldAnimate
      ? {
          '--motion-translate-y': {
            duration: TIMELINE_DURATION,
            times: [0, 0.1303, 0.1529, 0.1891, 1],
            ease: ['linear', 'easeOut', 'easeOut', 'linear'],
            repeat,
          },
        }
      : { duration: 0 },
  });

  // 7. ظهور ملصق السعر وكلمة "دورك!"
  const badgePopMotion = (withRotation = false) => ({
    initial: shouldAnimate
      ? {
          '--motion-origin-x': 50,
          '--motion-origin-y': 50,
          '--motion-scale-x': 0.85,
          '--motion-scale-y': 0.85,
          opacity: 0,
          ...(withRotation ? { rotateZ: 6, z: '40px' } : {}),
        }
      : false,
    animate: shouldAnimate
      ? {
          '--motion-scale-x': [0.85, 0.85, 1, 1],
          '--motion-scale-y': [0.85, 0.85, 1, 1],
          opacity: [0, 0, 1, 1],
        }
      : {
          '--motion-origin-x': 50,
          '--motion-origin-y': 50,
          '--motion-scale-x': 1,
          '--motion-scale-y': 1,
          opacity: 1,
          ...(withRotation ? { rotateZ: 6, z: '40px' } : {}),
        },
    transition: shouldAnimate
      ? {
          '--motion-scale-x': { duration: TIMELINE_DURATION, times: [0, 0.1555, 0.2059, 1], ease: ['linear', EASE_COVER_POP, 'linear'], repeat },
          '--motion-scale-y': { duration: TIMELINE_DURATION, times: [0, 0.1555, 0.2059, 1], ease: ['linear', EASE_COVER_POP, 'linear'], repeat },
          opacity: { duration: TIMELINE_DURATION, times: [0, 0.1555, 0.2059, 1], ease: ['linear', 'easeOut', 'linear'], repeat },
        }
      : { duration: 0 },
  });

  return {
    shouldAnimate,
    manualFlipped,
    toggleManualFlip,
    flipperMotion,
    frontPanelMotion,
    boxMotion,
    lidMotion,
    coversMotion,
    propBounceMotion,
    badgePopMotion,
  };
}
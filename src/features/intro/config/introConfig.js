
export const COLORS = {
  navy: "#121F3B",
  orange: "#F47929",
  yellow: "#FFC233",
  cream: "#FFF2EB",
};

export const BOX = {
  size: 1.44,
  hiddenFaceColor: COLORS.navy,
  bottomColor: COLORS.navy,
};

export const TEXTURE_URLS = {
  top: "https://res.cloudinary.com/dbjckxjul/image/upload/f_auto/q_auto/f5b69180c35f0527e947b3e185fc1900f4950cb3_sbphtp.png",
  left: "https://res.cloudinary.com/dbjckxjul/image/upload/f_auto/q_auto/e10ea0824bdf7e1876a5043ce0eb1c7544924f8d_newc7u.png",
  front: "https://res.cloudinary.com/dbjckxjul/image/upload/f_auto/q_auto/b8eab274d125ac94d9461561517b301a69e9ab9d_mzyi4q.png",
};

export const TEXTURE_ORDER = ["top", "left", "front"];

export const TEXTURE_ROTATION_DEG = {
  top: 0,
  left: 0,
  front: 0,
};

export const CAMERA = {
  fov: 30,
  azimuth: 32,
  frameRadius: (BOX.size * Math.sqrt(3)) / 2,
  targetY: 0,
};

export const BREAKPOINTS = {
  mobile: {
    maxWidth: 640,
    padding: 1.3,
    elevation: 30,
    maxDpr: 1.5,
  },
  tablet: {
    maxWidth: 1024,
    padding: 1.45,
    elevation: 28,
    maxDpr: 2,
  },
  desktop: {
    maxWidth: Infinity,
    padding: 1.8,
    elevation: 28,
    maxDpr: 2,
  },
};

export const INTRO_DURATION = 8;

export const PIP_LAYOUTS = {
  1: [[0, 0]],
  2: [
    [-0.105, 0.105],
    [0.105, -0.105],
  ],
  3: [
    [-0.105, 0.105],
    [0, 0],
    [0.105, -0.105],
  ],
  4: [
    [-0.105, 0.105],
    [0.105, 0.105],
    [-0.105, -0.105],
    [0.105, -0.105],
  ],
  5: [
    [-0.105, 0.105],
    [0.105, 0.105],
    [0, 0],
    [-0.105, -0.105],
    [0.105, -0.105],
  ],
  6: [
    [-0.105, 0.105],
    [0.105, 0.105],
    [-0.105, 0],
    [0.105, 0],
    [-0.105, -0.105],
    [0.105, -0.105],
  ],
};

export function getBreakpoint(width) {
  if (width < BREAKPOINTS.mobile.maxWidth) {
    return BREAKPOINTS.mobile;
  }

  if (width < BREAKPOINTS.tablet.maxWidth) {
    return BREAKPOINTS.tablet;
  }

  return BREAKPOINTS.desktop;
}

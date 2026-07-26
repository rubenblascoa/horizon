export const motion = {
  variants: {
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    fadeOut: {
      initial: { opacity: 1 },
      animate: { opacity: 0 },
      exit: { opacity: 0 },
    },
    slideUp: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -20 },
    },
    slideDown: {
      initial: { opacity: 0, y: -20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 20 },
    },
    slideLeft: {
      initial: { opacity: 0, x: 20 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -20 },
    },
    slideRight: {
      initial: { opacity: 0, x: -20 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: 20 },
    },
    scaleIn: {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.95 },
    },
    scaleOut: {
      initial: { opacity: 1, scale: 1 },
      animate: { opacity: 0, scale: 0.95 },
      exit: { opacity: 0, scale: 1.05 },
    },
    staggerChildren: {
      animate: {
        transition: {
          staggerChildren: 0.1
        }
      }
    }
  },
  durations: {
    fast: 0.15,
    normal: 0.25,
    slow: 0.4,
    verySlow: 0.6,
  },
  easings: {
    standard: [0.4, 0.0, 0.2, 1],
    decelerate: [0.0, 0.0, 0.2, 1],
    accelerate: [0.4, 0.0, 1, 1],
    spring: [0.175, 0.885, 0.32, 1.275],
  }
};

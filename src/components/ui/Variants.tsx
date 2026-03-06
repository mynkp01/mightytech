// animations/variants.ts

export const fadeInUp = (delay = 0.2, y = 30, duration = 0.6) => ({
  hidden: { opacity: 0, y },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay, duration, ease: "easeInOut" },
  },
});

export const fadeIn = (delay = 0.2, duration = 0.6) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { delay, duration, ease: "easeInOut" },
  },
});

export const fadeOut = (duration = 0.6) => ({
  hidden: { opacity: 1 },
  visible: {
    opacity: 0,
    transition: { duration, ease: "easeInOut" },
  },
});

export const zoomIn = (delay = 0.2, scaleFrom = 0.8, duration = 0.6) => ({
  hidden: { opacity: 0, scale: scaleFrom },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { delay, duration, ease: "easeInOut" },
  },
});

export const zoomOut = (duration = 0.6, scaleTo = 1.2) => ({
  hidden: { opacity: 1, scale: 1 },
  visible: {
    opacity: 0,
    scale: scaleTo,
    transition: { duration, ease: "easeInOut" },
  },
});

export const slideIn = (
  direction: "left" | "right" | "up" | "down",
  delay = 0.2,
  distance = 50,
  duration = 0.6
) => {
  const x =
    direction === "left" ? -distance : direction === "right" ? distance : 0;
  const y =
    direction === "up" ? -distance : direction === "down" ? distance : 0;

  return {
    hidden: { opacity: 0, x, y },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { delay, duration, ease: "easeInOut" },
    },
  };
};

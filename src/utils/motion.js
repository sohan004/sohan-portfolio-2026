export const EASE_OUT = [0.22, 1, 0.36, 1];
export const SPRING = { type: 'spring', stiffness: 300, damping: 28 };
export const SPRING_FAST = { type: 'spring', stiffness: 380, damping: 30 };

/**
 * Scroll-triggered reveal — GPU-only properties (opacity + translateY).
 * `amount: 0.1` fires early so animation completes before fully visible.
 */
export function useReveal() {
  return {
    viewport: { once: true, amount: 0.1 },
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    style: { willChange: 'transform, opacity' },
  };
}

/** Reveal variants for motion.div + useInView (ref-based, for conditional logic) */
export const revealVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, delay, ease: EASE_OUT },
  }),
};

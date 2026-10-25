import type { Variants, Transition } from "motion/react";

/**
 * Standard easing curves for premium, sophisticated tech UI.
 */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT_SMOOTH = [0.4, 0, 0.2, 1] as const;

export const transitionFast: Transition = {
  duration: 0.25,
  ease: EASE_OUT_EXPO,
};

export const transitionMedium: Transition = {
  duration: 0.5,
  ease: EASE_OUT_EXPO,
};

export const transitionSlow: Transition = {
  duration: 0.7,
  ease: EASE_OUT_EXPO,
};

/**
 * Standard Viewport trigger config (triggers once when approaching viewport).
 */
export const defaultViewport = {
  once: true,
  margin: "-40px",
} as const;

/**
 * Fade up entrance for individual elements / section headings.
 */
export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE_OUT_EXPO,
    },
  },
};

/**
 * Fade in entrance (no vertical shift).
 */
export const fadeInVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: EASE_OUT_EXPO,
    },
  },
};

/**
 * Stagger container for lists, card grids, and grouped content.
 */
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

/**
 * Child item variant inside a staggerContainer.
 */
export const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE_OUT_EXPO,
    },
  },
};

/**
 * Subtle hover lift for interactive cards.
 */
export const cardHoverMotion = {
  whileHover: {
    y: -4,
    transition: { duration: 0.22, ease: "easeOut" as const },
  },
  whileTap: {
    y: -1,
    scale: 0.99,
  },
} as const;

/**
 * Subtle button hover animation.
 */
export const buttonHoverMotion = {
  whileHover: {
    scale: 1.02,
    transition: { duration: 0.18, ease: "easeOut" as const },
  },
  whileTap: {
    scale: 0.98,
  },
} as const;

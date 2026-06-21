"use client";

import { Variants } from "framer-motion";

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }, // Custom cubic-bezier for premium feel
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export const cardHover: Variants = {
  hover: {
    y: -5,
    boxShadow: "0px 10px 20px rgba(0,0,0,0.1)",
    transition: { duration: 0.3, ease: "easeInOut" },
  },
};

export const buttonHover: Variants = {
  hover: {
    scale: 1.05,
    transition: { duration: 0.2, ease: "easeInOut" },
  },
  tap: {
    scale: 0.95,
  },
};

export const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// motionVariants.ts
export const hoverLift: Variants = {
  hover: (custom: { lift?: number; scale?: number } = {}) => ({
    y: custom.lift ?? -5,       // lift default: -5px
    scale: custom.scale ?? 1.03, // scale default: 1.03
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 20,
      duration: 0.25,
      ease: "easeInOut",
    },
  }),
};


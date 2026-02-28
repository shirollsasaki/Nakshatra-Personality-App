"use client";

import { motion, type Variants } from "framer-motion";

interface TraitPillProps {
  trait: string;
  index?: number;
  animated?: boolean;
}

const pillVariants: Variants = {
  hidden: { 
    opacity: 0, 
    x: -20,
    scale: 0.95 
  },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      delay: 0.4 + i * 0.12,
      duration: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export function TraitPill({ trait, index = 0, animated = true }: TraitPillProps) {
  const content = (
    <div className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
      <p className="text-white/90 text-sm sm:text-base font-medium leading-snug">
        {trait}
      </p>
    </div>
  );

  if (!animated) {
    return content;
  }

  return (
    <motion.div
      custom={index}
      variants={pillVariants}
      initial="hidden"
      animate="visible"
      className="w-full"
    >
      {content}
    </motion.div>
  );
}

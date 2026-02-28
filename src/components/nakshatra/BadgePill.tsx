"use client";

import { motion } from "framer-motion";

interface BadgePillProps {
  icon: string;
  label: string;
  animated?: boolean;
  delay?: number;
}

export function BadgePill({ icon, label, animated = true, delay = 0 }: BadgePillProps) {
  const content = (
    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white/90">
      <span className="text-base">{icon}</span>
      <span className="text-xs sm:text-sm font-medium">{label}</span>
    </div>
  );

  if (!animated) {
    return content;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        delay: 0.3 + delay, 
        duration: 0.25,
        ease: "easeOut"
      }}
    >
      {content}
    </motion.div>
  );
}

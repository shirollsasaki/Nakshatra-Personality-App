"use client";

import { motion } from "framer-motion";

interface WatermarkProps {
  animated?: boolean;
  variant?: "full" | "compact";
}

export function Watermark({ animated = true, variant = "full" }: WatermarkProps) {
  const content = (
    <div className="flex flex-col items-center gap-1">
      {variant === "full" && (
        <div className="w-16 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      )}
      <p className="text-white/50 text-xs sm:text-sm font-medium tracking-wide">
        nakshatra.app • Find yours ✨
      </p>
    </div>
  );

  if (!animated) {
    return content;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.4 }}
    >
      {content}
    </motion.div>
  );
}

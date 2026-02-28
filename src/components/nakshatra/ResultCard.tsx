"use client";

import { motion } from "framer-motion";
import type { NakshatraProfile } from "@/types";
import { TraitPill } from "./TraitPill";
import { BadgePill } from "./BadgePill";
import { Watermark } from "./Watermark";

interface ResultCardProps {
  nakshatra: NakshatraProfile;
  pada?: number;
  showWatermark?: boolean;
  variant?: "full" | "square" | "mini";
  animated?: boolean;
}

const RARITY_PERCENTAGES: Record<number, string> = {
  1: "3.7", 2: "3.7", 3: "3.7", 4: "3.7", 5: "3.7", 6: "3.7", 7: "3.7",
  8: "3.7", 9: "3.7", 10: "3.7", 11: "3.7", 12: "3.7", 13: "3.7", 14: "3.7",
  15: "3.7", 16: "3.7", 17: "3.7", 18: "3.7", 19: "3.7", 20: "3.7", 21: "3.7",
  22: "3.7", 23: "3.7", 24: "3.7", 25: "3.7", 26: "3.7", 27: "3.7",
};

const ELEMENT_ICONS: Record<string, string> = {
  Fire: "🔥",
  Earth: "🌍",
  Air: "🌬️",
  Water: "💧",
};

const PLANET_ICONS: Record<string, string> = {
  Sun: "☀️",
  Moon: "🌙",
  Mars: "♂️",
  Mercury: "☿️",
  Jupiter: "♃",
  Venus: "♀️",
  Saturn: "♄",
  Rahu: "🌑",
  Ketu: "☄️",
};

function Divider({ animated = true }: { animated?: boolean }) {
  const line = (
    <div className="w-full max-w-[200px] h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
  );

  if (!animated) return line;

  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      animate={{ opacity: 1, scaleX: 1 }}
      transition={{ delay: 0.25, duration: 0.4 }}
      className="w-full flex justify-center"
    >
      {line}
    </motion.div>
  );
}

function FullCard({ 
  nakshatra, 
  pada, 
  showWatermark, 
  animated 
}: Omit<ResultCardProps, "variant">) {
  const displayTraits = nakshatra.traits.slice(0, 4);
  const planetIcon = PLANET_ICONS[nakshatra.rulingPlanet.split(" ")[0]] || "⭐";
  const elementIcon = ELEMENT_ICONS[nakshatra.element] || "✨";
  const rarityPercent = RARITY_PERCENTAGES[nakshatra.id] || "3.7";

  return (
    <div className="w-full max-w-[375px] mx-auto">
      <div 
        className={`relative w-full aspect-[9/16] rounded-3xl overflow-hidden bg-gradient-to-br ${nakshatra.gradient}`}
        style={{ minHeight: "667px" }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
        
        <div className="relative z-10 h-full flex flex-col items-center justify-between px-6 py-8">
          <motion.p
            initial={animated ? { opacity: 0, y: -10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.3 }}
            className="text-white/60 text-xs font-semibold tracking-[0.2em] uppercase"
          >
            Your Nakshatra
          </motion.p>

          <div className="flex-1 flex flex-col items-center justify-center gap-4 py-4">
            <motion.div
              initial={animated ? { opacity: 0, scale: 0.5 } : false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.4, ease: "backOut" }}
              className="text-6xl sm:text-7xl"
            >
              {nakshatra.emoji}
            </motion.div>

            <div className="text-center">
              <motion.h1
                initial={animated ? { opacity: 0, y: 20 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.35 }}
                className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
              >
                {nakshatra.name}
              </motion.h1>
              <motion.p
                initial={animated ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.3 }}
                className="text-white/50 text-lg mt-1"
              >
                {nakshatra.nameHindi}
                {pada && <span className="ml-2">• Pada {pada}</span>}
              </motion.p>
            </div>

            <motion.p
              initial={animated ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.3 }}
              className="text-white/70 text-sm sm:text-base italic text-center"
            >
              "{nakshatra.tagline}"
            </motion.p>

            <Divider animated={animated} />

            <motion.div
              initial={animated ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.3 }}
              className="flex flex-wrap justify-center gap-2"
            >
              <BadgePill 
                icon={planetIcon} 
                label={`${nakshatra.rulingPlanet} ruled`} 
                animated={animated}
                delay={0}
              />
              <BadgePill 
                icon={elementIcon} 
                label={`${nakshatra.element} element`} 
                animated={animated}
                delay={0.08}
              />
            </motion.div>

            <Divider animated={animated} />

            <div className="w-full space-y-2.5">
              {displayTraits.map((trait, i) => (
                <TraitPill 
                  key={i} 
                  trait={trait} 
                  index={i} 
                  animated={animated} 
                />
              ))}
            </div>

            <Divider animated={animated} />

            <motion.p
              initial={animated ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.4 }}
              className="text-white/80 text-sm sm:text-base text-center italic px-4 leading-relaxed"
            >
              "{nakshatra.oneLiner}"
            </motion.p>
          </div>

          <div className="flex flex-col items-center gap-3">
            <motion.p
              initial={animated ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.3 }}
              className="text-white/40 text-xs"
            >
              Only {rarityPercent}% have this nakshatra
            </motion.p>
            
            {showWatermark && <Watermark animated={animated} />}
          </div>
        </div>
      </div>
    </div>
  );
}

function SquareCard({ 
  nakshatra, 
  pada, 
  showWatermark, 
  animated 
}: Omit<ResultCardProps, "variant">) {
  const displayTraits = nakshatra.traits.slice(0, 3);
  const planetIcon = PLANET_ICONS[nakshatra.rulingPlanet.split(" ")[0]] || "⭐";
  const elementIcon = ELEMENT_ICONS[nakshatra.element] || "✨";

  return (
    <div className="w-full max-w-[375px] mx-auto">
      <div 
        className={`relative w-full aspect-square rounded-3xl overflow-hidden bg-gradient-to-br ${nakshatra.gradient}`}
      >
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
        
        <div className="relative z-10 h-full flex flex-col items-center justify-between px-5 py-6">
          <motion.p
            initial={animated ? { opacity: 0, y: -10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.3 }}
            className="text-white/60 text-xs font-semibold tracking-[0.2em] uppercase"
          >
            Your Nakshatra
          </motion.p>

          <div className="flex-1 flex flex-col items-center justify-center gap-3">
            <motion.div
              initial={animated ? { opacity: 0, scale: 0.5 } : false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.4, ease: "backOut" }}
              className="text-5xl"
            >
              {nakshatra.emoji}
            </motion.div>

            <div className="text-center">
              <motion.h1
                initial={animated ? { opacity: 0, y: 15 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="text-2xl sm:text-3xl font-bold text-white"
              >
                {nakshatra.name}
              </motion.h1>
              <motion.p
                initial={animated ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.3 }}
                className="text-white/50 text-base mt-0.5"
              >
                {nakshatra.nameHindi}
                {pada && <span className="ml-2">• Pada {pada}</span>}
              </motion.p>
            </div>

            <motion.div
              initial={animated ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.3 }}
              className="flex flex-wrap justify-center gap-2"
            >
              <BadgePill 
                icon={planetIcon} 
                label={nakshatra.rulingPlanet.split(" ")[0]} 
                animated={animated}
                delay={0}
              />
              <BadgePill 
                icon={elementIcon} 
                label={nakshatra.element} 
                animated={animated}
                delay={0.05}
              />
            </motion.div>

            <div className="w-full space-y-2 mt-1">
              {displayTraits.map((trait, i) => (
                <TraitPill 
                  key={i} 
                  trait={trait} 
                  index={i} 
                  animated={animated} 
                />
              ))}
            </div>
          </div>

          {showWatermark && <Watermark animated={animated} variant="compact" />}
        </div>
      </div>
    </div>
  );
}

function MiniCard({ 
  nakshatra, 
  showWatermark, 
  animated 
}: Omit<ResultCardProps, "variant" | "pada">) {
  return (
    <div className="w-full max-w-[600px] mx-auto">
      <div 
        className={`relative w-full aspect-[1.91/1] rounded-2xl overflow-hidden bg-gradient-to-br ${nakshatra.gradient}`}
      >
        <div className="absolute inset-0 bg-black/50" />
        
        <div className="relative z-10 h-full flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <motion.div
              initial={animated ? { opacity: 0, scale: 0.5 } : false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.3, ease: "backOut" }}
              className="text-4xl sm:text-5xl"
            >
              {nakshatra.emoji}
            </motion.div>

            <div>
              <motion.h1
                initial={animated ? { opacity: 0, x: -10 } : false}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15, duration: 0.3 }}
                className="text-xl sm:text-2xl font-bold text-white"
              >
                {nakshatra.name}
              </motion.h1>
              <motion.p
                initial={animated ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="text-white/60 text-sm sm:text-base italic"
              >
                "{nakshatra.tagline}"
              </motion.p>
            </div>
          </div>

          {showWatermark && (
            <motion.p
              initial={animated ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.3 }}
              className="text-white/40 text-xs hidden sm:block"
            >
              nakshatra.app
            </motion.p>
          )}
        </div>
      </div>
    </div>
  );
}

export function ResultCard({
  nakshatra,
  pada,
  showWatermark = true,
  variant = "full",
  animated = true,
}: ResultCardProps) {
  const props = { nakshatra, pada, showWatermark, animated };

  switch (variant) {
    case "square":
      return <SquareCard {...props} />;
    case "mini":
      return <MiniCard {...props} />;
    case "full":
    default:
      return <FullCard {...props} />;
  }
}

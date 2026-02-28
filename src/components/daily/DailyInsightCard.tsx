"use client";

import { motion } from "framer-motion";
import type { DailyInsight } from "@/types/daily";
import type { NakshatraProfile } from "@/types";

interface DailyInsightCardProps {
  insight: DailyInsight;
  nakshatra: NakshatraProfile;
  compact?: boolean;
  onExpand?: () => void;
}

function EnergyDots({ score, animated }: { score: number; animated: boolean }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div
          key={i}
          initial={animated ? { scale: 0, opacity: 0 } : false}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 + i * 0.05, duration: 0.2 }}
          className={`w-2 h-2 rounded-full ${
            i < score ? "bg-white" : "bg-white/20"
          }`}
        />
      ))}
    </div>
  );
}

function ColorSwatch({
  color,
  hex,
  animated,
}: {
  color: string;
  hex: string;
  animated: boolean;
}) {
  return (
    <motion.div
      initial={animated ? { scale: 0.8, opacity: 0 } : false}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.3 }}
      className="flex items-center gap-2"
    >
      <div
        className="w-6 h-6 rounded-full border-2 border-white/30 shadow-lg"
        style={{ backgroundColor: hex }}
      />
      <span className="text-white/80 text-sm font-medium">{color}</span>
    </motion.div>
  );
}

function CompactCard({
  insight,
  nakshatra,
  onExpand,
}: Omit<DailyInsightCardProps, "compact">) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onExpand}
      className={`relative w-full rounded-2xl overflow-hidden bg-gradient-to-br ${nakshatra.gradient} cursor-pointer active:scale-[0.98] transition-transform`}
    >
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{insight.vibeEmoji}</span>
            <div>
              <p className="text-white/60 text-xs font-medium uppercase tracking-wide">
                Today's Vibe
              </p>
              <p className="text-white text-sm font-semibold line-clamp-1">
                {insight.vibe}
              </p>
            </div>
          </div>
          <EnergyDots score={insight.vibeScore} animated={true} />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ColorSwatch
              color={insight.color}
              hex={insight.colorHex}
              animated={true}
            />
            <div className="text-white/60 text-xs">
              <span className="text-white/80">
                {insight.luckyHours.start} - {insight.luckyHours.end}
              </span>{" "}
              Lucky
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-white/40 text-xs"
          >
            Tap to expand →
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

function FullCard({
  insight,
  nakshatra,
  onExpand,
}: Omit<DailyInsightCardProps, "compact">) {
  const formattedDate = new Date(insight.date).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`relative w-full max-w-md mx-auto rounded-3xl overflow-hidden bg-gradient-to-br ${nakshatra.gradient}`}
    >
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20" />

      <div className="relative z-10 p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/50 text-xs font-semibold tracking-wider uppercase">
              {formattedDate}
            </p>
            <p className="text-white/80 text-sm">{nakshatra.name} Daily</p>
          </div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="text-4xl"
          >
            {nakshatra.emoji}
          </motion.div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.15, type: "spring" }}
              className="text-3xl"
            >
              {insight.vibeEmoji}
            </motion.span>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wide">
                Today's Vibe
              </p>
              <p className="text-white text-base font-semibold leading-snug">
                {insight.vibe}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <p className="text-white/50 text-xs">Energy Level</p>
            <EnergyDots score={insight.vibeScore} animated={true} />
          </div>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-white/50 text-xs uppercase tracking-wide">
              Lucky Color
            </p>
            <div className="flex items-center gap-2">
              <div
                className="w-5 h-5 rounded-full border border-white/30"
                style={{ backgroundColor: insight.colorHex }}
              />
              <span className="text-white text-sm font-medium">
                {insight.color}
              </span>
            </div>
            <p className="text-white/40 text-xs line-clamp-2">
              {insight.colorReason}
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-white/50 text-xs uppercase tracking-wide">
              Lucky Hours
            </p>
            <p className="text-white text-sm font-semibold">
              {insight.luckyHours.start} - {insight.luckyHours.end}
            </p>
            <p className="text-white/40 text-xs line-clamp-2">
              {insight.luckyHours.reason}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-white/50 text-xs uppercase tracking-wide">
              Lucky Number
            </p>
            <p className="text-white text-2xl font-bold">
              {insight.luckyNumber}
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-white/50 text-xs uppercase tracking-wide">
              Tip Category
            </p>
            <p className="text-white text-sm font-medium capitalize">
              {insight.tipCategory}
            </p>
          </div>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        <div className="space-y-1">
          <p className="text-white/50 text-xs uppercase tracking-wide">
            Today's Tip
          </p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.3 }}
            className="text-white text-sm leading-relaxed"
          >
            {insight.tip}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.3 }}
          className="bg-white/10 rounded-xl p-4 backdrop-blur-sm"
        >
          <p className="text-white/50 text-xs uppercase tracking-wide mb-2">
            Today's Affirmation
          </p>
          <p className="text-white text-sm italic leading-relaxed">
            "{insight.affirmation}"
          </p>
        </motion.div>

        {onExpand && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            onClick={onExpand}
            className="w-full py-3 bg-white/10 hover:bg-white/20 transition-colors rounded-xl text-white text-sm font-medium"
          >
            Share Daily Insight
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}

export function DailyInsightCard({
  insight,
  nakshatra,
  compact = false,
  onExpand,
}: DailyInsightCardProps) {
  if (compact) {
    return (
      <CompactCard insight={insight} nakshatra={nakshatra} onExpand={onExpand} />
    );
  }

  return (
    <FullCard insight={insight} nakshatra={nakshatra} onExpand={onExpand} />
  );
}

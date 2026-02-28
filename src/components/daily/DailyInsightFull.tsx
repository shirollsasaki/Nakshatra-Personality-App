"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Share2, Download } from "lucide-react";
import type { DailyInsight } from "@/types/daily";
import type { NakshatraProfile } from "@/types";
import { NAKSHATRA_NAMES } from "@/lib/astronomy/constants";

interface DailyInsightFullProps {
  insight: DailyInsight;
  nakshatra: NakshatraProfile;
  isOpen: boolean;
  onClose: () => void;
  onShare?: () => void;
  onDownload?: () => void;
}

function EnergyBar({ score }: { score: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 0.3 + i * 0.05, duration: 0.3 }}
          className={`w-3 rounded-full origin-bottom ${
            i < score
              ? "bg-white h-4"
              : "bg-white/20 h-2"
          }`}
          style={{
            height: i < score ? `${12 + (i + 1) * 2}px` : "8px",
          }}
        />
      ))}
    </div>
  );
}

function InfoSection({
  label,
  children,
  delay = 0,
}: {
  label: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      className="space-y-2"
    >
      <p className="text-white/50 text-xs font-semibold uppercase tracking-wider">
        {label}
      </p>
      {children}
    </motion.div>
  );
}

export function DailyInsightFull({
  insight,
  nakshatra,
  isOpen,
  onClose,
  onShare,
  onDownload,
}: DailyInsightFullProps) {
  const formattedDate = new Date(insight.date).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const compatibleNames =
    insight.compatibleNakshatras?.map((id) => NAKSHATRA_NAMES[id - 1]) || [];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className={`relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-gradient-to-br ${nakshatra.gradient}`}
          >
            <div className="absolute inset-0 bg-black/50 rounded-t-3xl sm:rounded-3xl" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30 rounded-t-3xl sm:rounded-3xl" />

            <div className="relative z-10 p-6 space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: "spring" }}
                    className="text-4xl"
                  >
                    {nakshatra.emoji}
                  </motion.span>
                  <div>
                    <h2 className="text-white text-xl font-bold">
                      {nakshatra.name}
                    </h2>
                    <p className="text-white/50 text-sm">{formattedDate}</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <motion.span
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.15, type: "spring" }}
                    className="text-5xl"
                  >
                    {insight.vibeEmoji}
                  </motion.span>
                  <div className="flex-1">
                    <p className="text-white/50 text-xs uppercase tracking-wide">
                      Today's Vibe
                    </p>
                    <p className="text-white text-lg font-semibold leading-snug">
                      {insight.vibe}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between bg-white/5 rounded-xl p-4">
                  <div>
                    <p className="text-white/50 text-xs uppercase tracking-wide">
                      Energy Level
                    </p>
                    <p className="text-white text-2xl font-bold">
                      {insight.vibeScore}/10
                    </p>
                  </div>
                  <EnergyBar score={insight.vibeScore} />
                </div>
              </div>

              <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              <div className="grid grid-cols-2 gap-4">
                <InfoSection label="Lucky Color" delay={0.2}>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl border-2 border-white/20 shadow-lg"
                      style={{ backgroundColor: insight.colorHex }}
                    />
                    <div>
                      <p className="text-white font-semibold">{insight.color}</p>
                      <p className="text-white/40 text-xs">{insight.colorHex}</p>
                    </div>
                  </div>
                  <p className="text-white/60 text-sm">{insight.colorReason}</p>
                </InfoSection>

                <InfoSection label="Lucky Hours" delay={0.25}>
                  <p className="text-white text-lg font-bold">
                    {insight.luckyHours.start}
                  </p>
                  <p className="text-white/60 text-sm">
                    to {insight.luckyHours.end}
                  </p>
                  <p className="text-white/50 text-xs mt-1">
                    {insight.luckyHours.reason}
                  </p>
                </InfoSection>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <InfoSection label="Lucky Number" delay={0.3}>
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-white/10 border border-white/20">
                    <span className="text-white text-3xl font-bold">
                      {insight.luckyNumber}
                    </span>
                  </div>
                </InfoSection>

                <InfoSection label="Focus Area" delay={0.35}>
                  <div className="inline-flex px-4 py-2 rounded-full bg-white/10 border border-white/20">
                    <span className="text-white font-medium capitalize">
                      {insight.tipCategory}
                    </span>
                  </div>
                </InfoSection>
              </div>

              <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              <InfoSection label="Today's Tip" delay={0.4}>
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <p className="text-white text-base leading-relaxed">
                    {insight.tip}
                  </p>
                </div>
              </InfoSection>

              <InfoSection label="Today's Affirmation" delay={0.45}>
                <div className="bg-white/10 rounded-xl p-5 border border-white/20 backdrop-blur-sm">
                  <p className="text-white text-base italic leading-relaxed text-center">
                    "{insight.affirmation}"
                  </p>
                </div>
              </InfoSection>

              {compatibleNames.length > 0 && (
                <InfoSection label="Today's Compatible Nakshatras" delay={0.5}>
                  <div className="flex flex-wrap gap-2">
                    {compatibleNames.map((name) => (
                      <span
                        key={name}
                        className="px-3 py-1.5 rounded-full bg-white/10 text-white/80 text-sm border border-white/10"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </InfoSection>
              )}

              <div className="flex gap-3 pt-2">
                {onShare && (
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 }}
                    onClick={onShare}
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-white text-black font-semibold rounded-xl hover:bg-white/90 transition-colors"
                  >
                    <Share2 className="w-5 h-5" />
                    Share
                  </motion.button>
                )}
                {onDownload && (
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    onClick={onDownload}
                    className="flex items-center justify-center gap-2 px-5 py-3.5 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/20"
                  >
                    <Download className="w-5 h-5" />
                  </motion.button>
                )}
              </div>

              <p className="text-center text-white/30 text-xs pb-2">
                nakshatra.app • Daily Cosmic Insights
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

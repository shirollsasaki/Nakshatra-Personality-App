"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { NakshatraProfile } from "@/types";

interface RevealAnimationProps {
  nakshatra: NakshatraProfile;
  onComplete: () => void;
}

const LOADING_MESSAGES = [
  "Mapping the stars...",
  "Consulting the cosmos...",
  "Finding your birth star...",
  "Aligning with the moon...",
  "Decoding your nakshatra...",
];

const TOTAL_DURATION = 3500;
const PHASE_TIMINGS = {
  stars: { start: 0, duration: 1000 },
  constellation: { start: 1000, duration: 1000 },
  glow: { start: 2000, duration: 800 },
  reveal: { start: 2800, duration: 700 },
};

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  twinkleSpeed: number;
}

interface ConstellationLine {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay: number;
}

function generateStars(count: number): Star[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    delay: Math.random() * 0.8,
    twinkleSpeed: Math.random() * 2 + 1,
  }));
}

function generateConstellation(starCount: number): { stars: Star[]; lines: ConstellationLine[] } {
  const centerX = 50;
  const centerY = 45;
  const radius = 25;
  
  const constellationStars: Star[] = Array.from({ length: starCount }, (_, i) => {
    const angle = (i / starCount) * Math.PI * 2 + Math.random() * 0.5;
    const r = radius * (0.5 + Math.random() * 0.5);
    return {
      id: 100 + i,
      x: centerX + Math.cos(angle) * r,
      y: centerY + Math.sin(angle) * r,
      size: 2.5,
      delay: 0.1 * i,
      twinkleSpeed: 1.5,
    };
  });

  const lines: ConstellationLine[] = [];
  for (let i = 0; i < constellationStars.length; i++) {
    const nextIdx = (i + 1) % constellationStars.length;
    if (Math.random() > 0.3) {
      lines.push({
        id: i,
        x1: constellationStars[i].x,
        y1: constellationStars[i].y,
        x2: constellationStars[nextIdx].x,
        y2: constellationStars[nextIdx].y,
        delay: 0.1 * i,
      });
    }
  }

  for (let i = 0; i < 3; i++) {
    const idx1 = Math.floor(Math.random() * constellationStars.length);
    const idx2 = Math.floor(Math.random() * constellationStars.length);
    if (idx1 !== idx2) {
      lines.push({
        id: 100 + i,
        x1: constellationStars[idx1].x,
        y1: constellationStars[idx1].y,
        x2: constellationStars[idx2].x,
        y2: constellationStars[idx2].y,
        delay: 0.15 * i + 0.5,
      });
    }
  }

  return { stars: constellationStars, lines };
}

function StarField({ stars, phase }: { stars: Star[]; phase: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: phase >= 1 ? [0.3, 1, 0.3] : 0,
            scale: phase >= 1 ? 1 : 0,
          }}
          transition={{
            opacity: {
              delay: star.delay,
              duration: star.twinkleSpeed,
              repeat: Infinity,
              repeatType: "reverse",
            },
            scale: {
              delay: star.delay,
              duration: 0.3,
            },
          }}
        />
      ))}
    </div>
  );
}

function ConstellationLines({ 
  lines, 
  phase 
}: { 
  lines: ConstellationLine[]; 
  phase: number;
}) {
  if (phase < 2) return null;

  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      {lines.map((line) => (
        <motion.line
          key={line.id}
          x1={line.x1}
          y1={line.y1}
          x2={line.x1}
          y2={line.y1}
          stroke="rgba(255, 255, 255, 0.4)"
          strokeWidth="0.15"
          initial={{ x2: line.x1, y2: line.y1 }}
          animate={{ x2: line.x2, y2: line.y2 }}
          transition={{
            delay: line.delay,
            duration: 0.5,
            ease: "easeOut",
          }}
        />
      ))}
    </svg>
  );
}

function CenterGlow({ 
  color, 
  phase 
}: { 
  color: string; 
  phase: number;
}) {
  if (phase < 3) return null;

  return (
    <motion.div
      className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        background: `radial-gradient(circle, ${color}40 0%, ${color}20 30%, transparent 70%)`,
      }}
      initial={{ width: 0, height: 0, opacity: 0 }}
      animate={{ 
        width: 300, 
        height: 300, 
        opacity: 1,
      }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
    />
  );
}

function TypewriterText({ text, delay }: { text: string; delay: number }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex <= text.length) {
          setDisplayedText(text.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(interval);
        }
      }, 50);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, delay]);

  return (
    <span>
      {displayedText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
        className="inline-block w-0.5 h-6 bg-white ml-0.5 align-middle"
      />
    </span>
  );
}

function NakshatraReveal({ 
  nakshatra, 
  phase 
}: { 
  nakshatra: NakshatraProfile; 
  phase: number;
}) {
  if (phase < 4) return null;

  return (
    <motion.div
      className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 text-center z-20"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "backOut" }}
    >
      <motion.p
        className="text-white/60 text-sm mb-2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.3 }}
      >
        Your nakshatra is...
      </motion.p>
      
      <motion.div
        className="text-6xl mb-3"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.4, ease: "backOut" }}
      >
        {nakshatra.emoji}
      </motion.div>
      
      <div className="text-3xl font-bold text-white">
        <TypewriterText text={nakshatra.name} delay={400} />
      </div>
    </motion.div>
  );
}

export function RevealAnimation({ nakshatra, onComplete }: RevealAnimationProps) {
  const [phase, setPhase] = useState(0);
  const [loadingMessage] = useState(
    () => LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)]
  );
  const [isExiting, setIsExiting] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const backgroundStars = useMemo(() => generateStars(40), []);
  const { stars: constellationStars, lines } = useMemo(
    () => generateConstellation(8),
    []
  );
  const allStars = useMemo(
    () => [...backgroundStars, ...constellationStars],
    [backgroundStars, constellationStars]
  );

  const handleSkip = useCallback(() => {
    setIsExiting(true);
    setTimeout(onComplete, 300);
  }, [onComplete]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase(4);
      const timeout = setTimeout(() => {
        setIsExiting(true);
        setTimeout(onComplete, 300);
      }, 1500);
      return () => clearTimeout(timeout);
    }

    const phaseTimeouts = [
      setTimeout(() => setPhase(1), PHASE_TIMINGS.stars.start),
      setTimeout(() => setPhase(2), PHASE_TIMINGS.constellation.start),
      setTimeout(() => setPhase(3), PHASE_TIMINGS.glow.start),
      setTimeout(() => setPhase(4), PHASE_TIMINGS.reveal.start),
      setTimeout(() => {
        setIsExiting(true);
        setTimeout(onComplete, 500);
      }, TOTAL_DURATION),
    ];

    return () => phaseTimeouts.forEach(clearTimeout);
  }, [onComplete, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          className="fixed inset-0 z-50 bg-gray-950 flex items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <StarField stars={allStars} phase={phase} />
          <ConstellationLines lines={lines} phase={phase} />
          <CenterGlow color={nakshatra.primaryColor} phase={phase} />
          <NakshatraReveal nakshatra={nakshatra} phase={phase} />

          {phase < 4 && (
            <motion.p
              className="absolute bottom-[25%] left-1/2 -translate-x-1/2 text-white/50 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5 }}
            >
              {loadingMessage}
            </motion.p>
          )}

          <motion.button
            onClick={handleSkip}
            className="absolute top-6 right-6 px-4 py-2 rounded-full text-white/40 text-sm hover:text-white/70 hover:bg-white/10 transition-colors"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Skip →
          </motion.button>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <div className="flex gap-2">
              {[1, 2, 3, 4].map((p) => (
                <motion.div
                  key={p}
                  className="w-2 h-2 rounded-full"
                  animate={{
                    backgroundColor: phase >= p ? "#8B5CF6" : "rgba(255,255,255,0.2)",
                    scale: phase === p ? 1.2 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

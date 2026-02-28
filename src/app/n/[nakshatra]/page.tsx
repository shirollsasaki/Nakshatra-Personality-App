"use client";

import { useRef, useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { nakshatras } from "@/content/nakshatras";
import { ResultCard, ShareSheet } from "@/components/nakshatra";

function findNakshatraBySlug(slug: string) {
  const normalized = slug.toLowerCase().replace(/-/g, " ");
  return nakshatras.find(
    (n) => n.name.toLowerCase() === normalized || n.name.toLowerCase().replace(/\s+/g, "-") === slug.toLowerCase()
  );
}

export default function NakshatraPage() {
  const params = useParams();
  const router = useRouter();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isShareOpen, setIsShareOpen] = useState(false);

  const slug = typeof params.nakshatra === "string" ? params.nakshatra : "";
  const nakshatra = useMemo(() => findNakshatraBySlug(slug), [slug]);

  if (!nakshatra) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <p className="text-6xl mb-4">🌟</p>
          <h1 className="text-2xl font-bold text-white mb-2">Nakshatra Not Found</h1>
          <p className="text-white/60 mb-6">We couldn&apos;t find that nakshatra. Maybe the stars haven&apos;t aligned yet.</p>
          <Link
            href="/"
            className="inline-block px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold"
          >
            Explore All Nakshatras
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-md mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <p className="text-white/50 text-sm tracking-wide uppercase">
            Nakshatra Result
          </p>
        </motion.div>

        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <ResultCard nakshatra={nakshatra} showWatermark animated={false} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 space-y-3"
        >
          <button
            onClick={() => setIsShareOpen(true)}
            className={`
              w-full py-4 rounded-2xl font-semibold text-white text-lg
              bg-gradient-to-r ${nakshatra.gradient}
              hover:opacity-90 transition-opacity
              flex items-center justify-center gap-2
            `}
          >
            <span>📤</span>
            Share Your Result
          </button>

          <Link
            href="/input"
            className="block w-full py-4 rounded-2xl font-semibold text-white text-lg text-center
              bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
          >
            Find YOUR Nakshatra →
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-white/30 text-xs">
            Powered by Vedic astrology • nakshatra.app
          </p>
        </motion.div>
      </div>

      <ShareSheet
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        nakshatra={nakshatra}
        cardRef={cardRef}
      />
    </div>
  );
}

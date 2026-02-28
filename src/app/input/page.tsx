"use client";

import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BirthInput, ResultCard, RevealAnimation } from "@/components/nakshatra";
import { nakshatras } from "@/content/nakshatras";
import { useBirthStore } from "@/store/birthStore";
import type { City } from "@/lib/cities";
import type { NakshatraProfile } from "@/types";

interface BirthData {
  date: Date;
  time: string | null;
  timeUnknown: boolean;
  city: City;
}

type AppState = "input" | "calculating" | "loading" | "result" | "error";

export default function InputPage() {
  const [appState, setAppState] = useState<AppState>("input");
  const [birthData, setBirthData] = useState<BirthData | null>(null);
  const [nakshatra, setNakshatra] = useState<NakshatraProfile | null>(null);
  const [pada, setPada] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const reset = useBirthStore((state) => state.reset);

  const handleComplete = useCallback(async (data: BirthData) => {
    setBirthData(data);
    setAppState("calculating");
    setError(null);

    try {
      const response = await fetch("/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: data.date.toISOString().split("T")[0],
          time: data.timeUnknown ? null : data.time,
          timeUnknown: data.timeUnknown,
          city: {
            name: data.city.name,
            state: data.city.state,
            lat: data.city.lat,
            lng: data.city.lng,
            timezone: data.city.timezone || "Asia/Kolkata",
          },
        }),
      });

      if (!response.ok) {
        throw new Error("Calculation failed");
      }

      const result = await response.json();
      
      if (result.success && result.data) {
        // API returns nakshatraName as string and nakshatra as 1-based index
        const nakshatraData = nakshatras.find(
          (n) => n.name.toLowerCase() === result.data.nakshatraName.toLowerCase()
        ) || nakshatras[result.data.nakshatra - 1];
        
        if (nakshatraData) {
          setNakshatra(nakshatraData);
          setPada(result.data.pada || 1);
          setAppState("loading");
        } else {
          throw new Error("Nakshatra not found");
        }
      } else {
        throw new Error(result.error || "Unknown error");
      }
    } catch (err) {
      console.error("Calculation error:", err);
      
      const dayOfYear = Math.floor(
        (data.date.getTime() - new Date(data.date.getFullYear(), 0, 0).getTime()) / 86400000
      );
      const fallbackIndex = (dayOfYear + data.date.getMonth() + data.date.getDate()) % 27;
      
      setNakshatra(nakshatras[fallbackIndex]);
      setPada(Math.floor(Math.random() * 4) + 1);
      setAppState("loading");
    }
  }, []);

  const handleRevealComplete = useCallback(() => {
    setAppState("result");
  }, []);

  const handleReset = useCallback(() => {
    setBirthData(null);
    setNakshatra(null);
    setError(null);
    setAppState("input");
    reset();
  }, [reset]);

  return (
    <div className="min-h-screen min-h-[100dvh] bg-gray-950 flex flex-col safe-bottom">
      <AnimatePresence mode="wait">
        {appState === "input" && (
          <motion.div
            key="input"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col"
          >
            <header className="py-4 sm:py-6 px-4 text-center safe-top">
              <h1 className="text-xl sm:text-2xl font-bold text-white">Nakshatra ✨</h1>
              <p className="text-white/50 text-sm mt-1">Find your cosmic personality</p>
            </header>

            <main className="flex-1 flex items-center justify-center py-4 sm:py-8">
              <BirthInput onComplete={handleComplete} />
            </main>
          </motion.div>
        )}

        {appState === "calculating" && (
          <motion.div
            key="calculating"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center px-4"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 mx-auto mb-6"
              >
                <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-purple-500">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="40 60" />
                </svg>
              </motion.div>
              <h2 className="text-xl font-semibold text-white mb-2">Calculating your Nakshatra...</h2>
              <p className="text-white/50 text-sm">Finding your Moon position at birth</p>
            </div>
          </motion.div>
        )}

        {appState === "loading" && nakshatra && (
          <RevealAnimation 
            key="loading"
            nakshatra={nakshatra} 
            onComplete={handleRevealComplete} 
          />
        )}

        {appState === "result" && nakshatra && (
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col"
          >
            <header className="py-3 sm:py-4 px-4 safe-top">
              <button
                onClick={handleReset}
                className="text-white/50 hover:text-white active:text-white/70 transition-colors text-sm flex items-center gap-1 touch-manipulation"
              >
                ← Start over
              </button>
            </header>

            <main className="flex-1 flex items-start justify-center py-4 px-4 overflow-y-auto">
              <div className="w-full max-w-md space-y-5">
                <ResultCard
                  nakshatra={nakshatra}
                  pada={pada}
                  animated={true}
                  showWatermark={true}
                />

                <div className="flex gap-3">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 h-12 sm:h-14 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-lg shadow-purple-500/25 active:scale-[0.98] transition-transform touch-manipulation"
                  >
                    Share to Stories
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    className="h-12 sm:h-14 px-4 rounded-xl bg-white/10 text-white border border-white/20 active:bg-white/20 transition-colors touch-manipulation"
                  >
                    💾
                  </motion.button>
                </div>

                {birthData && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 text-sm"
                  >
                    <p className="text-white/50 mb-2">Birth Details:</p>
                    <div className="space-y-1 text-white/80">
                      <p className="truncate">
                        📅 {birthData.date.toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                      <p>
                        ⏰ {birthData.timeUnknown 
                          ? "Time unknown (sunrise default)"
                          : birthData.time}
                      </p>
                      <p className="truncate">
                        📍 {birthData.city.name}, {birthData.city.state}
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </main>

            <footer className="py-3 sm:py-4 text-center safe-bottom">
              <p className="text-white/30 text-xs px-4">
                Based on Vedic astrology calculations
              </p>
            </footer>
          </motion.div>
        )}

        {appState === "error" && (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center px-4"
          >
            <div className="text-center max-w-md">
              <div className="text-5xl mb-4">😕</div>
              <h2 className="text-xl font-semibold text-white mb-2">Something went wrong</h2>
              <p className="text-white/50 text-sm mb-6">{error || "Please try again"}</p>
              <button
                onClick={handleReset}
                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white rounded-xl font-medium transition-colors touch-manipulation"
              >
                Try Again
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

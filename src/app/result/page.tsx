"use client";

import { useState } from "react";
import { ResultCard } from "@/components/nakshatra";
import { nakshatras } from "@/content/nakshatras";

type Variant = "full" | "square" | "mini";

export default function ResultPage() {
  const [selectedNakshatra, setSelectedNakshatra] = useState(nakshatras[3]);
  const [variant, setVariant] = useState<Variant>("full");
  const [animated, setAnimated] = useState(true);
  const [pada, setPada] = useState(2);

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8 space-y-4">
          <h1 className="text-2xl font-bold text-white">
            Result Card Preview
          </h1>
          
          <div className="flex flex-wrap gap-4">
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Nakshatra</label>
              <select
                value={selectedNakshatra.id}
                onChange={(e) => {
                  const nakshatra = nakshatras.find(
                    (n) => n.id === Number(e.target.value)
                  );
                  if (nakshatra) setSelectedNakshatra(nakshatra);
                }}
                className="bg-gray-800 text-white rounded-lg px-3 py-2 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {nakshatras.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.id}. {n.name} {n.emoji}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-gray-400">Variant</label>
              <div className="flex gap-2">
                {(["full", "square", "mini"] as Variant[]).map((v) => (
                  <button
                    key={v}
                    onClick={() => setVariant(v)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      variant === v
                        ? "bg-purple-600 text-white"
                        : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                    }`}
                  >
                    {v.charAt(0).toUpperCase() + v.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-gray-400">Pada</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((p) => (
                  <button
                    key={p}
                    onClick={() => setPada(p)}
                    className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                      pada === p
                        ? "bg-purple-600 text-white"
                        : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-gray-400">Animation</label>
              <button
                onClick={() => setAnimated(!animated)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  animated
                    ? "bg-green-600 text-white"
                    : "bg-gray-800 text-gray-400"
                }`}
              >
                {animated ? "On" : "Off"}
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-gray-400">Replay</label>
              <button
                onClick={() => {
                  setAnimated(false);
                  setTimeout(() => setAnimated(true), 50);
                }}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-800 text-gray-400 hover:bg-gray-700 transition-colors"
              >
                ↻ Replay
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center p-4 bg-gray-900/50 rounded-2xl border border-gray-800">
          <ResultCard
            key={`${selectedNakshatra.id}-${variant}-${animated}`}
            nakshatra={selectedNakshatra}
            pada={pada}
            variant={variant}
            animated={animated}
            showWatermark={true}
          />
        </div>

        <div className="mt-8 p-4 bg-gray-900 rounded-xl border border-gray-800">
          <h2 className="text-lg font-semibold text-white mb-2">
            Current Nakshatra: {selectedNakshatra.name}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-500">Ruling Planet:</span>
              <p className="text-white">{selectedNakshatra.rulingPlanet}</p>
            </div>
            <div>
              <span className="text-gray-500">Element:</span>
              <p className="text-white">{selectedNakshatra.element}</p>
            </div>
            <div>
              <span className="text-gray-500">Guna:</span>
              <p className="text-white">{selectedNakshatra.guna}</p>
            </div>
            <div>
              <span className="text-gray-500">Gana:</span>
              <p className="text-white">{selectedNakshatra.gana}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

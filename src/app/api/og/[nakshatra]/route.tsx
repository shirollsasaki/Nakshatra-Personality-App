import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { nakshatras } from "@/content/nakshatras";

export const runtime = "edge";

const GRADIENT_COLORS: Record<string, { from: string; to: string }> = {
  "from-orange-500 via-red-500 to-amber-400": { from: "#f97316", to: "#f59e0b" },
  "from-rose-500 via-pink-500 to-red-400": { from: "#f43f5e", to: "#f87171" },
  "from-amber-400 via-yellow-500 to-orange-400": { from: "#fbbf24", to: "#fb923c" },
  "from-emerald-400 via-teal-500 to-cyan-400": { from: "#34d399", to: "#22d3ee" },
  "from-red-500 via-orange-500 to-yellow-400": { from: "#ef4444", to: "#facc15" },
  "from-blue-400 via-cyan-500 to-teal-400": { from: "#60a5fa", to: "#2dd4bf" },
  "from-yellow-400 via-amber-500 to-orange-400": { from: "#facc15", to: "#fb923c" },
  "from-indigo-500 via-purple-500 to-pink-400": { from: "#6366f1", to: "#f472b6" },
  "from-cyan-400 via-blue-500 to-indigo-400": { from: "#22d3ee", to: "#818cf8" },
  "from-purple-500 via-violet-500 to-indigo-400": { from: "#a855f7", to: "#818cf8" },
  "from-green-400 via-emerald-500 to-teal-400": { from: "#4ade80", to: "#2dd4bf" },
  "from-pink-400 via-rose-500 to-red-400": { from: "#f472b6", to: "#f87171" },
  "from-violet-500 via-purple-500 to-fuchsia-400": { from: "#8b5cf6", to: "#e879f9" },
  "from-teal-400 via-cyan-500 to-blue-400": { from: "#2dd4bf", to: "#60a5fa" },
  "from-fuchsia-500 via-pink-500 to-rose-400": { from: "#d946ef", to: "#fb7185" },
  "from-sky-400 via-blue-500 to-indigo-400": { from: "#38bdf8", to: "#818cf8" },
  "from-lime-400 via-green-500 to-emerald-400": { from: "#a3e635", to: "#34d399" },
  "from-slate-400 via-gray-500 to-zinc-400": { from: "#94a3b8", to: "#a1a1aa" },
  "from-amber-500 via-orange-500 to-red-400": { from: "#f59e0b", to: "#f87171" },
  "from-blue-500 via-indigo-500 to-violet-400": { from: "#3b82f6", to: "#a78bfa" },
  "from-rose-400 via-pink-500 to-fuchsia-400": { from: "#fb7185", to: "#e879f9" },
  "from-emerald-500 via-green-500 to-lime-400": { from: "#10b981", to: "#a3e635" },
  "from-orange-400 via-amber-500 to-yellow-400": { from: "#fb923c", to: "#facc15" },
  "from-violet-400 via-indigo-500 to-blue-400": { from: "#a78bfa", to: "#60a5fa" },
  "from-cyan-500 via-teal-500 to-emerald-400": { from: "#06b6d4", to: "#34d399" },
  "from-pink-500 via-fuchsia-500 to-purple-400": { from: "#ec4899", to: "#c084fc" },
  "from-gray-600 via-slate-600 to-zinc-500": { from: "#4b5563", to: "#71717a" },
};

function findNakshatraBySlug(slug: string) {
  const normalized = slug.toLowerCase().replace(/-/g, " ");
  return nakshatras.find(
    (n) =>
      n.name.toLowerCase() === normalized ||
      n.name.toLowerCase().replace(/\s+/g, "-") === slug.toLowerCase()
  );
}

function getGradientColors(gradient: string) {
  return GRADIENT_COLORS[gradient] || { from: "#6366f1", to: "#8b5cf6" };
}

export async function GET(
  request: NextRequest,
  { params }: { params: { nakshatra: string } }
) {
  const nakshatra = findNakshatraBySlug(params.nakshatra);

  if (!nakshatra) {
    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#0f172a",
          }}
        >
          <div style={{ fontSize: 60, color: "white" }}>Nakshatra Not Found</div>
        </div>
      ),
      { width: 1200, height: 630 }
    );
  }

  const colors = getGradientColors(nakshatra.gradient);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: `linear-gradient(135deg, ${colors.from}, ${colors.to})`,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.35)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            zIndex: 10,
          }}
        >
          <div style={{ fontSize: 120, marginBottom: 16 }}>{nakshatra.emoji}</div>

          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              color: "white",
              marginBottom: 8,
              textShadow: "0 4px 12px rgba(0,0,0,0.3)",
            }}
          >
            {nakshatra.name}
          </div>

          <div
            style={{
              fontSize: 28,
              color: "rgba(255,255,255,0.7)",
              marginBottom: 24,
            }}
          >
            {nakshatra.nameHindi}
          </div>

          <div
            style={{
              fontSize: 32,
              color: "rgba(255,255,255,0.9)",
              fontStyle: "italic",
              maxWidth: 800,
              textAlign: "center",
              padding: "0 40px",
            }}
          >
            &ldquo;{nakshatra.tagline}&rdquo;
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 40,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div style={{ fontSize: 24, color: "rgba(255,255,255,0.5)" }}>
            nakshatra.app
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}

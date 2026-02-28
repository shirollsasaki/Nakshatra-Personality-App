import Link from "next/link";
import { nakshatras } from "@/content/nakshatras";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Nakshatra ✨
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Your cosmic personality, decoded through your birth star
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
          <Link
            href="/input"
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold px-8 py-4 rounded-full hover:opacity-90 transition-opacity text-center"
          >
            Find Your Nakshatra →
          </Link>
          <Link
            href="/result"
            className="bg-white/10 border border-white/20 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/20 transition-colors text-center"
          >
            Preview Cards
          </Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-3">
          {nakshatras.map((n) => (
            <Link
              key={n.id}
              href={`/n/${n.name.toLowerCase().replace(/\s+/g, "-")}`}
              className="aspect-square rounded-xl bg-gray-900 border border-gray-800 flex flex-col items-center justify-center p-2 hover:border-purple-500/50 hover:bg-gray-900/80 transition-colors cursor-pointer"
              title={`${n.name} - ${n.tagline}`}
            >
              <span className="text-2xl mb-1">{n.emoji}</span>
              <span className="text-xs text-gray-500 text-center truncate w-full">
                {n.name}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-16 text-center text-gray-600 text-sm">
          <p>27 Nakshatras • Built for Indian Gen Z</p>
        </div>
      </div>
    </main>
  );
}

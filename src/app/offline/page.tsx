"use client";

export default function OfflinePage() {
  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="text-7xl mb-6">📡</div>
        <h1 className="text-white text-2xl font-bold mb-3">You're Offline</h1>
        <p className="text-gray-400 mb-8 leading-relaxed">
          Connect to the internet to discover your cosmic insights and check
          your daily nakshatra readings.
        </p>
        <button
          onClick={handleRetry}
          className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3.5 rounded-xl font-medium transition-colors"
        >
          Try Again
        </button>
        <p className="text-gray-600 text-sm mt-6">
          Tip: Add Nakshatra to your home screen for offline access to your
          saved results.
        </p>
      </div>
    </main>
  );
}

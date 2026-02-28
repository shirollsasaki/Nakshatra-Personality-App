export function preloadCriticalResources() {
  if (typeof window === "undefined") return;

  const preconnectUrls = [
    "https://fonts.googleapis.com",
    "https://fonts.gstatic.com",
  ];

  preconnectUrls.forEach((url) => {
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = url;
    link.crossOrigin = "anonymous";
    document.head.appendChild(link);
  });
}

export function deferNonCritical(callback: () => void, delay = 3000) {
  if (typeof window === "undefined") return;

  if (document.readyState === "complete") {
    setTimeout(callback, delay);
  } else {
    window.addEventListener("load", () => setTimeout(callback, delay));
  }
}

export function getOptimizedImageUrl(
  src: string,
  width: number,
  quality = 75
): string {
  if (src.startsWith("http")) {
    return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality}`;
  }
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality}`;
}

export function reportWebVitals(metric: {
  id: string;
  name: string;
  value: number;
}) {
  if (process.env.NODE_ENV !== "production") return;

  const body = JSON.stringify({
    eventType: "web_vital",
    metadata: {
      id: metric.id,
      name: metric.name,
      value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
    },
  });

  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/events", body);
  } else {
    fetch("/api/events", {
      method: "POST",
      body,
      keepalive: true,
      headers: { "Content-Type": "application/json" },
    });
  }
}

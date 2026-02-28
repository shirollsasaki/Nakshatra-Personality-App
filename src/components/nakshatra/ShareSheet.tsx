"use client";

import { useCallback, useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { NakshatraProfile } from "@/types";
import { exportToBlob, downloadImage, generateFilename } from "@/lib/imageExport";
import {
  getShareUrl,
  nativeShare,
  shareToInstagramStories,
  shareToWhatsApp,
  shareToTwitter,
  copyToClipboard,
  isMobile,
  canUseWebShare,
  trackShare,
  type SharePlatform,
} from "@/lib/share";

interface ShareSheetProps {
  isOpen: boolean;
  onClose: () => void;
  nakshatra: NakshatraProfile;
  cardRef: React.RefObject<HTMLDivElement>;
}

interface Toast {
  message: string;
  type: "success" | "error";
}

const SHARE_OPTIONS: {
  id: SharePlatform;
  label: string;
  icon: string;
  color: string;
  primary?: boolean;
}[] = [
  {
    id: "instagram",
    label: "Stories",
    icon: "📸",
    color: "from-pink-500 to-purple-600",
    primary: true,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    icon: "💬",
    color: "from-green-500 to-green-600",
  },
  {
    id: "twitter",
    label: "Twitter",
    icon: "🐦",
    color: "from-blue-400 to-blue-500",
  },
  {
    id: "copy_link",
    label: "Copy Link",
    icon: "🔗",
    color: "from-gray-500 to-gray-600",
  },
  {
    id: "download",
    label: "Download",
    icon: "📥",
    color: "from-indigo-500 to-indigo-600",
  },
  {
    id: "native",
    label: "More",
    icon: "📤",
    color: "from-gray-600 to-gray-700",
  },
];

export function ShareSheet({ isOpen, onClose, nakshatra, cardRef }: ShareSheetProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [activeShare, setActiveShare] = useState<SharePlatform | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout>();

  const showToast = useCallback((message: string, type: "success" | "error") => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    setToast({ message, type });
    toastTimeoutRef.current = setTimeout(() => setToast(null), 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const generateImage = useCallback(async (): Promise<Blob | null> => {
    if (!cardRef.current) {
      showToast("Card not ready", "error");
      return null;
    }

    setIsExporting(true);
    try {
      const blob = await exportToBlob(cardRef.current);
      return blob;
    } catch (error) {
      console.error("Failed to generate image:", error);
      showToast("Failed to generate image", "error");
      return null;
    } finally {
      setIsExporting(false);
    }
  }, [cardRef, showToast]);

  const handleShare = useCallback(
    async (platform: SharePlatform) => {
      setActiveShare(platform);
      const shareUrl = getShareUrl(nakshatra.name);

      try {
        switch (platform) {
          case "instagram": {
            const blob = await generateImage();
            if (!blob) return;

            const success = await shareToInstagramStories({
              nakshatra,
              imageBlob: blob,
              shareUrl,
            });

            if (success) {
              showToast("Opening Instagram...", "success");
              trackShare({ platform, nakshatra: nakshatra.name, timestamp: new Date(), success: true });
            } else {
              downloadImage(blob, generateFilename(nakshatra.name));
              showToast("Image saved! Share it to your story manually", "success");
              trackShare({ platform, nakshatra: nakshatra.name, timestamp: new Date(), success: true });
            }
            break;
          }

          case "whatsapp": {
            shareToWhatsApp({ nakshatra, imageBlob: new Blob(), shareUrl });
            showToast("Opening WhatsApp...", "success");
            trackShare({ platform, nakshatra: nakshatra.name, timestamp: new Date(), success: true });
            break;
          }

          case "twitter": {
            shareToTwitter({ nakshatra, imageBlob: new Blob(), shareUrl });
            showToast("Opening Twitter...", "success");
            trackShare({ platform, nakshatra: nakshatra.name, timestamp: new Date(), success: true });
            break;
          }

          case "copy_link": {
            const success = await copyToClipboard(shareUrl);
            if (success) {
              showToast("Link copied!", "success");
              trackShare({ platform, nakshatra: nakshatra.name, timestamp: new Date(), success: true });
            } else {
              showToast("Failed to copy", "error");
              trackShare({ platform, nakshatra: nakshatra.name, timestamp: new Date(), success: false });
            }
            break;
          }

          case "download": {
            const blob = await generateImage();
            if (!blob) return;

            downloadImage(blob, generateFilename(nakshatra.name));
            showToast("Image downloaded!", "success");
            trackShare({ platform, nakshatra: nakshatra.name, timestamp: new Date(), success: true });
            break;
          }

          case "native": {
            if (!canUseWebShare()) {
              showToast("Sharing not supported on this device", "error");
              trackShare({ platform, nakshatra: nakshatra.name, timestamp: new Date(), success: false });
              return;
            }

            const blob = await generateImage();
            if (!blob) return;

            const success = await nativeShare({
              nakshatra,
              imageBlob: blob,
              shareUrl,
            });

            if (success) {
              showToast("Shared successfully!", "success");
              trackShare({ platform, nakshatra: nakshatra.name, timestamp: new Date(), success: true });
            }
            break;
          }
        }
      } catch (error) {
        console.error(`Share to ${platform} failed:`, error);
        showToast("Something went wrong", "error");
        trackShare({ platform, nakshatra: nakshatra.name, timestamp: new Date(), success: false });
      } finally {
        setActiveShare(null);
      }
    },
    [nakshatra, generateImage, showToast]
  );

  const availableOptions = SHARE_OPTIONS.filter((opt) => {
    if (opt.id === "native" && typeof window !== "undefined" && !canUseWebShare()) {
      return false;
    }
    return true;
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-gray-900 rounded-t-3xl border-t border-white/10"
          >
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>

            <div className="px-6 pb-4">
              <h3 className="text-lg font-semibold text-white text-center">
                Share your {nakshatra.emoji} {nakshatra.name}
              </h3>
              <p className="text-white/50 text-sm text-center mt-1">
                Show the world your cosmic vibe
              </p>
            </div>

            <div className="px-6 pb-6">
              <div className="grid grid-cols-3 gap-3">
                {availableOptions.map((option) => {
                  const isLoading = activeShare === option.id || (isExporting && activeShare === option.id);
                  const isPrimary = option.primary;

                  return (
                    <motion.button
                      key={option.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleShare(option.id)}
                      disabled={isExporting || activeShare !== null}
                      className={`
                        relative flex flex-col items-center justify-center gap-2 rounded-2xl
                        transition-all duration-200
                        ${isPrimary ? "col-span-3 py-4" : "py-4"}
                        ${isLoading ? "opacity-70" : ""}
                        bg-gradient-to-br ${option.color}
                        disabled:opacity-50 disabled:cursor-not-allowed
                      `}
                    >
                      {isLoading ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <span className={isPrimary ? "text-3xl" : "text-2xl"}>{option.icon}</span>
                      )}
                      <span className={`font-medium text-white ${isPrimary ? "text-base" : "text-xs"}`}>
                        {isLoading ? "Processing..." : option.label}
                      </span>
                      {isPrimary && (
                        <span className="text-white/70 text-xs">
                          Best for {isMobile() ? "Stories" : "social"}
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="px-6 pb-8">
              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-white/70 font-medium"
              >
                Cancel
              </button>
            </div>
          </motion.div>

          <AnimatePresence>
            {toast && (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                className={`
                  fixed bottom-32 left-1/2 -translate-x-1/2 z-[60]
                  px-4 py-2 rounded-full
                  ${toast.type === "success" ? "bg-green-500/90" : "bg-red-500/90"}
                  text-white text-sm font-medium
                  backdrop-blur-sm
                `}
              >
                {toast.message}
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
}

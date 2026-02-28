import type { NakshatraProfile } from "@/types";
import { blobToFile, generateFilename } from "./imageExport";

export interface ShareOptions {
  nakshatra: NakshatraProfile;
  imageBlob: Blob;
  shareUrl: string;
}

export function getShareUrl(nakshatraName: string): string {
  const slug = nakshatraName.toLowerCase();
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "https://nakshatra.app";
  return `${baseUrl}/n/${slug}?ref=share`;
}

export function getShareText(nakshatra: NakshatraProfile): string {
  return `I'm a ${nakshatra.name} nakshatra! ${nakshatra.emoji}\n\n"${nakshatra.oneLiner}"\n\nFind your nakshatra:`;
}

export function isMobile(): boolean {
  if (typeof window === "undefined") return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
}

export function canUseWebShare(): boolean {
  return typeof navigator !== "undefined" && !!navigator.share;
}

export function canShareFiles(): boolean {
  return typeof navigator !== "undefined" && !!navigator.canShare;
}

export async function nativeShare(options: ShareOptions): Promise<boolean> {
  if (!canUseWebShare()) return false;

  const { nakshatra, imageBlob, shareUrl } = options;
  const file = await blobToFile(imageBlob, generateFilename(nakshatra.name));

  const shareData: ShareData = {
    title: `${nakshatra.name} Nakshatra`,
    text: getShareText(nakshatra),
    url: shareUrl,
  };

  if (canShareFiles()) {
    const filesShareData = { ...shareData, files: [file] };
    if (navigator.canShare(filesShareData)) {
      shareData.files = [file];
    }
  }

  try {
    await navigator.share(shareData);
    return true;
  } catch (error) {
    if ((error as Error).name === "AbortError") {
      return false;
    }
    throw error;
  }
}

export async function shareToInstagramStories(options: ShareOptions): Promise<boolean> {
  const { imageBlob, nakshatra } = options;

  if (isMobile() && canShareFiles()) {
    const file = await blobToFile(imageBlob, generateFilename(nakshatra.name));
    const shareData = { files: [file] };
    
    if (navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
        return true;
      } catch {
        return false;
      }
    }
  }

  return false;
}

export function shareToWhatsApp(options: ShareOptions): void {
  const { nakshatra, shareUrl } = options;
  const text = encodeURIComponent(`${getShareText(nakshatra)} ${shareUrl}`);
  
  if (isMobile()) {
    window.open(`whatsapp://send?text=${text}`, "_blank");
  } else {
    window.open(`https://web.whatsapp.com/send?text=${text}`, "_blank");
  }
}

export function shareToTwitter(options: ShareOptions): void {
  const { nakshatra, shareUrl } = options;
  const text = encodeURIComponent(
    `I'm a ${nakshatra.name} nakshatra! ${nakshatra.emoji}\n\n"${nakshatra.oneLiner}"\n\nFind yours:`
  );
  const url = encodeURIComponent(shareUrl);
  
  window.open(
    `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
    "_blank",
    "width=550,height=420"
  );
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    document.body.appendChild(textArea);
    textArea.select();
    
    try {
      document.execCommand("copy");
      return true;
    } catch {
      return false;
    } finally {
      document.body.removeChild(textArea);
    }
  }
}

export async function copyImageToClipboard(blob: Blob): Promise<boolean> {
  try {
    await navigator.clipboard.write([
      new ClipboardItem({ [blob.type]: blob }),
    ]);
    return true;
  } catch {
    return false;
  }
}

export type SharePlatform = 
  | "instagram" 
  | "whatsapp" 
  | "twitter" 
  | "copy_link" 
  | "download" 
  | "native";

export interface ShareAnalytics {
  platform: SharePlatform;
  nakshatra: string;
  timestamp: Date;
  success: boolean;
}

export function trackShare(analytics: ShareAnalytics): void {
  if (typeof window !== "undefined") {
    console.log("[Share Analytics]", analytics);
  }
}

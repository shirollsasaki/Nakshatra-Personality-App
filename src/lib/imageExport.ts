import { toPng, toBlob } from "html-to-image";

export interface ExportOptions {
  scale?: number;
  quality?: number;
  backgroundColor?: string;
}

const DEFAULT_OPTIONS: ExportOptions = {
  scale: 2,
  quality: 0.95,
  backgroundColor: "#0A0A0F",
};

export async function exportToBlob(
  element: HTMLElement,
  options: ExportOptions = {}
): Promise<Blob> {
  const mergedOptions = { ...DEFAULT_OPTIONS, ...options };
  
  const blob = await toBlob(element, {
    pixelRatio: mergedOptions.scale,
    quality: mergedOptions.quality,
    backgroundColor: mergedOptions.backgroundColor,
    cacheBust: true,
    style: {
      transform: "scale(1)",
      transformOrigin: "top left",
    },
  });

  if (!blob) {
    throw new Error("Failed to generate image blob");
  }

  return blob;
}

export async function exportToDataUrl(
  element: HTMLElement,
  options: ExportOptions = {}
): Promise<string> {
  const mergedOptions = { ...DEFAULT_OPTIONS, ...options };
  
  const dataUrl = await toPng(element, {
    pixelRatio: mergedOptions.scale,
    quality: mergedOptions.quality,
    backgroundColor: mergedOptions.backgroundColor,
    cacheBust: true,
  });

  return dataUrl;
}

export function downloadImage(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function generateFilename(nakshatraName: string): string {
  const sanitized = nakshatraName.toLowerCase().replace(/\s+/g, "-");
  return `nakshatra-${sanitized}-result.png`;
}

export async function blobToFile(blob: Blob, filename: string): Promise<File> {
  return new File([blob], filename, { type: blob.type });
}

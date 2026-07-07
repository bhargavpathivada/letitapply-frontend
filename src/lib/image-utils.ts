const MIME_BY_EXT: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  heic: "image/heic",
  heif: "image/heif",
};

export function resolveImageMimeType(file: File): string {
  if (file.type.startsWith("image/")) return file.type;

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  return MIME_BY_EXT[ext] ?? "image/jpeg";
}

export type PreparedImage = {
  data: string;
  mime: string;
  preview: string;
};

/** Read image file, optionally resize, return base64 payload for API storage. */
export async function prepareImageForUpload(
  file: File,
  maxBytes = 4 * 1024 * 1024
): Promise<PreparedImage> {
  const mime = resolveImageMimeType(file);

  try {
    const bitmap = await createImageBitmap(file);
    const maxDim = 1600;
    let { width, height } = bitmap;

    if (width > maxDim || height > maxDim) {
      const scale = maxDim / Math.max(width, height);
      width = Math.round(width * scale);
      height = Math.round(height * scale);
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");

    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    const outputMime = "image/jpeg";
    let quality = 0.88;
    let dataUrl = canvas.toDataURL(outputMime, quality);
    let data = dataUrl.split(",")[1] ?? "";

    while (data.length * 0.75 > maxBytes && quality > 0.4) {
      quality -= 0.1;
      dataUrl = canvas.toDataURL(outputMime, quality);
      data = dataUrl.split(",")[1] ?? "";
    }

    if (!data || data.length < 100) {
      throw new Error("Could not process image");
    }

    return { data, mime: outputMime, preview: dataUrl };
  } catch {
    return readFileAsBase64(file, mime);
  }
}

function readFileAsBase64(file: File, mime: string): Promise<PreparedImage> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const data = result.split(",")[1] ?? "";
      if (!data || data.length < 100) {
        reject(new Error("Could not read image file"));
        return;
      }
      resolve({ data, mime, preview: result });
    };
    reader.onerror = () => reject(new Error("Could not read image file"));
    reader.readAsDataURL(file);
  });
}

/** Rebuild a displayable data URL from stored MongoDB fields. */
export function toImageDataUrl(
  screenshotData?: string | null,
  screenshotMimeType?: string | null
): string | null {
  if (!screenshotData) return null;
  const mime = screenshotMimeType?.startsWith("image/")
    ? screenshotMimeType
    : "image/jpeg";
  return `data:${mime};base64,${screenshotData}`;
}

/**
 * Utility functions for the Pixel Editor.
 */

/**
 * Exports a low-resolution canvas as a scaled-up, crisp PNG.
 * @param sourceCanvas The original low-res canvas
 * @param scaleFactor The multiplier for the output resolution (e.g., 32 for 16x16 -> 512x512)
 * @param filename The name of the downloaded file
 */
export function exportCanvasToPng(sourceCanvas: HTMLCanvasElement, scaleFactor: number = 32, filename: string = 'pixel-art.png') {
  // Create an off-screen canvas for scaling
  const exportCanvas = document.createElement('canvas');
  exportCanvas.width = sourceCanvas.width * scaleFactor;
  exportCanvas.height = sourceCanvas.height * scaleFactor;
  
  const ctx = exportCanvas.getContext('2d');
  if (!ctx) return;
  
  // Disable smoothing to keep pixels crisp
  ctx.imageSmoothingEnabled = false;
  
  // Draw the original canvas scaled up onto the new canvas
  ctx.drawImage(
    sourceCanvas,
    0, 0, sourceCanvas.width, sourceCanvas.height,
    0, 0, exportCanvas.width, exportCanvas.height
  );
  
  // Trigger download
  const dataUrl = exportCanvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

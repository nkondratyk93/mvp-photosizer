export type FillMode = "white" | "transparent" | "blur";

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`Failed to load image: ${file.name}`));
    };
    img.src = url;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Failed to export canvas to blob"));
    }, "image/png");
  });
}

function calculateContainDimensions(
  imgW: number,
  imgH: number,
  targetW: number,
  targetH: number
): { dx: number; dy: number; dw: number; dh: number } {
  const scale = Math.min(targetW / imgW, targetH / imgH);
  const dw = imgW * scale;
  const dh = imgH * scale;
  const dx = (targetW - dw) / 2;
  const dy = (targetH - dh) / 2;
  return { dx, dy, dw, dh };
}

export async function resizeImage(
  imageFile: File,
  width: number,
  height: number,
  fillMode: FillMode
): Promise<Blob> {
  const img = await loadImage(imageFile);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  const { dx, dy, dw, dh } = calculateContainDimensions(
    img.naturalWidth,
    img.naturalHeight,
    width,
    height
  );

  if (fillMode === "white") {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, dx, dy, dw, dh);
  } else if (fillMode === "transparent") {
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, dx, dy, dw, dh);
  } else {
    // blur-extend: draw blurred cover, then sharp contain
    const coverScale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
    const coverW = img.naturalWidth * coverScale;
    const coverH = img.naturalHeight * coverScale;
    const coverX = (width - coverW) / 2;
    const coverY = (height - coverH) / 2;

    ctx.filter = "blur(20px)";
    ctx.drawImage(img, coverX, coverY, coverW, coverH);
    ctx.filter = "none";
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  return canvasToBlob(canvas);
}

export async function resizeImageForPreview(
  imageFile: File,
  width: number,
  height: number,
  fillMode: FillMode,
  maxPreviewWidth: number = 300
): Promise<string> {
  const scale = maxPreviewWidth / width;
  const previewW = Math.round(width * scale);
  const previewH = Math.round(height * scale);

  const img = await loadImage(imageFile);
  const canvas = document.createElement("canvas");
  canvas.width = previewW;
  canvas.height = previewH;
  const ctx = canvas.getContext("2d")!;

  const { dx, dy, dw, dh } = calculateContainDimensions(
    img.naturalWidth,
    img.naturalHeight,
    previewW,
    previewH
  );

  if (fillMode === "white") {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, previewW, previewH);
    ctx.drawImage(img, dx, dy, dw, dh);
  } else if (fillMode === "transparent") {
    ctx.clearRect(0, 0, previewW, previewH);
    ctx.drawImage(img, dx, dy, dw, dh);
  } else {
    const coverScale = Math.max(previewW / img.naturalWidth, previewH / img.naturalHeight);
    const coverW = img.naturalWidth * coverScale;
    const coverH = img.naturalHeight * coverScale;
    const coverX = (previewW - coverW) / 2;
    const coverY = (previewH - coverH) / 2;

    ctx.filter = "blur(20px)";
    ctx.drawImage(img, coverX, coverY, coverW, coverH);
    ctx.filter = "none";
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  return canvas.toDataURL("image/png");
}

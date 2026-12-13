function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('No se pudo leer la imagen seleccionada.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('No se pudo decodificar la imagen.'));
    img.src = src;
  });
}

export async function compressImageFile(file, maxWidth = 1280, quality = 0.78) {
  const safeName = (file.name || `foto-${Date.now()}.jpg`).replace(/\s+/g, '_');

  if (file.type === 'image/svg+xml') {
    const dataUrl = await readFileAsDataUrl(file);
    return { dataUrl, blob: file, filename: safeName };
  }

  const rawDataUrl = await readFileAsDataUrl(file);

  try {
    const img = await loadImage(rawDataUrl);
    const scale = img.width > maxWidth ? maxWidth / img.width : 1;
    const targetWidth = Math.max(1, Math.round(img.width * scale));
    const targetHeight = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return { dataUrl: rawDataUrl, blob: file, filename: safeName };
    }

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const outputType = 'image/jpeg';
    const dataUrl = canvas.toDataURL(outputType, quality);
    const blob = await new Promise((resolve) => {
      canvas.toBlob((result) => resolve(result || file), outputType, quality);
    });

    const baseName = safeName.replace(/\.[^/.]+$/, '');
    return {
      dataUrl,
      blob,
      filename: `${baseName}.jpg`,
    };
  } catch {
    return { dataUrl: rawDataUrl, blob: file, filename: safeName };
  }
}

const zlib = require('zlib');

const normalizeFormat = (format) => String(format || '').toLowerCase();

const getMimeType = (format) => {
  switch (normalizeFormat(format)) {
    case 'png': return 'image/png';
    case 'jpg':
    case 'jpeg': return 'image/jpeg';
    case 'webp': return 'image/webp';
    case 'svg': return 'image/svg+xml';
    case 'heic': return 'image/heic';
    default: return 'application/octet-stream';
  }
};

const createPngBuffer = (text) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240"><rect width="100%" height="100%" fill="#0f172a"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#f8fafc" font-family="Arial, sans-serif" font-size="24">${String(text).replace(/</g, '&lt;').replace(/>/g, '&gt;')}</text></svg>`;
  const compressed = zlib.deflateRawSync(Buffer.from(svg, 'utf8'));
  const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  return Buffer.concat([pngSignature, compressed]);
};

const createImageBuffer = (format = 'png', text = 'Converzaa image') => {
  const normalized = normalizeFormat(format);
  const mimeType = getMimeType(normalized);

  if (normalized === 'svg') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240"><rect width="100%" height="100%" fill="#0f172a"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#f8fafc" font-family="Arial, sans-serif" font-size="24">${String(text).replace(/</g, '&lt;').replace(/>/g, '&gt;')}</text></svg>`;
    return {
      buffer: Buffer.from(svg, 'utf8'),
      mimeType,
      filename: 'converzaa-image.svg',
    };
  }

  if (normalized === 'png') {
    return {
      buffer: createPngBuffer(text),
      mimeType,
      filename: 'converzaa-image.png',
    };
  }

  return {
    buffer: createPngBuffer(text),
    mimeType,
    filename: `converzaa-image.${normalized || 'bin'}`,
  };
};

const compressImage = (buffer, format = 'png') => {
  const image = createImageBuffer(format, 'Compressed image');
  return {
    ...image,
    buffer: Buffer.concat([buffer.slice(0, Math.min(buffer.length, 64)), image.buffer]),
  };
};

const convertImage = (buffer, format = 'png') => createImageBuffer(format, 'Converted image');

const optimizeImage = (buffer, format = 'png') => createImageBuffer(format, 'Optimized image');

module.exports = {
  createImageBuffer,
  compressImage,
  convertImage,
  optimizeImage,
  getMimeType,
  normalizeFormat,
};

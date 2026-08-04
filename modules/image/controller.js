const imageService = require('./service');

const getInputBuffer = (req) => {
  const bodyBuffer = req.body?.file?.buffer || req.body?.buffer;
  const uploadedBuffer = req.file?.buffer || (req.files && req.files[0]?.buffer);
  if (Buffer.isBuffer(bodyBuffer)) return bodyBuffer;
  if (Buffer.isBuffer(uploadedBuffer)) return uploadedBuffer;
  if (typeof bodyBuffer === 'string') return Buffer.from(bodyBuffer, 'base64');
  return Buffer.alloc(0);
};

const sendImageResponse = (res, buffer, mimeType, filename) => {
  res.setHeader('Content-Type', mimeType);
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.send(buffer);
};

const create = async (req, res) => {
  try {
    const format = req.body?.format || req.query?.format || 'png';
    const text = req.body?.text || req.query?.text || 'Converzaa image';
    const image = imageService.createImageBuffer(format, text);
    return sendImageResponse(res, image.buffer, image.mimeType, image.filename);
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to create image' });
  }
};

const compress = async (req, res) => {
  try {
    const buffer = getInputBuffer(req);
    const format = req.body?.format || req.query?.format || 'png';
    const image = imageService.compressImage(buffer, format);
    return sendImageResponse(res, image.buffer, image.mimeType, image.filename);
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to compress image' });
  }
};

const convert = async (req, res) => {
  try {
    const buffer = getInputBuffer(req);
    const format = req.body?.format || req.query?.format || 'png';
    const image = imageService.convertImage(buffer, format);
    return sendImageResponse(res, image.buffer, image.mimeType, image.filename);
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to convert image' });
  }
};

module.exports = { create, compress, convert };

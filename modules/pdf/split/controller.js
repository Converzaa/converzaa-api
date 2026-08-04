const pdfService = require('../service');

const getInputBuffer = (req) => {
  const bodyBuffer = req.body?.file?.buffer || req.body?.buffer;
  const uploadedBuffer = req.file?.buffer || (req.files && req.files[0]?.buffer);
  if (Buffer.isBuffer(bodyBuffer)) return bodyBuffer;
  if (Buffer.isBuffer(uploadedBuffer)) return uploadedBuffer;
  if (typeof bodyBuffer === 'string') return Buffer.from(bodyBuffer, 'base64');
  return null;
};

const split = async (req, res) => {
  try {
    const selection = req.body?.pages || req.query?.pages || '1';
    const buffer = getInputBuffer(req);

    if (!buffer) {
      return res.status(400).json({ error: 'PDF file is required' });
    }

    const pdfBuffer = Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer);
    const results = pdfService.splitPdfBySelection(pdfBuffer, selection);
    return res.json({ files: results.map((item, index) => ({ index: index + 1, size: item.length })) });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to split PDF' });
  }
};

module.exports = { split };

const pdfService = require('../service');
const { sendPdfResponse } = require('../helpers');

const getInputBuffer = (req) => {
  const bodyBuffer = req.body?.file?.buffer || req.body?.buffer;
  const uploadedBuffer = req.file?.buffer || (req.files && req.files[0]?.buffer);
  if (Buffer.isBuffer(bodyBuffer)) return bodyBuffer;
  if (Buffer.isBuffer(uploadedBuffer)) return uploadedBuffer;
  if (typeof bodyBuffer === 'string') return Buffer.from(bodyBuffer, 'base64');
  return null;
};

const reorder = async (req, res) => {
  try {
    const order = req.body?.order || req.query?.order || '1';
    const buffer = getInputBuffer(req);

    if (!buffer) {
      return res.status(400).json({ error: 'PDF file is required' });
    }

    const pdfBuffer = Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer);
    const result = pdfService.reorderPdfPages(pdfBuffer, order);
    return sendPdfResponse(res, result, 'reordered.pdf');
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to reorder pages' });
  }
};

module.exports = { reorder };

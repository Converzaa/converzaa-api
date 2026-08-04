const pdfService = require('../service');
const { sendPdfResponse } = require('../helpers');

const merge = async (req, res) => {
  try {
    const documents = req.body?.files || [];
    const uploadedFiles = Array.isArray(req.files) ? req.files : [];
    const buffers = [];

    documents.forEach((document) => {
      const value = document?.buffer || document;
      if (typeof value === 'string') {
        buffers.push(Buffer.from(value, 'base64'));
      } else if (Buffer.isBuffer(value)) {
        buffers.push(value);
      }
    });

    uploadedFiles.forEach((file) => {
      if (file?.buffer) {
        buffers.push(file.buffer);
      }
    });

    if (!buffers.length) {
      return res.status(400).json({ error: 'At least one PDF file is required' });
    }

    const result = pdfService.mergePdfDocuments(buffers);
    return sendPdfResponse(res, result, 'merged.pdf');
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to merge PDFs' });
  }
};

module.exports = { merge };

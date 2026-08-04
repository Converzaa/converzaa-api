const pdfService = require('./service');
const compressController = require('./compress/controller');
const extractController = require('./extract/controller');
const mergeController = require('./merge/controller');
const reorderController = require('./reorder/controller');
const splitController = require('./split/controller');

const { sendPdfResponse } = require('./helpers');

const create = async (req, res) => {
  try {
    const text = req.body?.text || req.query?.text || 'Converzaa PDF sample';
    const buffer = pdfService.createPdfBufferFromText(text);
    return sendPdfResponse(res, buffer, 'converzaa-sample.pdf');
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to create PDF' });
  }
};

module.exports = {
  create,
  extract: extractController.extract,
  compress: compressController.compress,
  merge: mergeController.merge,
  reorder: reorderController.reorder,
  split: splitController.split,
  sendPdfResponse,
};

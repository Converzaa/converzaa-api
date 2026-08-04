const express = require('express');
const pdfController = require('../modules/pdf/controller');
const { singleUpload, multipleUpload } = require('../middlewares/upload.middleware');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({ message: 'PDF route is available' });
});

router.post('/create', pdfController.create);
router.post('/compress', singleUpload, pdfController.compress);
router.post('/extract', singleUpload, pdfController.extract);
router.post('/merge', multipleUpload, pdfController.merge);
router.post('/reorder', singleUpload, pdfController.reorder);
router.post('/split', singleUpload, pdfController.split);

module.exports = router;

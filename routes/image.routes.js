const express = require('express');
const imageController = require('../modules/image/controller');
const compressController = require('../modules/image/compress/controller');
const heicController = require('../modules/image/heic/controller');
const jpegController = require('../modules/image/jpeg/controller');
const jpgController = require('../modules/image/jpg/controller');
const pngController = require('../modules/image/png/controller');
const svgController = require('../modules/image/svg/controller');
const webpController = require('../modules/image/webp/controller');
const { singleUpload } = require('../middlewares/upload.middleware');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({ message: 'Image route is available' });
});

router.post('/create', imageController.create);
router.post('/compress', singleUpload, compressController.compress);
router.post('/heic', singleUpload, heicController.convert);
router.post('/jpeg', singleUpload, jpegController.convert);
router.post('/jpg', singleUpload, jpgController.convert);
router.post('/png', singleUpload, pngController.convert);
router.post('/svg', singleUpload, svgController.convert);
router.post('/webp', singleUpload, webpController.convert);

module.exports = router;

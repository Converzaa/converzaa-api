const express = require('express');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({ message: 'Image route is available' });
});

router.post('/compress', (_req, res) => {
  res.status(501).json({ message: 'Image compress endpoint not implemented yet' });
});

router.post('/heic', (_req, res) => {
  res.status(501).json({ message: 'Image HEIC endpoint not implemented yet' });
});

router.post('/jpeg', (_req, res) => {
  res.status(501).json({ message: 'Image JPEG endpoint not implemented yet' });
});

router.post('/jpg', (_req, res) => {
  res.status(501).json({ message: 'Image JPG endpoint not implemented yet' });
});

router.post('/png', (_req, res) => {
  res.status(501).json({ message: 'Image PNG endpoint not implemented yet' });
});

router.post('/svg', (_req, res) => {
  res.status(501).json({ message: 'Image SVG endpoint not implemented yet' });
});

router.post('/webp', (_req, res) => {
  res.status(501).json({ message: 'Image WEBP endpoint not implemented yet' });
});

module.exports = router;

const express = require('express');

const router = express.Router();

// PDF route placeholders
router.get('/', (_req, res) => {
  res.json({ message: 'PDF route is available' });
});

router.post('/compress', (_req, res) => {
  res.status(501).json({ message: 'PDF compress endpoint not implemented yet' });
});

router.post('/extract', (_req, res) => {
  res.status(501).json({ message: 'PDF extract endpoint not implemented yet' });
});

router.post('/merge', (_req, res) => {
  res.status(501).json({ message: 'PDF merge endpoint not implemented yet' });
});

router.post('/reorder', (_req, res) => {
  res.status(501).json({ message: 'PDF reorder endpoint not implemented yet' });
});

router.post('/split', (_req, res) => {
  res.status(501).json({ message: 'PDF split endpoint not implemented yet' });
});

module.exports = router;

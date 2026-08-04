const express = require('express');
const authRoutes = require('./auth.routes');
const pdfRoutes = require('./pdf.routes');
const userRoutes = require('./user.routes');
const imageRoutes = require('./image.routes');
const adminRoutes = require('./admin.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/pdf', pdfRoutes);
router.use('/user', userRoutes);
router.use('/image', imageRoutes);
router.use('/admin', adminRoutes);

module.exports = router;

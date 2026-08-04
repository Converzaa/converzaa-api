const multer = require('multer');

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 20 * 1024 * 1024,
  },
  fileFilter: (_req, file, cb) => {
    cb(null, true);
  },
});

const singleUpload = upload.single('file');
const multipleUpload = upload.array('files', 5);

module.exports = {
  upload,
  singleUpload,
  multipleUpload,
};

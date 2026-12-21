import multer from "multer";

// Keep the file in memory, then store it in Vercel Blob (production)
// or on local disk (dev). Vercel functions do not keep local files.
const upload = multer({
  storage: multer.memoryStorage(),
  // Vercel limits request bodies to 4.5 MB, so keep a small margin.
  limits: { fileSize: 4 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Only image files are allowed"));
    }
    cb(null, true);
  },
});

export default upload;

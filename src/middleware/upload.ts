import multer from "multer";
import path from "path";
import crypto from "crypto";

const storage = multer.memoryStorage();

export const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (![".jpeg", ".jpg", ".png", ".webp"].includes(ext)) {
      return cb(new Error("Only images allowed"));
    }
    cb(null, true);
  },
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  }
});

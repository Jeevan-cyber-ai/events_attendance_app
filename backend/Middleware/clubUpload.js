const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure subfolder exists
const clubImagePath = path.join(__dirname, "..", "uploads", "clubs");
if (!fs.existsSync(clubImagePath)) {
  fs.mkdirSync(clubImagePath, { recursive: true });
}

// Storage config for Club Images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, clubImagePath); // ✅ goes to /uploads/clubs
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// Allow only images
const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if ([".png", ".jpg", ".jpeg", ".webp"].includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error("Invalid file type. Only images allowed"), false);
  }
};

const clubUpload = multer({ storage, fileFilter });

module.exports = clubUpload;

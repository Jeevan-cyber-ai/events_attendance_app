// Middleware/eventUpload.js
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure events upload folder exists
const eventImagePath = path.join(__dirname, "..", "uploads", "events");
if (!fs.existsSync(eventImagePath)) {
  fs.mkdirSync(eventImagePath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, eventImagePath); // /uploads/events
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if ([".png", ".jpg", ".jpeg", ".webp"].includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error("Invalid file type. Only images are allowed"), false);
  }
};

const eventUpload = multer({ storage, fileFilter });

module.exports = eventUpload;

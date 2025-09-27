const multer = require("multer");
const path = require("path");


// Storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // make sure this folder exists
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// File filter for CSV and Excel
const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ext === ".csv" || ext === ".xls" || ext === ".xlsx") {
    cb(null, true);
  } else {
    cb(new Error("Invalid file type. Only CSV and Excel are allowed"), false);
  }
};

const upload = multer({ storage, fileFilter });

module.exports = upload;

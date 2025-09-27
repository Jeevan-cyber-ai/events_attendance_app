// Middleware/csvUpload.js
const csvParser = require("csv-parser");
const fs = require("fs");
const StudentRegister = require("../Model/StudentRegister");

const csvUpload = (req, res, next) => {
  const eventId = req.params.id;
  const filePath = req.file?.path;

  if (!filePath) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const students = [];

  fs.createReadStream(filePath)
    .pipe(
      csvParser({
        mapHeaders: ({ header }) => header.toLowerCase().trim(), // normalize headers
      })
    )
    .on("data", (row) => {
      // Map your CSV headers
      const student = {
        name: row["student name"] || row.name,
        dept: row.department || row.dept,
        register_no: String(row["register number"] || row.register_no || "").replace(/\.0$/, ""), // fix scientific notation / decimals
        year: row["year of study"] || row.year,
        email: row["email address"] || row.email,
        eventId,
      };

      // Only push valid rows (skip empty ones)
      if (student.name && student.dept && student.register_no && student.email) {
        students.push(student);
      }
    })
    .on("end", async () => {
      try {
        if (students.length === 0) {
          return res.status(400).json({ error: "CSV file was empty or invalid" });
        }

        const result = await StudentRegister.insertMany(students);
        res.locals.csvResult = result;
        console.log("✅ CSV Uploaded Students:", result.length);
        next();
      } catch (err) {
        console.error("❌ DB Insert Failed:", err);
        return res.status(500).json({ error: "DB Insert Failed", details: err.message });
      }
    })
    .on("error", (err) => {
      console.error("❌ CSV Parse Error:", err);
      return res.status(500).json({ error: "CSV Parse Failed", details: err.message });
    });
};

module.exports = csvUpload;

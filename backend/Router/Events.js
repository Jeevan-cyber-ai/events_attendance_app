
const express=require('express');
const router=express.Router();
const upload = require("../Middleware/Upload");
const multer = require("multer");
const csvParser = require("csv-parser");
const fs = require("fs");
const uploadCsv = multer({ dest: "uploads/csv/" });
const User = require("../Model/StudentRegister");
const csvUpload = require("../Middleware/csvUpload");
const Event = require("../Model/Event"); 
const eventUpload = require("../Middleware/eventUpload");

const {
  createEvent,
  getCompletedEvents,
  getUpcomingEvents,
  getEventById,generateQRForStudents,
  sendEventQRCodes,markAttendance,downloadAttendance
} = require("../Controller/eventController");
const authMiddleware=require('../Middleware/authmiddleware');
// assuming you have Event model


router.use(authMiddleware);
// GET all upcoming events
router.get('/:clubId/past-events',getCompletedEvents);
/*router.put('/update-events/:id',require('../Controller/eventController').updateEvent);

router.delete('/update-events/:id',require('../Controller/eventController').deleteEvent);*/
router.post('/:clubId/new-events', eventUpload.single("img"), createEvent);
router.get('/:clubId/upcoming-events',getUpcomingEvents);
router.get('/:id', getEventById);
router.post("/:id/upload-csv", upload.single("file"), csvUpload, async (req, res) => {
  try {
    const eventId = req.params.id;
    const uploadedStudents = res.locals.csvResult;

    if (!uploadedStudents) {
      return res.status(400).json({ message: "CSV parsing failed, no data found" });
    }

    // Count how many students already exist for this event
    const totalRegistered = await User.countDocuments({ eventId });

    // Update event's registered_count
    await Event.findByIdAndUpdate(eventId, { registered_count: totalRegistered });

    res.json({
      message: `✅ Uploaded ${uploadedStudents.length} students successfully!`,
      totalRegistered,
      data: uploadedStudents,
    });
  } catch (err) {
    console.error("❌ Error updating registered_count:", err);
    res.status(500).json({ error: "Failed to update registered count", details: err.message });
  }
});


// PATCH /events/:id/complete
router.patch("/:id/complete", authMiddleware, async (req, res) => {
  const { id } = req.params;

  try {
    const event = await Event.findById(id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    // Update status
    event.status = "completed";
    await event.save();

 // Delete all registered students of this event
    const deleted = await User.deleteMany({ eventId: id });

    res.json({
      message: `Event marked as completed successfully!`,
      removedStudents: deleted.deletedCount, // 👈 how many were deleted
    });
    
  } catch (err) {
    console.error("❌ Error updating event status:", err);
    res.status(500).json({ message: "Failed to update event status" });
  }
});


router.post("/:id/generate-qr", generateQRForStudents);
router.post("/:id/send-qr",sendEventQRCodes);
/*router.post("/:id/send-qr", sendQRToStudents);
*/
// Mark student attendance by scanning QR
// routes/eventRoutes.js

// Mark student attendance by scanning QR
router.post("/:id/mark-attendance", authMiddleware, markAttendance);

router.get("/:id/download-attendance", downloadAttendance);
module.exports=router;



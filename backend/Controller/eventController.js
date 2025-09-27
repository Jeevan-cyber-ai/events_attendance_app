const Event = require("../Model/Event"); // make sure you import your model
const QRCode = require("qrcode");
const StudentRegister = require("../Model/StudentRegister");
const sendEmail = require("../Utils/sendEmail"); 
const { Parser } = require("json2csv"); // npm install json2csv
const mongoose=require('mongoose');


exports.downloadAttendance = async (req, res) => {
  const { id } = req.params;

  try {
    const students = await StudentRegister.find({
      eventId: id,
      attend_status: "present",
    });

    if (students.length === 0)
      return res.status(400).json({ message: "No students attended yet." });

    // Flatten the data so each field becomes a separate column
    const data = students.map((s) => ({
      Name: s.name,
      Department: s.dept,
      Year: s.year,
      RegisterNumber: s.register_no,
      Email: s.email,
    }));

    const json2csvParser = new Parser();
    const csv = json2csvParser.parse(data); 

   await Event.findByIdAndUpdate(id, {
      $set: { attended_count: students.length },
    });
    
    res.header("Content-Type", "text/csv");
    res.attachment(`Event_${id}_Attendance.csv`);
    res.send(csv);
  } catch (err) {
    console.error("❌ Error generating CSV:", err);
    res.status(500).json({ message: "Failed to download attendance" });
  }
};

exports.createEvent = async (req, res) => {
  try {
    const { clubId } = req.params; 
    const { name, date, alumni_names, count_students_attended, registered_count, time, venue, purpose_event} = req.body;
    console.log("clubId from params:", clubId);
console.log("Uploaded file:", req.file);

    // Create event
    const event = await Event.create({
      name,
      date,
      alumni_names,
      alumni_count: alumni_names ? alumni_names.split(",").length : 0,

      count_students_attended,
      registered_count,
      time,
      venue,
      purpose_event,
      img: req.file ? `/uploads/events/${req.file.filename}` : null,
      clubId,  
    });

    return res.status(201).json({ message: "Event created successfully", event });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


exports.getCompletedEvents = async (req, res) => {
  try {
    const { clubId } = req.params;
    console.log("clubId from req.params:", clubId);

    // Convert string → ObjectId
    const events = await Event.find({
      status: "completed",
      clubId: new mongoose.Types.ObjectId(clubId),
    }).sort({ date: -1 });

    console.log("Found events:", events.length);
    res.json(events);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Server error" });
  }
};


exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    res.json(event);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getUpcomingEvents = async (req, res) => {
  try { const { clubId } = req.params;
    console.log("clubId from req.params:", clubId);

    const events = await Event.find({
      status: { $in: ["upcoming", "ongoing"] },
      clubId: new mongoose.Types.ObjectId(clubId),
    }).sort({ date: -1 });

    res.json(events);
    console.log("success");
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Server error" });
  }
};


exports.generateQRForStudents = async (req, res) => {
  try {
    const { id } = req.params;

    // find all students for this event
    const students = await StudentRegister.find({ eventId: id });
    if (!students.length) {
      return res.status(404).json({ message: "No students found for this event" });
    }

    // assign QR token to each student (NO base64 image stored)
    for (let student of students) {
      const qrToken = `${student._id}_${id}`;
      student.qr = qrToken;  // store only token string
      await student.save();
    }

    res.json({ message: "✅ QR Tokens generated and saved for all students" });
  } catch (err) {
    console.error("QR Generation Error:", err);
    res.status(500).json({ message: "❌ Failed to generate QR tokens", error: err.message });
  }
};




exports.sendEventQRCodes = async (req, res) => {
  try {
    const { id } = req.params;
    const students = await StudentRegister.find({ eventId: id });

    if (!students.length) {
      return res.status(404).json({ message: "No students registered" });
    }

    for (const student of students) {
      const qrBuffer = await QRCode.toBuffer(student.qr); // get Buffer, not DataURL

      await sendEmail({
        to: student.email,
        subject: `Your QR Code for Event ${id}`,
        html: `
          <p>Hello ${student.name},</p>
          <p>Here is your QR code for the event:</p>
          <img src="cid:qrimg_${student._id}" style="width:250px;height:250px;" />
          <p>Show this QR code at entry.</p>
        `,
        attachments: [
          {
            filename: "qrcode.png",
            content: qrBuffer,       // attach directly from buffer
            cid: `qrimg_${student._id}`, // must match img src
          },
        ],
      });

      console.log(`✅ QR sent to ${student.email}`);
    }

    res.json({ message: `QR sent to ${students.length} students` });
  } catch (err) {
    console.error("Send Bulk QR Error:", err);
    res.status(500).json({ message: "❌ Failed to send bulk QR", error: err.message });
  }
};
exports.markAttendance = async (req, res) => {
  try {
    const { id } = req.params; // event ID
    const { qr } = req.body;

    if (!qr) {
      return res.status(400).json({ success: false, message: "QR code is required" });
    }

    const student = await StudentRegister.findOne({
      qr,
      eventId: new mongoose.Types.ObjectId(id), // ✅ convert to ObjectId
    });

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found for this event" });
    }

    if (student.attend_status === "present") {
      return res.status(400).json({ success: false, message: "Attendance already marked" });
    }

    student.attend_status = "present";
    await student.save();
res.status(200).json({
  success: true,
  message: "Attendance marked successfully",
  student: {
    name: student.name,
    register_no: student.register_no,  // ✅ correct field
    dept: student.dept,
    year: student.year
  }
});

  } catch (err) {
    console.error("❌ Attendance marking failed:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

/*
// @desc    Get single event
// @route   GET /api/events/:id
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    res.json(event);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Server error" });
  }
};


// @desc    Update event
// @route   PUT /api/events/:id
exports.updateEvent = async (req, res) => {
  try {
    const {
      name,
      date,
      alumni_names,
      count_students_attended,
      registered_count,
      time,
      venue,
      purpose_event,
      img,
    } = req.body;

    const updatedData = {
      name,
      date,
      alumni_names,
      alumni_count: alumni_names ? alumni_names.length : 0,
      count_students_attended,
      registered_count,
      time,
      venue,
      purpose_event,
      img,
    };

    const event = await Event.findByIdAndUpdate(req.params.id, updatedData, {
      new: true,
    });

    if (!event) return res.status(404).json({ message: "Event not found" });

    res.json({ message: "Event updated successfully", event });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    res.json({ message: "Event deleted successfully" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Server error" });
  }
};
*/
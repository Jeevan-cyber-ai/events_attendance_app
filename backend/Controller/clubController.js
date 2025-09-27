// Controller/clubController.js
const Club = require("../Model/Club");


exports.registerClub = async (req, res) => {
  try {
    const { name, description, secretPassword } = req.body;

    // ✅ Role check
    if (
  !req.user || 
  !["gs", "general secretary"].includes(req.user.role.toLowerCase())
) {
  console.log("❌ Unauthorized club registration attempt:", req.user.role);
  return res.status(403).json({ error: "Only General Secretaries can register clubs!" });
}

    const imagePath = req.file ? `/uploads/clubs/${req.file.filename}` : null;

    const newClub = new Club({
      name,
      description,
      image: imagePath,
       secretPassword,
      createdBy: req.user.id, // who created the club
    });

    await newClub.save();

    res.status(201).json({ message: "✅ Club registered successfully!", club: newClub });
  } catch (err) {
    console.error("❌ Error registering club:", err);
    res.status(500).json({ error: "Failed to register club", details: err.message });
  }
};

// Fetch all clubs for dropdown
exports.getClubs = async (req, res) => {
  try {
    // Only return name and _id (optional: you can add image if needed)
    const clubs = await Club.find({}, { name: 1 , image: 1}).sort({ name: 1 }); // sort alphabetically
    res.status(200).json(clubs); // send array of clubs
  } catch (err) {
    console.error("❌ Error fetching clubs:", err);
    res.status(500).json({ error: "Failed to fetch clubs", details: err.message });
  }
};


// Controller/clubController.js
exports.verifyClubPassword = async (req, res) => {
  try {
    const { clubId, password } = req.body;

    const club = await Club.findById(clubId);
    if (!club) {
      return res.status(404).json({ error: "Club not found" });
    }

    if (club.secretPassword !== password) {
      return res.status(401).json({ error: "Invalid club password" });
    }

    res.json({ message: "✅ Access granted", clubId: club._id });
  } catch (err) {
    console.error("❌ Error verifying club password:", err);
    res.status(500).json({ error: "Failed to verify password" });
  }
};
// Fetch single club by ID
// Get single club by ID
exports.getClubById = async (req, res) => {
  try {
    const { clubId } = req.params;
    const club = await Club.findById(clubId);

    if (!club) {
      return res.status(404).json({ error: "Club not found" });
    }

    res.status(200).json(club); // send whole club object
  } catch (err) {
    console.error("❌ Error fetching club:", err);
    res.status(500).json({ error: "Failed to fetch club", details: err.message });
  }
};

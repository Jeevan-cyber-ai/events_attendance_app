const User = require('../Model/User');
const bcrypt = require('bcryptjs');
const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID); // put in .env

// ✅ Register
exports.registerUser = async (req, res) => {
  try {
    const { name, dept, register_no, year, role, team_name, email, password, personal_email } = req.body;

    // check if user exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // create user
    user = await User.create({
      name,
      dept,
      register_no,
      year,
      role,
      team_name,
      email,
      password: hashedPassword,
      personal_email
    });

    return res.status(201).json({ message: "User registered successfully" });
} catch (error) {
  console.error("Register error:", error);

  if (error.code === 11000) {
    return res.status(400).json({ message: `Duplicate field: ${Object.keys(error.keyValue)}` });
  }

  return res.status(400).json({ message: error.message });
}

};

// ✅ Login with email/password
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ message: "Invalid user" });

    const isMatch = await bcrypt.compare(password, user.password || "");
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
  {
    id: user._id,
    role: user.role,
    personal_email: user.personal_email,
    email: user.email,
    name: user.name
  },
  process.env.JWT_SECRET,
  { expiresIn: '2h' }
);


    res.json({ message: "Login successful", token });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


exports.googleLogin = async (req, res) => {
  try {
    const { token } = req.body; // ✅ now token exists
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const { email, name } = ticket.getPayload();

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({ name: name || "Google User", email, password: null });
    }

    const jwtToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "2h" });
    res.json({ token: jwtToken });
  } catch (error) {
    console.error("Google login error:", error.message);
    res.status(500).json({ message: "Google login failed" });
  }
};

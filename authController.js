const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ================= AUTOMATED REGISTER SERVICE =================
exports.register = async (req, res) => {
  try {
    // Ignore any 'role' sent from the client. We enforce it server-side.
    const { name, email, password } = req.body;

    // ================= DATA CONTENT CHECK VALIDATION =================
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please fill all fields"
      });
    }

    // ================= DUPLICATE ENTITY HANDSHAKE CHECK =================
    const normalizedEmail = email.toLowerCase().trim();
    
    const userExists = await User.findOne({ email: normalizedEmail });
    if (userExists) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    // ================= CRYPTOGRAPHIC PASS HASHING =================
    const hashedPassword = await bcrypt.hash(password, 10);

    // ================= CREATE RECORD LAYER =================
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: "admin" // Hardcoded role to enforce single-tier security architecture
    });

    // ================= RESPONSE TRANSMISSION =================
    return res.status(201).json({
      message: "Registration Successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Internal Server Error during registration flow:", error);
    return res.status(500).json({
      message: "Registration Failed due to a system anomaly"
    });
  }
};

// ================= AUTOMATED LOGIN VERIFICATION SERVICE =================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ================= DATA CONTENT CHECK VALIDATION =================
    if (!email || !password) {
      return res.status(400).json({
        message: "Please fill all fields"
      });
    }

    // ================= FIND TARGET ENTITY PROFILE =================
    const user = await User.findOne({ email: email.toLowerCase().trim() });

    // ================= UNIFIED EXPLOIT-SAFE VALIDATION CHECKBLOCK =================
    const isPasswordValid = user ? await bcrypt.compare(password, user.password) : false;

    if (!user || !isPasswordValid) {
      return res.status(401).json({ 
        message: "Invalid Email or Password"
      });
    }

    // ================= SECURITY SECRET ENCRYPTION ASSERTION GUARD =================
    if (!process.env.JWT_SECRET) {
      console.error("CRITICAL CONFIGURATION ERROR: JWT_SECRET missing!");
      return res.status(500).json({
        message: "Authentication framework error."
      });
    }

    // ================= GENERATE RUNTIME SESSION TOKEN =================
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    // ================= FINALIZE TRANSACTION SUCCESS RESPONSES =================
    return res.status(200).json({
      message: "Login Successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Internal Server Error executing login stream:", error);
    return res.status(500).json({
      message: "An internal core pipeline processing error occurred."
    });
  }
};
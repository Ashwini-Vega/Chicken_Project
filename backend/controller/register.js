const User = require('../models/User');
const bcrypt = require('bcrypt');

// Existing register (for normal user signup)
const registerUser = async (req, res) => {
  try {
    const { email, password, confirmPassword, name, role } = req.body;

    if (!name || !password || !confirmPassword || !email) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Password and confirmPassword should be same" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashPassword = await bcrypt.hash(password, 15);

    const newUser = new User({
      name,
      email,
      password: hashPassword,
      confirmPassword: hashPassword, // not really needed
      role: role || "user"   // default to "user"
    });

    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });

  } catch (err) {
    console.log("Registration Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ New: Admin creates manager/cashier
const createStaff = async (req, res) => {
  try {
    const { email, password, confirmPassword, name, role } = req.body;

    // ✅ Only allow manager or cashier roles
    if (!["manager", "cashier"].includes(role)) {
      return res.status(400).json({ message: "Invalid role. Only manager or cashier allowed." });
    }

    if (!name || !password || !confirmPassword || !email) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Password and confirmPassword should be same" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashPassword = await bcrypt.hash(password, 15);

   const newUser = new User({
  name,
  email,
  password: hashPassword,
  confirmPassword: hashPassword, // ✅ also store it
  role
});

    await newUser.save();
    res.status(201).json({ message: `${role} account created successfully by admin` });

  } catch (err) {
    console.log("Create Staff Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ View All Users (no change)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password -confirmPassword"); 
    res.status(200).json(users);
  } catch (err) {
    console.log("Get Users Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  registerUser,
  createStaff,   // new export
  getAllUsers
};

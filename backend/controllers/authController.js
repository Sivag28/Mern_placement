const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");
const Coordinator = require("../models/Coordinator");
const Company = require("../models/Company");
const Student = require("../models/Student");

const roleModels = {
  Admin,
  "Placement Coordinator": Coordinator,
  Company,
  Student,
};

// Register
const register = async (req, res) => {
  try {
    const { role, username, password } = req.body;
    const Model = roleModels[role];

    if (!Model) return res.status(400).json({ msg: "Invalid role" });

    const existingUser = await Model.findOne({ username });
    if (existingUser) return res.status(400).json({ msg: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new Model({ username, password: hashedPassword });
    await newUser.save();

    res.json({ msg: `${role} registered successfully` });
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { role, username, password } = req.body;
    const Model = roleModels[role];

    if (!Model) return res.status(400).json({ msg: "Invalid role" });

    const user = await Model.findOne({ username });
    if (!user) return res.status(400).json({ msg: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    res.json({ msg: "Login success", role });
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = { register, login };

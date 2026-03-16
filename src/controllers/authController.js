const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// 1. ĐĂNG KÝ (Register)
exports.register = async (req, res) => {
  try {
    const { username, password, admin } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Username and password are required" });
    }

    const userExists = await User.findOne({ username });
    if (userExists) {
      return res.status(400).json({ message: "Username already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      password: hashedPassword,
      admin: admin === true || admin === "true", // Ép kiểu về boolean cho chắc chắn
    });

    res.status(201).json({
      message: "User registered successfully",
      user: { id: user._id, username: user.username, admin: user.admin },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 2. ĐĂNG NHẬP (Login)
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const secret = process.env.JWT_SECRET; // Lấy trực tiếp từ env

    if (!secret) {
      return res
        .status(500)
        .json({ message: "JWT_SECRET is missing in server config" });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const token = jwt.sign({ _id: user._id, admin: user.admin }, secret, {
      expiresIn: "7d",
    });

    res.status(200).json({
      message: "Login successful",
      token,
      user: { _id: user._id, username: user.username, admin: user.admin },
    });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

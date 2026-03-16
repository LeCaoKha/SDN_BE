// routes/userRoute.js
const router = require("express").Router();
const User = require("../models/User");
const { verifyUser, verifyAdmin } = require("../middlewares/authenticate");

// GET http://localhost:5000/api/users
router.get("/", verifyUser, verifyAdmin, async (req, res) => {
  try {
    const users = await User.find({});
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

const router = require("express").Router();
const authController = require("../controllers/authController");

// Các route API
router.post("/register", authController.register);
router.post("/login", authController.login);

module.exports = router;

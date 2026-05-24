const express = require("express");
const {
  registerUser,
  loginUser,
  getMe,
  getUsers,
  updateProfile,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);
router.get("/users", protect, getUsers);
router.put("/profile", protect, updateProfile);

module.exports = router;

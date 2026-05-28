const express = require("express");
const router = express.Router();
const {
  signUp,
  signIn,
  getMe,
  updateUserPass,
  getUsers,
  deleteUser,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

router.post("/signup", upload.single("avatar"), signUp);
router.post("/signin", signIn);
router.get("/me", protect, getMe);
router.patch("/:id", upload.single("avatar"), updateUserPass);
router.get("/users", protect, getUsers);
router.delete("/users/:id", protect, deleteUser);

module.exports = router;

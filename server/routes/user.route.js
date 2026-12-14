const express = require("express");
const protect = require("../middlewares/auth.middleware");
const upload = require("../config/multer");
const router = express.Router();

const { registerUser ,
     loginUser,
     getProfile,
      logoutUser,
      uploadProfilePhoto,
      updateProfile
} = require("../controllers/user.controller");


router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getProfile);
router.post("/logout", protect, logoutUser);
router.post("/upload", protect, upload.single("photo"), uploadProfilePhoto);
router.put("/updateProfile", protect, updateProfile);

module.exports = router;
const express = require("express");
const Profile = require("../models/Profile");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Get logged-in user's profile
router.get("/", authMiddleware, async (req, res) => {
  try {
    const profile = await Profile.findOne({
      userId: req.userId,
    }).populate("userId", "name email");

    res.json(profile || {});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Save or update profile
router.put("/", authMiddleware, async (req, res) => {
  try {
    const allowedFields = [
      "phone",
      "headline",
      "about",
      "education",
      "skills",
      "projects",
      "experience",
      "selectedPortfolioTemplate",
      "selectedResumeTemplate",
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    const profile = await Profile.findOneAndUpdate(
      { userId: req.userId },
      {
        $set: updateData,
        $setOnInsert: { userId: req.userId },
      },
      {
        returnDocument: "after",
        upsert: true,
        runValidators: true,
      },
    ).populate("userId", "name email");

    res.json({
      message: "Profile saved successfully!",
      profile,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

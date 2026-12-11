const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    phone: String,
    headline: String,
    about: String,

    education: [
      {
        degree: String,
        college: String,
        year: String,
      },
    ],

    skills: [String],

    projects: [
      {
        title: String,
        description: String,
        technologies: [String],
        link: String,
      },
    ],

    experience: [
      {
        company: String,
        role: String,
        duration: String,
        description: String,
      },
    ],
    selectedPortfolioTemplate: {
      type: String,
      enum: ["minimal", "creative", "developer"],
      default: "minimal",
    },

    selectedResumeTemplate: {
      type: String,
      enum: ["classic", "modern", "elegant"],
      default: "classic",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Profile", profileSchema);

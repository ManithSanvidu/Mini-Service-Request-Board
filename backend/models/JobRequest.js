const mongoose = require("mongoose");
const validator = require("validator");

const jobRequestSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      default: "General",
    },

    location: {
      type: String,
    },

    contactName: {
      type: String,
    },

    contactEmail: {
      type: String,
      validate: {
        validator: validator.isEmail,
        message: "Invalid email",
      },
    },

    status: {
      type: String,
      enum: ["Open", "In Progress", "Closed"],
      default: "Open",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("JobRequest", jobRequestSchema);

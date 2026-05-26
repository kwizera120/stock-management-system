const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      minlength: 4,
      maxlength: 30,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 80,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["manager"],
      default: "manager",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);

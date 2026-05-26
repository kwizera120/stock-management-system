const mongoose = require("mongoose");

const carSchema = new mongoose.Schema(
  {
    plateNumber: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      match: [/^[A-Z0-9-]{5,12}$/, "Plate number format is invalid."],
    },
    type: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
    },
    model: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 60,
    },
    manufacturingYear: {
      type: Number,
      required: true,
      min: 1980,
      max: new Date().getFullYear() + 1,
    },
    driverPhone: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: function(v) {
          // Rwandan phone format: 07[2,3,8,9] followed by 7 digits
          // or +2507[2,3,8,9] followed by 7 digits
          return /^(07[2389][0-9]{7})|(\+2507[2389][0-9]{7})$/.test(v);
        },
        message: props => `${props.value} is not a valid Rwandan phone number! Use format 07... or +2507...`
      }
    },
    mechanicName: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 80,
    },
    createdBy: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Car", carSchema);

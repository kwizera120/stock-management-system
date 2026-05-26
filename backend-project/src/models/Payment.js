const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    serviceRecord: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ServiceRecord",
      required: true,
    },
    paymentDate: {
      type: Date,
      required: true,
    },
    receivedBy: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 80,
    },
    amount: {
      type: Number,
      required: true,
      min: 0.01,
      max: 100000000,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 300,
      default: "",
    },
    createdBy: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);

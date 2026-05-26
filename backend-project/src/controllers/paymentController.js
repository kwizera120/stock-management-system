const Payment = require("../models/Payment");
const ServiceRecord = require("../models/ServiceRecord");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

exports.createPayment = asyncHandler(async (req, res) => {
  const { serviceRecordId, paymentDate, receivedBy, amount, notes } = req.body;

  // Manual Validations
  if (!serviceRecordId) throw new ApiError(400, "Service record ID is required.");
  if (!paymentDate) throw new ApiError(400, "Payment date is required.");
  if (!receivedBy) throw new ApiError(400, "Received by (name) is required.");
  if (amount === undefined || amount === null) throw new ApiError(400, "Amount is required.");
  if (amount <= 0) throw new ApiError(400, "Amount must be greater than zero.");

  const record = await ServiceRecord.findById(serviceRecordId).populate("service");

  if (!record) {
    throw new ApiError(404, "Service record not found for this payment.");
  }

  const totalAmountPaid = record.amountPaid + amount;
  const paymentStatus =
    totalAmountPaid >= record.service.servicePrice ? "paid" : totalAmountPaid > 0 ? "partial" : "pending";

  const payment = await Payment.create({
    serviceRecord: serviceRecordId,
    paymentDate: paymentDate,
    receivedBy: receivedBy,
    amount: amount,
    notes: notes || "",
    createdBy: req.session.user.username,
  });

  record.amountPaid = totalAmountPaid;
  record.paymentDate = paymentDate;
  record.paymentStatus = paymentStatus;
  await record.save();

  const populatedPayment = await payment.populate({
    path: "serviceRecord",
    populate: [{ path: "car" }, { path: "service" }],
  });

  res.status(201).json({
    message: "Payment recorded successfully.",
    data: populatedPayment,
  });
});

exports.getPayments = asyncHandler(async (_req, res) => {
  const payments = await Payment.find()
    .populate({
      path: "serviceRecord",
      populate: [{ path: "car" }, { path: "service" }],
    })
    .sort({ paymentDate: -1, createdAt: -1 });

  res.json({ data: payments });
});

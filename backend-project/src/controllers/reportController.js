const ServiceRecord = require("../models/ServiceRecord");
const Payment = require("../models/Payment");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

exports.getServiceBill = asyncHandler(async (req, res) => {
  const record = await ServiceRecord.findById(req.params.id).populate("car").populate("service");

  if (!record) {
    throw new ApiError(404, "Service record not found.");
  }

  res.json({
    data: {
      plateNumber: record.car.plateNumber,
      serviceName: record.service.serviceName,
      serviceDate: record.serviceDate,
      servicePrice: record.service.servicePrice,
      amountPaid: record.amountPaid,
      paymentStatus: record.paymentStatus,
      paymentDate: record.paymentDate,
    },
  });
});

exports.getDailyPaymentsReport = asyncHandler(async (req, res) => {
  const targetDate = req.query.date;
  const start = new Date(targetDate);

  if (Number.isNaN(start.getTime())) {
    throw new ApiError(400, "A valid report date is required.");
  }

  const end = new Date(start);
  end.setDate(end.getDate() + 1);

  const payments = await Payment.find({
    paymentDate: {
      $gte: start,
      $lt: end,
    },
  })
    .populate({
      path: "serviceRecord",
      populate: [{ path: "car" }, { path: "service" }],
    })
    .sort({ paymentDate: -1 });

  const data = payments.map((payment) => ({
    id: payment._id,
    plateNumber: payment.serviceRecord.car.plateNumber,
    serviceName: payment.serviceRecord.service.serviceName,
    serviceDate: payment.serviceRecord.serviceDate,
    amountPaid: payment.amount,
  }));

  res.json({ data });
});

exports.getDashboardSummary = asyncHandler(async (_req, res) => {
  const records = await ServiceRecord.find().populate("service");

  const summary = records.reduce(
    (accumulator, record) => {
      accumulator.totalRecords += 1;
      accumulator.totalRevenue += record.amountPaid;

      if (record.paymentStatus === "pending") {
        accumulator.pendingPayments += 1;
      }

      if (record.paymentStatus === "paid") {
        accumulator.completedPayments += 1;
      }

      const dueBalance = Math.max((record.service?.servicePrice || 0) - record.amountPaid, 0);
      accumulator.balanceOutstanding += dueBalance;

      return accumulator;
    },
    {
      totalRecords: 0,
      totalRevenue: 0,
      pendingPayments: 0,
      completedPayments: 0,
      balanceOutstanding: 0,
    }
  );

  res.json({ data: summary });
});

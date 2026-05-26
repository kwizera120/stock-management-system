const ServiceRecord = require("../models/ServiceRecord");
const Service = require("../models/Service");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

exports.createServiceRecord = asyncHandler(async (req, res) => {
  const { carId, serviceId, serviceDate, amountPaid, paymentDate, notes } = req.body;

  // Manual Validations
  if (!carId) throw new ApiError(400, "Car ID is required.");
  if (!serviceId) throw new ApiError(400, "Service ID is required.");
  if (!serviceDate) throw new ApiError(400, "Service date is required.");
  if (amountPaid === undefined || amountPaid === null) throw new ApiError(400, "Amount paid is required.");
  if (amountPaid < 0) throw new ApiError(400, "Amount paid cannot be negative.");

  const service = await Service.findById(serviceId);
  if (!service) {
    throw new ApiError(404, "Service not found.");
  }

  const paymentStatus = amountPaid >= service.servicePrice ? "paid" : amountPaid > 0 ? "partial" : "pending";

  const record = await ServiceRecord.create({
    car: carId,
    service: serviceId,
    serviceDate: serviceDate,
    amountPaid: amountPaid,
    paymentDate: paymentDate || null,
    paymentStatus,
    notes: notes || "",
    createdBy: req.session.user.username,
  });

  const populatedRecord = await record.populate(["car", "service"]);

  res.status(201).json({
    message: "Service record created successfully.",
    data: populatedRecord,
  });
});

exports.getServiceRecords = asyncHandler(async (req, res) => {
  const { status, search } = req.query;
  const query = {};

  if (status && ["paid", "partial", "pending"].includes(status)) {
    query.paymentStatus = status;
  }

  let records = await ServiceRecord.find(query)
    .populate("car")
    .populate("service")
    .sort({ createdAt: -1 });

  if (search) {
    const normalizedSearch = search.toLowerCase();
    records = records.filter((record) => {
      const plate = record.car?.plateNumber?.toLowerCase() || "";
      const serviceName = record.service?.serviceName?.toLowerCase() || "";
      return plate.includes(normalizedSearch) || serviceName.includes(normalizedSearch);
    });
  }

  res.json({ data: records });
});

exports.getServiceRecordById = asyncHandler(async (req, res) => {
  const record = await ServiceRecord.findById(req.params.id).populate("car").populate("service");

  if (!record) {
    throw new ApiError(404, "Service record not found.");
  }

  res.json({ data: record });
});

exports.updateServiceRecord = asyncHandler(async (req, res) => {
  const payload = req.body;
  const record = await ServiceRecord.findById(req.params.id).populate("service");

  if (!record) {
    throw new ApiError(404, "Service record not found.");
  }

  let servicePrice = record.service.servicePrice;

  if (payload.carId) {
    record.car = payload.carId;
  }

  if (payload.serviceId) {
    record.service = payload.serviceId;
    const service = await Service.findById(payload.serviceId);
    if (service) {
      servicePrice = service.servicePrice;
    }
  }

  if (payload.serviceDate) {
    record.serviceDate = payload.serviceDate;
  }

  if (typeof payload.amountPaid === "number") {
    record.amountPaid = payload.amountPaid;
  }

  if (Object.prototype.hasOwnProperty.call(payload, "paymentDate")) {
    record.paymentDate = payload.paymentDate || null;
  }

  if (typeof payload.notes === "string") {
    record.notes = payload.notes;
  }

  record.paymentStatus =
    record.amountPaid >= servicePrice ? "paid" : record.amountPaid > 0 ? "partial" : "pending";

  await record.save();
  const updatedRecord = await record.populate("car").populate("service");

  res.json({
    message: "Service record updated successfully.",
    data: updatedRecord,
  });
});

exports.deleteServiceRecord = asyncHandler(async (req, res) => {
  const record = await ServiceRecord.findById(req.params.id);

  if (!record) {
    throw new ApiError(404, "Service record not found.");
  }

  await record.deleteOne();

  res.json({ message: "Service record deleted successfully." });
});

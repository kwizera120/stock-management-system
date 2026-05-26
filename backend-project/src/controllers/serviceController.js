const Service = require("../models/Service");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

exports.createService = asyncHandler(async (req, res) => {
  const { serviceCode, serviceName, servicePrice, serviceDescription } = req.body;

  // Manual Validations
  if (!serviceCode) throw new ApiError(400, "Service code is required.");
  if (!serviceName) throw new ApiError(400, "Service name is required.");
  if (servicePrice === undefined || servicePrice === null) throw new ApiError(400, "Service price is required.");
  if (servicePrice < 0) throw new ApiError(400, "Service price cannot be negative.");
  if (!serviceDescription) throw new ApiError(400, "Service description is required.");
  if (serviceDescription.length < 10) throw new ApiError(400, "Service description is too short.");

  const service = await Service.create({
    serviceCode: serviceCode.toUpperCase(),
    serviceName,
    servicePrice,
    serviceDescription,
    createdBy: req.session.user.username,
  });

  res.status(201).json({
    message: "Service created successfully.",
    data: service,
  });
});

exports.getServices = asyncHandler(async (_req, res) => {
  const services = await Service.find().sort({ createdAt: -1 });
  res.json({ data: services });
});

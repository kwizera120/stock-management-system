const Car = require("../models/Car");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

exports.createCar = asyncHandler(async (req, res) => {
  const { plateNumber, type, model, manufacturingYear, driverPhone, mechanicName } = req.body;

  // Comprehensive Manual Validations
  if (!plateNumber) throw new ApiError(400, "Plate number is required.");
  if (plateNumber.length < 5 || plateNumber.length > 12) throw new ApiError(400, "Plate number must be between 5 and 12 characters.");
  
  if (!type) throw new ApiError(400, "Car type is required.");
  if (type.length < 2) throw new ApiError(400, "Car type is too short.");

  if (!model) throw new ApiError(400, "Car model is required.");
  if (model.length < 2) throw new ApiError(400, "Car model is too short.");

  if (!manufacturingYear) throw new ApiError(400, "Manufacturing year is required.");
  const currentYear = new Date().getFullYear();
  if (manufacturingYear < 1980 || manufacturingYear > currentYear + 1) {
    throw new ApiError(400, `Manufacturing year must be between 1980 and ${currentYear + 1}.`);
  }

  if (!driverPhone) throw new ApiError(400, "Driver phone number is required.");
  const rwandaPhoneRegex = /^(07[2389][0-9]{7})|(\+2507[2389][0-9]{7})$/;
  if (!rwandaPhoneRegex.test(driverPhone)) {
    throw new ApiError(400, "Invalid Rwandan phone number. Use 07... or +2507...");
  }

  if (!mechanicName) throw new ApiError(400, "Mechanic name is required.");
  if (mechanicName.length < 3) throw new ApiError(400, "Mechanic name is too short.");

  const existingCar = await Car.findOne({ plateNumber: plateNumber.toUpperCase() });
  if (existingCar) {
    throw new ApiError(409, "A car with this plate number already exists.");
  }

  const car = await Car.create({
    plateNumber: plateNumber.toUpperCase(),
    type,
    model,
    manufacturingYear,
    driverPhone,
    mechanicName,
    createdBy: req.session.user.username,
  });

  res.status(201).json({
    message: "Car created successfully.",
    data: car,
  });
});

exports.getCars = asyncHandler(async (_req, res) => {
  const cars = await Car.find().sort({ createdAt: -1 });
  res.json({ data: cars });
});

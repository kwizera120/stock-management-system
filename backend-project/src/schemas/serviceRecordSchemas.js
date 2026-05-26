const { z } = require("zod");

exports.createServiceRecordSchema = z.object({
  carId: z.string().min(1, "Car is required."),
  serviceId: z.string().min(1, "Service is required."),
  serviceDate: z.coerce.date(),
  amountPaid: z.coerce.number().min(0),
  paymentDate: z.union([z.coerce.date(), z.literal(""), z.null()]).optional(),
  notes: z.string().optional(),
});

exports.updateServiceRecordSchema = z.object({
  carId: z.string().optional(),
  serviceId: z.string().optional(),
  serviceDate: z.coerce.date().optional(),
  amountPaid: z.coerce.number().min(0).optional(),
  paymentDate: z.union([z.coerce.date(), z.literal(""), z.null()]).optional(),
  notes: z.string().optional(),
});

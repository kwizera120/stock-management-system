const { z } = require("zod");

exports.createCarSchema = z.object({
  plateNumber: z
    .string()
    .trim()
    .regex(/^[A-Za-z0-9-]{5,12}$/, "Plate number must contain 5 to 12 letters, numbers, or dashes."),
  type: z.string().trim().min(2).max(50),
  model: z.string().trim().min(2).max(60),
  manufacturingYear: z.coerce
    .number()
    .int()
    .min(1980, "Manufacturing year must be 1980 or later.")
    .max(new Date().getFullYear() + 1, "Manufacturing year looks invalid."),
  driverPhone: z
    .string()
    .trim()
    .regex(/^\+?[0-9]{10,15}$/, "Driver phone must contain 10 to 15 digits."),
  mechanicName: z.string().trim().min(3).max(80),
});

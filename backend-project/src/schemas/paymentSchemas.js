const { z } = require("zod");

exports.createPaymentSchema = z.object({
  serviceRecordId: z.string().min(1, "Service record is required."),
  paymentDate: z.coerce.date(),
  receivedBy: z.string().min(1, "Received by is required."),
  amount: z.coerce.number().min(0),
  notes: z.string().optional(),
});

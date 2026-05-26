const { z } = require("zod");

exports.createServiceSchema = z.object({
  serviceCode: z.string().trim().min(1, "Service code is required."),
  serviceName: z.string().trim().min(1, "Service name is required."),
  servicePrice: z.coerce.number().min(0, "Service price is required."),
  serviceDescription: z.string().trim().min(1, "Description is required."),
});

const { z } = require("zod");

exports.loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(4, "Username must be at least 4 characters.")
    .max(30, "Username cannot exceed 30 characters."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(64, "Password cannot exceed 64 characters."),
});

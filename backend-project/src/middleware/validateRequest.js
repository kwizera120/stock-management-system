const ApiError = require("../utils/ApiError");

function validateRequest(schema, target = "body") {
  return (req, _res, next) => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      return next(
        new ApiError(
          400,
          "Validation failed.",
          result.error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message,
          }))
        )
      );
    }

    req.validatedBody = result.data;
    next();
  };
}

module.exports = validateRequest;

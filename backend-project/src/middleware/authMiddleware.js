const ApiError = require("../utils/ApiError");

exports.requireAuth = (req, _res, next) => {
  if (!req.session?.user) {
    return next(new ApiError(401, "Authentication required."));
  }

  next();
};

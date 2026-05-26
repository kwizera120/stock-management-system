const bcrypt = require("bcryptjs");

const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const sanitizeUser = (user) => ({
  id: user._id,
  username: user.username,
  fullName: user.fullName,
  role: user.role,
});

exports.login = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  // Simple validations
  if (!username || !password) {
    throw new ApiError(400, "Username and password are required.");
  }

  const user = await User.findOne({ username: username.toLowerCase() });

  if (!user) {
    throw new ApiError(401, "Invalid username or password.");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid username or password.");
  }

  req.session.user = sanitizeUser(user);

  res.json({
    message: "Login successful.",
    user: sanitizeUser(user),
  });
});

exports.logout = asyncHandler(async (req, res) => {
  req.session.destroy(() => {
    res.clearCookie(process.env.SESSION_NAME || "smartpark.sid");
    res.json({ message: "Logged out successfully." });
  });
});

exports.me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.session.user.id).select("-password");
  if (!user) {
    throw new ApiError(401, "Session is no longer valid.");
  }

  res.json({ user: sanitizeUser(user) });
});

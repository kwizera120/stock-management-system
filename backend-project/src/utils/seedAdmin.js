const bcrypt = require("bcryptjs");

const User = require("../models/User");

async function seedAdminUser() {
  const username = (process.env.ADMIN_USERNAME || "admin").toLowerCase();
  const existingUser = await User.findOne({ username });

  if (existingUser) {
    return existingUser;
  }

  const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || "Admin@12345", 12);

  const user = await User.create({
    username,
    fullName: "SmartPark Manager",
    password: hashedPassword,
    role: "manager",
  });

  console.log(`Seeded default admin user: ${user.username}`);
  return user;
}

module.exports = { seedAdminUser };

if (require.main === module) {
  require("dotenv").config();
  const connectDatabase = require("../config/db");

  connectDatabase()
    .then(() => seedAdminUser())
    .then(() => process.exit(0))
    .catch((error) => {
      console.error("Failed to seed admin user:", error);
      process.exit(1);
    });
}

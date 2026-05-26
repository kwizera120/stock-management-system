require("dotenv").config();
const app = require("./src/app");
const connectDatabase = require("./src/config/db");
const { seedAdminUser } = require("./src/utils/seedAdmin");

const port = Number(process.env.PORT || 5000);

async function bootstrap() {
  await connectDatabase();
  await seedAdminUser();

  app.listen(port, () => {
    console.log(`CRPMS backend running on port ${port}`);
  });
}

bootstrap().catch((error) => {
  console.error("Failed to start backend:", error);
  process.exit(1);
});

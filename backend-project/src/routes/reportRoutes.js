const express = require("express");

const {
  getServiceBill,
  getDailyPaymentsReport,
  getDashboardSummary,
} = require("../controllers/reportController");
const { requireAuth } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(requireAuth);
router.get("/dashboard-summary", getDashboardSummary);
router.get("/service-bill/:id", getServiceBill);
router.get("/daily-payments", getDailyPaymentsReport);

module.exports = router;

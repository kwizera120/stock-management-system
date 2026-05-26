const express = require("express");

const { createPayment, getPayments } = require("../controllers/paymentController");
const { requireAuth } = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");
const { createPaymentSchema } = require("../schemas/paymentSchemas");

const router = express.Router();

router.use(requireAuth);

router.route("/").post(createPayment).get(getPayments);

module.exports = router;

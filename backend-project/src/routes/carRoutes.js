const express = require("express");

const { createCar, getCars } = require("../controllers/carController");
const { requireAuth } = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");
const { createCarSchema } = require("../schemas/carSchemas");

const router = express.Router();

router.use(requireAuth);
router.route("/").post(createCar).get(getCars);

module.exports = router;

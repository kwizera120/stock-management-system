const express = require("express");

const { createService, getServices } = require("../controllers/serviceController");
const { requireAuth } = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");
const { createServiceSchema } = require("../schemas/serviceSchemas");

const router = express.Router();

router.use(requireAuth);
router.route("/").post(createService).get(getServices);

module.exports = router;

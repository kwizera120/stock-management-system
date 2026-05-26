const express = require("express");

const {
  createServiceRecord,
  getServiceRecords,
  getServiceRecordById,
  updateServiceRecord,
  deleteServiceRecord,
} = require("../controllers/serviceRecordController");
const { requireAuth } = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");
const { createServiceRecordSchema, updateServiceRecordSchema } = require("../schemas/serviceRecordSchemas");

const router = express.Router();

router.use(requireAuth);

router.route("/").post(createServiceRecord).get(getServiceRecords);

router
  .route("/:id")
  .get(getServiceRecordById)
  .patch(updateServiceRecord)
  .delete(deleteServiceRecord);

module.exports = router;

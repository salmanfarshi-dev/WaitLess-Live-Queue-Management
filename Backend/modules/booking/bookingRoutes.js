const express = require("express");
const router = express.Router();

const { protect } = require("../../middlewares/authMiddleware");

const {
  createAppointment,
  cancelAppointment,
  getMyAppointments,
  getAppointmentDetails,
} = require("./appointmentController");

router.use(protect);

// Patient appointments
router.get("/my", getMyAppointments);
router.get("/:id", getAppointmentDetails);

// Create appointment
router.post("/", createAppointment);

// Cancel appointment
router.patch("/:id/cancel", cancelAppointment);

module.exports = router;
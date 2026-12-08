const mongoose = require("mongoose");
const DoctorProfile = require("./DoctorProfile");
const DoctorSchedule = require("./DoctorSchedule");

// Create Doctor Schedule
const createDoctorSchedule = async (req, res) => {
  try {
    const {
      doctorProfileId,
      day,
      startTime,
      endTime,
      slotDuration,
      maxPatients,
    } = req.body;

    if (!doctorProfileId || !day || !startTime || !endTime) {
      return res.status(400).json({
        success: false,
        message: "Please provide doctor, day, start time, and end time.",
      });
    }

    if (!mongoose.isValidObjectId(doctorProfileId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid doctor profile ID.",
      });
    }

    if (!req.user.hospitalId) {
      return res.status(400).json({
        success: false,
        message: "Your account is not assigned to a hospital.",
      });
    }

    const doctor = await DoctorProfile.findOne({
      _id: doctorProfileId,
      hospitalId: req.user.hospitalId,
    });

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor profile not found in your hospital.",
      });
    }

    const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

    if (!timePattern.test(startTime) || !timePattern.test(endTime)) {
      return res.status(400).json({
        success: false,
        message: "Time must use 24-hour HH:mm format.",
      });
    }

    if (startTime >= endTime) {
      return res.status(400).json({
        success: false,
        message: "End time must be later than start time.",
      });
    }

    const duration = Number(slotDuration ?? 15);
    const patientLimit = Number(maxPatients ?? 20);

    if (!Number.isInteger(duration) || duration < 5) {
      return res.status(400).json({
        success: false,
        message: "Slot duration must be an integer of at least 5 minutes.",
      });
    }

    if (!Number.isInteger(patientLimit) || patientLimit < 1) {
      return res.status(400).json({
        success: false,
        message: "Maximum patients must be a positive integer.",
      });
    }

    const existingSchedule = await DoctorSchedule.findOne({
      doctorProfileId,
      day,
      hospitalId: req.user.hospitalId,
    });

    if (existingSchedule) {
      return res.status(409).json({
        success: false,
        message: "Schedule already exists for this doctor on this day.",
      });
    }

    const schedule = await DoctorSchedule.create({
      doctorProfileId,
      hospitalId: req.user.hospitalId,
      day,
      startTime,
      endTime,
      slotDuration: duration,
      maxPatients: patientLimit,
    });

    return res.status(201).json({
      success: true,
      message: "Doctor schedule created successfully.",
      data: schedule,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Schedule already exists for this doctor on this day.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create doctor schedule.",
      error: error.message,
    });
  }
};

// Get Doctor Schedules
const getDoctorSchedules = async (req, res) => {
  try {
    const { doctorProfileId } = req.params;

    if (!mongoose.isValidObjectId(doctorProfileId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid doctor profile ID.",
      });
    }

    if (!req.user.hospitalId) {
      return res.status(400).json({
        success: false,
        message: "Your account is not assigned to a hospital.",
      });
    }

    const doctor = await DoctorProfile.findOne({
      _id: doctorProfileId,
      hospitalId: req.user.hospitalId,
    });

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor profile not found in your hospital.",
      });
    }

    const schedules = await DoctorSchedule.find({
      doctorProfileId,
      hospitalId: req.user.hospitalId,
    }).sort({ day: 1, startTime: 1 });

    return res.status(200).json({
      success: true,
      count: schedules.length,
      data: schedules,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch doctor schedules.",
      error: error.message,
    });
  }
};

module.exports = {
  createDoctorSchedule,
  getDoctorSchedules,
};

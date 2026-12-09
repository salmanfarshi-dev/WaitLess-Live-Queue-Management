const mongoose = require("mongoose");
const DoctorProfile = require("./DoctorProfile");
const DoctorSchedule = require("./DoctorSchedule");

const DAYS = [
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];

const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

// Create Doctor Schedule
const createDoctorSchedule = async (req, res) => {
  try {
    const {
      doctorProfileId,
      day,
      startTime,
      endTime,
      slotDuration = 15,
      maxPatients = 20,
    } = req.body;

    if (!doctorProfileId || !day || !startTime || !endTime) {
      return res.status(400).json({
        success: false,
        message: "Please provide doctor, day, start time, and end time.",
      });
    }

    if (!mongoose.isValidObjectId(doctorProfileId) || !req.user.hospitalId) {
      return res.status(400).json({
        success: false,
        message: "Invalid doctor profile or hospital assignment.",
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

    if (!DAYS.includes(day)) {
      return res.status(400).json({
        success: false,
        message: "Invalid schedule day.",
      });
    }

    if (
      !timePattern.test(startTime) ||
      !timePattern.test(endTime) ||
      startTime >= endTime
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid time range in HH:mm format.",
      });
    }

    const duration = Number(slotDuration);
    const patientLimit = Number(maxPatients);

    if (!Number.isInteger(duration) || duration < 5) {
      return res.status(400).json({
        success: false,
        message: "Slot duration must be at least 5 minutes.",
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

// Update Doctor Schedule
const updateDoctorSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    const { day, startTime, endTime, slotDuration, maxPatients, isActive } =
      req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid schedule ID.",
      });
    }

    const schedule = await DoctorSchedule.findOne({
      _id: id,
      hospitalId: req.user.hospitalId,
    });

    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: "Doctor schedule not found.",
      });
    }

    if (day !== undefined && !DAYS.includes(day)) {
      return res.status(400).json({
        success: false,
        message: "Invalid schedule day.",
      });
    }

    const newStartTime = startTime ?? schedule.startTime;
    const newEndTime = endTime ?? schedule.endTime;

    if (
      !timePattern.test(newStartTime) ||
      !timePattern.test(newEndTime) ||
      newStartTime >= newEndTime
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid time range in HH:mm format.",
      });
    }

    const newDuration =
      slotDuration !== undefined ? Number(slotDuration) : schedule.slotDuration;

    const newPatientLimit =
      maxPatients !== undefined ? Number(maxPatients) : schedule.maxPatients;

    if (!Number.isInteger(newDuration) || newDuration < 5) {
      return res.status(400).json({
        success: false,
        message: "Slot duration must be at least 5 minutes.",
      });
    }

    if (!Number.isInteger(newPatientLimit) || newPatientLimit < 1) {
      return res.status(400).json({
        success: false,
        message: "Maximum patients must be a positive integer.",
      });
    }

    if (isActive !== undefined && typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isActive must be a boolean value.",
      });
    }

    const newDay = day ?? schedule.day;

    const duplicateSchedule = await DoctorSchedule.findOne({
      _id: { $ne: id },
      doctorProfileId: schedule.doctorProfileId,
      hospitalId: req.user.hospitalId,
      day: newDay,
    });

    if (duplicateSchedule) {
      return res.status(409).json({
        success: false,
        message: "Schedule already exists for this doctor on this day.",
      });
    }

    schedule.day = newDay;
    schedule.startTime = newStartTime;
    schedule.endTime = newEndTime;
    schedule.slotDuration = newDuration;
    schedule.maxPatients = newPatientLimit;

    if (isActive !== undefined) {
      schedule.isActive = isActive;
    }

    await schedule.save();

    return res.status(200).json({
      success: true,
      message: "Doctor schedule updated successfully.",
      data: schedule,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update doctor schedule.",
      error: error.message,
    });
  }
};

// Delete Doctor Schedule
const deleteDoctorSchedule = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid schedule ID.",
      });
    }

    const schedule = await DoctorSchedule.findOneAndDelete({
      _id: id,
      hospitalId: req.user.hospitalId,
    });

    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: "Doctor schedule not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Doctor schedule deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete doctor schedule.",
      error: error.message,
    });
  }
};

module.exports = {
  createDoctorSchedule,
  getDoctorSchedules,
  updateDoctorSchedule,
  deleteDoctorSchedule,
};

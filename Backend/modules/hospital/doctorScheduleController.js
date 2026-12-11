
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

// Check whether a doctor's active schedule overlaps
const hasScheduleOverlap = async ({
  doctorProfileId,
  hospitalId,
  day,
  startTime,
  endTime,
  excludeId = null,
}) => {
  const query = {
    doctorProfileId,
    hospitalId,
    day,
    isActive: true,
    startTime: { $lt: endTime },
    endTime: { $gt: startTime },
  };

  if (excludeId) {
    query._id = { $ne: excludeId };
  }

  return DoctorSchedule.exists(query);
};

// Create Doctor Schedule
const createDoctorSchedule = async (req, res) => {
  try {
    const {
      doctorProfileId,
      day,
      shiftName,
      startTime,
      endTime,
      slotDuration = 15,
      maxPatients = 20,
    } = req.body;

    if (
      !doctorProfileId ||
      !day ||
      !shiftName ||
      !startTime ||
      !endTime
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide doctor, day, shift name, start time, and end time.",
      });
    }

    if (
      !mongoose.isValidObjectId(doctorProfileId) ||
      !req.user.hospitalId
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid doctor profile or hospital assignment.",
      });
    }

    if (
      typeof shiftName !== "string" ||
      !shiftName.trim() ||
      shiftName.trim().length > 50
    ) {
      return res.status(400).json({
        success: false,
        message: "Shift name must be between 1 and 50 characters.",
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
      typeof startTime !== "string" ||
      typeof endTime !== "string" ||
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

    const overlap = await hasScheduleOverlap({
      doctorProfileId,
      hospitalId: req.user.hospitalId,
      day,
      startTime,
      endTime,
    });

    if (overlap) {
      return res.status(409).json({
        success: false,
        message: "This schedule overlaps with another active shift.",
      });
    }

    const schedule = await DoctorSchedule.create({
      doctorProfileId,
      hospitalId: req.user.hospitalId,
      day,
      shiftName: shiftName.trim(),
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
        message: "This shift name already exists for this doctor on this day.",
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

    const {
      day,
      shiftName,
      startTime,
      endTime,
      slotDuration,
      maxPatients,
      isActive,
    } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid schedule ID.",
      });
    }

    if (!req.user.hospitalId) {
      return res.status(400).json({
        success: false,
        message: "Your account is not assigned to a hospital.",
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

    const newDay = day ?? schedule.day;
    const newShiftName = shiftName ?? schedule.shiftName;
    const newStartTime = startTime ?? schedule.startTime;
    const newEndTime = endTime ?? schedule.endTime;

    const newDuration =
      slotDuration !== undefined
        ? Number(slotDuration)
        : schedule.slotDuration;

    const newPatientLimit =
      maxPatients !== undefined
        ? Number(maxPatients)
        : schedule.maxPatients;

    const newIsActive = isActive ?? schedule.isActive;

    if (!DAYS.includes(newDay)) {
      return res.status(400).json({
        success: false,
        message: "Invalid schedule day.",
      });
    }

    if (
      typeof newShiftName !== "string" ||
      !newShiftName.trim() ||
      newShiftName.trim().length > 50
    ) {
      return res.status(400).json({
        success: false,
        message: "Shift name must be between 1 and 50 characters.",
      });
    }

    if (
      typeof newStartTime !== "string" ||
      typeof newEndTime !== "string" ||
      !timePattern.test(newStartTime) ||
      !timePattern.test(newEndTime) ||
      newStartTime >= newEndTime
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid time range in HH:mm format.",
      });
    }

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

    if (typeof newIsActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isActive must be a boolean value.",
      });
    }

    // Check overlapping shifts only when the updated schedule is active
    if (newIsActive) {
      const overlap = await hasScheduleOverlap({
        doctorProfileId: schedule.doctorProfileId,
        hospitalId: req.user.hospitalId,
        day: newDay,
        startTime: newStartTime,
        endTime: newEndTime,
        excludeId: id,
      });

      if (overlap) {
        return res.status(409).json({
          success: false,
          message: "This schedule overlaps with another active shift.",
        });
      }
    }

    schedule.day = newDay;
    schedule.shiftName = newShiftName.trim();
    schedule.startTime = newStartTime;
    schedule.endTime = newEndTime;
    schedule.slotDuration = newDuration;
    schedule.maxPatients = newPatientLimit;
    schedule.isActive = newIsActive;

    await schedule.save();

    return res.status(200).json({
      success: true,
      message: "Doctor schedule updated successfully.",
      data: schedule,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This shift name already exists for this doctor on this day.",
      });
    }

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


const mongoose = require("mongoose");

const doctorScheduleSchema = new mongoose.Schema(
  {
    doctorProfileId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DoctorProfile",
      required: true,
    },

    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      required: true,
    },

    day: {
      type: String,
      required: true,
      enum: [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],
    },

    shiftName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },

    startTime: {
      type: String,
      required: true,
      match: /^([01]\d|2[0-3]):[0-5]\d$/,
    },

    endTime: {
      type: String,
      required: true,
      match: /^([01]\d|2[0-3]):[0-5]\d$/,
    },

    slotDuration: {
      type: Number,
      required: true,
      min: 5,
      default: 15,
    },

    maxPatients: {
      type: Number,
      required: true,
      min: 1,
      default: 20,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

// Prevent duplicate shift names for the same doctor and day
doctorScheduleSchema.index(
  {
    hospitalId: 1,
    doctorProfileId: 1,
    day: 1,
    shiftName: 1,
  },
  {
    unique: true,
  },
);

// Improve doctor schedule queries
doctorScheduleSchema.index({
  hospitalId: 1,
  doctorProfileId: 1,
  day: 1,
  isActive: 1,
});

const DoctorSchedule = mongoose.model(
  "DoctorSchedule",
  doctorScheduleSchema,
);

module.exports = DoctorSchedule;

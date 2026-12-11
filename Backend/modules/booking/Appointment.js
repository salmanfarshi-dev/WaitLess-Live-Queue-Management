const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      required: true,
    },

    doctorProfileId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DoctorProfile",
      required: true,
    },

    departmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },

    scheduleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DoctorSchedule",
      required: true,
    },

    appointmentDate: {
      type: Date,
      required: true,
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

    tokenNumber: {
      type: Number,
      min: 1,
    },

    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "completed", "no_show"],
      default: "pending",
    },

    patientNote: {
      type: String,
      default: "",
      trim: true,
      maxlength: 500,
    },

    consultationFee: {
      type: Number,
      min: 0,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

// Efficient hospital, doctor and date queries
appointmentSchema.index({
  hospitalId: 1,
  doctorProfileId: 1,
  appointmentDate: 1,
});

// Patient appointment history
appointmentSchema.index({
  patientId: 1,
  appointmentDate: -1,
});

// Prevent duplicate queue token numbers for a doctor on a date
appointmentSchema.index(
  {
    hospitalId: 1,
    doctorProfileId: 1,
    appointmentDate: 1,
    tokenNumber: 1,
  },
  {
    unique: true,
    partialFilterExpression: {
      tokenNumber: { $type: "number" },
      status: { $in: ["pending", "confirmed"] },
    },
  },
);

const Appointment = mongoose.model("Appointment", appointmentSchema);

module.exports = Appointment;

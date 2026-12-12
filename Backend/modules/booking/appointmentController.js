const mongoose = require("mongoose");

const User = require("../auth/User");
const Hospital = require("../hospital/Hospital");
const Department = require("../hospital/Department");
const DoctorProfile = require("../hospital/DoctorProfile");
const DoctorSchedule = require("../hospital/DoctorSchedule");
const Appointment = require("./Appointment");

// Convert HH:mm to minutes
const toMinutes = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

// Book appointment
const createAppointment = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const {
      hospitalId,
      doctorProfileId,
      scheduleId,
      appointmentDate,
      startTime,
      patientNote,
    } = req.body;

    if (
      !hospitalId ||
      !doctorProfileId ||
      !scheduleId ||
      !appointmentDate ||
      !startTime
    ) {
      return res.status(400).json({
        success: false,
        message: "All required booking fields must be provided",
      });
    }

    const ids = [hospitalId, doctorProfileId, scheduleId];

    if (!ids.every((id) => mongoose.Types.ObjectId.isValid(id))) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking reference ID",
      });
    }

    if (
      typeof startTime !== "string" ||
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(startTime)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid start time",
      });
    }

    const date = new Date(appointmentDate);

    if (
      Number.isNaN(date.getTime()) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(appointmentDate) ||
      date.toISOString().slice(0, 10) !== appointmentDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment date",
      });
    }

    const today = new Date();
    const todayDate = new Date(
      Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()),
    );

    if (date < todayDate) {
      return res.status(400).json({
        success: false,
        message: "Past appointment dates are not allowed",
      });
    }

    if (patientNote && typeof patientNote !== "string") {
      return res.status(400).json({
        success: false,
        message: "Patient note must be a string",
      });
    }

    const patientId = req.user._id;

    await session.withTransaction(async () => {
      const patient = await User.findOne({
        _id: patientId,
        role: "patient",
        isActive: true,
        isEmailVerified: true,
      }).session(session);

      if (!patient) {
        throw new Error("PATIENT_NOT_ELIGIBLE");
      }

      const hospital = await Hospital.findOne({
        _id: hospitalId,
        status: "active",
      }).session(session);

      if (!hospital) {
        throw new Error("HOSPITAL_NOT_AVAILABLE");
      }

      const doctorProfile = await DoctorProfile.findOne({
        _id: doctorProfileId,
        hospitalId,
        isAvailable: true,
      }).session(session);

      if (!doctorProfile) {
        throw new Error("DOCTOR_NOT_AVAILABLE");
      }

      const doctorUser = await User.findOne({
        _id: doctorProfile.userId,
        role: "doctor",
        hospitalId,
        isActive: true,
      }).session(session);

      if (!doctorUser) {
        throw new Error("DOCTOR_NOT_AVAILABLE");
      }

      const department = await Department.findOne({
        _id: doctorProfile.departmentId,
        hospitalId,
        isActive: true,
      }).session(session);

      if (!department) {
        throw new Error("DEPARTMENT_NOT_AVAILABLE");
      }

      const day = date.toLocaleDateString("en-US", {
        weekday: "long",
        timeZone: "UTC",
      });

      if (!doctorProfile.availableDays.includes(day)) {
        throw new Error("DOCTOR_NOT_AVAILABLE_ON_DAY");
      }

      const schedule = await DoctorSchedule.findOne({
        _id: scheduleId,
        doctorProfileId,
        hospitalId,
        day,
        isActive: true,
      }).session(session);

      if (!schedule) {
        throw new Error("SCHEDULE_NOT_AVAILABLE");
      }

      const slotStart = toMinutes(startTime);
      const scheduleStart = toMinutes(schedule.startTime);
      const scheduleEnd = toMinutes(schedule.endTime);

      if (
        slotStart < scheduleStart ||
        slotStart + schedule.slotDuration > scheduleEnd ||
        (slotStart - scheduleStart) % schedule.slotDuration !== 0
      ) {
        throw new Error("INVALID_TIME_SLOT");
      }

      const endTime = `${String(
        Math.floor((slotStart + schedule.slotDuration) / 60),
      ).padStart(2, "0")}:${String(
        (slotStart + schedule.slotDuration) % 60,
      ).padStart(2, "0")}`;

      const existingBooking = await Appointment.findOne({
        patientId,
        doctorProfileId,
        appointmentDate: date,
        status: { $in: ["pending", "confirmed"] },
      }).session(session);

      if (existingBooking) {
        throw new Error("DUPLICATE_BOOKING");
      }

      // Create a write conflict for concurrent bookings on this schedule.
      const lockedSchedule = await DoctorSchedule.findOneAndUpdate(
        {
          _id: scheduleId,
          isActive: true,
        },
        {
          $inc: { __v: 1 },
        },
        {
          new: true,
          session,
        },
      );

      if (!lockedSchedule) {
        throw new Error("SCHEDULE_NOT_AVAILABLE");
      }

      const bookedCount = await Appointment.countDocuments({
        scheduleId,
        appointmentDate: date,
        startTime,
        status: { $in: ["pending", "confirmed"] },
      }).session(session);

      if (bookedCount >= schedule.maxPatients) {
        throw new Error("SLOT_FULL");
      }

      const lastAppointment = await Appointment.findOne({
        hospitalId,
        doctorProfileId,
        appointmentDate: date,
      })
        .sort({ tokenNumber: -1 })
        .select("tokenNumber")
        .session(session);

      const tokenNumber = (lastAppointment?.tokenNumber || 0) + 1;

      const appointment = await Appointment.create(
        [
          {
            patientId,
            hospitalId,
            doctorProfileId,
            departmentId: department._id,
            scheduleId,
            appointmentDate: date,
            startTime,
            endTime,
            tokenNumber,
            status: "confirmed",
            patientNote: patientNote?.trim() || "",
            consultationFee: doctorProfile.consultationFee,
          },
        ],
        { session },
      );

      return appointment[0];
    });

    const appointment = await Appointment.findOne({
      patientId,
      doctorProfileId,
      scheduleId,
      appointmentDate: date,
      startTime,
      status: "confirmed",
    })
      .sort({ createdAt: -1 })
      .populate("hospitalId", "name address phone")
      .populate({
        path: "doctorProfileId",
        populate: {
          path: "userId",
          select: "name",
        },
      })
      .populate("departmentId", "name");

    return res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      appointment,
    });
  } catch (error) {
    const errors = {
      PATIENT_NOT_ELIGIBLE: [
        403,
        "Patient account is not eligible for booking",
      ],
      HOSPITAL_NOT_AVAILABLE: [404, "Hospital is not available"],
      DOCTOR_NOT_AVAILABLE: [404, "Doctor is not available"],
      DEPARTMENT_NOT_AVAILABLE: [404, "Department is not available"],
      DOCTOR_NOT_AVAILABLE_ON_DAY: [400, "Doctor is not available on this day"],
      SCHEDULE_NOT_AVAILABLE: [404, "Doctor schedule is not available"],
      INVALID_TIME_SLOT: [400, "Selected time slot is invalid"],
      DUPLICATE_BOOKING: [
        409,
        "You already have an appointment with this doctor on this date",
      ],
      SLOT_FULL: [409, "Selected time slot is full"],
    };

    if (errors[error.message]) {
      const [status, message] = errors[error.message];

      return res.status(status).json({
        success: false,
        message,
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Queue token conflict. Please try again",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to book appointment",
      error: error.message,
    });
  } finally {
    await session.endSession();
  }
};


// Get logged-in patient's appointment history
const getMyAppointments = async (req, res) => {
  try {
    const {
      status,
      page = 1,
      limit = 10,
      type = "all",
    } = req.query;

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (
      !Number.isInteger(pageNumber) ||
      pageNumber < 1 ||
      !Number.isInteger(limitNumber) ||
      limitNumber < 1 ||
      limitNumber > 50
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid pagination values",
      });
    }

    const allowedStatuses = [
      "pending",
      "confirmed",
      "cancelled",
      "completed",
      "no_show",
    ];

    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment status",
      });
    }

    if (!["all", "upcoming", "past"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment type",
      });
    }

    const filter = {
      patientId: req.user._id,
    };

    if (status) {
      filter.status = status;
    }

    const today = new Date();
    const todayDate = new Date(
      Date.UTC(
        today.getUTCFullYear(),
        today.getUTCMonth(),
        today.getUTCDate(),
      ),
    );

    if (type === "upcoming") {
      filter.appointmentDate = { $gte: todayDate };
      filter.status = {
        $in: ["pending", "confirmed"],
      };
    }

    if (type === "past") {
      filter.appointmentDate = { $lt: todayDate };
    }

    const skip = (pageNumber - 1) * limitNumber;

    const [appointments, total] = await Promise.all([
      Appointment.find(filter)
        .populate("hospitalId", "name address phone logo")
        .populate({
          path: "doctorProfileId",
          select: "specialization consultationFee",
          populate: {
            path: "userId",
            select: "name avatar",
          },
        })
        .populate("departmentId", "name")
        .sort({ appointmentDate: -1, startTime: -1 })
        .skip(skip)
        .limit(limitNumber),

      Appointment.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      count: appointments.length,
      total,
      pagination: {
        currentPage: pageNumber,
        totalPages: Math.ceil(total / limitNumber),
        limit: limitNumber,
      },
      appointments,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch appointment history",
      error: error.message,
    });
  }
};



const getAppointmentDetails = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID",
      });
    }

    const appointment = await Appointment.findOne({
      _id: id,
      patientId: req.user._id,
    })
      .populate("hospitalId", "name address phone logo")
      .populate({
        path: "doctorProfileId",
        select: "specialization qualifications experience consultationFee",
        populate: {
          path: "userId",
          select: "name avatar",
        },
      })
      .populate("departmentId", "name description")
      .populate("scheduleId", "day shiftName startTime endTime");

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    return res.status(200).json({
      success: true,
      appointment,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch appointment details",
      error: error.message,
    });
  }
};


// Cancel appointment
const cancelAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID",
      });
    }

    const appointment = await Appointment.findOne({
      _id: id,
      patientId: req.user._id,
      status: { $in: ["pending", "confirmed"] },
    });

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Active appointment not found",
      });
    }

    appointment.status = "cancelled";
    await appointment.save();

    return res.status(200).json({
      success: true,
      message: "Appointment cancelled successfully",
      appointment,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to cancel appointment",
      error: error.message,
    });
  }
};

module.exports = {
  createAppointment,
  cancelAppointment,getMyAppointments,getAppointmentDetails
};

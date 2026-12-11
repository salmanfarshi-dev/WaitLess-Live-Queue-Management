const mongoose = require("mongoose");

const Hospital = require("./Hospital");
const User = require("../auth/User");
const DoctorProfile = require("./DoctorProfile");
const Department = require("./Department");
const DoctorSchedule = require("./DoctorSchedule");

// Get public doctors
const getPublicDoctors = async (req, res) => {
  try {
    const { hospitalId, departmentId, search } = req.query;

    const profileFilter = {
      isAvailable: true,
    };

    if (hospitalId) {
      if (!mongoose.Types.ObjectId.isValid(hospitalId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid hospital ID",
        });
      }

      profileFilter.hospitalId = hospitalId;
    }

    if (departmentId) {
      if (!mongoose.Types.ObjectId.isValid(departmentId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid department ID",
        });
      }

      profileFilter.departmentId = departmentId;
    }

    const profiles = await DoctorProfile.find(profileFilter)
      .populate({
        path: "userId",
        select: "name email avatar",
        match: {
          isActive: true,
          role: "doctor",
        },
      })
      .populate({
        path: "departmentId",
        select: "name",
        match: {
          isActive: true,
        },
      })
      .populate({
        path: "hospitalId",
        select: "name slug address phone logo",
        match: {
          status: "active",
        },
      })
      .sort({ createdAt: -1 });

    let doctors = profiles.filter(
      (profile) => profile.userId && profile.departmentId && profile.hospitalId,
    );

    if (search && search.trim()) {
      const searchText = search.trim().toLowerCase();

      doctors = doctors.filter((profile) => {
        const name = profile.userId.name.toLowerCase();
        const specialization = profile.specialization.toLowerCase();
        const department = profile.departmentId.name.toLowerCase();

        return (
          name.includes(searchText) ||
          specialization.includes(searchText) ||
          department.includes(searchText)
        );
      });
    }

    return res.status(200).json({
      success: true,
      count: doctors.length,
      doctors,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch doctors",
      error: error.message,
    });
  }
};

// Generate time slots from a doctor's schedule
const generateTimeSlots = ({
  startTime,
  endTime,
  slotDuration,
  maxPatients,
}) => {
  const slots = [];

  const toMinutes = (time) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  };

  const toTimeString = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return `${String(hours).padStart(2, "0")}:${String(
      remainingMinutes,
    ).padStart(2, "0")}`;
  };

  const start = toMinutes(startTime);
  const end = toMinutes(endTime);

  for (
    let current = start;
    current + slotDuration <= end;
    current += slotDuration
  ) {
    slots.push({
      startTime: toTimeString(current),
      endTime: toTimeString(current + slotDuration),
      capacity: maxPatients,
    });
  }

  return slots;
};

// Get doctor's availability for a selected day
const getDoctorAvailability = async (req, res) => {
  try {
    const { doctorProfileId } = req.params;
    const { day } = req.query;

    if (!mongoose.Types.ObjectId.isValid(doctorProfileId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid doctor profile ID",
      });
    }

    const validDays = [
      "Saturday",
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
    ];

    if (day && !validDays.includes(day)) {
      return res.status(400).json({
        success: false,
        message: "Invalid day",
      });
    }

    const doctorProfile = await DoctorProfile.findOne({
      _id: doctorProfileId,
      isAvailable: true,
    })
      .populate({
        path: "userId",
        select: "name avatar",
        match: {
          isActive: true,
          role: "doctor",
        },
      })
      .populate({
        path: "departmentId",
        select: "name",
        match: {
          isActive: true,
        },
      })
      .populate({
        path: "hospitalId",
        select: "name slug address phone",
        match: {
          status: "active",
        },
      });

    if (
      !doctorProfile ||
      !doctorProfile.userId ||
      !doctorProfile.departmentId ||
      !doctorProfile.hospitalId
    ) {
      return res.status(404).json({
        success: false,
        message: "Available doctor not found",
      });
    }

    const scheduleFilter = {
      doctorProfileId: doctorProfile._id,
      hospitalId: doctorProfile.hospitalId._id,
      isActive: true,
    };

    if (day) {
      scheduleFilter.day = day;
    }

    const schedules = await DoctorSchedule.find(scheduleFilter).sort({
      day: 1,
      startTime: 1,
    });

    const availability = schedules.map((schedule) => ({
      scheduleId: schedule._id,
      day: schedule.day,
      shiftName: schedule.shiftName,
      startTime: schedule.startTime,
      endTime: schedule.endTime,
      slotDuration: schedule.slotDuration,
      maxPatients: schedule.maxPatients,
      slots: generateTimeSlots({
        startTime: schedule.startTime,
        endTime: schedule.endTime,
        slotDuration: schedule.slotDuration,
        maxPatients: schedule.maxPatients,
      }),
    }));

    return res.status(200).json({
      success: true,
      doctor: {
        _id: doctorProfile._id,
        user: doctorProfile.userId,
        specialization: doctorProfile.specialization,
        qualifications: doctorProfile.qualifications,
        experience: doctorProfile.experience,
        consultationFee: doctorProfile.consultationFee,
        department: doctorProfile.departmentId,
        hospital: doctorProfile.hospitalId,
      },
      count: availability.length,
      availability,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch doctor availability",
      error: error.message,
    });
  }
};

module.exports = {
  getPublicDoctors,
  getDoctorAvailability,
};

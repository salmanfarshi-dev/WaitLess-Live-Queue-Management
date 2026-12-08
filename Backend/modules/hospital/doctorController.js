const mongoose = require("mongoose");
const User = require("../auth/User");
const Department = require("./Department");
const DoctorProfile = require("./DoctorProfile");

// Create Doctor Profile
const createDoctorProfile = async (req, res) => {
  try {
    const {
      userId,
      departmentId,
      specialization,
      qualifications,
      experience,
      consultationFee,
      bio,
      availableDays,
    } = req.body;

    if (
      !userId ||
      !departmentId ||
      typeof specialization !== "string" ||
      !specialization.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide doctor, department, and specialization.",
      });
    }

    if (
      !mongoose.isValidObjectId(userId) ||
      !mongoose.isValidObjectId(departmentId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid doctor or department ID.",
      });
    }

    if (!req.user.hospitalId) {
      return res.status(400).json({
        success: false,
        message: "Your account is not assigned to a hospital.",
      });
    }

    const doctor = await User.findOne({
      _id: userId,
      hospitalId: req.user.hospitalId,
      role: "doctor",
    });

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found in your hospital.",
      });
    }

    const department = await Department.findOne({
      _id: departmentId,
      hospitalId: req.user.hospitalId,
      isActive: true,
    });

    if (!department) {
      return res.status(404).json({
        success: false,
        message: "Active department not found in your hospital.",
      });
    }

    const existingProfile = await DoctorProfile.findOne({ userId });

    if (existingProfile) {
      return res.status(409).json({
        success: false,
        message: "Doctor profile already exists.",
      });
    }

    if (
      experience !== undefined &&
      (!Number.isFinite(Number(experience)) || Number(experience) < 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Experience must be a valid non-negative number.",
      });
    }

    if (
      consultationFee !== undefined &&
      (!Number.isFinite(Number(consultationFee)) || Number(consultationFee) < 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Consultation fee must be a valid non-negative number.",
      });
    }

    const doctorProfile = await DoctorProfile.create({
      userId,
      hospitalId: req.user.hospitalId,
      departmentId,
      specialization: specialization.trim(),
      qualifications: qualifications || [],
      experience: experience ?? 0,
      consultationFee: consultationFee ?? 0,
      bio: bio || "",
      availableDays: availableDays || [],
    });

    const populatedProfile = await DoctorProfile.findById(doctorProfile._id)
      .populate("userId", "name email avatar isActive")
      .populate("departmentId", "name");

    return res.status(201).json({
      success: true,
      message: "Doctor profile created successfully.",
      data: populatedProfile,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Doctor profile already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create doctor profile.",
      error: error.message,
    });
  }
};

// Get Doctors of Logged-in Hospital
const getHospitalDoctors = async (req, res) => {
  try {
    if (!req.user.hospitalId) {
      return res.status(400).json({
        success: false,
        message: "Your account is not assigned to a hospital.",
      });
    }

    const doctors = await DoctorProfile.find({
      hospitalId: req.user.hospitalId,
    })
      .populate("userId", "name email avatar isActive")
      .populate("departmentId", "name isActive")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: doctors.length,
      data: doctors,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch hospital doctors.",
      error: error.message,
    });
  }
};

// Update Doctor Profile
const updateDoctorProfile = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      departmentId,
      specialization,
      qualifications,
      experience,
      consultationFee,
      bio,
      availableDays,
      isAvailable,
    } = req.body;

    if (!mongoose.isValidObjectId(id)) {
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

    const profile = await DoctorProfile.findOne({
      _id: id,
      hospitalId: req.user.hospitalId,
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Doctor profile not found in your hospital.",
      });
    }

    if (departmentId !== undefined) {
      if (!mongoose.isValidObjectId(departmentId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid department ID.",
        });
      }

      const department = await Department.findOne({
        _id: departmentId,
        hospitalId: req.user.hospitalId,
        isActive: true,
      });

      if (!department) {
        return res.status(404).json({
          success: false,
          message: "Active department not found in your hospital.",
        });
      }

      profile.departmentId = departmentId;
    }

    if (
      experience !== undefined &&
      (!Number.isFinite(Number(experience)) || Number(experience) < 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Experience must be a valid non-negative number.",
      });
    }

    if (
      consultationFee !== undefined &&
      (!Number.isFinite(Number(consultationFee)) || Number(consultationFee) < 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Consultation fee must be a valid non-negative number.",
      });
    }

    if (
      specialization !== undefined &&
      (typeof specialization !== "string" || !specialization.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Specialization cannot be empty.",
      });
    }

    if (
      qualifications !== undefined &&
      (!Array.isArray(qualifications) ||
        !qualifications.every((item) => typeof item === "string"))
    ) {
      return res.status(400).json({
        success: false,
        message: "Qualifications must be an array of strings.",
      });
    }

    if (
      availableDays !== undefined &&
      (!Array.isArray(availableDays) ||
        !availableDays.every((item) => typeof item === "string"))
    ) {
      return res.status(400).json({
        success: false,
        message: "Available days must be an array of strings.",
      });
    }

    if (isAvailable !== undefined && typeof isAvailable !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isAvailable must be a boolean value.",
      });
    }

    if (specialization !== undefined) {
      profile.specialization = specialization.trim();
    }

    if (qualifications !== undefined) {
      profile.qualifications = qualifications;
    }

    if (experience !== undefined) {
      profile.experience = Number(experience);
    }

    if (consultationFee !== undefined) {
      profile.consultationFee = Number(consultationFee);
    }

    if (bio !== undefined) {
      profile.bio = bio;
    }

    if (availableDays !== undefined) {
      profile.availableDays = availableDays;
    }

    if (isAvailable !== undefined) {
      profile.isAvailable = isAvailable;
    }

    await profile.save();

    const updatedProfile = await DoctorProfile.findById(profile._id)
      .populate("userId", "name email avatar isActive")
      .populate("departmentId", "name");

    return res.status(200).json({
      success: true,
      message: "Doctor profile updated successfully.",
      data: updatedProfile,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update doctor profile.",
      error: error.message,
    });
  }
};

module.exports = {
  createDoctorProfile,
  getHospitalDoctors,
  updateDoctorProfile,
};

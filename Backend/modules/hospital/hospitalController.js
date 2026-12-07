const mongoose = require("mongoose");
const Hospital = require("./Hospital");
const User = require("../auth/User");

const createHospital = async (req, res) => {
  try {
    const { name, email, phone, address, logo } = req.body;

    if (!name || !email || !phone || !address) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required hospital information.",
      });
    }

    const existingHospital = await Hospital.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingHospital) {
      return res.status(409).json({
        success: false,
        message: "A hospital with this email already exists.",
      });
    }

    const slug = `${name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")}-${Date.now()}`;

    const hospital = await Hospital.create({
      name,
      slug,
      email,
      phone,
      address,
      logo: logo || "",
      createdBy: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Hospital created successfully.",
      data: hospital,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create hospital.",
      error: error.message,
    });
  }
};

const getHospitals = async (req, res) => {
  try {
    const hospitals = await Hospital.find()
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: hospitals.length,
      data: hospitals,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch hospitals.",
      error: error.message,
    });
  }
};

const updateHospitalStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    const allowedStatuses = ["pending", "active", "suspended"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid hospital status.",
      });
    }

    const hospital = await Hospital.findById(id);

    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: "Hospital not found.",
      });
    }

    hospital.status = status;
    await hospital.save();

    return res.status(200).json({
      success: true,
      message: `Hospital status updated to ${status}.`,
      data: hospital,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update hospital status.",
      error: error.message,
    });
  }
};

// Create Hospital Admin
const createHospitalAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid hospital ID.",
      });
    }

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, email, and password.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long.",
      });
    }

    const hospital = await Hospital.findById(id);

    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: "Hospital not found.",
      });
    }

    if (hospital.status !== "active") {
      return res.status(400).json({
        success: false,
        message: "Hospital must be active before creating an admin.",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "A user with this email already exists.",
      });
    }

    const hospitalAdmin = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: "hospital_admin",
      hospitalId: hospital._id,
    });

    const safeAdmin = hospitalAdmin.toObject();
    delete safeAdmin.password;

    return res.status(201).json({
      success: true,
      message: "Hospital Admin created successfully.",
      data: safeAdmin,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create Hospital Admin.",
      error: error.message,
    });
  }
};

module.exports = {
  createHospital,
  getHospitals,
  updateHospitalStatus,
  createHospitalAdmin,
};

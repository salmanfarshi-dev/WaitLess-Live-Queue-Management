const User = require("../auth/User");

// Create Doctor or Receptionist
const createStaff = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, email, password, and role.",
      });
    }

    if (!["doctor", "receptionist"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Only Doctor or Receptionist accounts can be created.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long.",
      });
    }

    if (!req.user.hospitalId) {
      return res.status(400).json({
        success: false,
        message: "Your account is not assigned to a hospital.",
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

    const staff = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role,
      hospitalId: req.user.hospitalId,
    });

    const safeStaff = staff.toObject();
    delete safeStaff.password;

    return res.status(201).json({
      success: true,
      message: `${role} account created successfully.`,
      data: safeStaff,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create staff account.",
      error: error.message,
    });
  }
};

// Get Staff of Logged-in Hospital
const getHospitalStaff = async (req, res) => {
  try {
    if (!req.user.hospitalId) {
      return res.status(400).json({
        success: false,
        message: "Your account is not assigned to a hospital.",
      });
    }

    const staff = await User.find({
      hospitalId: req.user.hospitalId,
      role: { $in: ["doctor", "receptionist"] },
    })
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: staff.length,
      data: staff,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch hospital staff.",
      error: error.message,
    });
  }
};


const updateStaffStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid isActive value.",
      });
    }

    if (!req.user.hospitalId) {
      return res.status(400).json({
        success: false,
        message: "Your account is not assigned to a hospital.",
      });
    }

    const staff = await User.findOne({
      _id: id,
      hospitalId: req.user.hospitalId,
      role: { $in: ["doctor", "receptionist"] },
    });

    if (!staff) {
      return res.status(404).json({
        success: false,
        message: "Staff member not found in your hospital.",
      });
    }

    staff.isActive = isActive;
    await staff.save();

    return res.status(200).json({
      success: true,
      message: `Staff account ${isActive ? "activated" : "deactivated"} successfully.`,
      data: {
        _id: staff._id,
        name: staff.name,
        email: staff.email,
        role: staff.role,
        isActive: staff.isActive,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update staff status.",
      error: error.message,
    });
  }
};

module.exports = {
  createStaff,
  getHospitalStaff,
    updateStaffStatus,
};

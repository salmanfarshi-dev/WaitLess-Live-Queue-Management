const mongoose = require("mongoose");
const Department = require("./Department");

// Create Department
const createDepartment = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Department name is required.",
      });
    }

    if (!req.user.hospitalId) {
      return res.status(400).json({
        success: false,
        message: "Your account is not assigned to a hospital.",
      });
    }

    const normalizedName = name.trim();

    const existingDepartment = await Department.findOne({
      hospitalId: req.user.hospitalId,
      name: {
        $regex: `^${normalizedName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
        $options: "i",
      },
    });

    if (existingDepartment) {
      return res.status(409).json({
        success: false,
        message: "This department already exists in your hospital.",
      });
    }

    const department = await Department.create({
      name: normalizedName,
      description: description || "",
      hospitalId: req.user.hospitalId,
      createdBy: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Department created successfully.",
      data: department,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This department already exists in your hospital.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create department.",
      error: error.message,
    });
  }
};

// Get Departments of Logged-in Hospital
const getDepartments = async (req, res) => {
  try {
    if (!req.user.hospitalId) {
      return res.status(400).json({
        success: false,
        message: "Your account is not assigned to a hospital.",
      });
    }

    const departments = await Department.find({
      hospitalId: req.user.hospitalId,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: departments.length,
      data: departments,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch departments.",
      error: error.message,
    });
  }
};

// Update Department Status
const updateDepartmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid department ID.",
      });
    }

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

    const department = await Department.findOne({
      _id: id,
      hospitalId: req.user.hospitalId,
    });

    if (!department) {
      return res.status(404).json({
        success: false,
        message: "Department not found in your hospital.",
      });
    }

    department.isActive = isActive;
    await department.save();

    return res.status(200).json({
      success: true,
      message: `Department ${isActive ? "activated" : "deactivated"} successfully.`,
      data: department,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update department status.",
      error: error.message,
    });
  }
};

module.exports = {
  createDepartment,
  getDepartments,
  updateDepartmentStatus,
};

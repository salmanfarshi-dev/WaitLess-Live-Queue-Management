
const express = require("express");

const {
  createHospital,
  getHospitals,
  updateHospitalStatus,
  createHospitalAdmin,
  updateStaffStatus
} = require("./hospitalController");

const {
  createStaff,
  getHospitalStaff,
} = require("./staffController");

const { protect } = require("../../middlewares/authMiddleware");
const authorizeRoles = require("../../middlewares/authorizeRoles");

const router = express.Router();

router.use(protect);

// Super Admin - Hospital Management
router
  .route("/")
  .post(authorizeRoles("super_admin"), createHospital)
  .get(authorizeRoles("super_admin"), getHospitals);

router.patch(
  "/:id/status",
  authorizeRoles("super_admin"),
  updateHospitalStatus,
);

router.post(
  "/:id/admin",
  authorizeRoles("super_admin"),
  createHospitalAdmin,
);

// Hospital Admin - Staff Management

router.post(
  "/staff",
  authorizeRoles("hospital_admin"),
  createStaff,
);

router.get(
  "/staff",
  authorizeRoles("hospital_admin"),
  getHospitalStaff,
);

router.patch(
  "/staff/:id/status",
  authorizeRoles("hospital_admin"),
  updateStaffStatus,
);


module.exports = router;

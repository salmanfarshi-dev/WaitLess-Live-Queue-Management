const express = require("express");

const {
  createHospital,
  getHospitals,
  updateHospitalStatus,
  createHospitalAdmin,
} = require("./hospitalController");

const {
  createStaff,
  getHospitalStaff,
  updateStaffStatus,
} = require("./staffController");

const {
  createDepartment,
  getDepartments,
  updateDepartmentStatus,
} = require("./departmentController");

const {
  createDoctorProfile,
  getHospitalDoctors,
  updateDoctorProfile,
} = require("./doctorController");
const {
  createDoctorSchedule,
  getDoctorSchedules,
  updateDoctorSchedule,
  deleteDoctorSchedule,
} = require("./doctorScheduleController");

const {
  getPublicDoctors,
  getDoctorAvailability,
} = require("./doctorAvailabilityController");

const { protect } = require("../../middlewares/authMiddleware");
const authorizeRoles = require("../../middlewares/authorizeRoles");

const router = express.Router();

// Public doctor availability routes

router.get("/public/doctors", getPublicDoctors);

router.get(
  "/public/doctors/:doctorProfileId/availability",
  getDoctorAvailability,
);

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

router.post("/:id/admin", authorizeRoles("super_admin"), createHospitalAdmin);

// Hospital Admin - Staff Management

router.post("/staff", authorizeRoles("hospital_admin"), createStaff);

router.get("/staff", authorizeRoles("hospital_admin"), getHospitalStaff);

router.patch(
  "/staff/:id/status",
  authorizeRoles("hospital_admin"),
  updateStaffStatus,
);

// Hospital Admin - Department Management

router.post("/departments", authorizeRoles("hospital_admin"), createDepartment);

router.get("/departments", authorizeRoles("hospital_admin"), getDepartments);

router.patch(
  "/departments/:id/status",
  authorizeRoles("hospital_admin"),
  updateDepartmentStatus,
);

// Hospital Admin - Doctor Management

router.post("/doctors", authorizeRoles("hospital_admin"), createDoctorProfile);

router.get("/doctors", authorizeRoles("hospital_admin"), getHospitalDoctors);
router.patch(
  "/doctors/:id",
  authorizeRoles("hospital_admin"),
  updateDoctorProfile,
);

// Hospital Admin - Doctor Schedule Management

router.post(
  "/doctor-schedules",
  authorizeRoles("hospital_admin"),
  createDoctorSchedule,
);

router.get(
  "/doctors/:doctorProfileId/schedules",
  authorizeRoles("hospital_admin"),
  getDoctorSchedules,
);

router.patch(
  "/doctor-schedules/:id",
  authorizeRoles("hospital_admin"),
  updateDoctorSchedule,
);

router.delete(
  "/doctor-schedules/:id",
  authorizeRoles("hospital_admin"),
  deleteDoctorSchedule,
);


module.exports = router;

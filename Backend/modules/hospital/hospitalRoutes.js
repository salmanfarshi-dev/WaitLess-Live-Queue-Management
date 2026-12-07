const express = require("express");

const {
  createHospital,
  getHospitals,
  updateHospitalStatus,
} = require("./hospitalController");

const { protect } = require("../../middlewares/authMiddleware");
const authorizeRoles = require("../../middlewares/authorizeRoles");

const router = express.Router();

router.use(protect);
router.use(authorizeRoles("super_admin"));

router.route("/").post(createHospital).get(getHospitals);

router.patch("/:id/status", updateHospitalStatus);

module.exports = router;
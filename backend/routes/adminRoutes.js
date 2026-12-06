const express = require("express");
const { verifyToken } = require("../middleware/authMiddleware");
const verifyAdmin = require("../middleware/adminMiddleware");

const {
  dashboard,
  getStudents,
} = require("../controllers/adminController");

const router = express.Router();

router.get(
  "/api/admin/dashboard",
  verifyToken,
  verifyAdmin,
  dashboard
);

router.get(
  "/api/admin/students",
  verifyToken,
  verifyAdmin,
  getStudents
);

module.exports = router;
const User = require("../models/User");
const PurchasedCourse = require("../models/PurchasedCourse");

// Temporary Course Mapping
// Replace this with your Course model later
// const courseMap = {
//   "1": "Data Analytics with AI",
//   "2": "Data Science with AI",
//   "3": "Python Programming",
//   "4": "Machine Learning",
//   "5": "SQL Bootcamp"
// };

// Dashboard
async function dashboard(req, res) {
  try {
    const totalStudents = await User.countDocuments({
      role: { $ne: "admin" }
    });

    const totalEnrollments = await PurchasedCourse.countDocuments();

    res.json({
      success: true,
      dashboard: {
        totalStudents,
        totalEnrollments
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      error: "Failed to load dashboard"
    });
  }
}

// Student List
async function getStudents(req, res) {
  try {

    const users = await User.find({
      role: { $ne: "admin" }
    }).select("-password -resetPasswordToken -resetPasswordExpires");

    const purchases = await PurchasedCourse.find();

    const result = users.map((user) => {

      const enrolled = purchases
        .filter((p) => p.userId === user._id.toString())
        .map((p) => ({
          courseId: p.courseId,
          courseName: courseMap[p.courseId] || `Course ${p.courseId}`
        }));

      return {
        id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile || "-",
        role: user.role,
        joinedOn: user.createdAt,
        totalCourses: enrolled.length,
        courses: enrolled
      };
    });

    res.json({
      success: true,
      students: result
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      error: "Unable to fetch students"
    });
  }
}

module.exports = {
  dashboard,
  getStudents
};
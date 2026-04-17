const express = require("express");
const router = express.Router();
const { isLoggedIn, isStudent } = require("../middleware/auth");
const Student = require("../models/Student");

// Student Dashboard Route
router.get("/student/dashboard", isLoggedIn, isStudent, async (req, res) => {
  try {
    const student = await Student.findById(req.session.userId).populate("roomId");
    if (!student) return res.send("Student not found");

    res.render("students/studentDashboard", { student });
  } catch (err) {
    console.log(err);
    res.send("Error loading student dashboard");
  }
});

module.exports = router;

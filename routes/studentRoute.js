const express = require("express");
const router = express.Router();

const studentController = require("../controllers/studentController");
const { isLoggedIn, isAdmin } = require("../middleware/auth");

router.get("/", isLoggedIn, isAdmin, studentController.getAllStudents);
router.get("/register", isLoggedIn, isAdmin, studentController.renderRegisterForm);
router.post("/register", isLoggedIn, isAdmin, studentController.registerStudent);

module.exports = router;

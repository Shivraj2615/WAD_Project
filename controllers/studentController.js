// Handle form submission
const bcrypt = require("bcrypt");
const Student = require("../models/Student");

// Show registration form
exports.renderRegisterForm = (req, res) => {
  res.render("students/register.ejs");
};

exports.registerStudent = async (req, res) => {
  try {
    const { name, rollNo, course, year, email, password } = req.body;

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    const student = new Student({
      name,
      rollNo,
      course,
      year,
      email,
      password: hashedPassword,
    });

    await student.save();

    res.redirect("/students");
  } catch (err) {
    console.log(err);
    res.send("Error registering student");
  }
};


// Show all students
exports.getAllStudents = async (req, res) => {
  try {
    // Populate room info (to get room number)
    const students = await Student.find({}).populate("roomId");

    res.render("students/index", { students });
  } catch (err) {
    console.log(err);
    res.send("Error fetching students");
  }
};

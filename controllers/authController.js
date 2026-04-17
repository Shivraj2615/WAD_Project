const Admin = require("../models/Admin");
const Student = require("../models/Student");
const bcrypt = require("bcrypt");

// Render login page
exports.renderLogin = (req, res) => {
  res.render("auth/login");
};

exports.loginUser = async (req, res) => {
  const { email, password, role } = req.body;

  try {
    let user;
    if (role === "admin") {
      // Admin uses username
      user = await Admin.findOne({ username: email });
    } else if (role === "student") {
      // Student uses email
      user = await Student.findOne({ email });
    }

    if (!user) {
      return res.send("❌ User not found");
    }

    // Compare passwords
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.send("❌ Invalid password");
    }

    // Save session
    req.session.userId = user._id;
    req.session.role = role;

    // Redirect based on role
    if (role === "admin") {
      res.redirect("/");
    } else {
      res.redirect("/student/dashboard");
    }
  } catch (err) {
    console.log(err);
    res.send("Error during login");
  }
};

// Handle logout
exports.logoutUser = (req, res) => {
  req.session.destroy();
  res.redirect("/login");
};

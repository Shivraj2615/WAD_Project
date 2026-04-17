exports.isLoggedIn = (req, res, next) => {
  if (!req.session.userId) {
    return res.redirect("/login");
  }
  next();
};

exports.isAdmin = (req, res, next) => {
  if (req.session.role !== "admin") {
    return res.send("Access Denied: Admins Only");
  }
  next();
};

exports.isStudent = (req, res, next) => {
  if (req.session.role !== "student") {
    return res.send("Access Denied: Students Only");
  }
  next();
};

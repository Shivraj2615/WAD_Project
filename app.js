const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");
const session = require("express-session");

const studentRoute = require("./routes/studentRoute");
const roomRoute = require("./routes/roomRoute");
const indexRoute = require("./routes/indexRoute");
const authRoute = require("./routes/authRoute");
const studentDashboardRoute = require("./routes/studentDashboardRoute");

//MongoDB
const mongoose = require("mongoose");
const MONGO_URL = "mongodb://127.0.0.1:27017/hostelmang";

async function main() {
    await mongoose.connect(MONGO_URL);
}
main()
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

//Session
app.use(session({
  secret: "supersecretkey",
  resave: false,
  saveUninitialized: false
}));

// Make session data available to all EJS files
app.use((req, res, next) => {
  res.locals.isLoggedIn = !!req.session.userId;  // true if logged in
  res.locals.userRole = req.session.role || null; // "admin" or "student"
  next();
});

//Routes
app.use("/students", studentRoute);
app.use("/rooms", roomRoute);
app.use("/", indexRoute);
app.use("/", authRoute);
app.use("/", studentDashboardRoute);

app.listen(3000, () => {
  console.log("server listening on port 3000");
});
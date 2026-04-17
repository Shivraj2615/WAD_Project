const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const Student = require("../models/Student");
const Room = require("../models/Room");
const Admin = require("../models/Admin");

mongoose.connect("mongodb://127.0.0.1:27017/hostelmang")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

async function sampleData() {
  await Student.deleteMany({});
  await Room.deleteMany({});
  await Admin.deleteMany({});

  // Hash password
  const hashPassword = async (pwd) => await bcrypt.hash(pwd, 10);

  // 🧑‍🎓 Students
  const studentsData = [
    { name: "Shivraj Jagdale", rollNo: 21, course: "B.E. IT", year: 3, email: "shivraj@college.com", password: await hashPassword("12345") },
    { name: "Aarav Mehta", rollNo: 22, course: "B.E. CS", year: 2, email: "aarav@college.com", password: await hashPassword("12345") },
    { name: "Riya Sharma", rollNo: 23, course: "B.E. IT", year: 4, email: "riya@college.com", password: await hashPassword("12345") },
    { name: "Karan Patel", rollNo: 24, course: "B.E. Mech", year: 1, email: "karan@college.com", password: await hashPassword("12345") },
    { name: "Neha Singh", rollNo: 25, course: "B.E. CS", year: 3, email: "neha@college.com", password: await hashPassword("12345") },
    { name: "Rohit Deshmukh", rollNo: 26, course: "B.E. Civil", year: 2, email: "rohit@college.com", password: await hashPassword("12345") },
    { name: "Priya Nair", rollNo: 27, course: "B.E. IT", year: 4, email: "priya@college.com", password: await hashPassword("12345") },
    { name: "Aditya Rao", rollNo: 28, course: "B.E. Mech", year: 2, email: "aditya@college.com", password: await hashPassword("12345") },
    { name: "Simran Kaur", rollNo: 29, course: "B.E. CS", year: 1, email: "simran@college.com", password: await hashPassword("12345") },
    { name: "Vikram Joshi", rollNo: 30, course: "B.E. IT", year: 3, email: "vikram@college.com", password: await hashPassword("12345") },
  ];

  const students = await Student.insertMany(studentsData);

  // 🏠 Rooms
  const roomsData = [
    { roomNo: 101, capacity: 2, occupants: [] },
    { roomNo: 102, capacity: 2, occupants: [] },
    { roomNo: 103, capacity: 3, occupants: [] },
    { roomNo: 104, capacity: 1, occupants: [] },
    { roomNo: 105, capacity: 2, occupants: [] },
  ];

  const rooms = await Room.insertMany(roomsData);

  // 🧑‍💼 Admins
  const adminsData = [
    { username: "admin1", password: await hashPassword("admin123") },
    { username: "admin2", password: await hashPassword("admin123") },
    { username: "warden", password: await hashPassword("admin123") },
    { username: "manager", password: await hashPassword("admin123") },
  ];

  await Admin.insertMany(adminsData);

  console.log("✅ Sample Data Inserted Successfully!");
  mongoose.connection.close();
}

sampleData();

const Student = require("../models/Student");
const Room = require("../models/Room");

// Show all rooms
exports.getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.find({});
    res.render("rooms/index", { rooms });
  } catch (err) {
    console.log(err);
    res.send("Error fetching rooms");
  }
};

// Add a new room
exports.addRoom = async (req, res) => {
  try {
    const { roomNo, capacity } = req.body;
    const newRoom = new Room({ roomNo, capacity, occupants: [] });
    await newRoom.save();
    res.redirect("/rooms");
  } catch (err) {
    console.log(err);
    res.send("Error adding room");
  }
};

// Show allocation form
exports.renderAllocateForm = async (req, res) => {
  try {
    // Fetch students who don't already have a room
    const students = await Student.find({
      $or: [{ roomId: { $exists: false } }, { roomId: null }]
    });

    // Fetch rooms that are not full
    const rooms = await Room.find({ $expr: { $lt: [{ $size: "$occupants" }, "$capacity"] } });

    res.render("rooms/allocate", { students, rooms });
  } catch (err) {
    console.log(err);
    res.send("Error loading allocation form");
  }
};

exports.allocateRoom = async (req, res) => {
  try {
    const { studentId, roomId } = req.body;

    const room = await Room.findById(roomId);
    if (!room) return res.send("Room not found");

    // Check if room is full
    if (room.occupants.length >= room.capacity) {
      return res.send("Room is already full!");
    }

    // Fetch student
    const student = await Student.findById(studentId);

    // 🚨 Check if the student already has a room
    if (student.roomId) {
      return res.send("This student already has a room allocated!");
    }

    // Assign room to student
    student.roomId = roomId;
    await student.save();

    // Update room occupants
    room.occupants.push(student._id);
    await room.save();

    res.redirect("/rooms");
  } catch (err) {
    console.log(err);
    res.send("Error allocating room");
  }
};

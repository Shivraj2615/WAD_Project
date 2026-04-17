const Student = require("../models/Student");
const Room = require("../models/Room");

exports.renderHome = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments({});
    const totalRooms = await Room.countDocuments({});
    const allocatedStudents = await Student.countDocuments({ roomId: { $ne: null } });

    // Find available rooms
    const rooms = await Room.find({});
    let availableRooms = 0;
    rooms.forEach(room => {
      if (room.occupants.length < room.capacity) {
        availableRooms++;
      }
    });

    res.render("home", { totalStudents, totalRooms, allocatedStudents, availableRooms });
  } catch (err) {
    console.log(err);
    res.send("Error loading dashboard");
  }
};

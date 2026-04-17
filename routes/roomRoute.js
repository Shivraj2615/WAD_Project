const express = require("express");
const router = express.Router();

const roomController = require("../controllers/roomController");
const { isLoggedIn, isAdmin } = require("../middleware/auth");

router.get("/", isLoggedIn, isAdmin, roomController.getAllRooms);
router.post("/", isLoggedIn, isAdmin, roomController.addRoom);
router.get("/allocate", isLoggedIn, isAdmin, roomController.renderAllocateForm);
router.post("/allocate", isLoggedIn, isAdmin, roomController.allocateRoom);

module.exports = router;

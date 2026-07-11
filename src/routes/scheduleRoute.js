const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
    createSchedule,
    getSchedules,
} = require("../controllers/scheduleController");

router.post("/", protect, authorize("admin"), createSchedule);

router.get("/", protect, getSchedules);

module.exports = router;
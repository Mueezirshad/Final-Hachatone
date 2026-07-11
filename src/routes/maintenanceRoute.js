const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createMaintenance,
    getMaintenances,
} = require("../controllers/maintenanceController");

router.post("/", protect, createMaintenance);

router.get("/", protect, getMaintenances);

module.exports = router;
const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
    dashboard,
} = require("../controllers/analyticsController");

router.get(
    "/dashboard",
    protect,
    authorize("admin"),
    dashboard
);

module.exports = router;
const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    issueTriage,
} = require("../controllers/aiController");

router.post("/issue-triage", protect, issueTriage);

module.exports = router;
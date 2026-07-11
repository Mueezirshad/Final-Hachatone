const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createIssue,
    getIssues,
    getIssue,
    updateIssue,
} = require("../controllers/issueController");

router.post("/", protect, createIssue);

router.get("/", protect, getIssues);

router.get("/:id", protect, getIssue);

router.put("/:id", protect, updateIssue);

module.exports = router;
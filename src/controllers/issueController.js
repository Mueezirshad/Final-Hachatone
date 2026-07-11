const Issue = require("../models/issue");

const createIssue = async (req, res) => {
    try {

        const issue = await Issue.create({
            ...req.body,
            reportedBy: req.user._id,
        });

        res.status(201).json({
            success: true,
            issue,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

const getIssues = async (req, res) => {

    try {

        const issues = await Issue.find()
            .populate("asset")
            .populate("reportedBy", "name")
            .populate("assignedTo", "name");

        res.json({
            success: true,
            issues,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

const getIssue = async (req, res) => {

    try {

        const issue = await Issue.findById(req.params.id);

        res.json({
            success: true,
            issue,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

const updateIssue = async (req, res) => {

    try {

        const issue = await Issue.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
            }
        );

        res.json({
            success: true,
            issue,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

module.exports = {
    createIssue,
    getIssues,
    getIssue,
    updateIssue,
};
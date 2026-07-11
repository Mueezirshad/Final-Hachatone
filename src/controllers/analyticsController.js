const User = require("../models/user");
const Asset = require("../models/asset");
const Issue = require("../models/issue");
const Maintenance = require("../models/maintenance");

const dashboard = async (req, res) => {

    try {

        const totalUsers = await User.countDocuments();

        const totalAssets = await Asset.countDocuments();

        const totalIssues = await Issue.countDocuments();

        const totalMaintenance = await Maintenance.countDocuments();

        const openIssues = await Issue.countDocuments({
            status: "Open",
        });

        const resolvedIssues = await Issue.countDocuments({
            status: "Resolved",
        });

        res.json({
            success: true,
            totalUsers,
            totalAssets,
            totalIssues,
            totalMaintenance,
            openIssues,
            resolvedIssues,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

module.exports = {
    dashboard,
};
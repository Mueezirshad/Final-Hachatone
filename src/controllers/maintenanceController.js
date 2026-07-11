const Maintenance = require("../models/maintenance");

const createMaintenance = async (req, res) => {

    try {

        const maintenance = await Maintenance.create(req.body);

        res.status(201).json({
            success: true,
            maintenance,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

const getMaintenances = async (req, res) => {

    try {

        const maintenances = await Maintenance.find()
            .populate("issue")
            .populate("technician", "name");

        res.json({
            success: true,
            maintenances,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

module.exports = {
    createMaintenance,
    getMaintenances,
};
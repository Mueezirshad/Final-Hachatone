const Schedule = require("../models/schedule");

const createSchedule = async (req, res) => {

    try {

        const schedule = await Schedule.create(req.body);

        res.status(201).json({
            success: true,
            schedule,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

const getSchedules = async (req, res) => {

    try {

        const schedules = await Schedule.find()
            .populate("asset")
            .populate("technician", "name");

        res.json({
            success: true,
            schedules,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

module.exports = {
    createSchedule,
    getSchedules,
};
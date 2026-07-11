const Notification = require("../models/notification");

const getNotifications = async (req, res) => {

    try {

        const notifications = await Notification.find({
            user: req.user._id,
        }).sort({ createdAt: -1 });

        res.json({
            success: true,
            notifications,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

module.exports = {
    getNotifications,
};
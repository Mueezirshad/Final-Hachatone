const mongoose = require("mongoose");

const maintenanceSchema = new mongoose.Schema(
    {
        issue: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Issue",
        },

        technician: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },

        notes: String,

        partsUsed: String,

        cost: Number,

        images: [
            {
                type: String,
            },
        ],

        completedAt: Date,
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Maintenance", maintenanceSchema);
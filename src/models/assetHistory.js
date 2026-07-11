const mongoose = require("mongoose");

const assetHistorySchema = new mongoose.Schema(
    {
        asset: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Asset",
        },

        issue: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Issue",
        },

        technician: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },

        action: String,

        notes: String,
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model(
    "AssetHistory",
    assetHistorySchema
);  
const mongoose = require("mongoose");

const assetSchema = new mongoose.Schema(
    {
        assetName: {
            type: String,
            required: true,
        },

        assetCode: {
            type: String,
            required: true,
            unique: true,
        },

        category: {
            type: String,
            required: true,
        },

        location: {
            type: String,
            required: true,
        },

        manufacturer: {
            type: String,
        },

        model: {
            type: String,
        },

        serialNumber: {
            type: String,
        },

        purchaseDate: {
            type: Date,
        },

        warrantyExpiry: {
            type: Date,
        },

        qrCode: {
            type: String,
        },

        image: {
            type: String,
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Asset", assetSchema);
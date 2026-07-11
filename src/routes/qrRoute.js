const express = require("express");

const router = express.Router();

const Asset = require("../models/asset");
const generateQR = require("../services/qrService");

router.get("/:id", async (req, res) => {

    try {

        const asset = await Asset.findById(req.params.id);

        if (!asset) {
            return res.status(404).json({
                success: false,
                message: "Asset Not Found",
            });
        }

        const qr = await generateQR(asset.assetCode);

        res.json({
            success: true,
            qr,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

});

module.exports = router;
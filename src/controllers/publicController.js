const Asset = require("../models/asset");

const getPublicAsset = async (req, res) => {

    try {

        const asset = await Asset.findOne({
            assetCode: req.params.assetCode,
        });

        if (!asset) {
            return res.status(404).json({
                success: false,
                message: "Asset Not Found",
            });
        }

        res.json({
            success: true,
            asset,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

module.exports = {
    getPublicAsset,
};
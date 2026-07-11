const Asset = require("../models/asset");
const uploadImage = require("./uploadController");

const createAsset = async (req, res) => {
    try {

        let image = "";

if (req.file) {

    image = await uploadImage(req.file);

}

const asset = await Asset.create({

    ...req.body,

    image,

    createdBy: req.user._id,

});

        res.status(201).json({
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

const getAssets = async (req, res) => {
    try {

        const assets = await Asset.find().populate(
            "createdBy",
            "name email"
        );

        res.json({
            success: true,
            assets,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

const getAsset = async (req, res) => {
    try {

        const asset = await Asset.findById(req.params.id);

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

const updateAsset = async (req, res) => {
    try {

        const asset = await Asset.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
            }
        );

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

const deleteAsset = async (req, res) => {
    try {

        await Asset.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Asset Deleted",
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

module.exports = {
    createAsset,
    getAssets,
    getAsset,
    updateAsset,
    deleteAsset,
};
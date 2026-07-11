const express = require("express");

const router = express.Router();

const {
    getPublicAsset,
} = require("../controllers/publicController");

router.get("/asset/:assetCode", getPublicAsset);

module.exports = router;
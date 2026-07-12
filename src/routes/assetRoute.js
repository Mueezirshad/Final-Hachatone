const express = require("express");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
    createAsset,
    getAssets,
    getAsset,
    updateAsset,
    deleteAsset,
} = require("../controllers/assetController");

router.post(
    "/",
    protect,
    authorize("admin"),
    upload.single("image"),
    createAsset
);

router.get("/", protect, getAssets);

router.get("/:id", protect, getAsset);

router.post("/", protect, authorize("admin"), upload.single("image"), createAsset);

router.put("/:id", protect, authorize("admin"), updateAsset);

router.delete("/:id", protect, authorize("admin"), deleteAsset);

module.exports = router;
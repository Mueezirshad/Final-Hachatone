const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/authRoute");
const assetRoutes = require("./routes/assetRoute");
const issueRoutes = require("./routes/issueRoute");
const maintenanceRoutes = require("./routes/maintenanceRoute");
const qrRoutes = require("./routes/qrRoute");
const notificationRoutes = require("./routes/notificationRoute");
const analyticsRoutes = require("./routes/analyticsRoute");
const aiRoutes = require("./routes/aiRoute");
const scheduleRoutes = require("./routes/scheduleRoute");
const publicRoutes = require("./routes/publicRoute");
const errorHandler = require("./middleware/errorMiddleware");

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(helmet());

app.use(morgan("dev"));

app.use("/api/auth", authRoutes);

app.use("/api/assets", assetRoutes);

app.use("/api/issues", issueRoutes);

app.use("/api/maintenance", maintenanceRoutes);

app.use("/api/qr", qrRoutes);

app.use("/api/notifications", notificationRoutes);

app.use("/api/analytics", analyticsRoutes);

app.use("/api/ai", aiRoutes);

app.use("/api/schedules", scheduleRoutes);

app.use("/api/public", publicRoutes);
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "MaintainIQ Backend Running Successfully"
    });
});
app.use(errorHandler);

module.exports = app;
import express from "express";
import cors from "cors";

import { appConfig } from "./config/app.js";
import { connectDatabase } from "./database/connect.js";
import DbRefreshToken from "./models/refreshToken.js";
import { DirectInvite } from "./models/invite.js";
import authRouter from "./routers/auth-router.js";
import calendarRouter from "./routers/calendar-router.js";
import inviteRouter from "./routers/invite-router.js";
import notificationRouter from "./routers/notification-router.js";
import { startNotificationJob } from "./services/notification-job.js";
import errorHandler from "./middlewares/error-middleware.js"
import logger from "./utils/logger.js"

const app = express();

app.use(cors({ origin: `http://localhost:${process.env.CLIENT_PORT}` }));
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/calendar', calendarRouter);
app.use('/api/invites', inviteRouter);
app.use('/api/notifications', notificationRouter);

app.get("/health", (req, res) => {
    res.json({ status: "ok", app: "app is OK" });
});

app.use(errorHandler);


async function start() {
    if (!process.env.JWT_SECRET?.trim()) {
        throw new Error("JWT_SECRET is required");
    }

    await connectDatabase();
    await DbRefreshToken.init();
    await DbRefreshToken.syncIndexes();
    await DirectInvite.init();
    await DirectInvite.syncIndexes();
    await startNotificationJob();

    app.listen(appConfig.port, "0.0.0.0", () => {
        logger.info(`Server is running on http://localhost:${appConfig.port}`);
    });
}

start().catch((error) => {
    logger.error({ err: error }, "Failed to start application");
    process.exit(1);
});

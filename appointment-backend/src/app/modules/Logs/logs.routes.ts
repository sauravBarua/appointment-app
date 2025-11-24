import express from "express";
import { logsController } from "./logs.controller";

const router = express.Router();

// Route to get all error logs
router.get("/errors", logsController.getAllErrorLogs);

// Route to get all success logs
router.get("/successes", logsController.getAllSuccessLogs);

// Route to get a specific error log by filename
router.get("/errors/:logfile", logsController.getSpecificErrorLog);

// Route to get a specific success log by filename
router.get("/successes/:logfile", logsController.getSpecificSuccessLog);

export const LogsRoutes = router;

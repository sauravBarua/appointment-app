import { Request, Response } from "express";
import fs from "fs";
import path from "path";
import { listLogFiles } from "../../../helpers/listLogFiles";
import catchAsync from "../../../shared/catchAsync";

// Controller to get all error logs
const getAllErrorLogs = catchAsync(async (req: Request, res: Response) => {
  const errorFiles = listLogFiles("errors");

  if (errorFiles.length === 0) {
    return res.status(200).json({
      message: "No error logs available.",
      logs: [],
    });
  }

  res.status(200).json({
    message: "Error logs retrieved successfully.",
    logs: errorFiles,
  });
});

// Controller to get all success logs
const getAllSuccessLogs = catchAsync(async (req: Request, res: Response) => {
  const successFiles = listLogFiles("successes");

  if (successFiles.length === 0) {
    return res.status(200).json({
      message: "No success logs available.",
      logs: [],
    });
  }

  res.status(200).json({
    message: "Success logs retrieved successfully.",
    logs: successFiles,
  });
});

// Controller to get a specific error log by filename
const getSpecificErrorLog = catchAsync(async (req: Request, res: Response) => {
  const logfile = req.params.logfile;
  const logPath = path.join(
    process.cwd(),
    "logs",
    "winston",
    "errors",
    logfile
  );

  if (fs.existsSync(logPath)) {
    fs.readFile(logPath, "utf8", (err, data) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to read log file.",
          error: err.message,
        });
      }

      res.status(200).json({
        message: `Log file ${logfile} retrieved successfully.`,
        log: data,
      });
    });
  } else {
    res.status(404).json({
      message: `Log file ${logfile} not found.`,
    });
  }
});

// Controller to get a specific success log by filename
const getSpecificSuccessLog = catchAsync(
  async (req: Request, res: Response) => {
    const logfile = req.params.logfile;
    const logPath = path.join(
      process.cwd(),
      "logs",
      "winston",
      "successes",
      logfile
    );

    if (fs.existsSync(logPath)) {
      fs.readFile(logPath, "utf8", (err, data) => {
        if (err) {
          return res.status(500).json({
            message: "Failed to read log file.",
            error: err.message,
          });
        }

        res.status(200).json({
          message: `Log file ${logfile} retrieved successfully.`,
          log: data,
        });
      });
    } else {
      res.status(404).json({
        message: `Log file ${logfile} not found.`,
      });
    }
  }
);

export const logsController = {
  getAllErrorLogs,
  getAllSuccessLogs,
  getSpecificErrorLog,
  getSpecificSuccessLog,
};

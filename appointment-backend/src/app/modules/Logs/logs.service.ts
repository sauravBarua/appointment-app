import fs from "fs";
import path from "path";
import { listLogFiles } from "../../../helpers/listLogFiles";

// Fetch all error logs
const getAllErrorLogs = () => {
  return listLogFiles("errors");
};

// Fetch all success logs
const getAllSuccessLogs = () => {
  return listLogFiles("successes");
};

// Fetch a specific error log by filename
const getSpecificErrorLog = (logfile: string): string | null => {
  const logPath = path.join(
    process.cwd(),
    "logs",
    "winston",
    "errors",
    logfile
  );
  if (fs.existsSync(logPath)) {
    return fs.readFileSync(logPath, "utf8");
  }
  return null;
};

// Fetch a specific success log by filename
const getSpecificSuccessLog = (logfile: string): string | null => {
  const logPath = path.join(
    process.cwd(),
    "logs",
    "winston",
    "successes",
    logfile
  );
  if (fs.existsSync(logPath)) {
    return fs.readFileSync(logPath, "utf8");
  }
  return null;
};

export const LogsService = {
  getAllErrorLogs,
  getAllSuccessLogs,
  getSpecificErrorLog,
  getSpecificSuccessLog,
};

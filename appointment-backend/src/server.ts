import { Server } from "http";
import app from "./app";
import { startAppointmentCleanupScheduler } from "./helpers/scheduledTasks";

const port = 5000;

async function main() {
  const server: Server = app.listen(port, () => {
    console.log("Sever is running on port ", port);
  });

  // Start the appointment cleanup scheduler
  // const cleanupScheduler = startAppointmentCleanupScheduler();

  // Graceful shutdown
  const exitHandler = () => {
    if (server) {
      server.close(() => {
        console.log("Server closed");
      });
    }
    process.exit(1);
  };

  const unexpectedErrorHandler = (error: unknown) => {
    console.log(error);
    exitHandler();
  };

  process.on("uncaughtException", unexpectedErrorHandler);
  process.on("unhandledRejection", unexpectedErrorHandler);

  process.on("SIGTERM", () => {
    console.log("SIGTERM received");
    if (server) {
      server.close();
    }
  });
}

main();

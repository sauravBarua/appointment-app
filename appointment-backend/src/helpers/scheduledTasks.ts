import { DoctorScheduleService } from "../app/modules/DoctorSchedule/doctorSchedule.services";

// Function to run the cleanup of expired pending appointments
export const cleanupExpiredPendingAppointments = async (): Promise<void> => {
  try {
    const result =
      await DoctorScheduleService.cancelExpiredPendingAppointments();
    console.log(
      `Cleanup completed: ${
        result.cancelledCount
      } expired appointments cancelled at ${new Date().toISOString()}`
    );
  } catch (error) {
    console.error("Error during appointment cleanup:", error);
  }
};

// Set up automatic cleanup every 5 minutes
export const startAppointmentCleanupScheduler = (): NodeJS.Timeout => {
  console.log("Starting appointment cleanup scheduler (runs every 5 minutes)");

  // Run immediately once
  cleanupExpiredPendingAppointments();

  // Then run every 5 minutes (300,000 milliseconds)
  return setInterval(() => {
    cleanupExpiredPendingAppointments();
  }, 5 * 60 * 1000);
};

// Function to stop the scheduler
export const stopAppointmentCleanupScheduler = (
  intervalId: NodeJS.Timeout
): void => {
  clearInterval(intervalId);
  console.log("Appointment cleanup scheduler stopped");
};

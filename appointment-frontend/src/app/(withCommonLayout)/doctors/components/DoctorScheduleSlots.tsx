"use client";
import { getTimeIn12HourFormat } from "@/app/(withDashboardLayout)/dashboard/doctor/schedules/components/MultipleSelectFieldChip";
import {
  useCreateAppointmentMutation,
  useSendConfirmationEmailMutation,
} from "@/redux/api/appointmentApi";
import {
  useGetPublicDoctorSchedulesQuery,
  useGetAllDoctorSchedulesQuery,
} from "@/redux/api/doctorScheduleApi";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { CalendarIcon, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import { useState, useEffect, useCallback } from "react";
import { IDoctorSchedule } from "@/types/doctorSchedules";
import { toast } from "sonner";
import useUserInfo from "@/hooks/useUser-info";
import { useRouter } from "next/navigation";
dayjs.extend(utc);

const DoctorScheduleSlots = ({ id }: { id: string }) => {
  const [scheduleId, setScheduleId] = useState("");
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const userInfo = useUserInfo();
  const router = useRouter();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const query: Record<string, any> = {};

  query["doctorId"] = id;

  query["startDate"] = dayjs(selectedDate)
    .utc()
    .hour(0)
    .minute(0)
    .second(0)
    .millisecond(0)
    .toISOString();

  query["endDate"] = dayjs(selectedDate)
    .utc()
    .hour(23)
    .minute(59)
    .second(59)
    .millisecond(999)
    .toISOString();

  // Try public endpoint first, fallback to regular endpoint
  const {
    data: publicData,
    isLoading: publicLoading,
    error: publicError,
    refetch: refetchPublic,
  } = useGetPublicDoctorSchedulesQuery({ ...query });

  // Fallback to regular endpoint if public endpoint fails
  const {
    data: regularData,
    isLoading: regularLoading,
    refetch: refetchRegular,
  } = useGetAllDoctorSchedulesQuery(
    { ...query },
    {
      skip: !publicError, // Only use regular endpoint if public fails
    }
  );

  // Use whichever data is available
  const data = publicData || regularData;
  const isLoading = publicLoading || regularLoading;
  const doctorSchedules = data?.doctorSchedules;

  const isToday = dayjs(selectedDate).isSame(dayjs(), "day");
  const isFuture = dayjs(selectedDate).isAfter(dayjs(), "day");
  const isPast = dayjs(selectedDate).isBefore(dayjs(), "day");

  // Helper functions for date navigation
  const goToPreviousDay = () => {
    const prevDay = dayjs(selectedDate).subtract(1, "day");
    // Don't allow navigation to past dates (before today)
    if (prevDay.isSame(dayjs(), "day") || prevDay.isAfter(dayjs(), "day")) {
      setSelectedDate(prevDay.toDate());
    }
  };

  const goToNextDay = () => {
    const nextDay = dayjs(selectedDate).add(1, "day").toDate();
    setSelectedDate(nextDay);
  };

  // Periodic refresh to handle timeout expiration
  useEffect(() => {
    const intervalId = setInterval(() => {
      try {
        if (publicError) {
          refetchRegular();
        } else {
          refetchPublic();
        }
      } catch (error) {
        console.warn("Periodic refresh failed:", error);
      }
    }, 2 * 60 * 1000); // 2 minutes

    return () => clearInterval(intervalId);
  }, [publicError, refetchPublic, refetchRegular]);

  // Enhanced filtering function with 15-minute timeout logic
  const isSlotAvailable = useCallback((doctorSchedule: IDoctorSchedule) => {
    // Always show slots that are not booked and have no appointment
    if (!doctorSchedule.isBooked && !doctorSchedule.appointmentId) {
      return true;
    }

    // If slot is marked as booked, it's definitely unavailable
    if (doctorSchedule.isBooked) {
      return false;
    }

    // If there's an appointmentId but slot is not marked as booked,
    // it might be an unconfirmed appointment that should timeout
    if (doctorSchedule.appointmentId && !doctorSchedule.isBooked) {
      // Check if the appointment was created more than 15 minutes ago
      // Since we don't have appointment creation time in the current interface,
      // we'll use the schedule's updatedAt as a proxy
      const appointmentTime = dayjs(doctorSchedule.updatedAt);
      const currentTime = dayjs();
      const timeDifferenceMinutes = currentTime.diff(
        appointmentTime,
        "minutes"
      );

      // If more than 15 minutes have passed since last update, consider slot available
      if (timeDifferenceMinutes >= 15) {
        return true;
      }

      // Less than 15 minutes, slot is still held
      return false;
    }

    return false;
  }, []);

  // Filter available slots using the enhanced logic
  const availableSlots = Array.isArray(doctorSchedules)
    ? doctorSchedules.filter(isSlotAvailable)
    : [];

  // Group slots by AM/PM for better organization
  const amSlots = availableSlots.filter((slot: IDoctorSchedule) => {
    const hour = dayjs(slot.schedule.startDate).hour();
    return hour < 12;
  });

  const pmSlots = availableSlots.filter((slot: IDoctorSchedule) => {
    const hour = dayjs(slot.schedule.startDate).hour();
    return hour >= 12;
  });
  const [createAppointment] = useCreateAppointmentMutation();
  const [sendConfirmationEmail] = useSendConfirmationEmailMutation();

  // Handle initial button click - show confirmation dialog
  const handleBookAppointmentClick = () => {
    // Check if user is logged in
    if (!userInfo || !userInfo.userId) {
      // Redirect to login page if not authenticated
      router.push("/login");
      return;
    }

    // Show confirmation dialog
    setShowConfirmDialog(true);
  };

  // Handle actual appointment booking after confirmation
  const handleConfirmBooking = async () => {
    setIsBooking(true);

    try {
      if (id && scheduleId) {
        const res = await createAppointment({
          doctorId: id,
          scheduleId,
        }).unwrap();

        // Check if appointment ID exists in response (could be res.id or res.data.id)
        const appointmentId = res.id || res.data?.id;

        if (appointmentId) {
          // Appointment created successfully

          // Send confirmation email
          try {
            await sendConfirmationEmail(appointmentId).unwrap();
            toast.success(
              "Appointment created! Check your email for confirmation link."
            );
          } catch (emailError) {
            console.error("Failed to send confirmation email:", emailError);
            toast.error("Failed to send confirmation email.");
          }

          // Close dialog and reset states
          setShowConfirmDialog(false);
          setScheduleId("");

          // Refetch schedule data to update availability
          try {
            if (publicError) {
              await refetchRegular();
            } else {
              await refetchPublic();
            }
          } catch (refetchError) {
            console.warn("Failed to refetch schedule data:", refetchError);
          }

          // router.push('/dashboard/patient/appointments'); // Redirect to appointments page
        }
      }
    } catch {
      toast.error("Failed to create appointment. Please try again.");
    } finally {
      setIsBooking(false);
    }
  };
  return (
    <div className="space-y-6">
      {/* Date Selection Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary" />
              <span>Available Schedules</span>
            </div>
            <Badge
              variant={isToday ? "default" : isFuture ? "secondary" : "outline"}
            >
              {isToday ? "Today" : isFuture ? "Future" : "Past"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Date Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              size="sm"
              onClick={goToPreviousDay}
              disabled={isPast}
              className="flex items-center gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous Day
            </Button>

            {/* Current Date Display with Calendar Picker */}
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "justify-start text-left font-normal",
                    !selectedDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {dayjs(selectedDate).format("MMM DD, YYYY (dddd)")}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  disabled={(date) => dayjs(date).isBefore(dayjs(), "day")}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            <Button
              variant="outline"
              size="sm"
              onClick={goToNextDay}
              className="flex items-center gap-2"
            >
              Next Day
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Time Slots Display */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            {dayjs(selectedDate).format("dddd, MMMM DD, YYYY")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-slate-600">Loading available slots...</p>
            </div>
          ) : availableSlots?.length ? (
            <div className="space-y-6">
              {/* AM Slots */}
              {amSlots.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    Morning (AM)
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                    {amSlots.map((doctorSchedule: IDoctorSchedule) => {
                      return (
                        <Button
                          key={doctorSchedule?.scheduleId}
                          onClick={() =>
                            setScheduleId(doctorSchedule?.scheduleId)
                          }
                          variant={
                            doctorSchedule?.scheduleId === scheduleId
                              ? "default"
                              : "outline"
                          }
                          size="sm"
                          className={cn(
                            "h-auto py-3 px-3 text-xs font-medium border-2 transition-all duration-200",
                            doctorSchedule?.scheduleId === scheduleId
                              ? "border-primary bg-primary text-primary-foreground shadow-md"
                              : "border-slate-200 hover:border-primary/50 hover:bg-primary/5"
                          )}
                        >
                          <div className="text-center">
                            <div className="font-semibold">
                              {getTimeIn12HourFormat(
                                doctorSchedule?.schedule?.startDate
                              )}
                            </div>
                            <div className="text-[10px] opacity-80 mt-0.5">
                              {getTimeIn12HourFormat(
                                doctorSchedule?.schedule?.endDate
                              )}
                            </div>
                          </div>
                        </Button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* PM Slots */}
              {pmSlots.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                    Afternoon/Evening (PM)
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                    {pmSlots.map((doctorSchedule: IDoctorSchedule) => {
                      return (
                        <Button
                          key={doctorSchedule?.scheduleId}
                          onClick={() =>
                            setScheduleId(doctorSchedule?.scheduleId)
                          }
                          variant={
                            doctorSchedule?.scheduleId === scheduleId
                              ? "default"
                              : "outline"
                          }
                          size="sm"
                          className={cn(
                            "h-auto py-3 px-3 text-xs font-medium border-2 transition-all duration-200",
                            doctorSchedule?.scheduleId === scheduleId
                              ? "border-primary bg-primary text-primary-foreground shadow-md"
                              : "border-slate-200 hover:border-primary/50 hover:bg-primary/5"
                          )}
                        >
                          <div className="text-center">
                            <div className="font-semibold">
                              {getTimeIn12HourFormat(
                                doctorSchedule?.schedule?.startDate
                              )}
                            </div>
                            <div className="text-[10px] opacity-80 mt-0.5">
                              {getTimeIn12HourFormat(
                                doctorSchedule?.schedule?.endDate
                              )}
                            </div>
                          </div>
                        </Button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500">
              <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <div className="font-medium">
                {isPast
                  ? "No schedules available for past dates"
                  : "No available slots for this date"}
              </div>
              <div className="text-sm mt-1">
                {!isPast && "Please try selecting a different date."}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Book Appointment Button */}
      {availableSlots?.length > 0 && (
        <div className="flex justify-center">
          <Button
            onClick={handleBookAppointmentClick}
            size="lg"
            disabled={!scheduleId}
            className="px-8 py-3 text-base font-semibold cursor-pointer"
          >
            {scheduleId ? "Book Selected Appointment" : "Select a Time Slot"}
          </Button>
        </div>
      )}

      {/* Confirmation Dialog */}
      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Appointment Booking</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to book this appointment? Once confirmed,
              you will receive a confirmation email with appointment details.
              <br />
              <strong>Please confirm within 15 minutes</strong> or this slot may
              become available to other patients.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isBooking}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmBooking}
              disabled={isBooking}
              className="bg-primary hover:bg-primary/90"
            >
              {isBooking ? "Booking..." : "Confirm Booking"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default DoctorScheduleSlots;

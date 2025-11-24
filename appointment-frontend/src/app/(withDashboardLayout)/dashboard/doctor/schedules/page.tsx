"use client";
import DoctorScheduleModal from "./components/DoctorScheduleModal";
import { useEffect, useState } from "react";
import { dateFormatter } from "@/utils/dateFormatter";
import { ISchedule } from "@/types/schedule";
import dayjs from "dayjs";
import {
  useGetMyScheduleQuery,
  useDeleteDoctorScheduleMutation,
} from "@/redux/api/doctorScheduleApi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trash2, Plus, RefreshCw } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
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

const DoctorSchedulesPage = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false);
  const [scheduleToDelete, setScheduleToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const [allSchedule, setAllSchedule] = useState<
    Array<{
      id: string;
      scheduleId: string;
      doctorId: string;
      scheduleInternalId: string;
      startDate: string;
      startTime: string;
      endTime: string;
    }>
  >([]);
  const { data, isLoading, refetch } = useGetMyScheduleQuery(undefined, {
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
  });
  const [deleteDoctorSchedule] = useDeleteDoctorScheduleMutation();
  const schedules = data?.doctorSchedules;
  const handleDeleteSchedule = async (scheduleId: string) => {
    // Find the original schedule object to verify the ID
    const originalSchedule = Array.isArray(schedules)
      ? schedules.find((s: ISchedule) => s?.scheduleId === scheduleId)
      : null;

    if (!originalSchedule) {
      refetch();
      toast.error("Schedule not found in current data. Refreshing the list...");
      setDeleteDialogOpen(false);
      setScheduleToDelete(null);
      return;
    }

    try {
      setIsDeleting(true);
      const result = await deleteDoctorSchedule(scheduleId);

      if (result?.data) {
        toast.success("Schedule deleted successfully!");
        setDeleteDialogOpen(false);
        setScheduleToDelete(null);
        // Force refresh to ensure UI is in sync - using refetch instead of relying on cache invalidation
        await refetch();
      } else if (result?.error) {
        const errorData = result.error as {
          status?: number;
          data?: { message?: string };
        };

        if (errorData?.data?.message?.includes("not found")) {
          // Force refresh since the record doesn't exist (already deleted)
          await refetch();
          toast.success(
            "Schedule has already been deleted. Refreshing the list..."
          );
          setDeleteDialogOpen(false);
          setScheduleToDelete(null);
        } else if (errorData?.status === 401) {
          toast.error("You are not authorized to delete this schedule.");
        } else {
          toast.error("Failed to delete schedule. Please try again.");
        }
      }
    } catch {
      toast.error("An error occurred while deleting the schedule.");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDeleteClick = (scheduleId: string) => {
    setScheduleToDelete(scheduleId);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (scheduleToDelete) {
      handleDeleteSchedule(scheduleToDelete);
    }
  };
  useEffect(() => {
    if (schedules && Array.isArray(schedules)) {
      const updateData = schedules.map((schedule: ISchedule) => {
        return {
          // Use scheduleId as the ID for deletion since Postman test confirmed this works
          id: schedule?.scheduleId || "",
          scheduleId: schedule?.scheduleId || "", // Keep this for reference
          doctorId: schedule?.doctorId || "", // Keep this for reference
          scheduleInternalId: schedule?.schedule?.id || "", // Keep this for reference
          startDate: dateFormatter(schedule?.schedule?.startDate),
          startTime: dayjs(schedule?.schedule?.startDate).format("hh:mm a"),
          endTime: dayjs(schedule?.schedule?.endDate).format("hh:mm a"),
        };
      });
      setAllSchedule(updateData);
    } else {
      setAllSchedule([]);
    }
  }, [schedules]);
  return (
    <div className="space-y-4 p-4">
      <Card>
        {" "}
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Doctor Schedules</CardTitle>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => refetch()}
                className="flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
              <Button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Create Doctor Schedule
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <DoctorScheduleModal open={isModalOpen} setOpen={setIsModalOpen} />
          {isLoading ? (
            <div className="flex justify-center items-center p-8">
              <p className="text-lg">Loading schedules...</p>
            </div>
          ) : (
            <ScrollArea className="h-[calc(100vh-300px)]">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Start Time</TableHead>
                    <TableHead>End Time</TableHead>
                    <TableHead className="text-center">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allSchedule && allSchedule.length > 0 ? (
                    allSchedule.map((schedule) => (
                      <TableRow key={schedule.id}>
                        <TableCell>{schedule.startDate}</TableCell>
                        <TableCell>{schedule.startTime}</TableCell>
                        <TableCell>{schedule.endTime}</TableCell>
                        <TableCell className="text-center">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-red-600 hover:text-red-800 hover:bg-red-100 cursor-pointer"
                            onClick={() => handleDeleteClick(schedule.id)}
                          >
                            <Trash2 className="h-4 w-4 " />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8">
                        No schedules found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </ScrollArea>
          )}
          {/* Showing all doctor's schedules - no pagination needed */}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              doctor schedule.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={isDeleting}
              className="bg-red-600 hover:bg-red-700"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default DoctorSchedulesPage;

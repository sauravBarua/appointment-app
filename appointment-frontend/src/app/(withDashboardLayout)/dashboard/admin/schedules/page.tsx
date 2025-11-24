"use client";
import { useEffect, useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import ScheduleModal from "./components/ScheduleModal";
import { useGetAllSchedulesQuery } from "@/redux/api/scheduleApi";
import { IMeta } from "@/types/common";
import dayjs from "dayjs";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { ISchedule } from "@/types/schedule";
import { dateFormatter } from "@/utils/dateFormatter";

interface ScheduleData {
  sl: number;
  id: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
}

const SchedulesPage = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [allSchedule, setAllSchedule] = useState<ScheduleData[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10; // Number of schedules per page

  // Add the same parameters that your Postman request uses
  const queryParams = {
    page: currentPage,
    limit: limit,
    // Add sorting to match Postman (ascending by startDate)
    sortBy: "startDate",
    sortOrder: "asc" as const,
  };

  // console.log("API Query Parameters being sent:", queryParams);

  const { data, isLoading } = useGetAllSchedulesQuery(queryParams);

  // console.log("useGetAllSchedulesQuery response:", {
  //   data,
  //   meta: data?.meta,
  //   dataLength: data?.data?.length,
  // });

  // Extract the schedules array correctly from the nested structure using useMemo
  const schedulesArray = useMemo<ISchedule[]>(() => {
    // Handle various API response formats:
    // 1. { data: [...] } - Direct data array
    // 2. { schedules: { data: [...] } } - Current nested structure
    // 3. { success: true, message: "...", data: [...] } - Postman response structure

    if (!data) return [];

    // Case 1: Direct data array from API
    if (Array.isArray(data)) {
      return data;
    }

    // Case 2: Data property is an array (from axios interceptor or Postman format)
    if (data?.data && Array.isArray(data.data)) {
      return data.data;
    }

    // Case 3: Nested schedules.data structure
    if (data?.schedules?.data && Array.isArray(data.schedules.data)) {
      return data.schedules.data;
    }

    // Fallback to schedules array
    if (data?.schedules && Array.isArray(data.schedules)) {
      return data.schedules;
    }

    return [];
  }, [data]);

  // Extract pagination metadata
  const meta = data?.meta as IMeta | undefined;
  const totalSchedules = meta?.total || 0;
  const totalPages = Math.ceil(totalSchedules / limit);

  // Function to scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle page change with scroll to top
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    scrollToTop();
  };

  useEffect(() => {
    try {
      // Process the extracted schedules array
      if (schedulesArray && schedulesArray.length > 0) {
        const updateData = schedulesArray
          .map((schedule: ISchedule, index: number) => {
            if (!schedule) {
              return null;
            }

            return {
              sl: (currentPage - 1) * limit + index + 1, // Calculate correct serial number for pagination
              id: schedule?.id || "",
              startDate: dateFormatter(schedule.startDate),
              endDate: dateFormatter(schedule.endDate),
              startTime: dayjs(schedule?.startDate).format("hh:mm a"),
              endTime: dayjs(schedule?.endDate).format("hh:mm a"),
            };
          })
          .filter(Boolean) as ScheduleData[]; // Filter out any null values

        setAllSchedule(updateData);
      } else {
        // If no schedules data, set allSchedule to empty array
        setAllSchedule([]);
      }
    } catch {
      setAllSchedule([]);
    }
  }, [schedulesArray, currentPage, limit]);

  return (
    <div className="space-y-4 p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Schedules</h2>
        <Button onClick={() => setIsModalOpen(true)}>Create Schedule</Button>
      </div>

      <ScheduleModal open={isModalOpen} setOpen={setIsModalOpen} />

      {isLoading ? (
        <div className="flex justify-center items-center p-8">
          <p className="text-lg">Loading schedules...</p>
        </div>
      ) : (
        <>
          <Card className="mt-4">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>SL</TableHead>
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
                        <TableCell>{schedule.sl}</TableCell>
                        <TableCell>{schedule.startDate}</TableCell>
                        <TableCell>{schedule.startTime}</TableCell>
                        <TableCell>{schedule.endTime}</TableCell>
                        <TableCell className="text-center">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-red-600 hover:text-red-800 hover:bg-red-100 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-4">
                        No schedules found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <Card className="mt-4">
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="text-sm text-slate-600">
                    Page {currentPage} of {totalPages} ({totalSchedules} total
                    schedules)
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      onClick={() => {
                        const newPage = Math.max(currentPage - 1, 1);
                        handlePageChange(newPage);
                      }}
                      disabled={currentPage === 1}
                      className="px-4 py-2 hover:bg-primary/10 cursor-pointer"
                    >
                      Previous
                    </Button>

                    <div className="flex gap-1">
                      {(() => {
                        const maxVisiblePages = 5;
                        let startPage = Math.max(
                          1,
                          currentPage - Math.floor(maxVisiblePages / 2)
                        );
                        const endPage = Math.min(
                          totalPages,
                          startPage + maxVisiblePages - 1
                        );

                        if (endPage - startPage + 1 < maxVisiblePages) {
                          startPage = Math.max(
                            1,
                            endPage - maxVisiblePages + 1
                          );
                        }

                        const pages = [];

                        if (startPage > 1) {
                          pages.push(
                            <Button
                              key={1}
                              variant="outline"
                              onClick={() => handlePageChange(1)}
                              className="w-10 h-10 p-0 cursor-pointer"
                            >
                              1
                            </Button>
                          );
                          if (startPage > 2) {
                            pages.push(
                              <span key="ellipsis1" className="px-2">
                                ...
                              </span>
                            );
                          }
                        }

                        for (let i = startPage; i <= endPage; i++) {
                          pages.push(
                            <Button
                              key={i}
                              variant={
                                currentPage === i ? "default" : "outline"
                              }
                              onClick={() => handlePageChange(i)}
                              className="w-10 h-10 p-0 cursor-pointer"
                            >
                              {i}
                            </Button>
                          );
                        }

                        if (endPage < totalPages) {
                          if (endPage < totalPages - 1) {
                            pages.push(
                              <span key="ellipsis2" className="px-2">
                                ...
                              </span>
                            );
                          }
                          pages.push(
                            <Button
                              key={totalPages}
                              variant="outline"
                              onClick={() => handlePageChange(totalPages)}
                              className="w-10 h-10 p-0 cursor-pointer"
                            >
                              {totalPages}
                            </Button>
                          );
                        }

                        return pages;
                      })()}
                    </div>

                    <Button
                      variant="outline"
                      onClick={() => {
                        const newPage = Math.min(currentPage + 1, totalPages);
                        handlePageChange(newPage);
                      }}
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 hover:bg-primary/10 cursor-pointer"
                    >
                      Next
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
};

export default SchedulesPage;

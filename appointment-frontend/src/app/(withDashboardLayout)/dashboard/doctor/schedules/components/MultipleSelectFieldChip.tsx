"use client";

import * as React from "react";
import { X, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function getTimeIn12HourFormat(dateTimeString: string): string {
  const date: Date = new Date(dateTimeString);
  const hours: number = date.getHours();
  const minutes: number = date.getMinutes();
  const ampm: string = hours >= 12 ? "PM" : "AM";
  const formattedHours: number = hours % 12 === 0 ? 12 : hours % 12;
  const formattedMinutes: string =
    minutes < 10 ? "0" + minutes : minutes.toString();
  return `${formattedHours}:${formattedMinutes} ${ampm}`;
}

interface Schedule {
  id: string;
  startDate: string;
  endDate: string;
}

interface MultipleSelectFieldChipProps {
  schedules: Schedule[];
  selectedScheduleIds: string[];
  setSelectedScheduleIds: (ids: string[]) => void;
}

export default function MultipleSelectFieldChip({
  schedules,
  selectedScheduleIds,
  setSelectedScheduleIds,
}: MultipleSelectFieldChipProps) {
  const handleSelect = (scheduleId: string) => {
    const newSelectedIds = selectedScheduleIds.includes(scheduleId)
      ? selectedScheduleIds.filter((id) => id !== scheduleId)
      : [...selectedScheduleIds, scheduleId];
    setSelectedScheduleIds(newSelectedIds);
  };

  const handleRemove = (scheduleId: string) => {
    setSelectedScheduleIds(
      selectedScheduleIds.filter((id) => id !== scheduleId)
    );
  };

  const selectedSchedules =
    schedules?.filter((schedule) =>
      selectedScheduleIds.includes(schedule.id)
    ) || [];

  const formatTimeSlot = (schedule: Schedule) => {
    return `${getTimeIn12HourFormat(
      schedule.startDate
    )} - ${getTimeIn12HourFormat(schedule.endDate)}`;
  };

  const getShortTimeSlot = (schedule: Schedule) => {
    return getTimeIn12HourFormat(schedule.startDate);
  };

  // Group schedules by AM/PM for better organization
  const groupSchedulesByPeriod = (schedules: Schedule[]) => {
    const amSlots: Schedule[] = [];
    const pmSlots: Schedule[] = [];

    schedules?.forEach((schedule) => {
      const hour = new Date(schedule.startDate).getHours();
      if (hour < 12) {
        amSlots.push(schedule);
      } else {
        pmSlots.push(schedule);
      }
    });

    return { amSlots, pmSlots };
  };

  const { amSlots, pmSlots } = groupSchedulesByPeriod(schedules || []);

  return (
    <div className="w-full space-y-4">
      {/* Selected Time Slots Display */}
      {selectedSchedules.length > 0 && (
        <Card className="border-primary/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Selected Time Slots ({selectedSchedules.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-2">
              {selectedSchedules.map((schedule) => (
                <Badge
                  key={schedule.id}
                  variant="default"
                  className="px-3 py-1 bg-primary text-primary-foreground"
                >
                  {formatTimeSlot(schedule)}
                  <button
                    className="ml-2 ring-offset-background rounded-full outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 cursor-pointer hover:bg-primary-foreground/20"
                    onClick={() => handleRemove(schedule.id)}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Time Slots Calendar Grid */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">
            Select Time Slots (AM - PM)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {!schedules || schedules.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <div className="font-medium">No available time slots</div>
              <div className="text-xs mt-1">
                Please select a different date or create new schedules.
              </div>
            </div>
          ) : (
            <>
              {/* AM Time Slots */}
              {amSlots.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    Morning (AM)
                  </h4>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                    {amSlots.map((schedule) => (
                      <Button
                        key={schedule.id}
                        variant="outline"
                        size="sm"
                        className={cn(
                          "h-auto py-2 px-2 text-xs font-medium border-2 transition-all duration-200",
                          selectedScheduleIds.includes(schedule.id)
                            ? "border-primary bg-primary text-primary-foreground shadow-md hover:bg-primary/90"
                            : "border-slate-200 hover:border-primary/50 hover:bg-primary/5"
                        )}
                        onClick={() => handleSelect(schedule.id)}
                      >
                        <div className="text-center">
                          <div className="font-semibold">
                            {getShortTimeSlot(schedule)}
                          </div>
                          <div className="text-[10px] opacity-80 mt-0.5">
                            {getTimeIn12HourFormat(schedule.endDate)}
                          </div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* PM Time Slots */}
              {pmSlots.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                    Afternoon/Evening (PM)
                  </h4>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                    {pmSlots.map((schedule) => (
                      <Button
                        key={schedule.id}
                        variant="outline"
                        size="sm"
                        className={cn(
                          "h-auto py-2 px-2 text-xs font-medium border-2 transition-all duration-200",
                          selectedScheduleIds.includes(schedule.id)
                            ? "border-primary bg-primary text-primary-foreground shadow-md hover:bg-primary/90"
                            : "border-slate-200 hover:border-primary/50 hover:bg-primary/5"
                        )}
                        onClick={() => handleSelect(schedule.id)}
                      >
                        <div className="text-center">
                          <div className="font-semibold">
                            {getShortTimeSlot(schedule)}
                          </div>
                          <div className="text-[10px] opacity-80 mt-0.5">
                            {getTimeIn12HourFormat(schedule.endDate)}
                          </div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

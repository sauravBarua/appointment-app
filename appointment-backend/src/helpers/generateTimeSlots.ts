export const generateTimeSlots = (
  startTime: string,
  endTime: string
): string[] => {
  const slots: string[] = [];
  let [startHour, startMinute] = startTime.split(":").map(Number);
  let [endHour, endMinute] = endTime.split(":").map(Number);

  while (
    startHour < endHour ||
    (startHour === endHour && startMinute < endMinute)
  ) {
    slots.push(
      `${String(startHour).padStart(2, "0")}:${String(startMinute).padStart(
        2,
        "0"
      )}`
    );

    startMinute += 30; // 30-minute slots
    if (startMinute >= 60) {
      startMinute = 0;
      startHour += 1;
    }
  }

  return slots;
};

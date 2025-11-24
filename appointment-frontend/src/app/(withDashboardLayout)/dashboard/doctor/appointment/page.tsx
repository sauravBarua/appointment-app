"use client";
import { useGetMyAppointmentsQuery } from "@/redux/api/appointmentApi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { dateFormatter } from "@/utils/dateFormatter";
import { getTimeIn12HourFormat } from "../schedules/components/MultipleSelectFieldChip";

interface IAppointment {
  id: string;
  status: string;
  patient: {
    name: string;
    contactNumber: string;
  };
  schedule: {
    startDate: string;
  };
}

const PatientAppointmentsPage = () => {
  const { data, isLoading } = useGetMyAppointmentsQuery({});
  const appointments = data?.appointments;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-lg">Loading appointments...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <Card>
        <CardHeader>
          {" "}
          <CardTitle className="text-2xl font-bold">
            Patient Appointments
          </CardTitle>
        </CardHeader>
        <CardContent>
          {appointments && appointments.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient Name</TableHead>
                  <TableHead>Contact Number</TableHead>
                  <TableHead className="text-center">
                    Appointment Date
                  </TableHead>
                  <TableHead className="text-center">
                    Appointment Time
                  </TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointments.map((appointment: IAppointment) => (
                  <TableRow key={appointment.id}>
                    <TableCell className="font-medium">
                      {appointment?.patient?.name || "N/A"}
                    </TableCell>
                    <TableCell>
                      {appointment?.patient?.contactNumber || "N/A"}
                    </TableCell>
                    <TableCell className="text-center">
                      {dateFormatter(appointment.schedule?.startDate)}
                    </TableCell>
                    <TableCell className="text-center">
                      {getTimeIn12HourFormat(appointment?.schedule?.startDate)}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge
                        variant={
                          appointment.status === "CONFIRMED"
                            ? "default"
                            : "secondary"
                        }
                        className={
                          appointment.status === "CONFIRMED"
                            ? "bg-green-100 text-green-800"
                            : ""
                        }
                      >
                        {appointment.status || "PENDING"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">No appointments found.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientAppointmentsPage;

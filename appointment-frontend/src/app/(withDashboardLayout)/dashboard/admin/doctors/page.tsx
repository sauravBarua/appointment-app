"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState } from "react";
import {
  useDeleteDoctorMutation,
  useGetAllDoctorsQuery,
} from "@/redux/api/doctorApi";
import { useDebounced } from "@/redux/hooks";
import { toast } from "sonner";
import { Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import DoctorModal from "./components/DoctorModal";
import { IDoctor } from "@/types/doctor";

const DoctorsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const query: Record<string, unknown> = {};
  const [searchTerm, setSearchTerm] = useState<string>("");

  const debouncedTerm = useDebounced({
    searchQuery: searchTerm,
    delay: 600,
  });

  if (!!debouncedTerm) {
    query["searchTerm"] = searchTerm;
  }
  const { data, isLoading } = useGetAllDoctorsQuery({ ...query });
  const [deleteDoctor] = useDeleteDoctorMutation();

  // Extract doctors array from the response with type-safe approach
  // Handling different API response structures
  const doctors: IDoctor[] = (() => {
    if (
      data &&
      "doctors" in data &&
      data.doctors &&
      typeof data.doctors === "object" &&
      "data" in data.doctors &&
      Array.isArray(data.doctors.data)
    ) {
      return data.doctors.data as IDoctor[];
    }
    if (data && "doctors" in data && Array.isArray(data.doctors)) {
      return data.doctors as IDoctor[];
    }
    if (data && "data" in data && Array.isArray(data.data)) {
      return data.data as IDoctor[];
    }
    if (data && Array.isArray(data)) {
      return data as IDoctor[];
    }
    return [];
  })();

  const handleDelete = async (id: string) => {
    try {
      const res = await deleteDoctor(id).unwrap();
      if (res?.id) {
        toast.success("Doctor deleted successfully!");
      } else {
        toast.error("Failed to delete doctor: No ID returned");
      }
    } catch (err) {
      console.error(
        err instanceof Error ? err.message : "Unknown error occurred"
      );
      toast.error(
        `Failed to delete doctor: ${
          err instanceof Error ? err.message : "Unknown error"
        }`
      );
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Doctors</CardTitle>
          <div className="flex items-center gap-4">
            <Input
              placeholder="Search doctors"
              className="max-w-xs"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button onClick={() => setIsModalOpen(true)}>
              Create New Doctor
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p className="py-4 text-center">Loading...</p>
        ) : (
          <ScrollArea className="h-[calc(100vh-300px)]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Contact Number</TableHead>
                  <TableHead>Gender</TableHead>
                  <TableHead>Appointment Fee</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {doctors.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8">
                      No doctors found
                    </TableCell>
                  </TableRow>
                ) : (
                  doctors.map((doctor) => (
                    <TableRow key={doctor.id}>
                      <TableCell>{doctor.name}</TableCell>
                      <TableCell>{doctor.email}</TableCell>
                      <TableCell>{doctor.contactNumber}</TableCell>
                      <TableCell>{doctor.gender}</TableCell>
                      <TableCell>
                        {doctor.appointmentFee ?? doctor.appointmentFee ?? "-"}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(doctor.id)}
                            className="text-red-500 hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                          <Link
                            href={`/dashboard/admin/doctors/edit/${doctor.id}`}
                          >
                            <Button
                              className="cursor-pointer"
                              variant="ghost"
                              size="icon"
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                          </Link>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </ScrollArea>
        )}
        <DoctorModal open={isModalOpen} setOpen={setIsModalOpen} />
      </CardContent>
    </Card>
  );
};

export default DoctorsPage;

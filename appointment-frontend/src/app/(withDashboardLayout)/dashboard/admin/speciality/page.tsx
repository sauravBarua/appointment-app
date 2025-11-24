"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SpecialityModal from "./components/SpecialityModal";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import {
  useDeletespecialityMutation,
  useGetAllSpecialtiesQuery,
} from "@/redux/api/speciality-api";

interface speciality {
  id: string;
  title: string;
  icon: string;
}

const SpecialtiesPage = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const { data, isLoading } = useGetAllSpecialtiesQuery({});
  const [deletespeciality] = useDeletespecialityMutation();

  const handleDelete = async (id: string) => {
    try {
      const res = await deletespeciality(id).unwrap();
      if (res?.data?.id) {
        toast.success("speciality deleted successfully!!!");
      }
    } catch (err) {
      console.error(
        err instanceof Error ? err.message : "Unknown error occurred"
      );
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Specialties</CardTitle>
          <div className="flex items-center gap-4 ">
            <Input placeholder="Search Specialist" className="max-w-xs" />
            <Button onClick={() => setIsModalOpen(true)}>
              Create speciality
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
                  <TableHead>Title</TableHead>
                  <TableHead>Icon</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(data?.data || []).map((speciality: speciality) => (
                  <TableRow key={speciality.id}>
                    <TableCell>{speciality.title}</TableCell>
                    <TableCell>
                      <Image
                        src={speciality.icon}
                        width={30}
                        height={30}
                        alt="icon"
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        className="cursor-pointer"
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(speciality.id)}
                        aria-label="delete"
                      >
                        <Trash2 className="h-4 w-4 " />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        )}{" "}
      </CardContent>
      <SpecialityModal open={isModalOpen} setOpen={setIsModalOpen} />
    </Card>
  );
};

export default SpecialtiesPage;

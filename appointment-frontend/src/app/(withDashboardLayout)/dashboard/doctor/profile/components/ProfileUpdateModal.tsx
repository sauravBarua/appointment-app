import React, { useEffect, useState } from "react";
import {
  useGetDoctorQuery,
  useUpdateDoctorMutation,
} from "@/redux/api/doctorApi";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useGetAllSpecialtiesQuery } from "@/redux/api/speciality-api";
import { Gender } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import MultipleSelectChip from "./MultipleSelectChip";

type TProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  id: string;
};

const validationSchema = z.object({
  experience: z.string().optional(),
  appointmentFee: z.string().optional(),
  name: z.string().optional(),
  contactNumber: z.string().optional(),
  registrationNumber: z.string().optional(),
  gender: z.string().optional(),
  qualification: z.string().optional(),
  currentWorkingPlace: z.string().optional(),
  designation: z.string().optional(),
});

type FormValues = z.infer<typeof validationSchema>;

interface DoctorSpecialty {
  specialityId: string;
  doctorId: string;
  speciality: {
    id: string;
    title: string;
    icon?: string;
  };
}

interface DoctorProfile {
  name?: string;
  contactNumber?: string;
  registrationNumber?: string;
  experience?: number;
  gender?: string;
  appointmentFee?: number;
  qualification?: string;
  currentWorkingPlace?: string;
  designation?: string;
  doctorSpecialities?: DoctorSpecialty[];
}

const ProfileUpdateModal = ({ open, setOpen, id }: TProps) => {
  const { data: doctorData, refetch, isSuccess } = useGetDoctorQuery(id);
  const { data: allSpecialties } = useGetAllSpecialtiesQuery({});
  const [selectedSpecialtiesIds, setSelectedSpecialtiesIds] = useState<
    string[]
  >([]);

  const [updateDoctor, { isLoading: updating }] = useUpdateDoctorMutation();

  const form = useForm<FormValues>({
    resolver: zodResolver(validationSchema),
    defaultValues: {
      name: "",
      contactNumber: "",
      registrationNumber: "",
      experience: undefined,
      gender: "",
      appointmentFee: undefined,
      qualification: "",
      currentWorkingPlace: "",
      designation: "",
    },
  });
  useEffect(() => {
    if (!isSuccess || !doctorData) return;
    const typedDoctorData = doctorData as DoctorProfile;

    form.reset({
      name: typedDoctorData.name || "",
      contactNumber: typedDoctorData.contactNumber || "",
      registrationNumber: typedDoctorData.registrationNumber || "",
      experience: typedDoctorData.experience
        ? String(typedDoctorData.experience)
        : undefined,
      gender: typedDoctorData.gender || "",
      appointmentFee: typedDoctorData.appointmentFee
        ? String(typedDoctorData.appointmentFee)
        : undefined,
      qualification: typedDoctorData.qualification || "",
      currentWorkingPlace: typedDoctorData.currentWorkingPlace || "",
      designation: typedDoctorData.designation || "",
    });

    setSelectedSpecialtiesIds(
      typedDoctorData?.doctorSpecialities?.map((sp) => sp.specialityId) || []
    );
  }, [isSuccess, doctorData, form]);
  const onSubmit = async (values: FormValues) => {
    const specialties = selectedSpecialtiesIds.map((specialityId: string) => ({
      specialityId,
      isDeleted: false,
    }));

    // Helper function to filter out empty values
    const filterEmptyValues = (obj: Record<string, unknown>) => {
      return Object.entries(obj).reduce((acc, [key, value]) => {
        if (value !== "" && value !== undefined && value !== null) {
          acc[key] = value;
        }
        return acc;
      }, {} as Record<string, unknown>);
    };

    // Process form values - convert numbers and filter empty values
    const processedFormValues = {
      ...values,
      experience:
        values.experience && values.experience !== ""
          ? Number(values.experience)
          : undefined,
      appointmentFee:
        values.appointmentFee && values.appointmentFee !== ""
          ? Number(values.appointmentFee)
          : undefined,
    }; // Filter out empty values and only include specialties if there are any selected
    const processedValues = filterEmptyValues(processedFormValues);

    // Only add specialities if there are any selected - backend expects specialities
    if (selectedSpecialtiesIds.length > 0) {
      processedValues.specialities = specialties;
    }

    try {
      await updateDoctor({ body: processedValues, id }).unwrap();
      await refetch();
      setOpen(false);
      toast.success("Profile updated successfully!");
    } catch (error) {
      console.error("Update error:", error);
      // Log the full error response to see what the backend is rejecting
      if (error && typeof error === "object" && "data" in error) {
        console.error("Error details:", error.data);
      }
      toast.error("Failed to update profile");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Update Profile</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Name Field */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Contact Number Field */}
              <FormField
                control={form.control}
                name="contactNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Number</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter contact number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Registration Number Field */}
              <FormField
                control={form.control}
                name="registrationNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Registration Number</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter registration number"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />{" "}
              {/* Experience Field */}
              <FormField
                control={form.control}
                name="experience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Experience (years)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="0"
                        {...field}
                        value={field.value || ""}
                        onChange={(e) => field.onChange(e.target.value)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Gender Field */}
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gender</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      {" "}
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Gender.map((gender) => (
                          <SelectItem key={gender} value={gender}>
                            {gender === "MALE"
                              ? "Male"
                              : gender === "FEMALE"
                              ? "Female"
                              : "Other"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Appointment Fee Field */}{" "}
              <FormField
                control={form.control}
                name="appointmentFee"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Appointment Fee</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="0"
                        {...field}
                        value={field.value || ""}
                        onChange={(e) => field.onChange(e.target.value)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Qualification Field */}
              <FormField
                control={form.control}
                name="qualification"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Qualification</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter qualification" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Current Working Place Field */}
              <FormField
                control={form.control}
                name="currentWorkingPlace"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Working Place</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter current working place"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* Designation Field */}
              <FormField
                control={form.control}
                name="designation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Designation</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter designation" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>{" "}
            {/* Specialties Selection */}
            <div className="space-y-2">
              <MultipleSelectChip
                allSpecialties={allSpecialties}
                selectedIds={selectedSpecialtiesIds}
                setSelectedIds={setSelectedSpecialtiesIds}
              />
            </div>{" "}
            <div className="flex justify-end space-x-2">
              <Button
                type="button"
                variant="outline"
                className="cursor-pointer"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={updating}
                className="cursor-pointer disabled:cursor-not-allowed"
              >
                {updating ? "Saving..." : "Save"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default ProfileUpdateModal;

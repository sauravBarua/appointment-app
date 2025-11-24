import React, { useEffect } from "react";
import {
  useUpdateMYProfileMutation,
  useGetMYProfileQuery,
} from "@/redux/api/myProfile";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Gender } from "@/types/common";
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

type TProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  id: string;
};

const validationSchema = z.object({
  name: z.string().optional(),
  contactNumber: z.string().optional(),
  gender: z.string().optional(),
  address: z.string().optional(),
});

type FormValues = z.infer<typeof validationSchema>;

interface PatientProfile {
  name?: string;
  contactNumber?: string;
  gender?: string;
  address?: string;
}

const PatientUpdateModal = ({ open, setOpen }: TProps) => {
  const { data: patientData, refetch, isSuccess } = useGetMYProfileQuery(
    undefined
  );
  const [updatePatient, { isLoading: updating }] = useUpdateMYProfileMutation();

  const form = useForm<FormValues>({
    resolver: zodResolver(validationSchema),
    defaultValues: {
      name: "",
      contactNumber: "",
      gender: "",
      address: "",
    },
  });

  useEffect(() => {
    if (!isSuccess || !patientData) return;
    const typedPatientData = patientData.data as PatientProfile;

    form.reset({
      name: typedPatientData.name || "",
      contactNumber: typedPatientData.contactNumber || "",
      gender: typedPatientData.gender || "",
      address: typedPatientData.address || "",
    });
  }, [isSuccess, patientData, form]);

  const onSubmit = async (values: FormValues) => {
    try {
      const formData = new FormData();
      formData.append("data", JSON.stringify(values));

      await updatePatient(formData).unwrap();
      await refetch();
      setOpen(false);
      toast.success("Profile updated successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update profile");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Update Profile</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

              {/* Gender Field */}
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gender</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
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

              {/* Address Field */}
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter address" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end space-x-2 ">
              <Button
                className="cursor-pointer"
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                className="cursor-pointer"
                type="submit"
                disabled={updating}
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

export default PatientUpdateModal;

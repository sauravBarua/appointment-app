"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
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
import { toast } from "sonner";
import { useState } from "react";
import { useCreatespecialityMutation } from "@/redux/api/speciality-api";

type TProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

// Define form schema with Zod
const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  file: z.any().optional(),
});

const SpecialityModal = ({ open, setOpen }: TProps) => {
  const [createspeciality] = useCreatespecialityMutation();
  const [uploading, setUploading] = useState(false);
  const [fileData, setFileData] = useState<File | null>(null);

  // Initialize form
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileData(e.target.files[0]);
    }
  };
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setUploading(true);
    try {
      // Prepare form data with file
      const formData = new FormData();

      // The backend expects JSON data in a field called "data"
      const jsonData = JSON.stringify({ title: values.title });
      formData.append("data", jsonData);

      // The file field name is "file" as expected by multerUpload.single("file")
      if (fileData) {
        formData.append("file", fileData);
      }

      const res = await createspeciality(formData).unwrap();

      if (res?.data?.id) {
        toast.success("speciality created successfully!!");
        setOpen(false);
        form.reset();
        setFileData(null);
      }
    } catch (error) {
      console.error(error instanceof Error ? error.message : "Unknown error");
      toast.error("Failed to create speciality");
    } finally {
      setUploading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create A New speciality</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="speciality title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormItem>
              <FormLabel>Upload Icon</FormLabel>
              <FormControl>
                <Input
                  type="file"
                  onChange={handleFileChange}
                  accept="image/*"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
            <Button
              className="cursor-pointer"
              type="submit"
              disabled={uploading}
            >
              {uploading ? "Creating..." : "Create"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default SpecialityModal;

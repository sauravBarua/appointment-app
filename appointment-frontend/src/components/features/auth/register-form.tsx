"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Link from "next/link";
import { storeUserInfo } from "@/services/auth.services";
import { toast } from "sonner";
import { userLogin } from "@/services/actions/user-login";
import { registerPatient } from "@/services/actions/register-patient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { zodResolver } from "@hookform/resolvers/zod";

const validationSchema = z.object({
  name: z.string().min(1, "Please enter your name!"),
  email: z.string().email("Please enter a valid email address!"),
  contactNumber: z
    .string()
    .regex(/^\d{10}$/, "Please provide a valid phone number!"),
  password: z.string().min(6, "Must be at least 6 characters"),
});

type FormData = z.infer<typeof validationSchema>;

const defaultValues: FormData = {
  name: "",
  email: "",
  contactNumber: "",
  password: "",
};

const RegisterForm = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(validationSchema),
    defaultValues,
  });

  const handleRegister = async (values: FormData) => {
    const data = {
      email: values.email,
      password: values.password,
      patient: {
        name: values.name,
        contactNumber: values.contactNumber,
      },
    };
    try {
      const res = await registerPatient(data);
      if (res?.data?.id) {
        toast.success(res?.message);
        const result = await userLogin({
          password: values.password,
          email: values.email,
        });
        if (result?.data?.accessToken) {
          storeUserInfo({ accessToken: result?.data?.accessToken });
          router.push("/");
        }
      }
    } catch (err) {
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error("An error occurred during registration");
      }
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-muted/50">
      <div className="w-full max-w-md bg-background shadow-lg rounded-lg p-8">
        <div className="text-center mb-6">
          <div className="w-12 h-12 mx-auto bg-primary/10 flex items-center justify-center rounded-xl">
            <span className="text-primary text-2xl font-bold">📝</span>
          </div>
          <h2 className="text-2xl font-bold mt-4">Create an Account</h2>
          <p className="text-muted-foreground">Register to get started</p>
        </div>

        <form onSubmit={handleSubmit(handleRegister)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="Your Name"
              {...register("name")}
            />
            {errors.name && (
              <p className="text-destructive text-sm">
                {String(errors.name.message)}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-destructive text-sm">
                {String(errors.email.message)}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="contactNumber">Contact Number</Label>
            <Input
              id="contactNumber"
              type="tel"
              placeholder="Your phone number"
              {...register("contactNumber")}
            />
            {errors.contactNumber && (
              <p className="text-destructive text-sm">
                {String(errors.contactNumber.message)}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-destructive text-sm">
                {String(errors.password.message)}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full cursor-pointer bg-teal-600 hover:bg-teal-700 text-white"
          >
            Register
          </Button>
        </form>

        <div className="text-center text-muted-foreground mt-4">
          Already have an account?{" "}
          <Button variant="link" className="p-0 h-auto" asChild>
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;

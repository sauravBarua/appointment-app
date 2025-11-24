"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FieldValues, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { getUserInfo, storeUserInfo } from "@/services/auth.services";
import { userLogin } from "@/services/actions/user-login";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const validationSchema = z.object({
  email: z.string().email("Please enter a valid email address!"),
  password: z.string().min(6, "Must be at least 6 characters"),
});

const LoginForm = () => {
  const router = useRouter();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(validationSchema),
  });

  const handleLogin = async (values: FieldValues) => {
    try {
      const res = await userLogin(values);
      if (res?.data?.accessToken) {
        toast.success("Login successful!");
        storeUserInfo({ accessToken: res?.data?.accessToken });

        // Get user info and redirect based on role
        const userInfo = getUserInfo();
        const role = userInfo?.role;

        // Small delay to ensure state propagation
        setTimeout(() => {
          if (role) {
            switch (role) {
              case "ADMIN":
                router.replace("/dashboard/admin");
                break;
              case "DOCTOR":
                router.replace("/dashboard/doctor");
                break;
              case "PATIENT":
                router.replace("/doctors");
                break;
              case "SUPER_ADMIN":
                router.replace("/dashboard/super-admin");
                break;
              default:
                router.replace("/dashboard");
            }
          } else {
            router.replace("/dashboard");
          }
        }, 100);
      } else {
        setError(res.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Login failed. Please try again.");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-muted/50">
      <div className="w-full max-w-md bg-background shadow-lg rounded-lg p-8">
        <div className="text-center mb-6">
          <div className="w-12 h-12 mx-auto bg-primary/10 flex items-center justify-center rounded-xl">
            <span className="text-primary text-2xl font-bold">🔐</span>
          </div>
          <h2 className="text-2xl font-bold mt-4">Welcome Back</h2>
          <p className="text-muted-foreground">Sign in to your account</p>
        </div>

        {error && <p className="text-destructive text-center mb-4">{error}</p>}

        <form onSubmit={handleSubmit(handleLogin)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
            />
            {errors.email?.message && (
              <p className="text-destructive text-sm">
                {String(errors.email.message)}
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
            {errors.password?.message && (
              <p className="text-destructive text-sm">
                {String(errors.password.message)}
              </p>
            )}
          </div>

          <div className="text-right">
            <Button variant="link" className="p-0 h-auto" asChild>
              <Link href="/forgot-password">Forgot Password?</Link>
            </Button>
          </div>

          <Button
            type="submit"
            className="w-full cursor-pointer bg-teal-600 hover:bg-teal-700 text-white"
          >
            Login
          </Button>
        </form>

        <div className="text-center text-muted-foreground mt-4">
          Don&apos;t have an account?{" "}
          <Button variant="link" className="p-0 h-auto" asChild>
            <Link href="/register">Create one</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;

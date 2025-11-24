"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Key, CheckCircle } from "lucide-react";
import { useForgotPasswordMutation } from "@/redux/api/authApi";
import { toast } from "sonner";

const validationSchema = z.object({
  email: z.string().email("Please enter a valid email address!"),
});

type FormValues = z.infer<typeof validationSchema>;

const ForgotPassword = () => {
  const [forgotPassword, { isSuccess }] = useForgotPasswordMutation();

  const form = useForm<FormValues>({
    resolver: zodResolver(validationSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      const res = await forgotPassword(values);

      if ("data" in res && res.data.status === 200) {
        toast.success("Check Your Email for Reset Link");
      } else {
        throw new Error("Something Went Wrong, Try Again");
      }
    } catch (error) {
      console.error("Forgot password error:", error);
      // Error handled by the form
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="w-24 h-24 flex items-center justify-center bg-primary/10 rounded-full">
                <Key className="w-12 h-12 text-primary" />
              </div>
              <CardTitle className="text-2xl font-semibold text-center">
                Forgot Password
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {isSuccess && (
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  An Email with reset password link was sent to your email
                </AlertDescription>
              </Alert>
            )}

            {!isSuccess && (
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-4"
                >
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Email</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="Enter your email address"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                  >
                    Send Reset Link
                  </Button>
                </form>
              </Form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ForgotPassword;

"use client";

import {
  useConfirmAppointmentMutation,
  useSendConfirmationEmailMutation,
} from "@/redux/api/appointmentApi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { use } from "react";
import Link from "next/link";
import { toast } from "sonner";

interface PropTypes {
  params: Promise<{
    token: string;
  }>;
}

interface ApiError {
  data?: {
    message?: string;
  };
  message?: string;
}

interface ConfirmationResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    status: string;
    // ... other appointment fields
  };
}

const AppointmentConfirmationPage = ({ params }: PropTypes) => {
  const { token } = use(params);
  const [confirmAppointment, { isLoading }] = useConfirmAppointmentMutation();
  const [sendConfirmationEmail] = useSendConfirmationEmailMutation();
  const [confirmationStatus, setConfirmationStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [appointmentData, setAppointmentData] =
    useState<ConfirmationResponse | null>(null);

  useEffect(() => {
    const handleConfirmation = async () => {
      try {
        const response = await confirmAppointment(token).unwrap();
        setConfirmationStatus("success");
        setAppointmentData(response);

        // Send confirmation email after successful appointment confirmation
        try {
          if (response.data?.id) {
            await sendConfirmationEmail(response.data.id).unwrap();
            toast.success(
              "Appointment confirmed! Confirmation email sent successfully."
            );
          }
        } catch (emailError) {
          console.error("Failed to send confirmation email:", emailError);
          toast.warning(
            "Appointment confirmed, but failed to send confirmation email."
          );
        }
      } catch (error) {
        setConfirmationStatus("error");
        const apiError = error as ApiError;
        setErrorMessage(
          apiError?.data?.message ||
            apiError?.message ||
            "Failed to confirm appointment"
        );
      }
    };

    if (token && confirmationStatus === "idle") {
      handleConfirmation();
    }
  }, [token, confirmAppointment, sendConfirmationEmail, confirmationStatus]);

  const renderContent = () => {
    if (isLoading || confirmationStatus === "idle") {
      return (
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-16 w-16 animate-spin text-primary" />
          <h2 className="text-xl font-semibold">
            Confirming your appointment...
          </h2>
          <p className="text-gray-600 text-center">
            Please wait while we confirm your appointment.
          </p>
        </div>
      );
    }
    if (confirmationStatus === "success") {
      return (
        <div className="flex flex-col items-center space-y-4">
          <CheckCircle className="h-16 w-16 text-green-500" />
          <h2 className="text-xl font-semibold text-green-700">
            Appointment Confirmed!
          </h2>
          <p className="text-gray-600 text-center">
            {appointmentData?.message ||
              "Your appointment has been successfully confirmed and a confirmation email has been sent to you."}
            {appointmentData?.data?.id && (
              <span className="block mt-2 text-sm text-gray-500">
                Appointment ID: {appointmentData.data.id}
              </span>
            )}
          </p>
          <div className="flex space-x-4 mt-6">
            <Link href="/dashboard/patient/appointments">
              <Button>View My Appointments</Button>
            </Link>
            <Link href="/doctors">
              <Button variant="outline">Book Another Appointment</Button>
            </Link>
          </div>
        </div>
      );
    }

    if (confirmationStatus === "error") {
      return (
        <div className="flex flex-col items-center space-y-4">
          <XCircle className="h-16 w-16 text-red-500" />
          <h2 className="text-xl font-semibold text-red-700">
            Confirmation Failed
          </h2>
          <p className="text-gray-600 text-center">{errorMessage}</p>
          <div className="flex space-x-4 mt-6">
            <Link href="/dashboard/patient/appointments">
              <Button variant="outline">View My Appointments</Button>
            </Link>
            <Link href="/doctors">
              <Button>Book New Appointment</Button>
            </Link>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-md mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-center">
              Appointment Confirmation
            </CardTitle>
          </CardHeader>
          <CardContent className="py-8">{renderContent()}</CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AppointmentConfirmationPage;

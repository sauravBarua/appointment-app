"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";

interface ConfirmationResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    status: string;
  };
}

const AppointmentConfirmationContent = () => {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const status = searchParams.get("status");

  const [isLoading, setIsLoading] = useState(false);
  const [confirmationStatus, setConfirmationStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [appointmentData, setAppointmentData] =
    useState<ConfirmationResponse | null>(null);

  useEffect(() => {
    // Check for Gmail redirect parameters
    const qParam = searchParams.get("q");
    if (qParam && !token) {
      try {
        // Decode the Gmail redirect URL
        const decodedUrl = decodeURIComponent(qParam);
        const url = new URL(decodedUrl);
        const redirectToken = url.searchParams.get("token");

        if (redirectToken) {
          // Redirect to clean URL with token
          window.location.href = `/appointment/confirm?token=${redirectToken}`;
          return;
        }
      } catch (error) {
        console.error("Error parsing Gmail redirect:", error);
      }
    }

    // Handle direct status redirects from backend
    if (status === "success") {
      setConfirmationStatus("success");
      setAppointmentData({
        success: true,
        message: "Appointment confirmed successfully!",
        data: { id: "", status: "CONFIRMED" },
      });
      toast.success("Appointment confirmed successfully!");
      return;
    }

    if (status === "error") {
      setConfirmationStatus("error");
      setErrorMessage("Failed to confirm appointment. Please try again.");
      toast.error("Failed to confirm appointment.");
      return;
    }

    // Handle token-based confirmation
    const handleConfirmation = async () => {
      if (!token) {
        setConfirmationStatus("error");
        setErrorMessage("No confirmation token provided.");
        return;
      }

      setIsLoading(true);

      try {
        // Use environment variable for backend URL
        const backendUrl =
          process.env.NEXT_PUBLIC_BACKEND_API_URL ||
          "http://localhost:5000/api/v1";

        // Make direct API call to backend
        const response = await fetch(
          `${backendUrl}/appointment/confirm/${token}`,
          {
            method: "GET",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
            // Add this for CORS
            credentials: "include",
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.success) {
          setConfirmationStatus("success");
          setAppointmentData(data);
          toast.success("Appointment confirmed successfully!");
        } else {
          setConfirmationStatus("error");
          setErrorMessage(data.message || "Failed to confirm appointment");
          toast.error(data.message || "Failed to confirm appointment");
        }
      } catch (error) {
        setConfirmationStatus("error");
        let errorMsg = "Network error. Please try again.";

        if (error instanceof Error) {
          if (error.message.includes("Failed to fetch")) {
            errorMsg =
              "Cannot connect to server. Please ensure the backend server is running on localhost:5000";
          } else if (error.message.includes("HTTP error")) {
            errorMsg = `Server error: ${error.message}. Please try again later.`;
          }
        }

        setErrorMessage(errorMsg);
        toast.error(errorMsg);
        console.error("Confirmation error:", error);
        console.error(
          "Backend URL:",
          process.env.NEXT_PUBLIC_BACKEND_API_URL ||
            "http://localhost:5000/api/v1"
        );
      } finally {
        setIsLoading(false);
      }
    };

    if (token && confirmationStatus === "idle") {
      handleConfirmation();
    }
  }, [token, status, confirmationStatus]);

  const renderContent = () => {
    if (isLoading || (confirmationStatus === "idle" && token)) {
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
              "Your appointment has been successfully confirmed."}
            {appointmentData?.data?.id && (
              <span className="block mt-2 text-sm text-gray-500">
                Appointment ID: {appointmentData.data.id}
              </span>
            )}
          </p>
          <div className="flex space-x-4 mt-6">
            <Link href="/dashboard/patient/appointments">
              <Button className="cursor-pointer">View My Appointments</Button>
            </Link>
            <Link href="/doctors">
              <Button variant="outline" className="cursor-pointer">
                Book Another Appointment
              </Button>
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
              <Button variant="outline" className="cursor-pointer">
                View My Appointments
              </Button>
            </Link>
            <Link href="/doctors">
              <Button className="cursor-pointer">Book New Appointment</Button>
            </Link>
          </div>
        </div>
      );
    }

    // Default state when no token
    return (
      <div className="flex flex-col items-center space-y-4">
        <h2 className="text-xl font-semibold text-gray-700">
          Appointment Confirmation
        </h2>
        <p className="text-gray-600 text-center">
          Invalid or missing confirmation token. Please check your confirmation
          link.
        </p>
        <div className="flex space-x-4 mt-6">
          <Link href="/doctors">
            <Button className="cursor-pointer">Book Appointment</Button>
          </Link>
        </div>
      </div>
    );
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

const AppointmentConfirmationPage = () => {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-md mx-auto">
            <Card>
              <CardContent className="py-8">
                <div className="flex flex-col items-center space-y-4">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p className="text-gray-600">Loading confirmation page...</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      }
    >
      <AppointmentConfirmationContent />
    </Suspense>
  );
};

export default AppointmentConfirmationPage;

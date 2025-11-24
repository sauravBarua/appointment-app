import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  UserCheck,
  Shield,
  Clock,
} from "lucide-react";

interface PatientProfile {
  role?: string;
  name?: string;
  email?: string;
  gender?: string;
  contactNumber?: string;
  address?: string;
  createdAt?: string;
  status?: string;
  profileImg?: string;
  id?: string;
}

interface PatientData {
  data?: PatientProfile;
  meta?: unknown;
}

interface PatientInformationProps {
  data?: PatientData | PatientProfile; // Allow both nested and direct data
}

const InformationItem = ({
  icon,
  label,
  value,
  className = "",
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number | null | undefined;
  className?: string;
}) => (
  <div
    className={`flex items-start space-x-3 p-4 rounded-lg bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 hover:shadow-sm transition-all duration-200 ${className}`}
  >
    <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
      <div className="text-primary">{icon}</div>
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">
        {label}
      </p>
      <p className="text-sm font-semibold text-slate-900 break-words">
        {value || "Not specified"}
      </p>
    </div>
  </div>
);

const PatientInformation = ({ data }: PatientInformationProps) => {
  // Helper function to get the actual patient profile data
  const getPatientProfile = (): PatientProfile | undefined => {
    if (!data) return undefined;

    // Check if data has a nested 'data' property (PatientData structure)
    if ("data" in data && data.data) {
      return data.data;
    }

    // Otherwise, assume it's already a PatientProfile
    return data as PatientProfile;
  };

  const patientProfile = getPatientProfile();

  const formatJoinedDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "2-digit",
      });
    } catch {
      return "Invalid Date";
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl p-6 border border-primary/20">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              {patientProfile?.name || "Patient Profile"}
            </h1>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                {patientProfile?.role || "Patient"}
              </Badge>
              {patientProfile?.status && (
                <Badge
                  variant={
                    patientProfile?.status === "ACTIVE"
                      ? "default"
                      : "secondary"
                  }
                  className={
                    patientProfile?.status === "ACTIVE"
                      ? "bg-green-100 text-green-800"
                      : ""
                  }
                >
                  {patientProfile?.status}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="bg-slate-50 border-b">
          <h2 className="text-xl font-semibold text-slate-900 flex items-center">
            <User className="h-5 w-5 mr-2 text-primary" />
            Personal Information
          </h2>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InformationItem
              icon={<User className="h-4 w-4" />}
              label="Full Name"
              value={patientProfile?.name}
            />
            <InformationItem
              icon={<Mail className="h-4 w-4" />}
              label="Email Address"
              value={patientProfile?.email}
            />
            <InformationItem
              icon={<UserCheck className="h-4 w-4" />}
              label="Gender"
              value={patientProfile?.gender}
            />
            <InformationItem
              icon={<Phone className="h-4 w-4" />}
              label="Contact Number"
              value={patientProfile?.contactNumber}
            />
            <InformationItem
              icon={<MapPin className="h-4 w-4" />}
              label="Address"
              value={patientProfile?.address}
              className="md:col-span-2"
            />
          </div>
        </CardContent>
      </Card>

      {/* Account Information */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="bg-slate-50 border-b">
          <h2 className="text-xl font-semibold text-slate-900 flex items-center">
            <Shield className="h-5 w-5 mr-2 text-primary" />
            Account Information
          </h2>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InformationItem
              icon={<Calendar className="h-4 w-4" />}
              label="Member Since"
              value={formatJoinedDate(patientProfile?.createdAt)}
            />
            <InformationItem
              icon={<Clock className="h-4 w-4" />}
              label="Account Status"
              value={patientProfile?.status}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientInformation;

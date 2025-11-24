import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Building2,
  Calendar,
  Star,
  DollarSign,
  Award,
  UserCheck,
  Stethoscope,
} from "lucide-react";

interface Speciality {
  id: string;
  title: string;
  icon?: string;
}

interface DoctorSpeciality {
  specialityId: string;
  doctorId: string;
  speciality: Speciality;
}

interface DoctorProfile {
  role?: string;
  name?: string;
  email?: string;
  gender?: string;
  designation?: string;
  appointmentFee?: number;
  qualification?: string;
  currentWorkingPlace?: string;
  createdAt?: string;
  status?: string;
  averageRating?: number;
  experience?: number;
  address?: string;
  contactNumber?: string;
  registrationNumber?: string;
  profileImg?: string;
  id?: string;
  doctorSpecialities?: DoctorSpeciality[];
}

interface DoctorData {
  data?: DoctorProfile;
  meta?: unknown;
}

interface DoctorInformationProps {
  data?: DoctorData | DoctorProfile; // Allow both nested and direct data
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

const DoctorInformation = ({ data }: DoctorInformationProps) => {
  // Helper function to get the actual doctor profile data
  const getDoctorProfile = (): DoctorProfile | undefined => {
    if (!data) return undefined;

    // Check if data has a nested 'data' property (DoctorData structure)
    if ("data" in data && data.data) {
      return data.data;
    }

    // Otherwise, assume it's already a DoctorProfile
    return data as DoctorProfile;
  };

  const doctorProfile = getDoctorProfile();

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
              {doctorProfile?.name || "Doctor Profile"}
            </h1>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                {doctorProfile?.designation || "Medical Professional"}
              </Badge>
              {doctorProfile?.status && (
                <Badge
                  variant={
                    doctorProfile?.status === "ACTIVE" ? "default" : "secondary"
                  }
                  className={
                    doctorProfile?.status === "ACTIVE"
                      ? "bg-green-100 text-green-800"
                      : ""
                  }
                >
                  {doctorProfile?.status}
                </Badge>
              )}
            </div>
          </div>
          {doctorProfile?.averageRating && (
            <div className="flex items-center space-x-1 bg-white rounded-lg px-3 py-2 shadow-sm">
              <Star className="h-4 w-4 text-yellow-500 fill-current" />
              <span className="font-semibold text-slate-900">
                {doctorProfile.averageRating.toFixed(1)}
              </span>
            </div>
          )}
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
              value={doctorProfile?.name}
            />
            <InformationItem
              icon={<Mail className="h-4 w-4" />}
              label="Email Address"
              value={doctorProfile?.email}
            />
            <InformationItem
              icon={<UserCheck className="h-4 w-4" />}
              label="Gender"
              value={doctorProfile?.gender}
            />
            <InformationItem
              icon={<Phone className="h-4 w-4" />}
              label="Contact Number"
              value={doctorProfile?.contactNumber}
            />
            <InformationItem
              icon={<MapPin className="h-4 w-4" />}
              label="Address"
              value={doctorProfile?.address}
              className="md:col-span-2"
            />
          </div>
        </CardContent>
      </Card>

      {/* Professional Information */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="bg-slate-50 border-b">
          <h2 className="text-xl font-semibold text-slate-900 flex items-center">
            <Stethoscope className="h-5 w-5 mr-2 text-primary" />
            Professional Information
          </h2>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InformationItem
              icon={<GraduationCap className="h-4 w-4" />}
              label="Qualification"
              value={doctorProfile?.qualification}
            />
            <InformationItem
              icon={<Award className="h-4 w-4" />}
              label="Registration Number"
              value={doctorProfile?.registrationNumber}
            />
            <InformationItem
              icon={<Building2 className="h-4 w-4" />}
              label="Current Working Place"
              value={doctorProfile?.currentWorkingPlace}
            />
            <InformationItem
              icon={<Calendar className="h-4 w-4" />}
              label="Experience"
              value={
                doctorProfile?.experience
                  ? `${doctorProfile?.experience} years`
                  : undefined
              }
            />
            <InformationItem
              icon={<DollarSign className="h-4 w-4" />}
              label="Consultation Fee"
              value={
                doctorProfile?.appointmentFee
                  ? `$${doctorProfile?.appointmentFee}`
                  : undefined
              }
            />
            <InformationItem
              icon={<Calendar className="h-4 w-4" />}
              label="Joined Date"
              value={formatJoinedDate(doctorProfile?.createdAt)}
            />
          </div>

          {/* Specialities Section */}
          {doctorProfile?.doctorSpecialities &&
            doctorProfile.doctorSpecialities.length > 0 && (
              <>
                <Separator className="my-6" />
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                    <Stethoscope className="h-4 w-4 mr-2 text-primary" />
                    Medical Specialities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {doctorProfile.doctorSpecialities.map((spec, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="px-3 py-1 bg-primary/5 border-primary/20 text-primary hover:bg-primary/10"
                      >
                        {spec.speciality.title}
                      </Badge>
                    ))}
                  </div>
                </div>
              </>
            )}
        </CardContent>
      </Card>
    </div>
  );
};

export default DoctorInformation;

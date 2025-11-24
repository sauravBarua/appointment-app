import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  UserCheck,
  Shield,
  Settings,
  Building2,
  Clock,
  Key,
} from "lucide-react";

interface AdminProfile {
  role?: string;
  name?: string;
  email?: string;
  gender?: string;
  createdAt?: string;
  status?: string;
  address?: string;
  contactNumber?: string;
  profileImg?: string;
  id?: string;
}

interface AdminData {
  data?: AdminProfile;
  meta?: unknown;
}

interface AdminInformationProps {
  data?: AdminData | AdminProfile;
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

const AdminInformation = ({ data }: AdminInformationProps) => {
  // Helper function to get the actual admin profile data
  const getAdminProfile = (): AdminProfile | undefined => {
    if (!data) return undefined;

    // Check if data has a nested 'data' property (AdminData structure)
    if ("data" in data && data.data) {
      return data.data;
    }

    // Otherwise, assume it's already an AdminProfile
    return data as AdminProfile;
  };

  const adminProfile = getAdminProfile();

  const formatJoinedDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return "Invalid Date";
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status?.toUpperCase()) {
      case "ACTIVE":
        return "bg-green-100 text-green-800 border-green-200";
      case "INACTIVE":
        return "bg-red-100 text-red-800 border-red-200";
      case "SUSPENDED":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl p-6 border border-primary/20">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              {adminProfile?.name || "Administrator Profile"}
            </h1>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                <Shield className="h-3 w-3 mr-1" />
                System Administrator
              </Badge>
              {adminProfile?.status && (
                <Badge className={getStatusColor(adminProfile.status)}>
                  {adminProfile.status}
                </Badge>
              )}
            </div>
          </div>
          <div className="hidden sm:block">
            <div className="bg-primary/10 p-4 rounded-lg">
              <Settings className="h-8 w-8 text-primary" />
            </div>
          </div>
        </div>
      </div>

      {/* Personal Information Card */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-teal-50 to-teal-100 rounded-t-lg">
          <CardTitle className="text-lg font-semibold text-slate-900 flex items-center">
            <User className="h-5 w-5 mr-2 text-primary" />
            Personal Information
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InformationItem
              icon={<User className="h-5 w-5" />}
              label="Full Name"
              value={adminProfile?.name}
            />
            <InformationItem
              icon={<Mail className="h-5 w-5" />}
              label="Email Address"
              value={adminProfile?.email}
            />
            <InformationItem
              icon={<Phone className="h-5 w-5" />}
              label="Contact Number"
              value={adminProfile?.contactNumber}
            />
            <InformationItem
              icon={<UserCheck className="h-5 w-5" />}
              label="Gender"
              value={adminProfile?.gender}
            />
            <InformationItem
              icon={<MapPin className="h-5 w-5" />}
              label="Address"
              value={adminProfile?.address}
              className="md:col-span-2"
            />
          </div>
        </CardContent>
      </Card>

      {/* System Information Card */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-t-lg">
          <CardTitle className="text-lg font-semibold text-slate-900 flex items-center">
            <Shield className="h-5 w-5 mr-2 text-primary" />
            System Information
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InformationItem
              icon={<Key className="h-5 w-5" />}
              label="Role"
              value={adminProfile?.role || "ADMIN"}
            />
            <InformationItem
              icon={<UserCheck className="h-5 w-5" />}
              label="Account Status"
              value={adminProfile?.status}
            />
            <InformationItem
              icon={<Calendar className="h-5 w-5" />}
              label="Member Since"
              value={formatJoinedDate(adminProfile?.createdAt)}
            />
            <InformationItem
              icon={<Building2 className="h-5 w-5" />}
              label="User ID"
              value={adminProfile?.id}
            />
          </div>
        </CardContent>
      </Card>

      {/* Administrative Privileges Card */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-t-lg">
          <CardTitle className="text-lg font-semibold text-slate-900 flex items-center">
            <Settings className="h-5 w-5 mr-2 text-primary" />
            Administrative Privileges
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-teal-50 border border-teal-200 rounded-lg p-4 text-center">
              <User className="h-6 w-6 text-teal-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-teal-900">
                User Management
              </p>
              <p className="text-xs text-teal-600 mt-1">Full Access</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
              <Calendar className="h-6 w-6 text-green-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-green-900">
                Schedule Management
              </p>
              <p className="text-xs text-green-600 mt-1">Full Access</p>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
              <Settings className="h-6 w-6 text-purple-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-purple-900">
                System Settings
              </p>
              <p className="text-xs text-purple-600 mt-1">Full Access</p>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
              <Shield className="h-6 w-6 text-orange-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-orange-900">
                Security Management
              </p>
              <p className="text-xs text-orange-600 mt-1">Full Access</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions Card */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-t-lg">
          <CardTitle className="text-lg font-semibold text-slate-900 flex items-center">
            <Clock className="h-5 w-5 mr-2 text-primary" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="text-center py-8 text-slate-500">
            <Clock className="h-12 w-12 mx-auto mb-4 text-slate-300" />
            <p className="text-sm">Activity tracking feature coming soon</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminInformation;

"use client";

import { useGetMYProfileQuery } from "@/redux/api/myProfile";
import { getUserInfo } from "@/services/auth.services";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useEffect, useState } from "react";
import {
  Stethoscope,
  UserCheck,
  Users,
  Shield,
  Settings,
  LogOut,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { logoutUser } from "@/services/actions/logout-user";

export function DashboardHeader() {
  const [userRole, setUserRole] = useState<string>("");
  const [userName, setUserName] = useState<string>("");
  const { data, isLoading } = useGetMYProfileQuery(undefined);
  const router = useRouter();

  useEffect(() => {
    const userInfo = getUserInfo();
    if (userInfo) {
      setUserRole(userInfo.role || "");
      setUserName(userInfo.name || "");
    }
  }, []);

  const handleProfileClick = () => {
    const normalizedRole = userRole?.toLowerCase();
    router.push(`/dashboard/${normalizedRole}/profile`);
  };

  const handleSignOut = async () => {
    await logoutUser(router);
  };

  if (isLoading) {
    return (
      <div className="flex items-center gap-3 ml-auto mr-4">
        <div className="animate-pulse flex items-center gap-3">
          <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
          <div className="w-24 h-4 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  const userData = data?.data;
  const displayName = userData?.name || userName || "User";
  const profileImage = userData?.profileImg;

  // Generate initials
  const initials = displayName
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Get role-specific information
  const getRoleInfo = () => {
    switch (userRole) {
      case "DOCTOR":
        return {
          icon: <Stethoscope className="h-3 w-3" />,
          label: userData?.designation || "Doctor",
          badgeColor: "bg-teal-100 text-teal-700",
          avatarColor: "bg-teal-100 text-teal-700",
        };
      case "ADMIN":
        return {
          icon: <Users className="h-3 w-3" />,
          label: "Administrator",
          badgeColor: "bg-blue-100 text-blue-700",
          avatarColor: "bg-blue-100 text-blue-700",
        };
      case "PATIENT":
        return {
          icon: <UserCheck className="h-3 w-3" />,
          label: "Patient",
          badgeColor: "bg-green-100 text-green-700",
          avatarColor: "bg-green-100 text-green-700",
        };
      case "SUPER_ADMIN":
        return {
          icon: <Shield className="h-3 w-3" />,
          label: "Super Admin",
          badgeColor: "bg-purple-100 text-purple-700",
          avatarColor: "bg-purple-100 text-purple-700",
        };
      default:
        return {
          icon: <UserCheck className="h-3 w-3" />,
          label: "User",
          badgeColor: "bg-gray-100 text-gray-700",
          avatarColor: "bg-gray-100 text-gray-700",
        };
    }
  };

  const roleInfo = getRoleInfo();

  return (
    <div className="flex items-center gap-3 ml-auto mr-4">
      <div className="text-right">
        <p className="text-sm font-medium text-slate-900">{displayName}</p>
        <div className="flex items-center justify-end gap-1">
          <Badge
            variant="secondary"
            className={`text-xs px-2 py-0 ${roleInfo.badgeColor}`}
          >
            {roleInfo.icon}
            <span className="ml-1">{roleInfo.label}</span>
          </Badge>
        </div>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-auto p-0 hover:bg-transparent">
            <Avatar className="h-9 w-9 ring-2 ring-white shadow-sm cursor-pointer hover:ring-teal-200 transition-all">
              <AvatarImage
                src={profileImage || "/images/doctor.png"}
                alt={displayName}
                className="object-cover"
              />
              <AvatarFallback
                className={`text-xs font-semibold ${roleInfo.avatarColor}`}
              >
                {initials}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">{displayName}</p>
              <p className="text-xs leading-none text-muted-foreground">
                {roleInfo.label}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={handleProfileClick}
            className="cursor-pointer"
          >
            <User className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer">
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={handleSignOut}
            className="cursor-pointer text-red-600"
          >
            <LogOut className="mr-2 h-4 w-4" />
            <span>Sign out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

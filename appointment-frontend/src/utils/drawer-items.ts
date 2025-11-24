import { USER_ROLE } from "@/contants/role";
import { DrawerItem } from "@/types/sidebar";
import type { UserRole } from "@/types";
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  CalendarDays,
  Target,
  User,
  Key,
  Calendar
} from "lucide-react";

export const drawerItems = (role: UserRole): DrawerItem[] => {
  const roleMenus: DrawerItem[] = [];
  const defaultMenus = [
    {
      title: "Profile",
      path: `${role}/profile`,
      icon: User,
    },
    {
      title: "Change Password",
      path: `change-password`,
      icon: Key,
    },
  ];

  switch (role) {
    case USER_ROLE.SUPER_ADMIN:
      roleMenus.push(
        {
          title: "Dashboard",
          path: `${role}`,
          icon: LayoutDashboard,
        },
        {
          title: "Manage Users",
          path: `${role}/manage-users`,
          icon: Users,
        }
      );
      break;

    case USER_ROLE.ADMIN:
      roleMenus.push(
        {
          title: "Dashboard",
          path: `${role}`,
          icon: LayoutDashboard,
        },
        {
          title: "Specialties",
          path: `${role}/specialties`,
          icon: Target,
        },
        {
          title: "Doctors",
          path: `${role}/doctors`,
          icon: Stethoscope,
        },
        {
          title: "Schedules",
          path: `${role}/schedules`,
          icon: CalendarDays,
        },
        {
          title: "Appointments",
          path: `${role}/appointments`,
          icon: Calendar,
        }      );
      break;
      
    case USER_ROLE.DOCTOR:
      roleMenus.push(
        {
          title: "Dashboard",
          path: `${role}`,
          icon: LayoutDashboard,
        },
        {
          title: "Schedules",
          path: `${role}/schedules`,
          icon: CalendarDays,
        },
        {
          title: "Appointments",
          path: `${role}/appointment`,
          icon: Calendar,
        }
      );
      break;

    case USER_ROLE.PATIENT:
      roleMenus.push({
        title: "Appointments",
        path: `${role}/appointments`,
        icon: Calendar,
      });
      break;

    default:
      break;
  }

  return [...roleMenus, ...defaultMenus];
};

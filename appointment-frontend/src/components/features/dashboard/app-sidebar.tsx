"use client";

import {
  LayoutDashboard,
  Users,
  Stethoscope,
  CalendarDays,
  Calendar,
  Star,
  User,
  Key,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

// Dropdown menu removed from sidebar per UX requirement
import { USER_ROLE } from "@/contants/role";
import { DrawerItem } from "@/types/sidebar";
import { getUserInfo } from "@/services/auth.services";
import { getRoleFromToken } from "@/utils/jwt";
import { useEffect, useState } from "react";
import Link from "next/link";
// logoutUser removed — user menu removed

const getDrawerItems = (role: string): DrawerItem[] => {
  const normalizedRole = role?.toUpperCase?.() || "";
  const roleMenus: DrawerItem[] = [];
  const defaultMenus: DrawerItem[] = [
    {
      title: "Profile",
      path: `dashboard/${normalizedRole.toLowerCase()}/profile`,
      icon: User,
    },
    {
      title: "Change Password",
      path: `dashboard/change-password`,
      icon: Key,
    },
  ];
  switch (normalizedRole) {
    case USER_ROLE.SUPER_ADMIN:
      roleMenus.push(
        {
          title: "Dashboard",
          path: `dashboard/${normalizedRole.toLowerCase()}`,
          icon: LayoutDashboard,
        },
        {
          title: "Manage Users",
          path: `dashboard/${normalizedRole.toLowerCase()}/manage-users`,
          icon: Users,
        }
      );
      break;
    case USER_ROLE.ADMIN:
      roleMenus.push(
        {
          title: "Dashboard",
          path: `dashboard/${normalizedRole.toLowerCase()}`,
          icon: LayoutDashboard,
        },
        {
          title: "Speciality",
          path: `dashboard/${normalizedRole.toLowerCase()}/speciality`,
          icon: Star,
        },
        {
          title: "Doctors",
          path: `dashboard/${normalizedRole.toLowerCase()}/doctors`,
          icon: Stethoscope,
        },
        {
          title: "Schedules",
          path: `dashboard/${normalizedRole.toLowerCase()}/schedules`,
          icon: CalendarDays,
        },
        {
          title: "Appointments",
          path: `dashboard/${normalizedRole.toLowerCase()}/appointments`,
          icon: Calendar,
        }
      );
      break;
    case USER_ROLE.DOCTOR:
      roleMenus.push(
        {
          title: "Dashboard",
          path: `dashboard/${normalizedRole.toLowerCase()}`,
          icon: LayoutDashboard,
        },
        {
          title: "Schedules",
          path: `dashboard/${normalizedRole.toLowerCase()}/schedules`,
          icon: CalendarDays,
        },
        {
          title: "Appointments",
          path: `dashboard/${normalizedRole.toLowerCase()}/appointment`,
          icon: Calendar,
        }
      );
      break;
    case USER_ROLE.PATIENT:
      roleMenus.push(
        {
          title: "Doctors",
          path: "doctors",
          icon: Stethoscope,
        },
        {
          title: "My Appointments",
          path: `dashboard/${normalizedRole.toLowerCase()}/appointments`,
          icon: Calendar,
        }
      );
      break;
    default:
      break;
  }
  return [...roleMenus, ...defaultMenus];
};

export function AppSidebar() {
  // username removed from sidebar display
  const [menuItems, setMenuItems] = useState<DrawerItem[]>([]);
  useEffect(() => {
    const userInfo = getUserInfo();
    let role = "";
    if (userInfo) {
      // Try to get the token from userInfo or localStorage
      let token = undefined;
      if (userInfo.token) {
        token = userInfo.token;
      } else {
        // fallback: try to get from localStorage
        try {
          token = localStorage.getItem("accessToken");
        } catch {}
      }
      if (token) {
        role = getRoleFromToken(token) || "";
      } else if (userInfo.role) {
        // fallback to userInfo.role if token is not available
        role = userInfo.role;
      }
      setMenuItems(getDrawerItems(role));
    }
  }, []);
  // profile and sign-out handlers removed along with user menu
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={`/${item.path}`}>
                      {item.icon && <item.icon />}
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import useUserInfo from "@/hooks/useUser-info";
import { useGetMYProfileQuery } from "@/redux/api/myProfile";
import { logoutUser } from "@/services/actions/logout-user";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, LogOut, Settings } from "lucide-react";
import { useEffect } from "react";
import { baseApi } from "@/redux/api/baseApi";
import { useDispatch } from "react-redux";

const AuthButton = () => {
  const userInfo = useUserInfo();
  const router = useRouter();
  const dispatch = useDispatch();
  const { data: profileData, refetch } = useGetMYProfileQuery(undefined, {
    skip: !userInfo?.userId,
  });

  // Refetch profile data when userInfo changes
  useEffect(() => {
    if (userInfo?.userId) {
      refetch();
    }
  }, [userInfo?.userId, refetch]);

  // Clear cache when user logs out
  useEffect(() => {
    if (!userInfo?.userId) {
      // Clear all API cache when user is logged out
      dispatch(baseApi.util.resetApiState());
    }
  }, [userInfo?.userId, dispatch]);

  const handleLogOut = async () => {
    await logoutUser(router);
  };

  const profile = profileData?.data;

  return (
    <>
      {userInfo?.userId ? (
        <>
          {userInfo?.role === "patient" ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-10 w-10 rounded-full cursor-pointer"
                >
                  <Avatar className="h-10 w-10">
                    <AvatarImage
                      src={profile?.profileImg || ""}
                      alt={profile?.name || "User"}
                    />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {profile?.name?.charAt(0)?.toUpperCase() || "P"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {profile?.name || "Patient"}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {profile?.email ||
                        userInfo?.email ||
                        "patient@example.com"}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/patient" className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    <span>Dashboard</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/dashboard/patient/profile"
                    className="cursor-pointer"
                  >
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Profile Settings</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogOut}
                  className="cursor-pointer"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              className="cursor-pointer"
              variant="destructive"
              onClick={handleLogOut}
            >
              Logout
            </Button>
          )}
        </>
      ) : (
        <Button
          asChild
          className="bg-teal-600 hover:bg-teal-700 text-white cursor-pointer"
        >
          <Link href="/login">Sign In</Link>
        </Button>
      )}
    </>
  );
};

export default AuthButton;

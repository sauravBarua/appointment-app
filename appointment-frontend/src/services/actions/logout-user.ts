"use client";

import { authKey } from "@/contants/authkey";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { deleteCookies } from "./delete-cookies";
import { removeFromLocalStorage } from "@/utils/local-storage";
import Cookies from "js-cookie";

export const logoutUser = async (router: AppRouterInstance) => {
  // Handle client-side storage
  removeFromLocalStorage(authKey);
  Cookies.remove("accessToken", { path: "/" });

  // Call server action to handle server-side cookies
  await deleteCookies([authKey, "refreshToken"]);

  // Trigger custom event to notify components of auth change
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("auth-changed"));
  }

  // Navigate
  router.push("/");
  router.refresh();
};

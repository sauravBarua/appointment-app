import { authKey } from "@/contants/authkey";
import { decodedToken } from "@/utils/jwt";
import Cookies from "js-cookie";

import {
  getFromLocalStorage,
  removeFromLocalStorage,
  setToLocalStorage,
} from "@/utils/local-storage";

export const storeUserInfo = ({ accessToken }: { accessToken: string }) => {
  // Store in localStorage for client-side access
  setToLocalStorage(authKey, accessToken);
  // Store in cookies for middleware
  Cookies.set("accessToken", accessToken, { path: "/" });
  // Trigger custom event to notify components of auth change
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("auth-changed"));
  }
};

export const getUserInfo = () => {
  const authToken = getFromLocalStorage(authKey);
  if (authToken) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const decodedData: any = decodedToken(authToken);
    return {
      ...decodedData,
      role: decodedData?.role,
    };
  }
};

export const isLoggedIn = () => {
  const authToken = getFromLocalStorage(authKey);
  return !!authToken;
};

export const removeUser = () => {
  removeFromLocalStorage(authKey);
  Cookies.remove("accessToken", { path: "/" });
  // Trigger custom event to notify components of auth change
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("auth-changed"));
  }
};

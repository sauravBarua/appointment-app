/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState, useCallback } from "react";
import { getFromLocalStorage } from "@/utils/local-storage";
import { decodedToken } from "@/utils/jwt";
import { authKey } from "@/contants/authkey";
import { JwtPayload } from "jwt-decode";

const useUserInfo = (): any | string => {
  const [userInfo, setUserInfo] = useState<any | string>("");

  const fetchUserInfo = useCallback(() => {
    const authToken = getFromLocalStorage(authKey);
    if (authToken) {
      try {
        const decodedData: JwtPayload & { role: any } = decodedToken(
          authToken
        ) as JwtPayload & {
          role: any;
        };
        const userInfo: any = {
          ...decodedData,
          role: decodedData.role?.toLowerCase() || "",
        };
        setUserInfo(userInfo);
      } catch (error) {
        console.error("Error decoding token:", error);
        setUserInfo("");
      }
    } else {
      setUserInfo("");
    }
  }, []);

  useEffect(() => {
    // Initial fetch
    fetchUserInfo();

    // Listen for storage changes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === authKey || e.key === null) {
        fetchUserInfo();
      }
    };

    // Listen for custom events (for same-tab updates)
    const handleAuthChange = () => {
      fetchUserInfo();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("auth-changed", handleAuthChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("auth-changed", handleAuthChange);
    };
  }, [fetchUserInfo]);

  return userInfo;
};

export default useUserInfo;

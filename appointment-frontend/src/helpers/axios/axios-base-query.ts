import { IMeta } from "@/types";
import type { BaseQueryFn } from "@reduxjs/toolkit/query";

import type { AxiosRequestConfig, AxiosError } from "axios";
import { instance as axiosInstance } from "./axios-instance";

export const axiosBaseQuery =
  (
    { baseUrl }: { baseUrl: string } = { baseUrl: "" }
  ): BaseQueryFn<
    {
      url: string;
      method?: AxiosRequestConfig["method"];
      data?: AxiosRequestConfig["data"];
      params?: AxiosRequestConfig["params"];
      headers?: AxiosRequestConfig["headers"];
      meta?: IMeta;
      contentType?: string;
    },
    unknown,
    unknown
  > =>
  async ({ url, method, data, params, contentType }) => {
    try {
      const result = await axiosInstance({
        url: baseUrl + url,
        method,
        data,
        params,
        headers: {
          "Content-Type": contentType || "application/json",
        },
      });

      // Ensure we return { data: result } format for RTK Query
      return { data: result };
    } catch (axiosError) {
      const err = axiosError as AxiosError;

      // Ensure error data is never empty
      let errorData = err.response?.data;
      if (
        !errorData ||
        (typeof errorData === "object" && Object.keys(errorData).length === 0)
      ) {
        errorData = {
          message:
            err.message ||
            `Error ${err.response?.status || 500}: Request failed`,
        };
      }

      return {
        error: {
          status: err.response?.status || 500,
          data: errorData,
        },
      };
    }
  };

import { UserRole } from "@prisma/client";
import { IGenericErrorMessage } from "./error";

export type IGenericResponse<T> = {
  meta: {
    page?: number;
    limit?: number;
    total: number;
  };
  data: T;
};

export type IGenericErrorResponse = {
  statusCode: number;
  message: string;
  errorMessages: IGenericErrorMessage[];
};

export type IAuthUser = {
  userId: string;
  id: string;
  profileId?: string;
  email: string;
  role: UserRole;
} | null;

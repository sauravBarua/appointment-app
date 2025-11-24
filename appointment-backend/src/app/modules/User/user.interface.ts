import { Gender, UserStatus } from "@prisma/client";

export type IUser = {
  id: string;
  email: string;
  role: string;
  needPasswordChange: boolean;
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
};

export type IUserFilterRequest = {
  searchTerm?: string | undefined;
  email?: string | undefined;
  status?: UserStatus | undefined;
};

export interface IAdmin {
  name: string;
  contactNumber: string;
}

export interface ICreateAdmin {
  password: string;
  email: string;
  admin: IAdmin;
}

export interface IDoctor {
  name: string;
  contactNumber: string;
  address?: string;
  registrationNumber: string;
  experience?: number;
  gender: Gender;
  appointmentFee: number;
  qualification: string;
  currentWorkingPlace: string;
  designation: string;
}

export interface ICreateDoctor {
  password: string;
  email: string;
  doctor: IDoctor;
}

export interface IPatient {
  name: string;
  contactNumber: string;
}

export interface ICreatePatient {
  password: string;
  email: string;
  patient: IPatient;
}

export interface IUpdateProfileRequest {
  body: {
    name?: string;
    email?: string;
    contactNumber?: string;
    address?: string;
    [key: string]: any; // For any additional fields
  };
}
